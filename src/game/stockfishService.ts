import { Chess, type Color } from 'chess.js';
import { DIFFICULTY_OPTIONS } from './characters';
import { boardToChess, findBestFallbackMove } from './abilitiesEngine';
import type { BoardPlacementMap, DifficultyLevel, StunnedSquare } from './types';

export interface StockfishResult {
  uciMove: string;
  evalCp: number | null;
  engineSource: 'stockfish' | 'fallback';
}

export class StockfishService {
  private worker: Worker | null = null;
  private ready = false;
  private initFailed = false;
  private pendingResolve: ((res: StockfishResult) => void) | null = null;
  private lastEvalCp: number | null = null;
  private activeTurn: Color = 'b';
  private timeoutHandle: ReturnType<typeof setTimeout> | null = null;

  public async init(): Promise<boolean> {
    if (this.ready) return true;
    if (this.initFailed || typeof Worker === 'undefined') return false;

    return new Promise((resolve) => {
      try {
        const w = new Worker('/stockfish/stockfish.js');
        this.worker = w;

        const bootTimer = setTimeout(() => {
          if (!this.ready) {
            this.initFailed = true;
            resolve(false);
          }
        }, 4000);

        w.onmessage = (e: MessageEvent<string>) => {
          const line = typeof e.data === 'string' ? e.data : String(e.data);
          if (line === 'uciok') {
            w.postMessage('isready');
          } else if (line === 'readyok') {
            this.ready = true;
            clearTimeout(bootTimer);
            resolve(true);
          } else if (line.startsWith('info ')) {
            const cpMatch = line.match(/score cp (-?\d+)/);
            const mateMatch = line.match(/score mate (-?\d+)/);
            if (cpMatch) {
              const raw = parseInt(cpMatch[1], 10);
              this.lastEvalCp = this.activeTurn === 'w' ? raw : -raw;
            } else if (mateMatch) {
              const m = parseInt(mateMatch[1], 10);
              const signed = m > 0 ? 9999 : -9999;
              this.lastEvalCp = this.activeTurn === 'w' ? signed : -signed;
            }
          } else if (line.startsWith('bestmove ')) {
            const parts = line.split(' ');
            const move = parts[1];
            if (this.pendingResolve) {
              if (this.timeoutHandle) clearTimeout(this.timeoutHandle);
              const resFn = this.pendingResolve;
              this.pendingResolve = null;
              resFn({
                uciMove: move && move !== '(none)' ? move : '',
                evalCp: this.lastEvalCp,
                engineSource: 'stockfish',
              });
            }
          }
        };

        w.onerror = () => {
          this.initFailed = true;
          clearTimeout(bootTimer);
          if (this.pendingResolve) {
            if (this.timeoutHandle) clearTimeout(this.timeoutHandle);
            const resFn = this.pendingResolve;
            this.pendingResolve = null;
            resFn({ uciMove: '', evalCp: this.lastEvalCp, engineSource: 'fallback' });
          }
          resolve(false);
        };

        w.postMessage('uci');
      } catch {
        this.initFailed = true;
        resolve(false);
      }
    });
  }

  public async getBestMove(params: {
    board: BoardPlacementMap;
    turn: Color;
    castlingMask: string;
    difficulty: DifficultyLevel;
    botOverride?: { skill: number; depth: number; moveTimeMs: number };
    searchMoves: string[];
    stunnedSquares: StunnedSquare[];
  }): Promise<StockfishResult | null> {
    const { board, turn, castlingMask, difficulty, botOverride, searchMoves, stunnedSquares } = params;
    if (searchMoves.length === 0) return null;

    let chessProbe: Chess;
    try {
      chessProbe = boardToChess(board, turn, castlingMask);
    } catch {
      return null;
    }

    const fen = chessProbe.fen();
    const fenLegalUci = new Set(
      chessProbe.moves({ verbose: true }).map((m) => `${m.from}${m.to}${m.promotion ?? ''}`)
    );
    const stockfishSearchMoves = searchMoves.filter((uci) => fenLegalUci.has(uci));

    this.activeTurn = turn;
    const diffCfg =
      botOverride ?? DIFFICULTY_OPTIONS.find((d) => d.id === difficulty) ?? DIFFICULTY_OPTIONS[1];

    const isReady = await this.init();
    if (!isReady || !this.worker || stockfishSearchMoves.length === 0) {
      const fb = findBestFallbackMove(
        board,
        turn,
        stunnedSquares,
        Math.min(3, Math.max(1, Math.floor(diffCfg.depth / 3)))
      );
      if (!fb) return null;
      return { uciMove: `${fb.from}${fb.to}${fb.promotion ?? ''}`, evalCp: null, engineSource: 'fallback' };
    }

    return new Promise((resolve) => {
      if (this.pendingResolve) {
        const prev = this.pendingResolve;
        this.pendingResolve = null;
        prev({ uciMove: '', evalCp: this.lastEvalCp, engineSource: 'fallback' });
      }
      if (this.timeoutHandle) clearTimeout(this.timeoutHandle);

      this.pendingResolve = resolve;
      this.lastEvalCp = null;

      this.timeoutHandle = setTimeout(() => {
        if (this.pendingResolve) {
          this.pendingResolve = null;
          try {
            this.worker?.postMessage('stop');
          } catch {
            // ignore worker postMessage errors
          }
          const fb = findBestFallbackMove(board, turn, stunnedSquares, 2);
          resolve(
            fb
              ? { uciMove: `${fb.from}${fb.to}${fb.promotion ?? ''}`, evalCp: this.lastEvalCp, engineSource: 'fallback' }
              : null
          );
        }
      }, diffCfg.moveTimeMs + 2200);

      try {
        const w = this.worker!;
        w.postMessage('stop');
        w.postMessage(`setoption name Skill Level value ${diffCfg.skill}`);
        w.postMessage(`position fen ${fen}`);
        const movesCmd =
          stockfishSearchMoves.length > 0 ? ` searchmoves ${stockfishSearchMoves.join(' ')}` : '';
        w.postMessage(`go movetime ${diffCfg.moveTimeMs} depth ${diffCfg.depth}${movesCmd}`);
      } catch {
        if (this.timeoutHandle) clearTimeout(this.timeoutHandle);
        this.pendingResolve = null;
        this.initFailed = true;
        const fb = findBestFallbackMove(board, turn, stunnedSquares, 2);
        resolve(
          fb
            ? { uciMove: `${fb.from}${fb.to}${fb.promotion ?? ''}`, evalCp: this.lastEvalCp, engineSource: 'fallback' }
            : null
        );
      }
    });
  }

  public terminate() {
    if (this.timeoutHandle) clearTimeout(this.timeoutHandle);
    if (this.pendingResolve) {
      const resFn = this.pendingResolve;
      this.pendingResolve = null;
      resFn({ uciMove: '', evalCp: this.lastEvalCp, engineSource: 'fallback' });
    }
    if (this.worker) {
      try {
        this.worker.terminate();
      } catch {
        // ignore terminate error
      }
      this.worker = null;
    }
    this.ready = false;
  }
}
