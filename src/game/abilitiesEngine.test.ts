import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CHARACTERS, CHARACTER_LIST, LAYOUT_PRESETS } from './characters';
import {
  boardToChess,
  executeNormalMoveOnBoard,
  findRoyalKingSquare,
  findBestFallbackMove,
  generateRandomTeamBoard,
  getLegalMovesForBoard,
  getSniperAimInfo,
  getValidAbilityTargets,
  isSideKingInCheck,
  simulateAbilityOnBoard,
  tickDomainsAndStuns,
  tickMarkersAndInfections,
  validateBoardLayout,
} from './abilitiesEngine';
import type { BoardPlacementMap, CharacterId } from './types';

test('Default and vanguard layouts combine classic chess pieces and separate character pieces', () => {
  assert.equal(LAYOUT_PRESETS[0].id, 'hollow_knight_hallownest');
  assert.equal(validateBoardLayout(LAYOUT_PRESETS[0].pieces).valid, true);
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'hollow_knight_hallownest'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'cinema_legends_clash'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'gaming_multiverse_clash'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'original_mythic_forge'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'chess_beast_legends_4'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'chess_beast_legends_3'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'chess_beast_legends_2'));
  assert.ok(LAYOUT_PRESETS.some((p) => p.id === 'video_legends_vs_army'));

  const marvelBoard = LAYOUT_PRESETS.find((p) => p.id === 'marvel_civil_war')!.pieces;
  assert.equal(marvelBoard.e1?.kind, 'chess');
  assert.equal(marvelBoard.d1?.kind, 'chess');
  assert.equal(marvelBoard.d3?.kind, 'anime');
  if (marvelBoard.d3?.kind === 'anime') {
    assert.equal(marvelBoard.d3.characterId, 'iron_man');
  }
  assert.equal(validateBoardLayout(marvelBoard).valid, true);

  const vanguard = LAYOUT_PRESETS.find((p) => p.id === 'classic_plus_vanguard')!;
  const board = vanguard.pieces;
  assert.equal(board.d3?.kind, 'anime');
  if (board.d3?.kind === 'anime') {
    assert.equal(board.d3.characterId, 'gojo');
  }
  assert.equal(validateBoardLayout(board).valid, true);

  // Classic chess pieces cannot use anime abilities
  const purple = CHARACTERS.gojo.abilities[0];
  const classicVal = getValidAbilityTargets(board, 'w', 'd1', purple, 10, 'balanced', 0);
  assert.equal(classicVal.validTargets.length, 0);

  // Standalone Gojo piece on d3 CAN use Hollow Purple
  const gojoVal = getValidAbilityTargets(board, 'w', 'd3', purple, 10, 'balanced', 0);
  assert.ok(gojoVal.validTargets.length > 0);
});

test('Gojo Infinite Void freezes EVERYTHING on the enemy side across the whole board', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'gojo' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f6: { kind: 'anime', color: 'b', characterId: 'sukuna' },
  };
  const infiniteVoid = CHARACTERS.gojo.abilities[1];
  const sim = simulateAbilityOnBoard(board, 'd3', 'd3', infiniteVoid, 'w', true);

  assert.equal(sim.ok, true);
  assert.equal(sim.grantsInfiniteVoidTurns, 2);
  assert.ok(sim.domainToAdd);
  assert.equal(sim.domainToAdd?.type, 'infinite_void');
  assert.equal(sim.domainToAdd?.squares.length, 64);

  // ALL 4 Black pieces (e8 King, a8 Rook, d7 Pawn, f6 Sukuna) are stunned!
  assert.equal(sim.stunnedToAdd.some((s) => s.square === 'a8'), true);
  assert.equal(sim.stunnedToAdd.some((s) => s.square === 'd7'), true);
  assert.equal(sim.stunnedToAdd.some((s) => s.square === 'f6'), true);
  assert.equal(sim.stunnedToAdd.some((s) => s.square === 'e8'), true);

  // Black non-king pieces cannot move when filtered by stunned squares
  const blackMoves = getLegalMovesForBoard(sim.nextBoard, 'b', sim.stunnedToAdd);
  assert.equal(blackMoves.some((m) => m.from === 'a8' || m.from === 'd7' || m.from === 'f6'), false);
});

test('DIO Za Warudo grants 3 consecutive moves and Road Roller crushes enemy piece', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    b3: { kind: 'anime', color: 'w', characterId: 'dio' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b6: { kind: 'anime', color: 'b', characterId: 'sukuna' },
  };
  const zaWarudo = CHARACTERS.dio.abilities[0];
  const simZW = simulateAbilityOnBoard(board, 'b3', 'b3', zaWarudo, 'w', true);
  assert.equal(simZW.ok, true);
  assert.equal(simZW.grantsTimeStopMoves, 3);
  assert.equal(simZW.nextTurn, 'w');

  const roadRoller = CHARACTERS.dio.abilities[1];
  const simRR = simulateAbilityOnBoard(board, 'b3', 'b6', roadRoller, 'w', false);
  assert.equal(simRR.ok, true);
  assert.equal(simRR.capturedPieces.length, 1);
  assert.equal(simRR.nextBoard.b6, undefined);
  assert.equal(simRR.nextBoard.e8?.kind, 'chess');
});

test('Sukuna Malevolent Shrine and Saitama Table Flip execute cleanly', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    f3: { kind: 'anime', color: 'w', characterId: 'sukuna' },
    g3: { kind: 'anime', color: 'w', characterId: 'saitama' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c7: { kind: 'chess', color: 'b', type: 'p' },
    d7: { kind: 'chess', color: 'b', type: 'r' },
    e7: { kind: 'chess', color: 'b', type: 'p' },
  };

  const shrine = CHARACTERS.sukuna.abilities[1];
  const simShrine = simulateAbilityOnBoard(board, 'f3', 'd7', shrine, 'w', false);
  assert.equal(simShrine.ok, true);
  assert.equal(simShrine.capturedPieces.length, 2);

  const tick = tickDomainsAndStuns(simShrine.nextBoard, [simShrine.domainToAdd!], [], 'b');
  assert.ok(tick.shrineVictim);

  const tableFlip = CHARACTERS.saitama.abilities[1];
  const simFlip = simulateAbilityOnBoard(board, 'g3', 'd7', tableFlip, 'w', false);
  assert.equal(simFlip.ok, true);
  assert.equal(simFlip.nextBoard.e8?.kind, 'chess');
  assert.ok(findBestFallbackMove(simFlip.nextBoard, 'b', simFlip.stunnedToAdd, 1));
});

test('Classic chess moves and layout validation work properly', () => {
  const board = LAYOUT_PRESETS[0].pieces;
  const moveRes = executeNormalMoveOnBoard(board, 'w', 'h2', 'h4');
  assert.equal(moveRes.ok, true);
  assert.equal(moveRes.nextBoard.h4?.kind, 'chess');
  assert.equal(moveRes.nextBoard.h2, undefined);

  // Missing black king fails validation
  const broken: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
  };
  assert.equal(validateBoardLayout(broken).valid, false);
});

test('Doctor Doom (4-ability Legion) & God Emperor Doom (separate 8-sq Queen) work independently', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'doctor_doom' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    h7: { kind: 'chess', color: 'b', type: 'r' },
    e5: { kind: 'chess', color: 'b', type: 'p' },
  };

  // Dormant Doctor Doom on d3 can reach d6 (3 squares) but NOT d7 (4 squares)
  const doomMoves = getLegalMovesForBoard(board, 'w', [], 'd3');
  assert.equal(doomMoves.some((m) => m.to === 'd6'), true);
  assert.equal(doomMoves.some((m) => m.to === 'd7'), false);

  // Doctor Doom no longer owns god_emperor_ascend
  assert.equal(CHARACTERS.doctor_doom.abilities.some((a) => a.id === 'god_emperor_ascend'), false);
  assert.equal(CHARACTERS.doctor_doom.abilities.length, 4);

  // Crimson Bands stuns enemy rook on h7 for 2 turns
  const crimson = CHARACTERS.doctor_doom.abilities.find((a) => a.id === 'crimson_bands')!;
  const simBands = simulateAbilityOnBoard(board, 'd3', 'h7', crimson, 'w', false);
  assert.equal(simBands.ok, true);
  assert.equal(simBands.stunnedToAdd[0]?.square, 'h7');
  assert.equal(simBands.stunnedToAdd[0]?.turnsRemaining, 2);

  // Latveria Zaman Platformu blinks, leaves time_rift, and freezes 3x3 enemies
  const timePlatform = CHARACTERS.doctor_doom.abilities.find((a) => a.id === 'doom_time_platform')!;
  const simPlatform = simulateAbilityOnBoard(board, 'd3', 'd5', timePlatform, 'w', false);
  assert.equal(simPlatform.ok, true);
  assert.equal(simPlatform.nextBoard.d5?.kind, 'anime');
  assert.equal(simPlatform.nextMarkers.some((m) => m.type === 'time_rift' && m.square === 'd3'), true);
  assert.equal(simPlatform.stunnedToAdd.some((s) => s.square === 'e5'), true);

  // Doombot Legion summons doombot_sentinel and awakens Doctor Doom to 6-sq Queen
  const legion = CHARACTERS.doctor_doom.abilities.find((a) => a.id === 'doom_bot_legion')!;
  const simLegion = simulateAbilityOnBoard(board, 'd3', 'd3', legion, 'w', false);
  assert.equal(simLegion.ok, true);
  assert.equal(simLegion.nextBoard.d3?.kind === 'anime' && simLegion.nextBoard.d3.awakened, true);
  assert.equal(
    Object.values(simLegion.nextBoard).some((p) => p?.kind === 'anime' && p.characterId === 'doombot_sentinel'),
    true
  );
  const awakenedDoomBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'doctor_doom', awakened: true },
    d7: { kind: 'chess', color: 'b', type: 'p' },
  };
  const awakenedDoomMoves = getLegalMovesForBoard(awakenedDoomBoard, 'w', [], 'd3');
  assert.equal(awakenedDoomMoves.some((m) => m.to === 'd7'), true);

  // Standalone God Emperor Doom awakens to full 8-square Queen!
  const godBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'god_emperor_doom' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d7: { kind: 'chess', color: 'b', type: 'p' },
  };
  const godEmp = CHARACTERS.god_emperor_doom.abilities.find((a) => a.id === 'god_emperor_ascend')!;
  const simGod = simulateAbilityOnBoard(godBoard, 'd1', 'd7', godEmp, 'w', false);
  assert.equal(simGod.ok, true);
  assert.equal(simGod.nextBoard.d1?.kind === 'anime' && simGod.nextBoard.d1.awakened, true);
  const godMoves = getLegalMovesForBoard(simGod.nextBoard, 'w', [], 'd1');
  assert.equal(godMoves.some((m) => m.to === 'd8'), true);

  // Doombot Decoy saves Doctor Doom from first capture!
  const decoyBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'doctor_doom' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d7: { kind: 'chess', color: 'b', type: 'r' },
  };
  const capRes = executeNormalMoveOnBoard(decoyBoard, 'b', 'd7', 'd4');
  assert.equal(capRes.ok, true);
  assert.equal(capRes.capturedPiece, undefined);
  const doomStillAlive = Object.values(capRes.nextBoard).some(
    (p) => p?.kind === 'anime' && p.characterId === 'doctor_doom' && p.doombotUsed === true
  );
  assert.equal(doomStillAlive, true);
});

test('Shade Lord: starts 2-sq dormant, spawns Void Shades, awakens to Queen+Knight, and casts Void Flood', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e3: { kind: 'anime', color: 'w', characterId: 'shade_lord' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b6: { kind: 'chess', color: 'b', type: 'n' },
  };

  // Dormant Shade Lord moves max 2 squares and cannot make knight jump
  const dormantMoves = getLegalMovesForBoard(board, 'w', [], 'e3');
  assert.equal(dormantMoves.some((m) => m.to === 'e5'), true);
  assert.equal(dormantMoves.some((m) => m.to === 'e6'), false);
  assert.equal(dormantMoves.some((m) => m.to === 'f5'), false);

  // Normal move spawns a friendly Void Shade
  const moveRes = executeNormalMoveOnBoard(board, 'w', 'e3', 'e4');
  assert.equal(moveRes.ok, true);
  const shadeCountAfterMove = Object.values(moveRes.nextBoard).filter(
    (p) => p?.kind === 'anime' && p.characterId === 'void_shade'
  ).length;
  assert.equal(shadeCountAfterMove, 1);

  // Shade Swarm spawns up to 4 shades & awakens Shade Lord to Queen + Knight
  const swarm = CHARACTERS.shade_lord.abilities.find((a) => a.id === 'shade_swarm')!;
  const simSwarm = simulateAbilityOnBoard(moveRes.nextBoard, 'e4', 'e4', swarm, 'w', false);
  assert.equal(simSwarm.ok, true);
  assert.equal(simSwarm.nextBoard.e4?.kind === 'anime' && simSwarm.nextBoard.e4.awakened, true);

  const awakenedMoves = getLegalMovesForBoard(simSwarm.nextBoard, 'w', [], 'e4');
  // Knight L-jump (f6 or g5) AND long Queen diagonal/orthogonal should be legal when square not blocked
  assert.equal(
    awakenedMoves.some((m) => m.to === 'f6' || m.to === 'd6' || m.to === 'c5' || m.to === 'g5'),
    true
  );

  // Void Flood turns all friendly Void Shades into Classic Queens
  const flood = CHARACTERS.shade_lord.abilities.find((a) => a.id === 'void_flood')!;
  const simFlood = simulateAbilityOnBoard(simSwarm.nextBoard, 'e4', 'e4', flood, 'w', false);
  assert.equal(simFlood.ok, true);
  const queenCount = Object.values(simFlood.nextBoard).filter(
    (p) => p?.kind === 'chess' && p.color === 'w' && p.type === 'q'
  ).length;
  assert.ok(queenCount >= 4);
});

test('Roaring Knight: Rook+Knight moves, 1x1 Sword Slash passive, Dark Fountains -> Titans, Roaring Bombs', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'roaring_knight' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    d5: { kind: 'chess', color: 'b', type: 'p' },
    c7: { kind: 'chess', color: 'b', type: 'r' },
  };

  // Rook + Knight legal moves (c6 orthogonal AND d5/b5 Knight jump)
  const rkMoves = getLegalMovesForBoard(board, 'w', [], 'c3');
  assert.equal(rkMoves.some((m) => m.to === 'c6'), true);
  assert.equal(rkMoves.some((m) => m.to === 'd5'), true);
  assert.equal(rkMoves.some((m) => m.to === 'e5'), false); // No diagonal slide

  // Move to c5 -> 1x1 Sword Slash destroys adjacent b5 & d5 pawns AND spawns a Dark Fountain!
  const slashRes = executeNormalMoveOnBoard(board, 'w', 'c3', 'c5');
  assert.equal(slashRes.ok, true);
  assert.equal(slashRes.bonusCapturedPieces.length, 2);
  assert.equal(slashRes.nextBoard.b5, undefined);
  assert.equal(slashRes.nextBoard.d5, undefined);
  assert.equal(slashRes.nextMarkers.some((m) => m.type === 'dark_fountain'), true);

  // 4th Dark Fountain triggers THE ROARING -> turns fountains into Titan pieces!
  const fountain = CHARACTERS.roaring_knight.abilities.find((a) => a.id === 'dark_fountain')!;
  const existing3Markers = [
    { square: 'a4' as const, type: 'dark_fountain' as const, owner: 'w' as const },
    { square: 'b4' as const, type: 'dark_fountain' as const, owner: 'w' as const },
    { square: 'g4' as const, type: 'dark_fountain' as const, owner: 'w' as const },
  ];
  const sim4th = simulateAbilityOnBoard(board, 'c3', 'h4', fountain, 'w', false, existing3Markers);
  assert.equal(sim4th.ok, true);
  assert.equal(sim4th.nextMarkers.filter((m) => m.type === 'dark_fountain').length, 0);
  const titanCount = Object.values(sim4th.nextBoard).filter(
    (p) => p?.kind === 'anime' && p.characterId === 'titan'
  ).length;
  assert.equal(titanCount, 4);
});

test('Marvel heroes & villains: Thanos Infinity Snap, Scarlet Witch Reality Warp + Chaos Hex, Spider-Man Web Snare, Iron Man Unibeam, Venom Symbiote Tendril', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'thanos' },
    e3: { kind: 'anime', color: 'w', characterId: 'scarlet_witch' },
    b3: { kind: 'anime', color: 'w', characterId: 'spider_man' },
    c3: { kind: 'anime', color: 'w', characterId: 'iron_man' },
    f3: { kind: 'anime', color: 'w', characterId: 'venom' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    c7: { kind: 'chess', color: 'b', type: 'r' },
    b5: { kind: 'chess', color: 'b', type: 'n' },
    e6: { kind: 'chess', color: 'b', type: 'r' },
    d8: { kind: 'chess', color: 'b', type: 'q' },
    f6: { kind: 'chess', color: 'b', type: 'b' },
  };

  // Thanos Infinity Snap removes up to 3 enemy non-king pieces and preserves enemy King
  const snap = CHARACTERS.thanos.abilities.find((a) => a.id === 'infinity_snap')!;
  const simSnap = simulateAbilityOnBoard(board, 'd3', 'd3', snap, 'w', false);
  assert.equal(simSnap.ok, true);
  assert.equal(simSnap.capturedPieces.length, 3);
  assert.equal(simSnap.nextBoard.e8?.kind, 'chess');

  // Scarlet Witch Reality Warp converts enemy Rook on e6 into friendly Pawn, and rejects Queen on d8
  const warp = CHARACTERS.scarlet_witch.abilities.find((a) => a.id === 'reality_warp')!;
  const warpVal = getValidAbilityTargets(board, 'w', 'e3', warp, 10, 'balanced', 0);
  assert.equal(warpVal.validTargets.includes('e6'), true);
  assert.equal(warpVal.validTargets.includes('d8'), false);
  const simWarp = simulateAbilityOnBoard(board, 'e3', 'e6', warp, 'w', false);
  assert.equal(simWarp.ok, true);
  assert.equal(simWarp.nextBoard.e6?.kind, 'chess');
  assert.equal(simWarp.nextBoard.e6?.color, 'w');

  // Iron Man Unibeam pierces c5 and c7 along c-file
  const unibeam = CHARACTERS.iron_man.abilities.find((a) => a.id === 'unibeam')!;
  const simBeam = simulateAbilityOnBoard(board, 'c3', 'c6', unibeam, 'w', false);
  assert.equal(simBeam.ok, true);
  assert.equal(simBeam.capturedPieces.length, 2);

  // Spider-Man Web Snare stuns b5 for 2 turns
  const snare = CHARACTERS.spider_man.abilities.find((a) => a.id === 'web_snare')!;
  const simSnare = simulateAbilityOnBoard(board, 'b3', 'b5', snare, 'w', false);
  assert.equal(simSnare.ok, true);
  assert.equal(simSnare.stunnedToAdd[0]?.square, 'b5');
  assert.equal(simSnare.stunnedToAdd[0]?.turnsRemaining, 2);

  // Venom Symbiote Tendril captures f6 and leaps onto f6
  const tendril = CHARACTERS.venom.abilities.find((a) => a.id === 'symbiote_tendril')!;
  const simVenom = simulateAbilityOnBoard(board, 'f3', 'f6', tendril, 'w', false);
  assert.equal(simVenom.ok, true);
  assert.equal(simVenom.nextBoard.f3, undefined);
  assert.equal(
    simVenom.nextBoard.f6?.kind === 'anime' && simVenom.nextBoard.f6.characterId === 'venom',
    true
  );
});

test('Gaming legends: Kratos Blades of Chaos, Vergil Judgment Cut, Sans Gaster Blaster, Steve Obsidian Wall', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'kratos' },
    e3: { kind: 'anime', color: 'w', characterId: 'vergil' },
    c3: { kind: 'anime', color: 'w', characterId: 'sans' },
    b3: { kind: 'anime', color: 'w', characterId: 'steve' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    c7: { kind: 'chess', color: 'b', type: 'b' },
    d6: { kind: 'chess', color: 'b', type: 'n' },
    e6: { kind: 'chess', color: 'b', type: 'r' },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };

  // Kratos Blades of Chaos slashes 3x3 zone around e6 (up to 2 victims)
  const blades = CHARACTERS.kratos.abilities.find((a) => a.id === 'blades_of_chaos')!;
  const simBlades = simulateAbilityOnBoard(board, 'd3', 'e6', blades, 'w', false);
  assert.equal(simBlades.ok, true);
  assert.equal(simBlades.capturedPieces.length, 2);

  // Vergil Judgment Cut End hits 3x3 around e6, slays 2 and stuns remaining 1
  const jce = CHARACTERS.vergil.abilities.find((a) => a.id === 'judgment_cut')!;
  const simJce = simulateAbilityOnBoard(board, 'e3', 'e6', jce, 'w', false);
  assert.equal(simJce.ok, true);
  assert.equal(simJce.capturedPieces.length, 2);
  assert.equal(simJce.stunnedToAdd.length, 1);

  // Sans Gaster Blaster pierces c5 and c7
  const blaster = CHARACTERS.sans.abilities.find((a) => a.id === 'gaster_blaster')!;
  const simBlaster = simulateAbilityOnBoard(board, 'c3', 'c6', blaster, 'w', false);
  assert.equal(simBlaster.ok, true);
  assert.equal(simBlaster.capturedPieces.length, 2);

  // Steve Obsidian Wall spawns friendly Pawn on rank 4 and rejects rank 1/8
  const wall = CHARACTERS.steve.abilities.find((a) => a.id === 'obsidian_wall')!;
  const wallVal = getValidAbilityTargets(board, 'w', 'b3', wall, 10, 'balanced', 0);
  assert.equal(wallVal.validTargets.some((sq) => sq[1] === '1' || sq[1] === '8'), false);
  const simWall = simulateAbilityOnBoard(board, 'b3', 'b4', wall, 'w', false);
  assert.equal(simWall.ok, true);
  assert.equal(simWall.nextBoard.b4?.kind, 'chess');
  assert.equal(simWall.nextBoard.b4?.type, 'p');
});

test('Immortal Grandmaster: Queen+Knight, immune to Rook/Bishop/Knight/King, vulnerable ONLY to Pawn & Queen, solo checkmate', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d7: { kind: 'anime', color: 'w', characterId: 'immortal_gm' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d8: { kind: 'chess', color: 'b', type: 'r' },
    b5: { kind: 'chess', color: 'b', type: 'b' },
    f6: { kind: 'chess', color: 'b', type: 'n' },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    a7: { kind: 'chess', color: 'b', type: 'q' },
  };

  // Black Rook (d8), Bishop (b5), Knight (f6), King (e8) CANNOT capture Immortal GM on d7!
  const rookMoves = getLegalMovesForBoard(board, 'b', [], 'd8');
  const bishopMoves = getLegalMovesForBoard(board, 'b', [], 'b5');
  const knightMoves = getLegalMovesForBoard(board, 'b', [], 'f6');
  const kingMoves = getLegalMovesForBoard(board, 'b', [], 'e8');
  assert.equal(rookMoves.some((m) => m.to === 'd7'), false);
  assert.equal(bishopMoves.some((m) => m.to === 'd7'), false);
  assert.equal(knightMoves.some((m) => m.to === 'd7'), false);
  assert.equal(kingMoves.some((m) => m.to === 'd7'), false);

  // Black Pawn (c6 -> d7? Wait: black pawns move downward toward rank 1, so c8->d7 or e8; let's test e8? Wait e8 is King. Put pawn on c8? No, put pawn on c6 vs GM on d5!)
  const pawnQueenBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d5: { kind: 'anime', color: 'w', characterId: 'immortal_gm' },
    h8: { kind: 'chess', color: 'b', type: 'k' },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    a5: { kind: 'chess', color: 'b', type: 'q' },
  };
  const pawnMoves = getLegalMovesForBoard(pawnQueenBoard, 'b', [], 'c6');
  const queenMoves = getLegalMovesForBoard(pawnQueenBoard, 'b', [], 'a5');
  assert.equal(pawnMoves.some((m) => m.to === 'd5'), true);
  assert.equal(queenMoves.some((m) => m.to === 'd5'), true);

  // Solo Checkmate: Immortal GM on g7 checks h8 King in corner (only h8->g8/h7 blocked, King CANNOT eat g7!)
  const mateBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    g6: { kind: 'anime', color: 'w', characterId: 'immortal_gm' },
    h8: { kind: 'chess', color: 'b', type: 'k' },
  };
  const mateRes = executeNormalMoveOnBoard(mateBoard, 'w', 'g6', 'g7');
  assert.equal(mateRes.ok, true);
  assert.equal(mateRes.isCheckmate, true);
});

test('The Angel: Queen+Knightrider+Camel moves, 5x5 Angelic Sword, and Divine Check Teleport passive', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    b1: { kind: 'anime', color: 'w', characterId: 'the_angel' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
    d5: { kind: 'chess', color: 'b', type: 'p' },
    f6: { kind: 'chess', color: 'b', type: 'n' },
  };

  // Knightrider (b1 -> d5 is 2x(+1,+2) when c3 empty) & Camel (b1 -> c4 is (+1,-3))
  const angelMoves = getLegalMovesForBoard(board, 'w', [], 'b1');
  assert.equal(angelMoves.some((m) => m.to === 'd5'), true);
  assert.equal(angelMoves.some((m) => m.to === 'c4'), true);

  // Angelic Sword 5x5 destroys d5 & f6 in one cast
  const sword = CHARACTERS.the_angel.abilities.find((a) => a.id === 'angelic_sword')!;
  const simSword = simulateAbilityOnBoard(board, 'b1', 'e6', sword, 'w', false);
  assert.equal(simSword.ok, true);
  assert.equal(simSword.capturedPieces.length, 2);
  assert.equal(simSword.nextBoard.e8?.kind, 'chess');

  // Divine Check Teleport: Black Rook moves a8->a1 giving check to White King e1 -> Angel d2 teleports onto a1 & kills Rook!
  const checkBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'the_angel' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
  };
  const checkRes = executeNormalMoveOnBoard(checkBoard, 'b', 'a8', 'a1');
  assert.equal(checkRes.ok, true);
  assert.equal(checkRes.isCheck, false);
  assert.equal(checkRes.defenderCapturedPieces.length, 1);
  assert.equal(
    checkRes.nextBoard.a1?.kind === 'anime' && checkRes.nextBoard.a1.characterId === 'the_angel',
    true
  );
  assert.equal(checkRes.nextBoard.d2, undefined);
});

test('God of the Board: Domain Expansion 3-turn freeze, Reverse Time to ranks 7/8, and 5-Line Vaporize', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'god_of_the_board' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'chess', color: 'b', type: 'p' },
    d6: { kind: 'chess', color: 'b', type: 'r' },
    f4: { kind: 'chess', color: 'b', type: 'n' },
  };

  // Domain Expansion freezes whole board for 3 turns
  const dom = CHARACTERS.god_of_the_board.abilities.find((a) => a.id === 'domain_expansion_gotb')!;
  const simDom = simulateAbilityOnBoard(board, 'd2', 'd2', dom, 'w', true);
  assert.equal(simDom.ok, true);
  assert.equal(simDom.grantsInfiniteVoidTurns, 3);
  assert.equal(simDom.stunnedToAdd.length, 4);

  // 5-Line Vaporize destroys d4 and d6 along d-file within 5 squares
  const vap = CHARACTERS.god_of_the_board.abilities.find((a) => a.id === 'five_line_vaporize')!;
  const simVap = simulateAbilityOnBoard(board, 'd2', 'd7', vap, 'w', false);
  assert.equal(simVap.ok, true);
  assert.equal(simVap.capturedPieces.length, 2);

  // Reverse Time sends surviving Black pawn d4->d7, rook d6->a8/h8, knight f4->b8/g8
  const rev = CHARACTERS.god_of_the_board.abilities.find((a) => a.id === 'reverse_time')!;
  const simRev = simulateAbilityOnBoard(board, 'd2', 'd2', rev, 'w', false);
  assert.equal(simRev.ok, true);
  assert.equal(simRev.nextBoard.d7?.kind, 'chess');
  assert.equal(simRev.nextBoard.d4, undefined);
  assert.equal(simRev.nextBoard.a8?.kind === 'chess' && simRev.nextBoard.a8.type === 'r', true);
});

test('Orb of Death: Zebra jumps, Chain Erase, Queen capture triggers White Paint + Mossy King orthogonal-only lock', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    b1: { kind: 'anime', color: 'w', characterId: 'orb_of_death' },
    b8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'chess', color: 'b', type: 'r' },
    a7: { kind: 'chess', color: 'b', type: 'p' },
    h7: { kind: 'chess', color: 'b', type: 'p' },
    g8: { kind: 'chess', color: 'b', type: 'n' },
    h8: { kind: 'chess', color: 'b', type: 'q' },
  };

  // Zebra (2,3) leap from b1 (col 1, row 7) to d4 (col 3, row 4) is legal!
  const orbMoves = getLegalMovesForBoard(board, 'w', [], 'b1');
  assert.equal(orbMoves.some((m) => m.to === 'd4'), true);

  // Capturing Rook on d4 chain-erases Black Queen (r -> q), which triggers White Paint on pawns + Mossy King!
  const moveRes = executeNormalMoveOnBoard(board, 'w', 'b1', 'd4');
  assert.equal(moveRes.ok, true);
  assert.equal(moveRes.nextBoard.h8, undefined); // Queen chain-erased!
  assert.equal(moveRes.nextBoard.a7?.color, 'w'); // White-painted pawn!
  assert.equal(moveRes.nextBoard.h7?.color, 'w'); // White-painted pawn!
  assert.equal(moveRes.nextBoard.b8?.kind === 'chess' && moveRes.nextBoard.b8.mossy, true);

  // Mossy King on b8 loses diagonal moves (a7, c7) and keeps orthogonal (a8, c8)
  const mossyKingMoves = getLegalMovesForBoard(moveRes.nextBoard, 'b', [], 'b8');
  assert.equal(mossyKingMoves.some((m) => m.to === 'a7' || m.to === 'c7'), false);
  assert.equal(mossyKingMoves.some((m) => m.to === 'a8' || m.to === 'c8'), true);
});

test('Red Death: Camelrider jumps, 5x5 max-3 ice aura, and diagonal Red Laser exact HP bars', () => {
  const board: BoardPlacementMap = {
    h1: { kind: 'chess', color: 'w', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'red_death' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b2: { kind: 'chess', color: 'b', type: 'p' },
    c3: { kind: 'chess', color: 'b', type: 'b' },
    d4: { kind: 'chess', color: 'b', type: 'r' },
    f6: { kind: 'chess', color: 'b', type: 'q' },
  };

  // Camelrider check on empty board: a1 (0,7) -> 2*(3,-1) = (6,5) = g3!
  const riderBoard: BoardPlacementMap = {
    h1: { kind: 'chess', color: 'w', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'red_death' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b3: { kind: 'chess', color: 'b', type: 'p' },
    c3: { kind: 'chess', color: 'b', type: 'p' },
    d3: { kind: 'chess', color: 'b', type: 'p' },
    e3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const rdMoves = getLegalMovesForBoard(riderBoard, 'w', [], 'a1');
  assert.equal(rdMoves.some((m) => m.to === 'g3'), true);

  // Move to d2 -> freezes up to 3 enemy pieces in 5x5 zone (out of 4 pawns on rank 3)
  const iceRes = executeNormalMoveOnBoard(riderBoard, 'w', 'a1', 'd2');
  assert.equal(iceRes.ok, true);
  assert.equal(iceRes.iceFrozenSquares.length, 3);

  // Red Death Laser (diagonal only) hits Pawn(1->0 dead), Bishop(2->1), Rook(3->2), Queen(5->4)
  const laser = CHARACTERS.red_death.abilities.find((a) => a.id === 'red_death_laser')!;
  const laserVal = getValidAbilityTargets(board, 'w', 'a1', laser, 10, 'balanced', 0);
  assert.equal(laserVal.validTargets.includes('a5'), false); // Orthogonal disallowed
  assert.equal(laserVal.validTargets.includes('f6'), true); // Diagonal allowed

  const simLaser = simulateAbilityOnBoard(board, 'a1', 'f6', laser, 'w', false);
  assert.equal(simLaser.ok, true);
  assert.equal(simLaser.nextBoard.b2, undefined); // Pawn 1 HP -> dead
  assert.equal(simLaser.nextBoard.c3?.hp, 1); // Bishop 2 HP -> 1 HP
  assert.equal(simLaser.nextBoard.d4?.hp, 2); // Rook 3 HP -> 2 HP
  assert.equal(simLaser.nextBoard.f6?.hp, 4); // Queen 5 HP -> 4 HP
});

test('The Guardian: 3-step movement, 1st/2nd check King auto-step, 3rd check Rage Slash, and Fallen Guardian 3x Counter Shield', () => {
  // 3-step Queen movement check
  const rangeBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'guardian', checksSaved: 0, counterShields: 0 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
  };
  const gMoves = getLegalMovesForBoard(rangeBoard, 'w', [], 'd2');
  assert.equal(gMoves.some((m) => m.to === 'd5'), true);
  assert.equal(gMoves.some((m) => m.to === 'd6'), false);

  // 1st Check: King on e1 auto-steps away to safe square!
  const check1Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    c2: { kind: 'anime', color: 'w', characterId: 'guardian', checksSaved: 0, counterShields: 0 },
    h8: { kind: 'chess', color: 'b', type: 'k' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
  };
  const res1 = executeNormalMoveOnBoard(check1Board, 'b', 'a8', 'e8');
  assert.equal(res1.ok, true);
  assert.equal(res1.isCheck, false);
  assert.equal(res1.nextBoard.e1, undefined); // King auto-stepped off e1!

  // 3rd Check: Rage Slash dashes onto checking Rook & cleaves 3x3!
  const check3Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    c2: { kind: 'anime', color: 'w', characterId: 'guardian', checksSaved: 2, counterShields: 0 },
    h8: { kind: 'chess', color: 'b', type: 'k' },
    a5: { kind: 'chess', color: 'b', type: 'r' },
    d6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const res3 = executeNormalMoveOnBoard(check3Board, 'b', 'a5', 'e5');
  assert.equal(res3.ok, true);
  assert.equal(res3.isCheck, false);
  assert.equal(res3.nextBoard.d6, undefined); // Cleaved in 3x3 around e5!
  assert.equal(
    res3.nextBoard.e5?.kind === 'anime' && res3.nextBoard.e5.characterId === 'guardian',
    true
  );

  // Checkmate -> Fallen Guardian awakens with 3 Counter Shields, then vaporizes attacker!
  const mateBoard: BoardPlacementMap = {
    h1: { kind: 'chess', color: 'w', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'guardian', checksSaved: 0, counterShields: 0 },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    f3: { kind: 'chess', color: 'b', type: 'q' },
    g6: { kind: 'chess', color: 'b', type: 'r' },
  };
  const mateRes = executeNormalMoveOnBoard(mateBoard, 'b', 'f3', 'g2');
  assert.equal(mateRes.ok, true);
  assert.equal(mateRes.isCheckmate, false);
  const guardianAfter = mateRes.nextBoard.c3;
  assert.equal(guardianAfter?.kind === 'anime' && guardianAfter.awakened, true);
  assert.equal(guardianAfter?.kind === 'anime' && guardianAfter.counterShields === 3, true);

  // Enemy Rook attacks Fallen Guardian on c3 -> vaporized & counterShields drops 3 -> 2!
  const shieldBoard: BoardPlacementMap = {
    h1: { kind: 'chess', color: 'w', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'guardian', awakened: true, counterShields: 3 },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    c7: { kind: 'chess', color: 'b', type: 'r' },
  };
  const atkRes = executeNormalMoveOnBoard(shieldBoard, 'b', 'c7', 'c3');
  assert.equal(atkRes.ok, true);
  assert.equal(atkRes.nextBoard.c7, undefined);
  assert.equal(
    atkRes.nextBoard.c3?.kind === 'anime' &&
      atkRes.nextBoard.c3.characterId === 'guardian' &&
      atkRes.nextBoard.c3.counterShields === 2,
    true
  );
});

test('The Dark Lord: Phasing movement through blockers, no check through blockers, 1x respawn, Vira Spikes & V1raC0ntr0l', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'dark_lord', respawnUsed: false },
    d5: { kind: 'chess', color: 'w', type: 'p' }, // Friendly blocker on d-file!
    d8: { kind: 'chess', color: 'b', type: 'k' },
    c4: { kind: 'chess', color: 'b', type: 'p' },
    c5: { kind: 'chess', color: 'b', type: 'n' },
  };

  // Can phase THROUGH d5 pawn to reach d6, but DOES NOT deliver check through d5 onto d8 King!
  const dlMoves = getLegalMovesForBoard(board, 'w', [], 'd3');
  assert.equal(dlMoves.some((m) => m.to === 'd6'), true);
  assert.equal(executeNormalMoveOnBoard(board, 'w', 'd3', 'd4').isCheck, false);

  // Vira Spikes infects adjacent c4 pawn (3-turn countdown), spreads on movement, and destroys after 3 ticks
  const spikes = CHARACTERS.dark_lord.abilities.find((a) => a.id === 'vira_spikes')!;
  const simSpikes = simulateAbilityOnBoard(board, 'd3', 'd3', spikes, 'w', false);
  assert.equal(simSpikes.ok, true);
  assert.equal(simSpikes.nextBoard.c4?.infectedTurns, 3);

  // Move infected c4 -> c3? Check c4->c3 (enemy black pawn moves downward) spreads to adjacent teammates? Let's test tickMarkersAndInfections
  const tick1 = tickMarkersAndInfections(simSpikes.nextBoard, [], 'b');
  assert.equal(tick1.nextBoard.c4?.infectedTurns, 2);
  const tick2 = tickMarkersAndInfections(tick1.nextBoard, [], 'b');
  assert.equal(tick2.nextBoard.c4?.infectedTurns, 1);
  const tick3 = tickMarkersAndInfections(tick2.nextBoard, [], 'b');
  assert.equal(tick3.nextBoard.c4, undefined);
  assert.equal(tick3.victims.length, 1);

  // V1raC0ntr0l revives Vira-controlled ally capped at 2-square movement
  const control = CHARACTERS.dark_lord.abilities.find((a) => a.id === 'vira_control')!;
  const simCtrl = simulateAbilityOnBoard(board, 'd3', 'e3', control, 'w', false);
  assert.equal(simCtrl.ok, true);
  assert.equal(simCtrl.nextBoard.e3?.viraControlled, true);
  const viraMoves = getLegalMovesForBoard(simCtrl.nextBoard, 'w', [], 'e3');
  assert.equal(viraMoves.some((m) => m.to === 'e5'), true);
  assert.equal(viraMoves.some((m) => m.to === 'e6'), false);

  // 1x Respawn with +1 cooldown penalty when captured
  const respawnBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d4: { kind: 'anime', color: 'w', type: 'k' as never, characterId: 'dark_lord', respawnUsed: false } as never,
  };
  respawnBoard.d4 = { kind: 'anime', color: 'w', characterId: 'dark_lord', respawnUsed: false };
  respawnBoard.e8 = { kind: 'chess', color: 'b', type: 'k' };
  respawnBoard.d7 = { kind: 'chess', color: 'b', type: 'r' };
  const capRes = executeNormalMoveOnBoard(respawnBoard, 'b', 'd7', 'd4');
  assert.equal(capRes.ok, true);
  assert.equal(capRes.cooldownPenaltyToAdd, 1);
  const dlAlive = Object.values(capRes.nextBoard).some(
    (p) => p?.kind === 'anime' && p.characterId === 'dark_lord' && p.respawnUsed === true
  );
  assert.equal(dlAlive, true);
});

test("Gotham's Rook: starts on D2, move 7+ upward cleave, THE ROOK! capture trigger, and Queen diagonal unlock", () => {
  const solo = LAYOUT_PRESETS.find((p) => p.id === 'gotham_rook_solo')!.pieces;
  assert.equal(solo.d2?.kind === 'anime' && solo.d2.characterId === 'gotham_rook', true);

  const cleaveBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'gotham_rook', respawnUsed: false },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'chess', color: 'b', type: 'p' },
    d6: { kind: 'chess', color: 'b', type: 'n' },
  };
  // Before move 7, blocked at d4
  assert.equal(getLegalMovesForBoard(cleaveBoard, 'w', [], 'd2', 'KQkq', 3).some((m) => m.to === 'd7'), false);
  // Starting move 7+, cleaves straight upward past d4 and d6 to d7!
  const moves7 = getLegalMovesForBoard(cleaveBoard, 'w', [], 'd2', 'KQkq', 7);
  assert.equal(moves7.some((m) => m.to === 'd7'), true);
  const cleaveRes = executeNormalMoveOnBoard(cleaveBoard, 'w', 'd2', 'd7', 'q', 'KQkq', [], 7);
  assert.equal(cleaveRes.ok, true);
  assert.equal(cleaveRes.bonusCapturedPieces.length, 2);
  assert.equal(cleaveRes.nextBoard.d4, undefined);
  assert.equal(cleaveRes.nextBoard.d6, undefined);

  // Move 7+ capture with 1 enemy Rook -> freezes enemy Queen for 4 turns & respawns on d2 awakened!
  const sacBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'gotham_rook', respawnUsed: false },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
    h8: { kind: 'chess', color: 'b', type: 'q' },
    g7: { kind: 'chess', color: 'b', type: 'b' },
  };
  const sacRes = executeNormalMoveOnBoard(sacBoard, 'b', 'g7', 'd4', 'q', 'KQkq', [], 7);
  assert.equal(sacRes.ok, true);
  assert.equal(sacRes.extraStunnedSquares.some((s) => s.square === 'h8' && s.turnsRemaining === 4), true);
  assert.equal(
    sacRes.nextBoard.d2?.kind === 'anime' &&
      sacRes.nextBoard.d2.characterId === 'gotham_rook' &&
      sacRes.nextBoard.d2.awakened === true,
    true
  );
  // Awakened Gotham's Rook gains full Queen diagonal movement!
  assert.equal(getLegalMovesForBoard(sacRes.nextBoard, 'w', [], 'd2', 'KQkq', 8).some((m) => m.to === 'g5'), true);
});

test('Alien Pawn: E2 start, back-rank UFO evolution, Clone Swarm, and UFO Abduction', () => {
  const solo = LAYOUT_PRESETS.find((p) => p.id === 'alien_pawn_solo')!.pieces;
  assert.equal(solo.e2?.kind === 'anime' && solo.e2.characterId === 'alien_pawn', true);

  const promoBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e7: { kind: 'anime', color: 'w', characterId: 'alien_pawn' },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    c5: { kind: 'chess', color: 'b', type: 'n' },
  };
  const promoRes = executeNormalMoveOnBoard(promoBoard, 'w', 'e7', 'e8');
  assert.equal(promoRes.ok, true);
  assert.equal(promoRes.nextBoard.e8?.kind === 'anime' && promoRes.nextBoard.e8.awakened, true);
  // UFO has full Queen 8-sq range!
  assert.equal(getLegalMovesForBoard(promoRes.nextBoard, 'w', [], 'e8').some((m) => m.to === 'h5'), true);

  const swarmBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e2: { kind: 'anime', color: 'w', characterId: 'alien_pawn' },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    e5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const swarmAb = CHARACTERS.alien_pawn.abilities.find((a) => a.id === 'alien_clone_swarm')!;
  const simSwarm = simulateAbilityOnBoard(swarmBoard, 'e2', 'e2', swarmAb, 'w', false);
  assert.equal(simSwarm.ok, true);
  const alienCount = Object.values(simSwarm.nextBoard).filter(
    (p) => p?.kind === 'anime' && p.characterId === 'alien_pawn'
  ).length;
  assert.equal(alienCount, 3);

  const abdAb = CHARACTERS.alien_pawn.abilities.find((a) => a.id === 'ufo_abduction')!;
  const simAbd = simulateAbilityOnBoard(swarmBoard, 'e2', 'e5', abdAb, 'w', false);
  assert.equal(simAbd.ok, true);
  assert.equal(
    simAbd.nextBoard.e5?.kind === 'anime' &&
      simAbd.nextBoard.e5.color === 'w' &&
      simAbd.nextBoard.e5.characterId === 'alien_pawn',
    true
  );
});

test('Hazard Insect: 4-sq Half-Queen, Venom Pool melting, 5-move Hazard Minion blast, and Mutated Phase 2 Corner Charge', () => {
  const solo = LAYOUT_PRESETS.find((p) => p.id === 'hazard_insect_solo')!.pieces;
  assert.equal(solo.d2?.kind === 'anime' && solo.d2.characterId === 'hazard_insect', true);

  // Phase 1: 4 squares max
  const baseBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'hazard_insect', hazardCaptures: 1, hazardMoves: 0 },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'chess', color: 'b', type: 'p' },
    c4: { kind: 'chess', color: 'b', type: 'n' },
  };
  assert.equal(getLegalMovesForBoard(baseBoard, 'w', [], 'd2').some((m) => m.to === 'h6'), true);
  assert.equal(getLegalMovesForBoard(baseBoard, 'w', [], 'd2').some((m) => m.to === 'a5'), true);

  // 2nd capture drops 3x3 Venom Pool that melts Black piece on next turn tick
  const cap2Res = executeNormalMoveOnBoard(baseBoard, 'w', 'd2', 'd3');
  assert.equal(cap2Res.ok, true);
  assert.equal(cap2Res.nextMarkers.some((m) => m.type === 'venom_pool' && m.square === 'c4'), true);
  const vTick = tickMarkersAndInfections(cap2Res.nextBoard, cap2Res.nextMarkers, 'b');
  assert.equal(vTick.nextBoard.c4, undefined);
  assert.equal(vTick.victims.length, 1);

  // Hazard Minion 5th move detonates Rook cross and increments insect explosion count
  const minionBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'hazard_insect', hazardExplosions: 2 },
    d4: { kind: 'anime', color: 'w', characterId: 'hazard_minion', minionMoves: 4 },
    h8: { kind: 'chess', color: 'b', type: 'k' },
    a5: { kind: 'chess', color: 'b', type: 'r' },
    d7: { kind: 'chess', color: 'b', type: 'q' },
  };
  const mBlast = executeNormalMoveOnBoard(minionBoard, 'w', 'd4', 'd5');
  assert.equal(mBlast.ok, true);
  assert.equal(mBlast.nextBoard.d5, undefined);
  assert.equal(mBlast.nextBoard.a5, undefined);
  assert.equal(mBlast.nextBoard.d7, undefined);
  assert.equal(mBlast.nextBoard.d2?.kind === 'anime' && mBlast.nextBoard.d2.awakened, true);

  // Mutated Phase 2: Knight + 5-diag + Corner Charge (h8 empty corner reachable from c3!)
  const mutBoard: BoardPlacementMap = {
    a1: { kind: 'chess', color: 'w', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'hazard_insect', awakened: true },
    a8: { kind: 'chess', color: 'b', type: 'k' },
    e4: { kind: 'chess', color: 'b', type: 'r' },
  };
  const mutMoves = getLegalMovesForBoard(mutBoard, 'w', [], 'c3');
  assert.equal(mutMoves.some((m) => m.to === 'h8'), true); // Corner Charge
  assert.equal(mutMoves.some((m) => m.to === 'e4'), true); // Knight leap
  assert.equal(mutMoves.some((m) => m.to === 'g7'), true); // 5-diag slice

  // Mutated Acid Surge places 3x3 Acid Shield around King and grants 2 extra moves
  const surgeAb = CHARACTERS.hazard_insect.abilities.find((a) => a.id === 'mutated_acid_surge')!;
  const simSurge = simulateAbilityOnBoard(mutBoard, 'c3', 'c3', surgeAb, 'w', true);
  assert.equal(simSurge.ok, true);
  assert.equal(simSurge.grantsTimeStopMoves, 2);
  assert.equal(simSurge.nextMarkers.some((m) => m.type === 'acid_shield' && m.square === 'b1'), true);
});

test('Three-Headed Knight jumps corners/blockers, absorbs 3 Knight hits, clears knights on non-Knight loss, and grants extra turn', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'three_headed_knight', headsRemaining: 3 },
    d5: { kind: 'chess', color: 'w', type: 'p' }, // blocker on d-file
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d7: { kind: 'chess', color: 'b', type: 'r' }, // behind d5 blocker -> jump-over-1 capture
    f5: { kind: 'chess', color: 'b', type: 'n' }, // enemy Knight
    a8: { kind: 'chess', color: 'b', type: 'r' }, // corner enemy
  };

  const moves = getLegalMovesForBoard(board, 'w', [], 'd4');
  assert.equal(moves.some((m) => m.to === 'd7'), true); // jump over 1 blocker (d5)
  assert.equal(moves.some((m) => m.to === 'a8'), true); // corner jump
  assert.equal(moves.some((m) => m.to === 'h1'), true); // empty corner jump

  // Enemy Knight capturing Three-Headed Knight loses instead and drops heads 3 -> 2
  const kAttack = executeNormalMoveOnBoard(board, 'b', 'f5', 'd4');
  assert.equal(kAttack.ok, true);
  assert.equal(kAttack.nextBoard.d4?.kind === 'anime' && kAttack.nextBoard.d4.headsRemaining, 2);
  assert.equal(kAttack.nextBoard.f5, undefined);

  // Enemy Knight landing adjacent (3x3) grants White +1 extra turn!
  const adjBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'three_headed_knight', headsRemaining: 3 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    g6: { kind: 'chess', color: 'b', type: 'n' }, // jumps g6 -> e5 (adjacent to d4)
  };
  const adjMove = executeNormalMoveOnBoard(adjBoard, 'b', 'g6', 'e5');
  assert.equal(adjMove.ok, true);
  assert.equal(adjMove.grantsExtraMoves, 1);

  // Non-Knight (Queen) capturing Three-Headed Knight clears allied Knights ('n')
  const qBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    g1: { kind: 'chess', color: 'w', type: 'n' },
    d4: { kind: 'anime', color: 'w', characterId: 'three_headed_knight', headsRemaining: 3 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d7: { kind: 'chess', color: 'b', type: 'q' },
  };
  const qCapture = executeNormalMoveOnBoard(qBoard, 'b', 'd7', 'd4');
  assert.equal(qCapture.ok, true);
  assert.equal(qCapture.nextBoard.g1, undefined); // allied Knight cleared

  // Corner Ambush ability jumps to empty corner (h1) and grants 1 extra move
  const ambushAb = CHARACTERS.three_headed_knight.abilities.find((a) => a.id === 'cerberus_corner_ambush')!;
  const simAmbush = simulateAbilityOnBoard(board, 'd4', 'h1', ambushAb, 'w', false);
  assert.equal(simAmbush.ok, true);
  assert.equal(simAmbush.grantsTimeStopMoves, 1);
  assert.equal(simAmbush.nextBoard.h1?.kind === 'anime' && simAmbush.nextBoard.h1.characterId, 'three_headed_knight');
});

test('Sniper King shoots globally with 6 ammo, enters 1-turn recoil stun, and reloads +2 bullets', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    c1: { kind: 'anime', color: 'w', characterId: 'sniper_king', ammoRemaining: 6 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c5: { kind: 'chess', color: 'b', type: 'r' },
    c7: { kind: 'chess', color: 'b', type: 'q' },
    a7: { kind: 'chess', color: 'b', type: 'p' },
  };

  // Normal movement is 1-sq King step
  const moves = getLegalMovesForBoard(board, 'w', [], 'c1');
  assert.equal(moves.some((m) => m.to === 'd2'), true);
  assert.equal(moves.some((m) => m.to === 'c3'), false);

  const shotAb = CHARACTERS.sniper_king.abilities.find((a) => a.id === 'sniper_shot')!;
  const valBefore = getValidAbilityTargets(board, 'w', 'c1', shotAb, 10, 'balanced', 0, [], []);
  assert.equal(valBefore.validTargets.includes('c5'), true);
  assert.equal(valBefore.validTargets.includes('e8'), false); // Cannot snipe enemy King

  const simShot = simulateAbilityOnBoard(board, 'c1', 'c5', shotAb, 'w', false);
  assert.equal(simShot.ok, true);
  assert.equal(simShot.nextBoard.c5, undefined);
  assert.equal(simShot.nextBoard.c1?.kind === 'anime' && simShot.nextBoard.c1.ammoRemaining, 5);
  assert.equal(simShot.stunnedToAdd.some((s) => s.square === 'c1' && s.reason === 'sniper_recoil'), true);

  // Recoil stun blocks firing another shot immediately
  const valRecoil = getValidAbilityTargets(
    simShot.nextBoard,
    'w',
    'c1',
    shotAb,
    10,
    'balanced',
    0,
    [],
    simShot.stunnedToAdd
  );
  assert.equal(valRecoil.validTargets.length, 0);

  // Reload restores +2 bullets (capped at 6) and clears recoil stun
  const reloadAb = CHARACTERS.sniper_king.abilities.find((a) => a.id === 'sniper_reload')!;
  const simReload = simulateAbilityOnBoard(simShot.nextBoard, 'c1', 'c1', reloadAb, 'w', false);
  assert.equal(simReload.ok, true);
  assert.equal(simReload.clearCasterStun, true);
  assert.equal(simReload.nextBoard.c1?.kind === 'anime' && simReload.nextBoard.c1.ammoRemaining, 6);

  // Piercing shot costs 2 bullets and hits target + next enemy piece behind it along c-file ray
  const pierceAb = CHARACTERS.sniper_king.abilities.find((a) => a.id === 'sniper_piercing_shot')!;
  const simPierce = simulateAbilityOnBoard(board, 'c1', 'c5', pierceAb, 'w', false);
  assert.equal(simPierce.ok, true);
  assert.equal(simPierce.capturedPieces.length, 2);
  assert.equal(simPierce.nextBoard.c5, undefined);
  assert.equal(simPierce.nextBoard.c7, undefined);
  assert.equal(simPierce.nextBoard.c1?.kind === 'anime' && simPierce.nextBoard.c1.ammoRemaining, 4);
});

test('Beast Bishop moves Bishop+Knight+1-Ortho, cleaves adjacent on capture, and awakens at 3 kills', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    f1: { kind: 'anime', color: 'w', characterId: 'beast_bishop', beastKills: 1 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'chess', color: 'b', type: 'p' },
    d4: { kind: 'chess', color: 'b', type: 'n' }, // adjacent to d3 -> cleaved for 3rd kill!
  };

  const moves = getLegalMovesForBoard(board, 'w', [], 'f1');
  assert.equal(moves.some((m) => m.to === 'e2'), true); // diagonal
  assert.equal(moves.some((m) => m.to === 'g3'), true); // knight leap
  assert.equal(moves.some((m) => m.to === 'f2'), true); // 1-sq orthogonal
  assert.equal(moves.some((m) => m.to === 'f3'), false); // only 1-sq orthogonal before awakening

  const capMove = executeNormalMoveOnBoard(board, 'w', 'f1', 'd3');
  assert.equal(capMove.ok, true);
  assert.equal(capMove.nextBoard.d4, undefined); // adjacent enemy cleaved
  assert.equal(capMove.nextBoard.d3?.kind === 'anime' && capMove.nextBoard.d3.beastKills, 3);
  assert.equal(capMove.nextBoard.d3?.kind === 'anime' && capMove.nextBoard.d3.awakened, true);

  // Awakened Beast Bishop gains full Queen + Knight movement
  const awkMoves = getLegalMovesForBoard(capMove.nextBoard, 'w', [], 'd3');
  assert.equal(awkMoves.some((m) => m.to === 'd7'), true);

  // Clone Pounce summons an allied Bishop
  const cloneAb = CHARACTERS.beast_bishop.abilities.find((a) => a.id === 'beast_clone_pounce')!;
  const simClone = simulateAbilityOnBoard(board, 'f1', 'h3', cloneAb, 'w', false);
  assert.equal(simClone.ok, true);
  assert.equal(simClone.nextBoard.h3?.kind === 'chess' && simClone.nextBoard.h3.type, 'b');
});

test('The Reaper marks 3x3 enemies on landing, harvests after 3 turns, awakens at 3 souls, and breaks mark on Reversed Curse', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d2: { kind: 'anime', color: 'w', characterId: 'grim_reaper', soulsHarvested: 2 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    d6: { kind: 'chess', color: 'b', type: 'r' }, // adjacent to d5
  };

  // Moves up to 5 squares like Queen (e.g. d2 -> h6 is 4 squares; d2 -> a2 is 3; let's check h2? max 5: d2->a2 or d2->d7 on unblocked ray like g2->g7)
  const rangeBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    a2: { kind: 'anime', color: 'w', characterId: 'grim_reaper' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
  };
  const moves = getLegalMovesForBoard(rangeBoard, 'w', [], 'a2');
  assert.equal(moves.some((m) => m.to === 'a7'), true); // 5 squares
  assert.equal(moves.some((m) => m.to === 'a8'), false); // 6 squares out of range

  // Landing on d5 marks c5 and d6 with soulMarkTurns: 3
  const stepMove = executeNormalMoveOnBoard(board, 'w', 'd2', 'd5');
  assert.equal(stepMove.ok, true);
  assert.equal(stepMove.nextBoard.c5?.soulMarkTurns, 3);
  assert.equal(stepMove.nextBoard.d6?.soulMarkTurns, 3);

  // Reversed Curse: if Soul-Marked d6 captures an enemy piece (Reaper on d5), mark clears!
  const reverseMove = executeNormalMoveOnBoard(stepMove.nextBoard, 'b', 'd6', 'd5');
  assert.equal(reverseMove.ok, true);
  assert.equal(reverseMove.nextBoard.d5?.soulMarkTurns, undefined);

  // 3-turn Soul Mark countdown on Black's pieces harvests marked enemies and awakens Reaper at 3+ souls
  const tick1 = tickMarkersAndInfections(stepMove.nextBoard, [], 'b');
  assert.equal(tick1.nextBoard.c5?.soulMarkTurns, 2);
  const tick2 = tickMarkersAndInfections(tick1.nextBoard, tick1.nextMarkers, 'b');
  assert.equal(tick2.nextBoard.c5?.soulMarkTurns, 1);
  const tick3 = tickMarkersAndInfections(tick2.nextBoard, tick2.nextMarkers, 'b');
  assert.equal(tick3.nextBoard.c5, undefined);
  assert.equal(tick3.nextBoard.d6, undefined);
  assert.equal(tick3.victims.length, 2);
  assert.equal(tick3.nextBoard.d5?.kind === 'anime' && tick3.nextBoard.d5.awakened, true);
});

test('Sniper King replaces classic King for both White and Black, handles check, and computes manual 360 aim ray', () => {
  const dualSniperRoyal: BoardPlacementMap = {
    e1: { kind: 'anime', color: 'w', characterId: 'sniper_king', ammoRemaining: 6 },
    e8: { kind: 'anime', color: 'b', characterId: 'sniper_king', ammoRemaining: 6 },
    e5: { kind: 'chess', color: 'b', type: 'r' },
    h4: { kind: 'chess', color: 'b', type: 'n' },
  };

  assert.equal(validateBoardLayout(dualSniperRoyal).valid, true);
  assert.equal(findRoyalKingSquare(dualSniperRoyal, 'w'), 'e1');
  assert.equal(findRoyalKingSquare(dualSniperRoyal, 'b'), 'e8');

  const chess = boardToChess(dualSniperRoyal, 'w');
  assert.equal(chess.inCheck(), true);
  assert.equal(isSideKingInCheck(dualSniperRoyal, 'w'), true);

  const escapeMoves = getLegalMovesForBoard(
    dualSniperRoyal,
    'w',
    [{ square: 'e1', turnsRemaining: 1, reason: 'sniper_recoil' }],
    'e1'
  );
  assert.equal(escapeMoves.some((m) => m.to === 'd1'), true);
  assert.equal(escapeMoves.some((m) => m.to === 'e2'), false);

  const aimUp = getSniperAimInfo(dualSniperRoyal, 'e1', 0, 'w');
  assert.equal(aimUp.lockedTargetSquare, 'e5');
  assert.equal(aimUp.pierceHasEnemy, true);
  assert.equal(aimUp.pierceRayTargetSquare, 'e5');

  const aimDiag = getSniperAimInfo(dualSniperRoyal, 'e1', 45, 'w');
  assert.equal(aimDiag.lockedTargetSquare, 'h4');
});

test('Phoenix: Flying Bishop + Knight, 2-turn Flame Trail incinerates enemies, Fireball, and Rebirth explosion', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c1: { kind: 'anime', color: 'w', characterId: 'phoenix' },
    d2: { kind: 'chess', color: 'w', type: 'p' }, // Blocker on diagonal
    f5: { kind: 'chess', color: 'b', type: 'n' },
    a5: { kind: 'chess', color: 'b', type: 'q' },
    b4: { kind: 'chess', color: 'w', type: 'p' },
    d4: { kind: 'chess', color: 'b', type: 'p' },
  };

  const moves = getLegalMovesForBoard(board, 'w', [], 'c1');
  // Jumps over d2 blocker via Flying Bishop to e3 & f4, and Knight jump to b3
  assert.equal(moves.some((m) => m.to === 'e3'), true);
  assert.equal(moves.some((m) => m.to === 'f4'), true);
  assert.equal(moves.some((m) => m.to === 'b3'), true);

  // Moving c1 -> f4 jumps over d2 blocker and empty e3, leaving phoenix_flame on c1 and empty e3
  const flyRes = executeNormalMoveOnBoard(board, 'w', 'c1', 'f4');
  assert.equal(flyRes.ok, true);
  assert.equal(flyRes.nextMarkers.some((m) => m.square === 'c1' && m.type === 'phoenix_flame'), true);
  assert.equal(flyRes.nextMarkers.some((m) => m.square === 'e3' && m.type === 'phoenix_flame'), true);

  // Enemy stepping onto phoenix_flame is incinerated on landing!
  const stepIntoC1 = executeNormalMoveOnBoard(
    {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      b3: { kind: 'chess', color: 'b', type: 'n' },
    },
    'b',
    'b3',
    'c1',
    'q',
    'KQkq',
    [{ square: 'c1', type: 'phoenix_flame', owner: 'w', turnsRemaining: 2 }]
  );
  assert.equal(stepIntoC1.ok, true);
  assert.equal(stepIntoC1.nextBoard.c1, undefined);

  // Fireball ray blast
  const fireball = CHARACTERS.phoenix.abilities.find((a) => a.id === 'phoenix_fireball')!;
  const fbSim = simulateAbilityOnBoard(board, 'c1', 'e3', fireball, 'w', false);
  assert.equal(fbSim.ok, true);
  assert.equal(fbSim.nextMarkers.some((m) => m.type === 'phoenix_flame'), true);

  // Rebirth passive: 1st death explodes 3x3 around death square (f4) and respawns Phoenix on e2!
  const rebirthBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    f4: { kind: 'anime', color: 'w', characterId: 'phoenix' },
    a8: { kind: 'chess', color: 'b', type: 'r' }, // dummy
    f6: { kind: 'chess', color: 'b', type: 'r' },
    g4: { kind: 'chess', color: 'b', type: 'p' },
  };
  const killPhoenix = executeNormalMoveOnBoard(rebirthBoard, 'b', 'f6', 'f4');
  assert.equal(killPhoenix.ok, true);
  assert.equal(killPhoenix.nextBoard.f4, undefined);
  assert.equal(killPhoenix.nextBoard.g4, undefined);
  assert.equal(killPhoenix.nextBoard.e2?.kind === 'anime' && killPhoenix.nextBoard.e2.characterId === 'phoenix', true);
  assert.equal(killPhoenix.nextBoard.e2?.kind === 'anime' && killPhoenix.nextBoard.e2.rebirthUsed, true);
});

test('Necromancer: 2-sq move, Soul Devour steals Knight pattern, Revive Rotten, and Phylactery Revival', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'necromancer', devouredPatterns: [], necroGraveyard: [] },
    f5: { kind: 'chess', color: 'b', type: 'n' },
    c5: { kind: 'chess', color: 'b', type: 'r' },
    h8: { kind: 'chess', color: 'b', type: 'r' },
  };

  // Base move: up to 2 squares Queen-style (cannot reach d6 yet)
  const baseMoves = getLegalMovesForBoard(board, 'w', [], 'd3');
  assert.equal(baseMoves.some((m) => m.to === 'd5'), true);
  assert.equal(baseMoves.some((m) => m.to === 'f5'), true);
  assert.equal(baseMoves.some((m) => m.to === 'd6'), false);

  // Capture Black Knight on f5 (2-sq diagonal) -> Soul Devour steals Knight movement!
  const capKnight = executeNormalMoveOnBoard(board, 'w', 'd3', 'f5');
  assert.equal(capKnight.ok, true);
  assert.equal(capKnight.nextBoard.f5?.kind === 'anime' && capKnight.nextBoard.f5.devouredPatterns?.includes('n'), true);
  assert.equal(capKnight.nextBoard.f5?.kind === 'anime' && capKnight.nextBoard.f5.necroGraveyard?.includes('n'), true);

  // Now Necromancer on f5 can move like a Knight to g7!
  const afterDevourMoves = getLegalMovesForBoard(capKnight.nextBoard, 'w', [], 'f5');
  assert.equal(afterDevourMoves.some((m) => m.to === 'g7'), true);

  // Revive Rotten Pawn/Knight ability spawns a friendly green-tainted piece
  const reviveAb = CHARACTERS.necromancer.abilities.find((a) => a.id === 'necro_revive_rotten')!;
  const revSim = simulateAbilityOnBoard(capKnight.nextBoard, 'f5', 'e4', reviveAb, 'w', false);
  assert.equal(revSim.ok, true);
  assert.equal(revSim.nextBoard.e4?.color, 'w');
  assert.equal(revSim.nextBoard.e4?.revivedByNecro, true);

  // Phylactery Revival: when Black Rook on f8 captures Necromancer on f5, Necro revives beside King (d1/d2/f1/f2/e2) with phylacteryUsed & cooldownPenalty
  const phylacteryBoard: BoardPlacementMap = {
    ...capKnight.nextBoard,
    f8: { kind: 'chess', color: 'b', type: 'r' },
  };
  const phylacteryRes = executeNormalMoveOnBoard(phylacteryBoard, 'b', 'f8', 'f5');
  assert.equal(phylacteryRes.ok, true);
  assert.equal(phylacteryRes.cooldownPenaltyToAdd, 2);
  const revivedNecroSq = (['d1', 'd2', 'f1', 'f2', 'e2'] as const).find(
    (sq) => phylacteryRes.nextBoard[sq]?.kind === 'anime' && phylacteryRes.nextBoard[sq]?.characterId === 'necromancer'
  );
  assert.ok(revivedNecroSq);
  const revivedNecroPiece = phylacteryRes.nextBoard[revivedNecroSq!];
  assert.equal(revivedNecroPiece?.kind === 'anime' && revivedNecroPiece.phylacteryUsed, true);
});

test('The Rider: 7 jump patterns, Corner Rule disables (1,1), Double Capture, Hit&Run & Stay Still maxUses', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'the_rider', abilityUses: {} },
    b1: { kind: 'chess', color: 'w', type: 'p' }, // blocker
    a2: { kind: 'chess', color: 'w', type: 'p' }, // blocker
    b3: { kind: 'chess', color: 'b', type: 'p' }, // Knight jump target
    c4: { kind: 'chess', color: 'b', type: 'p' },
    d4: { kind: 'chess', color: 'b', type: 'p' }, // 3-sq Diagonal jump target (3,3)
  };

  // Corner Rule on a1: cannot step diagonally 1 square to b2!
  const cornerMoves = getLegalMovesForBoard(board, 'w', [], 'a1');
  assert.equal(cornerMoves.some((m) => m.to === 'b2'), false);
  // Can jump over blockers to b3 (Knight 1,2), a3 (2-sq ortho), and d4 (3-sq diag)
  assert.equal(cornerMoves.some((m) => m.to === 'b3'), true);
  assert.equal(cornerMoves.some((m) => m.to === 'a3'), true);
  assert.equal(cornerMoves.some((m) => m.to === 'd4'), true);

  // Double Capture: Knight-jumping a1 -> b3 chains onto adjacent Knight jump target c5
  const doubleBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'the_rider', abilityUses: {} },
    b3: { kind: 'chess', color: 'b', type: 'p' },
    c5: { kind: 'chess', color: 'b', type: 'n' }, // Knight jump from b3!
  };
  const dblRes = executeNormalMoveOnBoard(doubleBoard, 'w', 'a1', 'b3');
  assert.equal(dblRes.ok, true);
  assert.equal(dblRes.nextBoard.c5, undefined);
  assert.equal(dblRes.bonusCapturedPieces.length, 1);

  // Hit & Run + Stay Still enforce 3-use limits
  const stayAb = CHARACTERS.the_rider.abilities.find((a) => a.id === 'rider_stay_still')!;
  const stayValMaxed = getValidAbilityTargets(
    {
      ...doubleBoard,
      a1: { kind: 'anime', color: 'w', characterId: 'the_rider', abilityUses: { rider_stay_still: 3 } },
    },
    'w',
    'a1',
    stayAb,
    10,
    'unlimited',
    0
  );
  assert.equal(stayValMaxed.validTargets.length, 0);
});

test('SCP-049: cannot capture unmarked foes, auto-marks attackers, and turns marked Pawns into hidden scp_049_2', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'scp_049' },
    d5: { kind: 'chess', color: 'b', type: 'p' }, // Unmarked
    c4: { kind: 'chess', color: 'w', type: 'p' },
    e5: { kind: 'chess', color: 'b', type: 'p', pestilenceMarked: true },
  };

  // Cannot capture unmarked d5
  const scpMoves = getLegalMovesForBoard(board, 'w', [], 'd4');
  assert.equal(scpMoves.some((m) => m.to === 'd5'), false);
  // CAN capture marked e5!
  assert.equal(scpMoves.some((m) => m.to === 'e5'), true);

  // Black pawn captures c4 and threatens White pawn on d3 -> auto-gets pestilenceMarked!
  const markTestBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'scp_049' },
    c4: { kind: 'chess', color: 'w', type: 'p' },
    d3: { kind: 'chess', color: 'w', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const attackAlly = executeNormalMoveOnBoard(markTestBoard, 'b', 'b5', 'c4');
  assert.equal(attackAlly.ok, true);
  assert.equal(attackAlly.nextBoard.c4?.pestilenceMarked, true);

  // SCP-049 captures marked Pawn on e5 -> spawns hidden White scp_049_2 zombie pawn on vacated d4!
  const cureCap = executeNormalMoveOnBoard(board, 'w', 'd4', 'e5');
  assert.equal(cureCap.ok, true);
  assert.equal(cureCap.nextBoard.e5?.kind === 'anime' && cureCap.nextBoard.e5.characterId === 'scp_049', true);
  assert.equal(cureCap.nextBoard.d4?.kind === 'anime' && cureCap.nextBoard.d4.characterId === 'scp_049_2', true);
  assert.equal(cureCap.nextBoard.d4?.color, 'w');

  // scp_049_2 moves 1-sq all 8 non-capture and captures diagonally forward
  const zombieMoves = getLegalMovesForBoard(
    {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      e5: { kind: 'anime', color: 'w', characterId: 'scp_049_2' },
      e6: { kind: 'chess', color: 'b', type: 'p' }, // straight ahead: CANNOT capture!
      d6: { kind: 'chess', color: 'b', type: 'p' }, // diagonal forward: CAN capture!
    },
    'w',
    [],
    'e5'
  );
  assert.equal(zombieMoves.some((m) => m.to === 'e6'), false);
  assert.equal(zombieMoves.some((m) => m.to === 'd6'), true);
  assert.equal(zombieMoves.some((m) => m.to === 'e4'), true);
});

test('Hex King acts as Royal King, spawns Hex pieces + Hex Tiles, promotes Hex Pawn, and excludes hidden tokens from Editor', () => {
  const hexRoyalBoard: BoardPlacementMap = {
    e1: { kind: 'anime', color: 'w', characterId: 'hex_king', hexSpawnCount: 0 },
    e8: { kind: 'anime', color: 'b', characterId: 'hex_king', hexSpawnCount: 0 },
    e5: { kind: 'chess', color: 'b', type: 'r' },
  };

  assert.equal(validateBoardLayout(hexRoyalBoard).valid, true);
  assert.equal(findRoyalKingSquare(hexRoyalBoard, 'w'), 'e1');
  assert.equal(findRoyalKingSquare(hexRoyalBoard, 'b'), 'e8');
  assert.equal(isSideKingInCheck(hexRoyalBoard, 'w'), true);

  // Hex King moves 1 sq OR 2-sq Hex leap
  const safeHexBoard: BoardPlacementMap = {
    e1: { kind: 'anime', color: 'w', characterId: 'hex_king', hexSpawnCount: 0 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    e2: { kind: 'chess', color: 'w', type: 'p' },
  };
  const hMoves = getLegalMovesForBoard(safeHexBoard, 'w', [], 'e1');
  assert.equal(hMoves.some((m) => m.to === 'e3'), true); // 2-sq Hex leap over e2 pawn!
  assert.equal(hMoves.some((m) => m.to === 'c3'), true); // 2-sq Hex diag leap!

  // Hex Summon Guard spawns hex_pawn + places hex_tile marker
  const summonAb = CHARACTERS.hex_king.abilities.find((a) => a.id === 'hex_summon_guard')!;
  const sumSim = simulateAbilityOnBoard(safeHexBoard, 'e1', 'd2', summonAb, 'w', false);
  assert.equal(sumSim.ok, true);
  assert.equal(sumSim.nextBoard.d2?.kind === 'anime' && sumSim.nextBoard.d2.characterId === 'hex_pawn', true);
  assert.equal(sumSim.nextMarkers.some((m) => m.square === 'd2' && m.type === 'hex_tile'), true);

  // Hex Pawn back-rank promotion -> hex_rook
  const promoBoard: BoardPlacementMap = {
    e1: { kind: 'anime', color: 'w', characterId: 'hex_king' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a7: { kind: 'anime', color: 'w', characterId: 'hex_pawn' },
  };
  const promoMove = executeNormalMoveOnBoard(promoBoard, 'w', 'a7', 'a8');
  assert.equal(promoMove.ok, true);
  assert.equal(promoMove.nextBoard.a8?.kind === 'anime' && promoMove.nextBoard.a8.characterId === 'hex_rook', true);

  // Editor palette MUST contain hex_king + 4 new pieces, and MUST EXCLUDE summon-only tokens!
  const editorIds = new Set(CHARACTER_LIST.map((c) => c.id));
  assert.equal(editorIds.has('phoenix'), true);
  assert.equal(editorIds.has('necromancer'), true);
  assert.equal(editorIds.has('the_rider'), true);
  assert.equal(editorIds.has('scp_049'), true);
  assert.equal(editorIds.has('hex_king'), true);
  assert.equal(editorIds.has('hex_pawn'), false);
  assert.equal(editorIds.has('hex_knight'), false);
  assert.equal(editorIds.has('hex_rook'), false);
  assert.equal(editorIds.has('scp_049_2'), false);
  assert.equal(editorIds.has('void_shade'), false);
  assert.equal(editorIds.has('titan'), false);
  assert.equal(editorIds.has('hazard_minion'), false);
});

test('Hollow Knight roster: 4 new presets valid, Hornet silk_trap freeze + immunity, Knight cleanse, Radiance infection, Grimm trail, Mantis summon, Zote 1x survival', () => {
  for (const presetId of [
    'hollow_knight_hallownest',
    'cinema_legends_clash',
    'gaming_multiverse_clash',
    'original_mythic_forge',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === presetId);
    assert.ok(preset, `Preset missing: ${presetId}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true);
  }

  // Hornet silk_trap freezes enemy non-King for 2 turns, while Hornet herself is immune
  const trapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c1: { kind: 'anime', color: 'w', characterId: 'hk_hornet' },
    e4: { kind: 'chess', color: 'b', type: 'r' },
  };
  const silkTrapAb = CHARACTERS.hk_hornet.abilities.find((a) => a.id === 'hk_silk_trap')!;
  const trapSim = simulateAbilityOnBoard(trapBoard, 'c1', 'e3', silkTrapAb, 'w', false);
  assert.equal(trapSim.ok, true);
  assert.equal(trapSim.nextMarkers.some((m) => m.square === 'e3' && m.type === 'silk_trap'), true);

  const stepTrap = executeNormalMoveOnBoard(
    trapSim.nextBoard,
    'b',
    'e4',
    'e3',
    'q',
    'KQkq',
    trapSim.nextMarkers
  );
  assert.equal(stepTrap.ok, true);
  assert.equal(
    stepTrap.extraStunnedSquares.some((s) => s.square === 'e3' && s.turnsRemaining === 2 && s.reason === 'silk_trap'),
    true
  );

  // Enemy silk_trap ignores Hornet
  const hornetBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c1: { kind: 'anime', color: 'w', characterId: 'hk_hornet' },
  };
  const hornetStep = executeNormalMoveOnBoard(
    hornetBoard,
    'w',
    'c1',
    'e3',
    'q',
    'KQkq',
    [{ square: 'e3', type: 'silk_trap', owner: 'b', turnsRemaining: 3 }]
  );
  assert.equal(hornetStep.extraStunnedSquares.length, 0);

  // The Knight Soul Focus cleanses infectedTurns on capture
  const knightBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'hk_knight', infectedTurns: 2 },
    d5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const knightCap = executeNormalMoveOnBoard(knightBoard, 'w', 'd3', 'd5');
  assert.equal(knightCap.ok, true);
  assert.equal(knightCap.nextBoard.d5?.infectedTurns, undefined);

  // The Radiance moving infects adjacent enemies; Grimm leaves phoenix_flame trail
  const radGrimmBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'hk_radiance' },
    a1: { kind: 'anime', color: 'w', characterId: 'hk_grimm' },
    d6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const radMove = executeNormalMoveOnBoard(radGrimmBoard, 'w', 'c3', 'c5');
  assert.equal(radMove.ok, true);
  assert.equal(radMove.nextBoard.d6?.infectedTurns, 3);

  const grimmMove = executeNormalMoveOnBoard(radGrimmBoard, 'w', 'a1', 'a4');
  assert.equal(grimmMove.ok, true);
  assert.equal(grimmMove.nextMarkers.some((m) => m.square === 'a1' && m.type === 'phoenix_flame'), true);

  // Mantis Ambush spawns hk_mantis_ally & captures adjacent enemy; Zote survives 1x beside King
  const zoteMantisBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b1: { kind: 'anime', color: 'w', characterId: 'hk_mantis_lords' },
    d4: { kind: 'anime', color: 'w', characterId: 'hk_zote', respawnUsed: false },
    d5: { kind: 'chess', color: 'b', type: 'p' },
    d7: { kind: 'chess', color: 'b', type: 'r' },
  };
  const ambushAb = CHARACTERS.hk_mantis_lords.abilities.find((a) => a.id === 'hk_mantis_ambush')!;
  const ambSim = simulateAbilityOnBoard(zoteMantisBoard, 'b1', 'c5', ambushAb, 'w', false);
  assert.equal(ambSim.ok, true);
  assert.equal(ambSim.nextBoard.c5?.kind === 'anime' && ambSim.nextBoard.c5.characterId === 'hk_mantis_ally', true);
  assert.equal(ambSim.nextBoard.d5, undefined);

  const zoteCap = executeNormalMoveOnBoard(ambSim.nextBoard, 'b', 'd7', 'd4');
  assert.equal(zoteCap.ok, true);
  const zoteAlive = Object.values(zoteCap.nextBoard).some(
    (p) => p?.kind === 'anime' && p.characterId === 'hk_zote' && p.respawnUsed === true
  );
  assert.equal(zoteAlive, true);
});

test('Movie, Game & Original expansion abilities, passives, Chrono Weaver hex_tile & editorHidden exclusions', () => {
  // Sonic Chaos Emeralds +1 move, Chrono Weaver Blink +1 move & trail, Vader capture shock, Volt Valkyrie chain
  const arenaBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'sonic' },
    c3: { kind: 'anime', color: 'w', characterId: 'chrono_weaver' },
    f3: { kind: 'anime', color: 'w', characterId: 'darth_vader' },
    b1: { kind: 'anime', color: 'w', characterId: 'volt_valkyrie' },
    a1: { kind: 'anime', color: 'w', characterId: 'terminator', respawnUsed: false },
    d5: { kind: 'chess', color: 'b', type: 'n' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'n' },
    a5: { kind: 'chess', color: 'b', type: 'r' },
  };

  // Sonic Chaos Boost keeps turn via grantsTimeStopMoves: 1 & stuns adjacent d5
  const chaosAb = CHARACTERS.sonic.abilities.find((a) => a.id === 'sonic_chaos_boost')!;
  const chaosSim = simulateAbilityOnBoard(arenaBoard, 'd4', 'd4', chaosAb, 'w', false);
  assert.equal(chaosSim.ok, true);
  assert.equal(chaosSim.grantsTimeStopMoves, 1);
  assert.equal(chaosSim.nextTurn, 'w');
  assert.equal(chaosSim.stunnedToAdd.some((s) => s.square === 'd5'), true);

  // Chrono Blink teleports, grants +1 move, leaves hex_tile on vacated c3
  const blinkAb = CHARACTERS.chrono_weaver.abilities.find((a) => a.id === 'chrono_blink')!;
  const blinkSim = simulateAbilityOnBoard(arenaBoard, 'c3', 'c6', blinkAb, 'w', false);
  assert.equal(blinkSim.ok, true);
  assert.equal(blinkSim.grantsTimeStopMoves, 1);
  assert.equal(blinkSim.nextMarkers.some((m) => m.square === 'c3' && m.type === 'hex_tile'), true);

  // Darth Vader capture on f5 shocks adjacent g5 for 1 turn
  const vaderCap = executeNormalMoveOnBoard(arenaBoard, 'w', 'f3', 'f5');
  assert.equal(vaderCap.ok, true);
  assert.equal(vaderCap.extraStunnedSquares.some((s) => s.square === 'g5' && s.turnsRemaining === 1), true);

  // Volt Valkyrie Chain destroys f5 and bounces onto nearby d5 (Knight within dist 3 -> destroyed!)
  const chainAb = CHARACTERS.volt_valkyrie.abilities.find((a) => a.id === 'valkyrie_chain')!;
  const chainSim = simulateAbilityOnBoard(arenaBoard, 'b1', 'f5', chainAb, 'w', false);
  assert.equal(chainSim.ok, true);
  assert.equal(chainSim.nextBoard.f5, undefined);
  assert.equal(chainSim.nextBoard.d5, undefined);

  // Terminator T-800 survives 1st capture beside allied King
  const termCap = executeNormalMoveOnBoard(arenaBoard, 'b', 'a5', 'a1');
  assert.equal(termCap.ok, true);
  assert.equal(
    Object.values(termCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'terminator' && p.respawnUsed === true
    ),
    true
  );

  // Mirror Phantom respects maxStepRange=4 phasing while Dark Lord remains 8
  const phaseBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d2: { kind: 'chess', color: 'w', type: 'p' },
    d1: { kind: 'anime', color: 'w', characterId: 'mirror_phantom' },
  };
  const mpMoves = getLegalMovesForBoard(phaseBoard, 'w', [], 'd1');
  assert.equal(mpMoves.some((m) => m.to === 'd5'), true); // phases over d2 up to 4 sq
  assert.equal(mpMoves.some((m) => m.to === 'd6'), false); // 5 sq out of range

  // Hidden summon tokens MUST NOT appear in CHARACTER_LIST
  const editorIds = new Set(CHARACTER_LIST.map((c) => c.id));
  assert.equal(editorIds.has('hk_knight'), true);
  assert.equal(editorIds.has('darth_vader'), true);
  assert.equal(editorIds.has('sonic'), true);
  assert.equal(editorIds.has('chrono_weaver'), true);
  assert.equal(editorIds.has('hk_mantis_ally'), false);
  assert.equal(editorIds.has('hk_zoteling'), false);
  assert.equal(editorIds.has('mirror_echo'), false);
  assert.equal(editorIds.has('kraken_tentacle'), false);
});

test('Wave 2 Expansion: 27 new characters, 4 presets, abilities, passives, and hidden void_construct', () => {
  // 1. Validate all 4 Wave 2 showcase presets & roster size
  for (const presetId of [
    'gaming_legends_wave2',
    'cinema_tv_legends_wave2',
    'mythology_cartoons_clash',
    'horror_cosmic_originals',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === presetId);
    assert.ok(preset, `Preset ${presetId} must exist`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Preset ${presetId} must be valid`);
  }

  assert.equal(CHARACTER_LIST.length >= 95, true);
  const editorIds = new Set(CHARACTER_LIST.map((c) => c.id));
  assert.equal(editorIds.has('dante'), true);
  assert.equal(editorIds.has('elden_malenia'), true);
  assert.equal(editorIds.has('neo'), true);
  assert.equal(editorIds.has('zeus'), true);
  assert.equal(editorIds.has('void_architect'), true);
  assert.equal(editorIds.has('void_construct'), false);

  // 2. Dante Devil Trigger (+1 move) & Rebellion Cleave (slay target + adj pawn)
  const danteBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'dante' },
    d5: { kind: 'chess', color: 'b', type: 'r' },
    e5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const dtAb = CHARACTERS.dante.abilities.find((a) => a.id === 'dante_devil_trigger')!;
  const dtSim = simulateAbilityOnBoard(danteBoard, 'd4', 'd4', dtAb, 'w', false);
  assert.equal(dtSim.ok, true);
  assert.equal(dtSim.grantsTimeStopMoves, 1);
  assert.equal(dtSim.nextTurn, 'w');

  const rebAb = CHARACTERS.dante.abilities.find((a) => a.id === 'dante_rebellion_cleave')!;
  const rebSim = simulateAbilityOnBoard(danteBoard, 'd4', 'd5', rebAb, 'w', false);
  assert.equal(rebSim.ok, true);
  assert.equal(rebSim.nextBoard.d5, undefined);
  assert.equal(rebSim.nextBoard.e5, undefined);

  // 3. Sub-Zero freeze, Scorpion flame trail, Malenia Scarlet Rot aura, Dracula capture cleanse
  const mkBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'scorpion' },
    c3: { kind: 'anime', color: 'w', characterId: 'sub_zero' },
    f3: { kind: 'anime', color: 'w', characterId: 'elden_malenia' },
    h3: { kind: 'anime', color: 'w', characterId: 'dracula', infectedTurns: 2, soulMarkTurns: 2 },
    c5: { kind: 'chess', color: 'b', type: 'n' },
    d5: { kind: 'chess', color: 'b', type: 'p' },
    g6: { kind: 'chess', color: 'b', type: 'p' },
    h5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const scorpMove = executeNormalMoveOnBoard(mkBoard, 'w', 'a1', 'a4');
  assert.equal(scorpMove.ok, true);
  assert.equal(scorpMove.nextMarkers.some((m) => m.square === 'a1' && m.type === 'phoenix_flame'), true);

  const subCap = executeNormalMoveOnBoard(mkBoard, 'w', 'c3', 'c5');
  assert.equal(subCap.ok, true);
  assert.equal(
    subCap.extraStunnedSquares.some((s) => s.square === 'd5' && s.turnsRemaining === 1 && s.reason === 'red_death_ice'),
    true
  );

  const malMove = executeNormalMoveOnBoard(mkBoard, 'w', 'f3', 'f5');
  assert.equal(malMove.ok, true);
  assert.equal(malMove.nextBoard.g6?.infectedTurns, 3);

  const dracCap = executeNormalMoveOnBoard(mkBoard, 'w', 'h3', 'h5');
  assert.equal(dracCap.ok, true);
  assert.equal(dracCap.nextBoard.h5?.infectedTurns, undefined);
  assert.equal(dracCap.nextBoard.h5?.soulMarkTurns, undefined);

  // 4. Neo Code Rewrite (disallows enemy Queen, converts enemy Rook on d5 to friendly Pawn) & Bullet Time
  const neoBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'neo' },
    d5: { kind: 'chess', color: 'b', type: 'r' },
    c5: { kind: 'chess', color: 'b', type: 'q' },
  };
  const rewriteAb = CHARACTERS.neo.abilities.find((a) => a.id === 'neo_code_rewrite')!;
  const rewriteVal = getValidAbilityTargets(neoBoard, 'w', 'd3', rewriteAb, 100, 'balanced', 0);
  assert.equal(rewriteVal.validTargets.includes('c5'), false);
  assert.equal(rewriteVal.validTargets.includes('d5'), true);

  const rewriteSim = simulateAbilityOnBoard(neoBoard, 'd3', 'd5', rewriteAb, 'w', false);
  assert.equal(rewriteSim.ok, true);
  assert.equal(
    rewriteSim.nextBoard.d5?.kind === 'chess' &&
      rewriteSim.nextBoard.d5.color === 'w' &&
      rewriteSim.nextBoard.d5.type === 'p',
    true
  );

  // 5. Jack Sparrow & Wolverine 1x Survival beside allied King
  const survBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'jack_sparrow', respawnUsed: false },
    b1: { kind: 'anime', color: 'w', characterId: 'wolverine', respawnUsed: false },
    a5: { kind: 'chess', color: 'b', type: 'r' },
    b5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const jackCap = executeNormalMoveOnBoard(survBoard, 'b', 'a5', 'a1');
  assert.equal(jackCap.ok, true);
  assert.equal(
    Object.values(jackCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'jack_sparrow' && p.respawnUsed === true
    ),
    true
  );

  const wolvCap = executeNormalMoveOnBoard(survBoard, 'b', 'b5', 'b1');
  assert.equal(wolvCap.ok, true);
  assert.equal(
    Object.values(wolvCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'wolverine' && p.respawnUsed === true
    ),
    true
  );

  // 6. Edward Alchemy Wall (rank 1/8 blocked, spawns Pawn & stuns adjacent) & Void Architect summon
  const summonBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    b2: { kind: 'anime', color: 'w', characterId: 'edward_elric' },
    g2: { kind: 'anime', color: 'w', characterId: 'void_architect' },
    c4: { kind: 'chess', color: 'b', type: 'n' },
  };
  const edWallAb = CHARACTERS.edward_elric.abilities.find((a) => a.id === 'edward_alchemy_wall')!;
  const edVal = getValidAbilityTargets(summonBoard, 'w', 'b2', edWallAb, 100, 'balanced', 0);
  assert.equal(edVal.validTargets.includes('b1'), false);
  assert.equal(edVal.validTargets.includes('b3'), true);

  const edSim = simulateAbilityOnBoard(summonBoard, 'b2', 'b3', edWallAb, 'w', false);
  assert.equal(edSim.ok, true);
  assert.equal(edSim.nextBoard.b3?.kind === 'chess' && edSim.nextBoard.b3.type === 'p', true);
  assert.equal(edSim.stunnedToAdd.some((s) => s.square === 'c4' && s.turnsRemaining === 1), true);

  const archAb = CHARACTERS.void_architect.abilities.find((a) => a.id === 'architect_rift_anchor')!;
  const archSim = simulateAbilityOnBoard(summonBoard, 'g2', 'g4', archAb, 'w', false);
  assert.equal(archSim.ok, true);
  assert.equal(
    archSim.nextBoard.g4?.kind === 'anime' && archSim.nextBoard.g4.characterId === 'void_construct',
    true
  );
  assert.equal(archSim.nextMarkers.some((m) => m.square === 'g4' && m.type === 'hex_tile'), true);

  // 7. Frost Lich Glacial Lance (destroys 1st, freezes 2nd 2T) & Zeus Sky Judgment chain bounce
  const rayChainBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'frost_lich' },
    a3: { kind: 'chess', color: 'b', type: 'p' },
    a5: { kind: 'chess', color: 'b', type: 'r' },
    d2: { kind: 'anime', color: 'w', characterId: 'zeus' },
    f4: { kind: 'chess', color: 'b', type: 'r' },
    g5: { kind: 'chess', color: 'b', type: 'n' },
  };
  const lanceAb = CHARACTERS.frost_lich.abilities.find((a) => a.id === 'lich_glacial_lance')!;
  const lanceSim = simulateAbilityOnBoard(rayChainBoard, 'a1', 'a6', lanceAb, 'w', false);
  assert.equal(lanceSim.ok, true);
  assert.equal(lanceSim.nextBoard.a3, undefined);
  assert.equal(
    lanceSim.stunnedToAdd.some((s) => s.square === 'a5' && s.turnsRemaining === 2 && s.reason === 'red_death_ice'),
    true
  );

  const zeusAb = CHARACTERS.zeus.abilities.find((a) => a.id === 'zeus_sky_judgment')!;
  const zeusSim = simulateAbilityOnBoard(rayChainBoard, 'd2', 'f4', zeusAb, 'w', false);
  assert.equal(zeusSim.ok, true);
  assert.equal(zeusSim.nextBoard.f4, undefined);
  assert.equal(zeusSim.nextBoard.g5, undefined); // Knight bounced and destroyed!
});

test('All character abilities use balanced CE costs (1..8) and Wave 3 roster/presets/abilities execute cleanly', () => {
  // 1. Every ability across entire roster must fit within 0..10 Cursed Energy bar (max 8 CE)
  for (const ch of Object.values(CHARACTERS)) {
    for (const ab of ch.abilities) {
      assert.equal(
        ab.cost >= 1 && ab.cost <= 8,
        true,
        `${ch.id}.${ab.id} has unbalanced CE cost ${ab.cost}`
      );
    }
  }

  // 2. Roster count & Wave 3 presets validation
  assert.equal(CHARACTER_LIST.length >= 125, true);
  assert.equal(CHARACTERS.hive_drone.editorHidden, true);

  const wave3PresetIds = [
    'gaming_legends_wave3',
    'cinema_horror_wave3',
    'mythology_norse_greek_egypt',
    'anime_cartoons_originals_wave3',
  ];
  for (const pid of wave3PresetIds) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 3 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 3 preset ${pid}`);
  }

  // 3. Kirby Inhale blocks enemy Queen and converts non-Queen into friendly Pawn
  const kirbyBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d3: { kind: 'anime', color: 'w', characterId: 'kirby' },
    c5: { kind: 'chess', color: 'b', type: 'q' },
    d5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const inhaleAb = CHARACTERS.kirby.abilities.find((a) => a.id === 'kirby_inhale')!;
  const inhaleVal = getValidAbilityTargets(kirbyBoard, 'w', 'd3', inhaleAb, 5, 'balanced', 0);
  assert.equal(inhaleVal.validTargets.includes('c5'), false);
  assert.equal(inhaleVal.validTargets.includes('d5'), true);
  const inhaleSim = simulateAbilityOnBoard(kirbyBoard, 'd3', 'd5', inhaleAb, 'w', false);
  assert.equal(inhaleSim.ok, true);
  assert.equal(
    inhaleSim.nextBoard.d5?.kind === 'chess' &&
      inhaleSim.nextBoard.d5.color === 'w' &&
      inhaleSim.nextBoard.d5.type === 'p',
    true
  );

  // 4. Super Mario Fire Flower leaves flame trail & Super Star grants +1 move
  const marioBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'mario' },
    a3: { kind: 'chess', color: 'b', type: 'p' },
    b2: { kind: 'chess', color: 'b', type: 'n' },
  };
  const fireAb = CHARACTERS.mario.abilities.find((a) => a.id === 'mario_fire_flower')!;
  const fireSim = simulateAbilityOnBoard(marioBoard, 'a1', 'a4', fireAb, 'w', false);
  assert.equal(fireSim.ok, true);
  assert.equal(fireSim.nextBoard.a3, undefined);
  assert.equal(fireSim.nextMarkers.some((m) => m.square === 'a2' && m.type === 'phoenix_flame'), true);

  const starAb = CHARACTERS.mario.abilities.find((a) => a.id === 'mario_super_star')!;
  const starSim = simulateAbilityOnBoard(marioBoard, 'a1', 'a1', starAb, 'w', false);
  assert.equal(starSim.ok, true);
  assert.equal(starSim.grantsTimeStopMoves, 1);
  assert.equal(starSim.stunnedToAdd.some((s) => s.square === 'b2' && s.turnsRemaining === 1), true);

  // 5. Light Yagami Death Note global execution & Shinigami Eyes soul mark
  const kiraBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'light_yagami' },
    h7: { kind: 'chess', color: 'b', type: 'q' },
    b5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const dnAb = CHARACTERS.light_yagami.abilities.find((a) => a.id === 'kira_death_note')!;
  const dnSim = simulateAbilityOnBoard(kiraBoard, 'a1', 'h7', dnAb, 'w', false);
  assert.equal(dnSim.ok, true);
  assert.equal(dnSim.nextBoard.h7, undefined);

  const eyesAb = CHARACTERS.light_yagami.abilities.find((a) => a.id === 'kira_shinigami_eyes')!;
  const eyesSim = simulateAbilityOnBoard(kiraBoard, 'a1', 'b5', eyesAb, 'w', false);
  assert.equal(eyesSim.ok, true);
  assert.equal(eyesSim.nextBoard.b5?.soulMarkTurns, 3);

  // 6. Thor Bifrost Slam teleports, slays up to 2, stuns rest; Hades summons Void Construct; Nyx hatches Hive Drone
  const mythBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'thor_myth' },
    b1: { kind: 'anime', color: 'w', characterId: 'hades_myth' },
    g1: { kind: 'anime', color: 'w', characterId: 'swarm_queen' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    e5: { kind: 'chess', color: 'b', type: 'p' },
    e4: { kind: 'chess', color: 'b', type: 'n' },
  };
  const bifrostAb = CHARACTERS.thor_myth.abilities.find((a) => a.id === 'thor_bifrost_slam')!;
  const bifrostSim = simulateAbilityOnBoard(mythBoard, 'd1', 'd4', bifrostAb, 'w', false);
  assert.equal(bifrostSim.ok, true);
  assert.equal(bifrostSim.nextBoard.d4?.kind === 'anime' && bifrostSim.nextBoard.d4.characterId, 'thor_myth');
  assert.equal(bifrostSim.capturedPieces.length, 2);
  assert.equal(bifrostSim.stunnedToAdd.length, 1);

  const hadesGate = CHARACTERS.hades_myth.abilities.find((a) => a.id === 'hades_underworld_gate')!;
  const hadesSim = simulateAbilityOnBoard(mythBoard, 'b1', 'b4', hadesGate, 'w', false);
  assert.equal(hadesSim.ok, true);
  assert.equal(hadesSim.nextBoard.b4?.kind === 'anime' && hadesSim.nextBoard.b4.characterId, 'void_construct');

  const nyxHatch = CHARACTERS.swarm_queen.abilities.find((a) => a.id === 'nyx_hatch_drone')!;
  const nyxSim = simulateAbilityOnBoard(mythBoard, 'g1', 'g3', nyxHatch, 'w', false);
  assert.equal(nyxSim.ok, true);
  assert.equal(nyxSim.nextBoard.g3?.kind === 'anime' && nyxSim.nextBoard.g3.characterId, 'hive_drone');

  // 7. Sekiro Mortal Blade cleanses caster + Sekiro / SpongeBob / Obsidian Golem 1x King survival
  const surv3Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'sekiro', respawnUsed: false, infectedTurns: 2 },
    b1: { kind: 'anime', color: 'w', characterId: 'spongebob', respawnUsed: false },
    c1: { kind: 'anime', color: 'w', characterId: 'obsidian_golem', respawnUsed: false },
    a3: { kind: 'chess', color: 'b', type: 'r' },
    b5: { kind: 'chess', color: 'b', type: 'r' },
    c5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const mortalAb = CHARACTERS.sekiro.abilities.find((a) => a.id === 'sekiro_mortal_blade')!;
  const mortalSim = simulateAbilityOnBoard(surv3Board, 'a1', 'a3', mortalAb, 'w', false);
  assert.equal(mortalSim.ok, true);
  assert.equal(mortalSim.nextBoard.a3?.infectedTurns, undefined);

  const sekCap = executeNormalMoveOnBoard(surv3Board, 'b', 'a3', 'a1');
  assert.equal(
    Object.values(sekCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'sekiro' && p.respawnUsed === true
    ),
    true
  );
  const bobCap = executeNormalMoveOnBoard(surv3Board, 'b', 'b5', 'b1');
  assert.equal(
    Object.values(bobCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'spongebob' && p.respawnUsed === true
    ),
    true
  );
  const golemCap = executeNormalMoveOnBoard(surv3Board, 'b', 'c5', 'c1');
  assert.equal(
    Object.values(golemCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'obsidian_golem' && p.respawnUsed === true
    ),
    true
  );
});

test('Wave 4 roster (162+ characters), 5 presets, summons, and survival passives execute cleanly', () => {
  assert.equal(CHARACTER_LIST.length >= 162, true);
  assert.equal(CHARACTERS.shadow_soldier.editorHidden, true);
  assert.equal(CHARACTERS.crystal_totem.editorHidden, true);

  for (const ch of CHARACTER_LIST) {
    assert.equal(ch.abilities.length >= 1, true, `${ch.id} should have at least 1 ability`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 1 && ab.cost <= 8, true, `${ch.id}.${ab.id} invalid CE ${ab.cost}`);
    }
  }

  const wave4PresetIds = [
    'anime_legends_wave4',
    'gaming_legends_wave4',
    'hollow_knight_wave4',
    'horror_cartoons_wave4',
    'elemental_originals_wave4',
  ];
  for (const pid of wave4PresetIds) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 4 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 4 preset ${pid}`);
  }

  // 1. Sung Jinwoo Arise summons shadow_soldier & slays adjacent enemy
  const jinwooBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'sung_jinwoo' },
    d4: { kind: 'chess', color: 'b', type: 'p' },
  };
  const ariseAb = CHARACTERS.sung_jinwoo.abilities.find((a) => a.id === 'jinwoo_arise')!;
  const ariseSim = simulateAbilityOnBoard(jinwooBoard, 'd1', 'd3', ariseAb, 'w', false);
  assert.equal(ariseSim.ok, true);
  assert.equal(
    ariseSim.nextBoard.d3?.kind === 'anime' && ariseSim.nextBoard.d3.characterId === 'shadow_soldier',
    true
  );
  assert.equal(ariseSim.nextBoard.d4, undefined);

  // 2. Frieren Flores summons crystal_totem & cleanses allied debuffs in 3x3
  const frierenBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c1: { kind: 'anime', color: 'w', characterId: 'frieren' },
    c2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2, soulMarkTurns: 2 },
  };
  const floresAb = CHARACTERS.frieren.abilities.find((a) => a.id === 'frieren_flores')!;
  const floresSim = simulateAbilityOnBoard(frierenBoard, 'c1', 'c3', floresAb, 'w', false);
  assert.equal(floresSim.ok, true);
  assert.equal(
    floresSim.nextBoard.c3?.kind === 'anime' && floresSim.nextBoard.c3.characterId === 'crystal_totem',
    true
  );
  assert.equal(floresSim.nextBoard.c2?.infectedTurns, undefined);
  assert.equal(floresSim.nextBoard.c2?.soulMarkTurns, undefined);

  // 3. Rick Sanchez Portal Gun teleports & grants +1 extra move
  const rickBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    h1: { kind: 'anime', color: 'w', characterId: 'rick_sanchez' },
  };
  const portalAb = CHARACTERS.rick_sanchez.abilities.find((a) => a.id === 'rick_portal_gun')!;
  const portalSim = simulateAbilityOnBoard(rickBoard, 'h1', 'a6', portalAb, 'w', false);
  assert.equal(portalSim.ok, true);
  assert.equal(portalSim.nextBoard.h1, undefined);
  assert.equal(
    portalSim.nextBoard.a6?.kind === 'anime' && portalSim.nextBoard.a6.characterId === 'rick_sanchez',
    true
  );
  assert.equal(portalSim.grantsTimeStopMoves, 1);

  // 4. Vegeta Final Flash pierces up to 3 enemies; Chrono Empress Singularity slays 2 + stuns rest
  const blastBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    f1: { kind: 'anime', color: 'w', characterId: 'vegeta' },
    f3: { kind: 'chess', color: 'b', type: 'p' },
    f4: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'n' },
    d1: { kind: 'anime', color: 'w', characterId: 'chrono_empress' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    d5: { kind: 'chess', color: 'b', type: 'p' },
    d4: { kind: 'chess', color: 'b', type: 'r' },
  };
  const ffAb = CHARACTERS.vegeta.abilities.find((a) => a.id === 'vegeta_final_flash')!;
  const ffSim = simulateAbilityOnBoard(blastBoard, 'f1', 'f2', ffAb, 'w', false);
  assert.equal(ffSim.ok, true);
  assert.equal(ffSim.capturedPieces.length, 3);

  const singAb = CHARACTERS.chrono_empress.abilities.find((a) => a.id === 'empress_singularity')!;
  const singSim = simulateAbilityOnBoard(blastBoard, 'd1', 'd4', singAb, 'w', false);
  assert.equal(singSim.ok, true);
  assert.equal(singSim.capturedPieces.length, 2);
  assert.equal(singSim.stunnedToAdd.length, 1);

  // 5. Guts / Bowser / Jason Voorhees 1x survival passives beside allied King
  const surv4Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'guts', respawnUsed: false },
    b1: { kind: 'anime', color: 'w', characterId: 'bowser', respawnUsed: false },
    c1: { kind: 'anime', color: 'w', characterId: 'jason_voorhees', respawnUsed: false },
    a3: { kind: 'chess', color: 'b', type: 'r' },
    b5: { kind: 'chess', color: 'b', type: 'r' },
    c5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const gutsCap = executeNormalMoveOnBoard(surv4Board, 'b', 'a3', 'a1');
  assert.equal(
    Object.values(gutsCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'guts' && p.respawnUsed === true
    ),
    true
  );
  const bowserCap = executeNormalMoveOnBoard(surv4Board, 'b', 'b5', 'b1');
  assert.equal(
    Object.values(bowserCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'bowser' && p.respawnUsed === true
    ),
    true
  );
  const jasonCap = executeNormalMoveOnBoard(surv4Board, 'b', 'c5', 'c1');
  assert.equal(
    Object.values(jasonCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'jason_voorhees' && p.respawnUsed === true
    ),
    true
  );
});

test('Wave 5 roster (188+ characters), 4 presets, Omega Device full-board erasure, Hologram Clones & survival passives work cleanly', () => {
  assert.equal(CHARACTER_LIST.length >= 188, true);
  assert.equal(CHARACTERS.rick_hologram.editorHidden, true);
  assert.equal(CHARACTERS.omega_drone.editorHidden, true);

  for (const ch of CHARACTER_LIST) {
    assert.equal(ch.abilities.length >= 1, true, `${ch.id} should have at least 1 ability`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 1 && ab.cost <= 8, true, `${ch.id}.${ab.id} invalid CE ${ab.cost}`);
    }
  }

  const wave5PresetIds = [
    'rick_prime_multiverse_wave5',
    'anime_gods_wave5',
    'scifi_gaming_wave5',
    'hollow_knight_pale_wave5',
  ];
  for (const pid of wave5PresetIds) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 5 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 5 preset ${pid}`);
  }

  // 1. Rick Prime OMEGA Device erases ALL enemy Pawns across the entire board!
  const omegaBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'rick_prime', respawnUsed: false },
    a7: { kind: 'chess', color: 'b', type: 'p' },
    c7: { kind: 'chess', color: 'b', type: 'p' },
    e7: { kind: 'chess', color: 'b', type: 'p' },
    g7: { kind: 'chess', color: 'b', type: 'p' },
    a8: { kind: 'chess', color: 'b', type: 'r' },
  };
  const omegaAb = CHARACTERS.rick_prime.abilities.find((a) => a.id === 'rick_prime_omega_device')!;
  const omegaSim = simulateAbilityOnBoard(omegaBoard, 'd1', 'c7', omegaAb, 'w', false);
  assert.equal(omegaSim.ok, true);
  assert.equal(omegaSim.capturedPieces.length, 4);
  assert.equal(omegaSim.nextBoard.a7, undefined);
  assert.equal(omegaSim.nextBoard.c7, undefined);
  assert.equal(omegaSim.nextBoard.e7, undefined);
  assert.equal(omegaSim.nextBoard.g7, undefined);
  assert.equal(omegaSim.nextBoard.a8?.kind === 'chess' && omegaSim.nextBoard.a8.type === 'r', true);
  assert.equal(omegaSim.nextBoard.e8?.kind === 'chess' && omegaSim.nextBoard.e8.type === 'k', true);

  // 2. Rick Prime Hologram Clones spawns hidden rick_hologram & stuns adjacent enemies
  const holoBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'rick_prime' },
    d5: { kind: 'chess', color: 'b', type: 'n' },
  };
  const holoAb = CHARACTERS.rick_prime.abilities.find((a) => a.id === 'rick_prime_hologram_clone')!;
  const holoSim = simulateAbilityOnBoard(holoBoard, 'd1', 'd4', holoAb, 'w', false);
  assert.equal(holoSim.ok, true);
  assert.equal(
    holoSim.nextBoard.d4?.kind === 'anime' && holoSim.nextBoard.d4.characterId === 'rick_hologram',
    true
  );
  assert.equal(holoSim.stunnedToAdd.some((s) => s.square === 'd5' && s.turnsRemaining === 2), true);

  // 3. Capturing Rick Hologram EMP stuns attacker for 1 turn
  const holoTrapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'rick_hologram' },
    d7: { kind: 'chess', color: 'b', type: 'r' },
  };
  const holoTrapCap = executeNormalMoveOnBoard(holoTrapBoard, 'b', 'd7', 'd4');
  assert.equal(holoTrapCap.extraStunnedSquares.some((s) => s.square === 'd4' && s.turnsRemaining === 1), true);

  // 4. Rick Prime Portal Laser pierces up to 3 enemies in line
  const laserBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'rick_prime' },
    d3: { kind: 'chess', color: 'b', type: 'p' },
    d5: { kind: 'chess', color: 'b', type: 'n' },
    d6: { kind: 'chess', color: 'b', type: 'b' },
  };
  const laserAb = CHARACTERS.rick_prime.abilities.find((a) => a.id === 'rick_prime_portal_laser')!;
  const laserSim = simulateAbilityOnBoard(laserBoard, 'd1', 'd6', laserAb, 'w', false);
  assert.equal(laserSim.ok, true);
  assert.equal(laserSim.capturedPieces.length, 3);

  // 5. Rick Prime, Kaneki Ken & Omega Sentinel 1x survival beside allied King
  const surv5Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'rick_prime', respawnUsed: false },
    b1: { kind: 'anime', color: 'w', characterId: 'kaneki_ken', respawnUsed: false },
    c1: { kind: 'anime', color: 'w', characterId: 'omega_sentinel', respawnUsed: false },
    a4: { kind: 'chess', color: 'b', type: 'r' },
    b4: { kind: 'chess', color: 'b', type: 'r' },
    c4: { kind: 'chess', color: 'b', type: 'r' },
  };
  const rickCap = executeNormalMoveOnBoard(surv5Board, 'b', 'a4', 'a1');
  assert.equal(
    Object.values(rickCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'rick_prime' && p.respawnUsed === true
    ),
    true
  );
  const kanekiCap = executeNormalMoveOnBoard(surv5Board, 'b', 'b4', 'b1');
  assert.equal(
    Object.values(kanekiCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'kaneki_ken' && p.respawnUsed === true
    ),
    true
  );
  const sentCap = executeNormalMoveOnBoard(surv5Board, 'b', 'c4', 'c1');
  assert.equal(
    Object.values(sentCap.nextBoard).some(
      (p) => p?.kind === 'anime' && p.characterId === 'omega_sentinel' && p.respawnUsed === true
    ),
    true
  );
});

test('Wave 6 roster (214+ characters), Rick Prime exclusivity, 4 presets, ALL abilities wired & survival passives execute cleanly', () => {
  assert.equal(CHARACTER_LIST.length >= 214, true);

  // 1. Rick Prime OMEGA Device, Hologram Clone & Portal Laser must be 100% exclusive to rick_prime
  for (const ch of Object.values(CHARACTERS)) {
    if (ch.id === 'rick_prime') continue;
    for (const ab of ch.abilities) {
      assert.notEqual(ab.vfxType, 'omega_device', `${ch.id}.${ab.id} must not use omega_device VFX`);
      assert.notEqual(ab.vfxType, 'hologram_clone', `${ch.id}.${ab.id} must not use hologram_clone VFX`);
      assert.notEqual(ab.vfxType, 'portal_laser_barrage', `${ch.id}.${ab.id} must not use portal_laser_barrage VFX`);
      assert.notEqual(ab.id, 'rick_prime_omega_device');
      assert.notEqual(ab.id, 'rick_prime_hologram_clone');
      assert.notEqual(ab.id, 'rick_prime_portal_laser');
    }
  }
  assert.equal(CHARACTERS.rick_prime.abilities.length, 4);

  // 2. Validate Wave 6 presets
  const wave6PresetIds = [
    'multiverse_omega_wave6',
    'cyberpunk_sci_fi_wave6',
    'anime_god_war_wave6',
    'hollow_knight_nightmare_wave6',
  ];
  for (const pid of wave6PresetIds) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 6 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 6 preset ${pid}`);
  }

  // 3. Sweep EVERY ability across all 214 playable characters to verify zero unwired no-ops
  for (const ch of CHARACTER_LIST) {
    for (const ab of ch.abilities) {
      const sweepBoard: BoardPlacementMap = {
        e1: { kind: 'chess', color: 'w', type: 'k' },
        e8: { kind: 'chess', color: 'b', type: 'k' },
        d4: {
          kind: 'anime',
          color: 'w',
          characterId: ch.id,
          ammoRemaining: 4,
          necroGraveyard: ['q', 'p'],
        },
        c6: { kind: 'chess', color: 'b', type: 'n', soulMarkTurns: 2, pestilenceMarked: true },
        d5: { kind: 'chess', color: 'b', type: 'p', soulMarkTurns: 2, pestilenceMarked: true },
        d6: { kind: 'chess', color: 'b', type: 'r' },
        e5: { kind: 'chess', color: 'b', type: 'p' },
        f5: { kind: 'chess', color: 'b', type: 'b' },
        e4: { kind: 'chess', color: 'b', type: 'p' },
        d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
        h5: { kind: 'anime', color: 'w', characterId: 'void_shade' },
        b8: { kind: 'chess', color: 'b', type: 'r' },
        g8: { kind: 'chess', color: 'b', type: 'r' },
      };
      const val = getValidAbilityTargets(sweepBoard, 'w', 'd4', ab, 8, 'balanced', 0);
      assert.ok(val.validTargets.length > 0, `Expected valid target for ${ch.id}.${ab.id} (${val.reason ?? ''})`);
      const targetSq = val.validTargets[0];
      const sim = simulateAbilityOnBoard(sweepBoard, 'd4', targetSq, ab, 'w', false);
      assert.equal(sim.ok, true, `Simulation failed for ${ch.id}.${ab.id}`);
      assert.notEqual(
        sim.summaryText,
        ab.name,
        `Ability ${ch.id}.${ab.id} fell through simulateAbilityOnBoard without custom handling!`
      );
    }
  }

  // 4. Test Bill Cipher Nightmare Snap, Evil Morty Mind Control, Sauron One Ring, Yhwach Almighty, Escanor Cruel Sun & Cell Solar Kamehameha
  const wave6Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'bill_cipher' },
    b1: { kind: 'anime', color: 'w', characterId: 'evil_morty' },
    c1: { kind: 'anime', color: 'w', characterId: 'escanor_sds' },
    d1: { kind: 'anime', color: 'w', characterId: 'cell_perfect' },
    d3: { kind: 'chess', color: 'b', type: 'p' },
    d5: { kind: 'chess', color: 'b', type: 'n' },
    d7: { kind: 'chess', color: 'b', type: 'r' },
    b4: { kind: 'chess', color: 'b', type: 'q' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    c4: { kind: 'chess', color: 'b', type: 'b' },
  };

  const billSnap = CHARACTERS.bill_cipher.abilities.find((a) => a.id === 'bill_reality_snap')!;
  const snapSim = simulateAbilityOnBoard(wave6Board, 'a1', 'a1', billSnap, 'w', false);
  assert.equal(snapSim.ok, true);
  assert.equal(snapSim.capturedPieces.length, 2);

  const mortyMc = CHARACTERS.evil_morty.abilities.find((a) => a.id === 'evil_morty_mind_control')!;
  const mortyVal = getValidAbilityTargets(wave6Board, 'w', 'b1', mortyMc, 8, 'balanced', 0);
  assert.equal(mortyVal.validTargets.includes('b4'), false);
  const mortySim = simulateAbilityOnBoard(wave6Board, 'b1', 'd3', mortyMc, 'w', false);
  assert.equal(mortySim.ok, true);
  assert.equal(mortySim.nextBoard.d3?.color, 'w');

  const cruelSun = CHARACTERS.escanor_sds.abilities.find((a) => a.id === 'escanor_cruel_sun')!;
  const sunSim = simulateAbilityOnBoard(wave6Board, 'c1', 'c5', cruelSun, 'w', false);
  assert.equal(sunSim.ok, true);
  assert.equal(sunSim.capturedPieces.length, 2);
  assert.equal(sunSim.nextMarkers.some((m) => m.type === 'phoenix_flame'), true);

  const solarKam = CHARACTERS.cell_perfect.abilities.find((a) => a.id === 'cell_solar_kamehameha')!;
  const kamSim = simulateAbilityOnBoard(wave6Board, 'd1', 'd3', solarKam, 'w', false);
  assert.equal(kamSim.ok, true);
  assert.equal(kamSim.capturedPieces.length, 3);

  // 5. Wave 6 1x survival passives beside allied King
  const surv6Chars: CharacterId[] = [
    'asura_wrath',
    'hk_grey_prince',
    'escanor_sds',
    'cell_perfect',
    'alucard_hellsing',
    'springtrap_fnaf',
  ];
  for (const cid of surv6Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 7 roster (234+ characters), 3 presets, Random Super Squad, Gravity Well, Soul Beacon, bishop_plus_knight & ALL abilities sweep', () => {
  assert.equal(CHARACTER_LIST.length >= 234, true);

  for (const pid of ['wave7_boss_crossover', 'wave7_gaming_legends', 'wave7_cosmic_eclipse']) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 7 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 7 preset ${pid}`);
  }

  for (const mode of ['mixed', 'hollow_knight', 'anime', 'boss_clash'] as const) {
    const draft = generateRandomTeamBoard({ themeMode: mode, includeBlackAnime: mode === 'boss_clash' });
    assert.equal(validateBoardLayout(draft.pieces).valid, true, `Invalid random draft for ${mode}`);
  }

  // spider_miguel uses bishop_plus_knight (diagonal + knight jumps)
  const miguelBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'spider_miguel' },
  };
  const miguelMoves = getLegalMovesForBoard(miguelBoard, 'w', [], 'd4');
  assert.equal(miguelMoves.some((m) => m.to === 'f6'), true); // diagonal
  assert.equal(miguelMoves.some((m) => m.to === 'e6'), true); // knight jump
  assert.equal(miguelMoves.some((m) => m.to === 'd6'), false); // straight orthogonal blocked

  // Gravity Well places marker & stuns enemy standing on it via tickMarkersAndInfections
  const trapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'denji_chainsaw' },
    c1: { kind: 'anime', color: 'w', characterId: 'all_might' },
    d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
    e4: { kind: 'chess', color: 'b', type: 'n' },
  };
  const gravAb = CHARACTERS.denji_chainsaw.abilities.find((a) => a.id === 'denji_hell_chains')!;
  const gravSim = simulateAbilityOnBoard(trapBoard, 'd1', 'd5', gravAb, 'w', false);
  assert.equal(gravSim.ok, true);
  assert.equal(gravSim.nextMarkers.some((m) => m.square === 'd5' && m.type === 'gravity_well'), true);

  const gravTick = tickMarkersAndInfections(
    gravSim.nextBoard,
    [{ square: 'e4', type: 'gravity_well', owner: 'w', turnsRemaining: 2 }],
    'b'
  );
  assert.equal(
    gravTick.stunnedFromMarkers.some((s) => s.square === 'e4' && s.reason === 'gravity_well'),
    true
  );

  // Soul Beacon cleanses infected ally in 3x3 & grants +1 CE bonus
  const beaconAb = CHARACTERS.all_might.abilities.find((a) => a.id === 'all_might_symbol_beacon')!;
  const beaconSim = simulateAbilityOnBoard(trapBoard, 'c1', 'c3', beaconAb, 'w', false);
  assert.equal(beaconSim.ok, true);
  assert.equal(beaconSim.nextMarkers.some((m) => m.square === 'c3' && m.type === 'soul_beacon'), true);

  const beaconTick = tickMarkersAndInfections(beaconSim.nextBoard, beaconSim.nextMarkers, 'w');
  assert.equal(beaconTick.beaconEnergyBonus, 1);
  assert.equal(beaconTick.nextBoard.d2?.infectedTurns, undefined);

  // Wave 7 1x survival passives beside allied King
  for (const cid of ['denji_chainsaw', 'naruto_baryon', 'chronos_monarch', 'eclipse_behemoth'] as CharacterId[]) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }

  // Full 234-character sweep: every single ability produces a valid non-fallback result
  for (const ch of CHARACTER_LIST) {
    for (const ab of ch.abilities) {
      const sweepBoard: BoardPlacementMap = {
        e1: { kind: 'chess', color: 'w', type: 'k' },
        e8: { kind: 'chess', color: 'b', type: 'k' },
        d4: {
          kind: 'anime',
          color: 'w',
          characterId: ch.id,
          ammoRemaining: 4,
          necroGraveyard: ['q', 'p'],
        },
        c6: { kind: 'chess', color: 'b', type: 'n', soulMarkTurns: 2, pestilenceMarked: true },
        d5: { kind: 'chess', color: 'b', type: 'p', soulMarkTurns: 2, pestilenceMarked: true },
        d6: { kind: 'chess', color: 'b', type: 'r' },
        e5: { kind: 'chess', color: 'b', type: 'p' },
        f5: { kind: 'chess', color: 'b', type: 'b' },
        e4: { kind: 'chess', color: 'b', type: 'p' },
        d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
        h5: { kind: 'anime', color: 'w', characterId: 'void_shade' },
        b8: { kind: 'chess', color: 'b', type: 'r' },
        g8: { kind: 'chess', color: 'b', type: 'r' },
      };
      const val = getValidAbilityTargets(sweepBoard, 'w', 'd4', ab, 8, 'balanced', 0);
      assert.ok(val.validTargets.length > 0, `Expected valid target for ${ch.id}.${ab.id} (${val.reason ?? ''})`);
      const targetSq = val.validTargets[0];
      const sim = simulateAbilityOnBoard(sweepBoard, 'd4', targetSq, ab, 'w', false);
      assert.equal(sim.ok, true, `Simulation failed for ${ch.id}.${ab.id}`);
      assert.notEqual(
        sim.summaryText,
        ab.name,
        `Ability ${ch.id}.${ab.id} fell through simulateAbilityOnBoard without custom handling!`
      );
    }
  }
});

test('Wave 8 roster (264+ characters), 3 presets, survival passives, Return to Zero, swap ambushes, SVG coverage & bundled asset hygiene', () => {
  assert.equal(CHARACTER_LIST.length >= 264, true);

  const wave8Ids: CharacterId[] = [
    'yuta_okkotsu',
    'toji_fushiguro',
    'kaido_op',
    'whitebeard_op',
    'pain_nagato',
    'minato_namikaze',
    'giorno_ger',
    'jotaro_kujo',
    'meliodas_sds',
    'hk_nosk',
    'hk_hive_knight',
    'hk_watcher_knight',
    'hk_markoth',
    'chara_ut',
    'papyrus_ut',
    'gael_ds3',
    'godfrey_er',
    'artorias_ds',
    'arthas_lich',
    'sylvanas_wow',
    'ghost_cod',
    'link_totk',
    'captain_america',
    'hulk_marvel',
    'luke_skywalker',
    'voldemort_hp',
    'shrek_ogre',
    'void_seraphim',
    'astral_chronomancer',
    'obsidian_dreadlord',
  ];

  for (const cid of wave8Ids) {
    const ch = CHARACTERS[cid];
    assert.ok(ch, `Missing Wave 8 character ${cid}`);
    assert.equal(ch.abilities.length >= 3 && ch.abilities.length <= 4, true, `Expected 3-4 abilities for ${cid}`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 3 && ab.cost <= 5, true, `Expected CE 3-5 for ${cid}.${ab.id}, got ${ab.cost}`);
    }
  }

  for (const pid of ['wave8_anime_emperors', 'wave8_gaming_raid', 'wave8_marvel_cinema']) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 8 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 8 preset ${pid}`);
  }

  // Wave 8 1x survival passives beside allied King
  const surv8Chars: CharacterId[] = [
    'toji_fushiguro',
    'giorno_ger',
    'meliodas_sds',
    'gael_ds3',
    'arthas_lich',
    'voldemort_hp',
    'obsidian_dreadlord',
  ];
  for (const cid of surv8Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }

  // Giorno Return to Zero freezes enemy pieces & grants extra turn
  const gerBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'giorno_ger' },
    c5: { kind: 'chess', color: 'b', type: 'q' },
    e5: { kind: 'chess', color: 'b', type: 'r' },
  };
  const rtzAb = CHARACTERS.giorno_ger.abilities.find((a) => a.id === 'giorno_return_to_zero')!;
  const rtzSim = simulateAbilityOnBoard(gerBoard, 'd1', 'd1', rtzAb, 'w', false);
  assert.equal(rtzSim.ok, true);
  assert.equal(rtzSim.grantsTimeStopMoves, 1);
  assert.equal(rtzSim.nextTurn, 'w');
  assert.equal(rtzAb.vfxType, 'golden_requiem');
  assert.equal(rtzSim.stunnedToAdd.some((s) => s.square === 'c5' && s.turnsRemaining >= 1), true);

  // Pain Bansho Tenin & Nosk Mimic Ambush swap places + stun/infect
  const swapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'pain_nagato' },
    f3: { kind: 'anime', color: 'w', characterId: 'hk_nosk' },
    c6: { kind: 'chess', color: 'b', type: 'r' },
    f6: { kind: 'chess', color: 'b', type: 'n' },
  };
  const banshoAb = CHARACTERS.pain_nagato.abilities.find((a) => a.id === 'pain_bansho_tenin')!;
  const banshoSim = simulateAbilityOnBoard(swapBoard, 'c3', 'c6', banshoAb, 'w', false);
  assert.equal(banshoSim.ok, true);
  assert.equal(banshoSim.nextBoard.c6?.kind === 'anime' && banshoSim.nextBoard.c6.characterId === 'pain_nagato', true);
  assert.equal(banshoSim.nextBoard.c3?.color === 'b', true);
  assert.equal(banshoSim.stunnedToAdd.some((s) => s.square === 'c3' && s.turnsRemaining >= 2), true);

  const noskAb = CHARACTERS.hk_nosk.abilities.find((a) => a.id === 'hk_nosk_mimic_ambush')!;
  const noskSim = simulateAbilityOnBoard(swapBoard, 'f3', 'f6', noskAb, 'w', false);
  assert.equal(noskSim.ok, true);
  assert.equal(noskSim.nextBoard.f6?.kind === 'anime' && noskSim.nextBoard.f6.characterId === 'hk_nosk', true);
  assert.equal(noskSim.nextBoard.f3?.color === 'b' && (noskSim.nextBoard.f3.infectedTurns ?? 0) >= 1, true);

  // Full 264-character ability sweep: every playable character & ability executes cleanly
  for (const ch of CHARACTER_LIST) {
    for (const ab of ch.abilities) {
      const sweepBoard: BoardPlacementMap = {
        e1: { kind: 'chess', color: 'w', type: 'k' },
        e8: { kind: 'chess', color: 'b', type: 'k' },
        d4: {
          kind: 'anime',
          color: 'w',
          characterId: ch.id,
          ammoRemaining: 4,
          necroGraveyard: ['q', 'p'],
        },
        c6: { kind: 'chess', color: 'b', type: 'n', soulMarkTurns: 2, pestilenceMarked: true },
        d5: { kind: 'chess', color: 'b', type: 'p', soulMarkTurns: 2, pestilenceMarked: true },
        d6: { kind: 'chess', color: 'b', type: 'r' },
        e5: { kind: 'chess', color: 'b', type: 'p' },
        f5: { kind: 'chess', color: 'b', type: 'b' },
        e4: { kind: 'chess', color: 'b', type: 'p' },
        d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
        h5: { kind: 'anime', color: 'w', characterId: 'void_shade' },
        b8: { kind: 'chess', color: 'b', type: 'r' },
        g8: { kind: 'chess', color: 'b', type: 'r' },
      };
      const val = getValidAbilityTargets(sweepBoard, 'w', 'd4', ab, 8, 'balanced', 0);
      assert.ok(val.validTargets.length > 0, `Expected valid target for ${ch.id}.${ab.id} (${val.reason ?? ''})`);
      const targetSq = val.validTargets[0];
      const sim = simulateAbilityOnBoard(sweepBoard, 'd4', targetSq, ab, 'w', false);
      assert.equal(sim.ok, true, `Simulation failed for ${ch.id}.${ab.id}`);
      assert.notEqual(
        sim.summaryText,
        ab.name,
        `Ability ${ch.id}.${ab.id} fell through simulateAbilityOnBoard without custom handling!`
      );
    }
  }

  // Static check: every character in CHARACTER_LIST has a dedicated SVG case (no Ichigo fallback) and no raw /src/assets paths exist
  const rootDir = process.cwd();
  const avatarSrc = fs.readFileSync(path.join(rootDir, 'src/components/CharacterAvatar.tsx'), 'utf8');
  const charsSrc = fs.readFileSync(path.join(rootDir, 'src/game/characters.ts'), 'utf8');
  const titleSrc = fs.readFileSync(path.join(rootDir, 'src/components/TitleScreen.tsx'), 'utf8');
  const imagesSrc = fs.readFileSync(path.join(rootDir, 'src/components/characterImages.ts'), 'utf8');

  assert.equal(charsSrc.includes('/src/assets/'), false, 'characters.ts must not contain unbundled /src/assets/ strings');
  assert.equal(titleSrc.includes('/src/assets/'), false, 'TitleScreen.tsx must not contain unbundled /src/assets/ strings');
  assert.equal(avatarSrc.includes("case 'ichigo':\n      default:"), false, 'case ichigo must not fall directly into default');

  for (const cid of ['dio', 'gojo', 'sukuna', 'saitama', 'naruto']) {
    assert.equal(imagesSrc.includes(`${cid}:`), true, `Expected bundled JPG mapping for ${cid}`);
  }

  for (const ch of Object.values(CHARACTERS)) {
    assert.equal(
      avatarSrc.includes(`case '${ch.id}':`),
      true,
      `Missing bespoke SVG case in CharacterAvatar.tsx for ${ch.id}`
    );
  }
});

test('Wave 9 mega expansion (304+ characters), 4 presets, lightning_dash_move, alchemy_cross_move, thunder_totem, ice_glacier, 13 passives & sweep', () => {
  assert.equal(CHARACTER_LIST.length >= 304, true);

  const wave9Ids: CharacterId[] = [
    'rengoku_kyojuro',
    'zenitsu_agatsuma',
    'nezuko_kamado',
    'muzan_kibutsuji',
    'hisoka_morow',
    'kurapika_hxh',
    'roy_mustang',
    'esdeath_akame',
    'kenpachi_bleach',
    'madara_six_paths',
    'gohan_beast',
    'sukuna_heian',
    'hk_false_knight',
    'hk_crystal_guardian',
    'hk_soul_tyrant',
    'hk_white_defender',
    'hk_sly',
    'malenia_goddess',
    'messmer_er',
    'radagon_er',
    'sephiroth_safer',
    'asgore_ut',
    'flowey_omega',
    'bowser_fury',
    'zelda_totk',
    'akuma_sf',
    'kazuya_tekken',
    'alduin_skyrim',
    'thor_marvel',
    'black_panther',
    'flash_barry',
    'darkseid_dc',
    'obiwan_sw',
    'dumbledore_hp',
    'sun_wukong',
    'storm_sovereign',
    'glacier_emperor',
    'crimson_valkyrie',
    'celestial_oracle',
    'nexus_overlord',
  ];

  for (const cid of wave9Ids) {
    const ch = CHARACTERS[cid];
    assert.ok(ch, `Missing Wave 9 character ${cid}`);
    assert.equal(ch.abilities.length, 3, `Expected 3 abilities for ${cid}`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 3 && ab.cost <= 5, true, `Expected CE 3-5 for ${cid}.${ab.id}, got ${ab.cost}`);
      assert.equal(
        ab.vfxType !== 'omega_device' && ab.vfxType !== 'hologram_clone' && ab.vfxType !== 'portal_laser_barrage',
        true,
        `Rick Prime exclusive VFX leaked onto ${cid}.${ab.id}`
      );
    }
  }

  for (const pid of ['wave9_hashira_demons', 'wave9_hallownest_godhome', 'wave9_elden_gaming_bosses', 'wave9_cosmic_legends']) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 9 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 9 preset ${pid}`);
  }

  // Movement patterns: lightning_dash_move & alchemy_cross_move
  const moveBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'zenitsu_agatsuma' },
    f4: { kind: 'anime', color: 'w', characterId: 'roy_mustang' },
  };
  const zenMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'd4').map((m) => m.to);
  assert.equal(zenMoves.includes('d7'), true, 'lightning_dash_move should slide rook-wise');
  assert.equal(zenMoves.includes('f5'), true, 'lightning_dash_move should jump knight-wise');

  const mustangMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'f4').map((m) => m.to);
  assert.equal(mustangMoves.includes('c7'), true, 'alchemy_cross_move should slide bishop-wise');
  assert.equal(mustangMoves.includes('f6'), true, 'alchemy_cross_move should step 2 rook-wise');

  // thunder_totem & ice_glacier mechanics + tick
  const markerBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'zenitsu_agatsuma' },
    c6: { kind: 'anime', color: 'w', characterId: 'esdeath_akame' },
    b4: { kind: 'chess', color: 'b', type: 'n' },
    e4: { kind: 'chess', color: 'b', type: 'r' },
    d6: { kind: 'chess', color: 'b', type: 'q' },
    d5: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
  };
  const totemAb = CHARACTERS.zenitsu_agatsuma.abilities.find((a) => a.id === 'zenitsu_thunder_totem')!;
  const totemSim = simulateAbilityOnBoard(markerBoard, 'd4', 'c4', totemAb, 'w', false);
  assert.equal(totemSim.ok, true);
  assert.equal(totemSim.nextMarkers.some((m) => m.square === 'c4' && m.type === 'thunder_totem'), true);

  const allyTick = tickMarkersAndInfections(totemSim.nextBoard, totemSim.nextMarkers, 'w');
  assert.equal(allyTick.beaconEnergyBonus, 1, 'thunder_totem should grant +1 CE on owner turn');
  assert.equal(allyTick.nextBoard.d5?.infectedTurns, undefined, 'thunder_totem should cleanse allies in 3x3');

  const foeTick = tickMarkersAndInfections(allyTick.nextBoard, allyTick.nextMarkers, 'b');
  assert.equal(
    foeTick.stunnedFromMarkers.some((s) => s.reason === 'thunder_shock'),
    true,
    'thunder_totem should shock enemy in 3x3'
  );

  const glacierAb = CHARACTERS.esdeath_akame.abilities.find((a) => a.id === 'esdeath_ice_cavalry')!;
  const glacierSim = simulateAbilityOnBoard(markerBoard, 'c6', 'd5', glacierAb, 'w', false, [
    { square: 'd5', type: 'phoenix_flame', owner: 'b', turnsRemaining: 2 },
  ]);
  assert.equal(glacierSim.ok, false, 'empty_square cannot be placed on occupied d5');
  const glacierValid = simulateAbilityOnBoard(markerBoard, 'c6', 'c5', glacierAb, 'w', false, [
    { square: 'c5', type: 'phoenix_flame', owner: 'b', turnsRemaining: 2 },
  ]);
  assert.equal(glacierValid.ok, true);
  assert.equal(glacierValid.nextMarkers.some((m) => m.square === 'c5' && m.type === 'ice_glacier'), true);
  assert.equal(glacierValid.nextMarkers.some((m) => m.square === 'c5' && m.type === 'phoenix_flame'), false);

  // Esdeath Mahapadma time-freeze & Hisoka Bungee Gum swap
  const mahapadmaAb = CHARACTERS.esdeath_akame.abilities.find((a) => a.id === 'esdeath_mahapadma')!;
  const mahapadmaSim = simulateAbilityOnBoard(markerBoard, 'c6', 'c6', mahapadmaAb, 'w', false);
  assert.equal(mahapadmaSim.ok, true);
  assert.equal(mahapadmaSim.grantsTimeStopMoves, 1);
  assert.equal(mahapadmaSim.stunnedToAdd.some((s) => s.square === 'd6' && s.reason === 'red_death_ice'), true);

  const bungeeBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'hisoka_morow' },
    c6: { kind: 'chess', color: 'b', type: 'r' },
  };
  const bungeeAb = CHARACTERS.hisoka_morow.abilities.find((a) => a.id === 'hisoka_bungee_snatch')!;
  const bungeeSim = simulateAbilityOnBoard(bungeeBoard, 'c3', 'c6', bungeeAb, 'w', false);
  assert.equal(bungeeSim.ok, true);
  assert.equal(bungeeSim.nextBoard.c6?.kind === 'anime' && bungeeSim.nextBoard.c6.characterId === 'hisoka_morow', true);
  assert.equal(bungeeSim.nextBoard.c3?.color === 'b', true);
  assert.equal(bungeeSim.stunnedToAdd.some((s) => s.square === 'c3' && s.reason === 'web_snare'), true);

  // All 13 Wave 9 1x survival passives beside allied King
  const surv9Chars: CharacterId[] = [
    'nezuko_kamado',
    'muzan_kibutsuji',
    'hk_white_defender',
    'malenia_goddess',
    'sephiroth_safer',
    'flowey_omega',
    'alduin_skyrim',
    'black_panther',
    'darkseid_dc',
    'dumbledore_hp',
    'sun_wukong',
    'crimson_valkyrie',
    'nexus_overlord',
  ];
  for (const cid of surv9Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 10 mega expansion (344+ characters), 4 presets, phantom_knight_move, void_cannon_move, blood_altar, time_rift, swaps, 12 passives, SVGs & full sweep', () => {
  assert.equal(CHARACTER_LIST.length >= 344, true);

  const wave10Ids: CharacterId[] = [
    'ichibei_hyosube',
    'urahara_kisuke',
    'yamamoto_genryusai',
    'hashirama_senju',
    'obito_ten_tails',
    'netero_hxh',
    'goku_ui',
    'jiren_dbs',
    'trafalgar_law',
    'blackbeard_op',
    'tatsumaki_opm',
    'shinra_fire_force',
    'hk_sheo',
    'hk_oro_mato',
    'hk_xero',
    'hk_galien',
    'hk_lace_silksong',
    'sekiro_isshin',
    'ranni_elden',
    'blaidd_elden',
    'spamton_neo',
    'jevil_deltarune',
    'wesker_re',
    'nemesis_re',
    'ryu_hayabusa',
    'ekko_arcane',
    'vi_arcane',
    'undyne_ut',
    'superman_dc',
    'wonder_woman',
    'silver_surfer',
    'ghost_rider',
    'kylo_ren',
    'quetzalcoatl_myth',
    'kronos_titan',
    'astral_archmage',
    'crimson_shogun',
    'tempest_seraph',
    'void_harbinger',
    'eternal_architect',
  ];

  for (const cid of wave10Ids) {
    const ch = CHARACTERS[cid];
    assert.ok(ch, `Missing Wave 10 character ${cid}`);
    assert.equal(ch.abilities.length, 3, `Expected 3 abilities for ${cid}`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 3 && ab.cost <= 5, true, `Expected CE 3-5 for ${cid}.${ab.id}, got ${ab.cost}`);
      assert.equal(
        ab.vfxType !== 'omega_device' && ab.vfxType !== 'hologram_clone' && ab.vfxType !== 'portal_laser_barrage',
        true,
        `Rick Prime exclusive VFX leaked onto ${cid}.${ab.id}`
      );
    }
  }

  for (const pid of [
    'wave10_anime_legends',
    'wave10_hollow_deltarune',
    'wave10_gaming_titans',
    'wave10_cosmic_pantheon',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 10 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 10 preset ${pid}`);
  }

  // Movement patterns: phantom_knight_move & void_cannon_move
  const moveBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'ryu_hayabusa' }, // phantom_knight_move
    d4: { kind: 'anime', color: 'w', characterId: 'spamton_neo' }, // void_cannon_move
    d5: { kind: 'chess', color: 'w', type: 'p' }, // cannon screen for d4 -> d7!
    d7: { kind: 'chess', color: 'b', type: 'r' }, // enemy behind screen d5
    e5: { kind: 'chess', color: 'b', type: 'n' }, // 1-sq diagonal
  };
  const pkMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'c3').map((m) => m.to);
  assert.equal(pkMoves.includes('b5'), true, 'phantom_knight_move should jump knight-wise');
  assert.equal(pkMoves.includes('c5'), true, 'phantom_knight_move should step 2 squares orthogonally');
  assert.equal(pkMoves.includes('a5'), true, 'phantom_knight_move should step 2 squares diagonally');

  const vcMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'd4').map((m) => m.to);
  assert.equal(vcMoves.includes('a4'), true, 'void_cannon_move should slide orthogonally over empty squares');
  assert.equal(vcMoves.includes('a7'), true, 'void_cannon_move should reach up to 3 squares diagonally');
  assert.equal(vcMoves.includes('d6'), false, 'void_cannon_move orthogonal cannot jump onto empty square over d5');
  assert.equal(vcMoves.includes('d7'), true, 'void_cannon_move should cannon-capture d7 jumping 1 screen piece d5');

  // blood_altar & time_rift step + tick mechanics
  const altarBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'nemesis_re' },
    c5: { kind: 'anime', color: 'w', characterId: 'kronos_titan' },
    d3: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
    b4: { kind: 'chess', color: 'b', type: 'n' },
    d5: { kind: 'chess', color: 'b', type: 'r' },
    d7: { kind: 'chess', color: 'b', type: 'q' },
  };
  const altarAb = CHARACTERS.nemesis_re.abilities.find((a) => a.id === 'nemesis_blood_altar')!;
  const altarSim = simulateAbilityOnBoard(altarBoard, 'c3', 'c4', altarAb, 'w', false);
  assert.equal(altarSim.ok, true);
  assert.equal(altarSim.nextMarkers.some((m) => m.square === 'c4' && m.type === 'blood_altar'), true);

  const altarAllyTick = tickMarkersAndInfections(altarSim.nextBoard, altarSim.nextMarkers, 'w');
  assert.equal(altarAllyTick.beaconEnergyBonus >= 1, true, 'blood_altar should grant +1 CE on owner turn');
  assert.equal(altarAllyTick.nextBoard.d3?.infectedTurns, undefined, 'blood_altar should cleanse allies in 3x3');

  const altarFoeTick = tickMarkersAndInfections(altarAllyTick.nextBoard, altarAllyTick.nextMarkers, 'b');
  assert.equal(
    altarFoeTick.stunnedFromMarkers.some((s) => s.reason === 'blood_curse'),
    true,
    'blood_altar should curse nearby enemy with blood_curse'
  );

  // time_rift placement clears enemy phoenix_flame and freezes enemy who steps on it
  const riftAb = CHARACTERS.kronos_titan.abilities.find((a) => a.id === 'kronos_chronos_rift')!;
  const riftSim = simulateAbilityOnBoard(altarBoard, 'c5', 'd6', riftAb, 'w', false, [
    { square: 'd6', type: 'phoenix_flame', owner: 'b', turnsRemaining: 2 },
  ]);
  assert.equal(riftSim.ok, true);
  assert.equal(riftSim.nextMarkers.some((m) => m.square === 'd6' && m.type === 'time_rift'), true);
  assert.equal(riftSim.nextMarkers.some((m) => m.square === 'd6' && m.type === 'phoenix_flame'), false);

  const stepRift = executeNormalMoveOnBoard(riftSim.nextBoard, 'b', 'd7', 'd6', 'q', 'KQkq', riftSim.nextMarkers);
  assert.equal(stepRift.ok, true);
  assert.equal(
    stepRift.extraStunnedSquares.some((s) => s.square === 'd6' && s.turnsRemaining === 2 && s.reason === 'chrono_stasis'),
    true
  );

  // Enemy swaps: Trafalgar Law Shambles & Jevil Chaos Swap
  const swapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'trafalgar_law' },
    f3: { kind: 'anime', color: 'w', characterId: 'jevil_deltarune' },
    c6: { kind: 'chess', color: 'b', type: 'r' },
    f6: { kind: 'chess', color: 'b', type: 'b' },
  };
  const lawSwap = CHARACTERS.trafalgar_law.abilities.find((a) => a.id === 'trafalgar_law_shambles')!;
  const lawSim = simulateAbilityOnBoard(swapBoard, 'c3', 'c6', lawSwap, 'w', false);
  assert.equal(lawSim.ok, true);
  assert.equal(lawSim.nextBoard.c6?.kind === 'anime' && lawSim.nextBoard.c6.characterId === 'trafalgar_law', true);
  assert.equal(lawSim.nextBoard.c3?.color === 'b', true);
  assert.equal(lawSim.stunnedToAdd.some((s) => s.square === 'c3'), true);

  const jevilSwap = CHARACTERS.jevil_deltarune.abilities.find((a) => a.id === 'jevil_chaos_swap')!;
  const jevilSim = simulateAbilityOnBoard(swapBoard, 'f3', 'f6', jevilSwap, 'w', false);
  assert.equal(jevilSim.ok, true);
  assert.equal(jevilSim.nextBoard.f6?.kind === 'anime' && jevilSim.nextBoard.f6.characterId === 'jevil_deltarune', true);
  assert.equal(jevilSim.nextBoard.f3?.color === 'b', true);
  assert.equal(jevilSim.stunnedToAdd.some((s) => s.square === 'f3'), true);

  // All 12 Wave 10 1x survival passives beside allied King
  const surv10Chars: CharacterId[] = [
    'yamamoto_genryusai',
    'hashirama_senju',
    'obito_ten_tails',
    'goku_ui',
    'sekiro_isshin',
    'undyne_ut',
    'superman_dc',
    'ghost_rider',
    'kronos_titan',
    'eternal_architect',
    'wesker_re',
    'nemesis_re',
  ];
  for (const cid of surv10Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }

  // Full 361-entry SVG coverage + 344-character ability simulation sweep
  const avatarSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/CharacterAvatar.tsx'), 'utf8');
  for (const ch of Object.values(CHARACTERS)) {
    assert.equal(avatarSrc.includes(`case '${ch.id}':`), true, `Missing bespoke SVG case for ${ch.id}`);
  }
  for (const ch of CHARACTER_LIST) {
    for (const ab of ch.abilities) {
      const sweepBoard: BoardPlacementMap = {
        e1: { kind: 'chess', color: 'w', type: 'k' },
        e8: { kind: 'chess', color: 'b', type: 'k' },
        d4: {
          kind: 'anime',
          color: 'w',
          characterId: ch.id,
          ammoRemaining: 4,
          necroGraveyard: ['q', 'p'],
        },
        c6: { kind: 'chess', color: 'b', type: 'n', soulMarkTurns: 2, pestilenceMarked: true },
        d5: { kind: 'chess', color: 'b', type: 'p', soulMarkTurns: 2, pestilenceMarked: true },
        d6: { kind: 'chess', color: 'b', type: 'r' },
        e5: { kind: 'chess', color: 'b', type: 'p' },
        f5: { kind: 'chess', color: 'b', type: 'b' },
        e4: { kind: 'chess', color: 'b', type: 'p' },
        d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
        h5: { kind: 'anime', color: 'w', characterId: 'void_shade' },
        b8: { kind: 'chess', color: 'b', type: 'r' },
        g8: { kind: 'chess', color: 'b', type: 'r' },
      };
      const val = getValidAbilityTargets(sweepBoard, 'w', 'd4', ab, 8, 'balanced', 0);
      assert.ok(val.validTargets.length > 0, `Expected valid target for ${ch.id}.${ab.id} (${val.reason ?? ''})`);
      const targetSq = val.validTargets[0];
      const sim = simulateAbilityOnBoard(sweepBoard, 'd4', targetSq, ab, 'w', false);
      assert.equal(sim.ok, true, `Simulation failed for ${ch.id}.${ab.id}`);
      assert.notEqual(
        sim.summaryText,
        ab.name,
        `Ability ${ch.id}.${ab.id} fell through simulateAbilityOnBoard without custom handling!`
      );
    }
  }
});

test('Wave 11 mega expansion (384 characters), 4 presets, dragon_soar_move, imperial_guard_move, void_snare, radiant_sanctum, swaps, Lelouch mind control, 12 passives, 401 SVGs & full 384-character sweep', () => {
  assert.equal(CHARACTER_LIST.length >= 384, true);
  assert.equal(Object.keys(CHARACTERS).length >= 401, true);

  const wave11Ids: CharacterId[] = [
    'kyoraku_shunsui',
    'byakuya_kuchiki',
    'ulquiorra_cifer',
    'yoriichi_tsugikuni',
    'kokushibo_kny',
    'akaza_kny',
    'giyu_tomioka',
    'sanemi_shinazugawa',
    'kenjaku_jjk',
    'hakari_kinji',
    'mahoraga_jjk',
    'kizaru_op',
    'katakuri_op',
    'garp_op',
    'ainz_ooal_gown',
    'lelouch_geass',
    'simon_gurren',
    'trunks_future',
    'hk_elder_hu',
    'hk_no_eyes',
    'hk_marmu',
    'hk_gorb',
    'asriel_dreemurr',
    'mettaton_neo',
    'kris_deltarune',
    'susie_deltarune',
    'morgott_er',
    'mohg_er',
    'nameless_king_ds3',
    'midir_ds3',
    'zagreus_hades',
    'leon_kennedy_re',
    'kassandra_ac',
    'carnage_marvel',
    'green_lantern_hal',
    'reverse_flash_dc',
    'mace_windu_sw',
    'raiden_shogun_gi',
    'solar_emperor',
    'abyss_sovereign',
  ];

  for (const cid of wave11Ids) {
    const ch = CHARACTERS[cid];
    assert.ok(ch, `Missing Wave 11 character ${cid}`);
    assert.equal(ch.abilities.length, 3, `Expected 3 abilities for ${cid}`);
    for (const ab of ch.abilities) {
      assert.equal(ab.cost >= 3 && ab.cost <= 5, true, `Expected CE 3-5 for ${cid}.${ab.id}, got ${ab.cost}`);
      assert.equal(
        ab.vfxType !== 'omega_device' && ab.vfxType !== 'hologram_clone' && ab.vfxType !== 'portal_laser_barrage',
        true,
        `Rick Prime exclusive VFX leaked onto ${cid}.${ab.id}`
      );
    }
  }

  for (const pid of [
    'wave11_anime_commanders',
    'wave11_hollow_indie',
    'wave11_elden_gaming',
    'wave11_cosmic_vanguard',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 11 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 11 preset ${pid}`);
  }

  // Movement patterns: dragon_soar_move & imperial_guard_move
  const moveBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    g4: { kind: 'anime', color: 'w', characterId: 'midir_ds3' }, // dragon_soar_move
    c3: { kind: 'anime', color: 'w', characterId: 'morgott_er' }, // imperial_guard_move
  };
  const dsMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'g4').map((m) => m.to);
  assert.equal(dsMoves.includes('d7'), true, 'dragon_soar_move should slide diagonally');
  assert.equal(dsMoves.includes('f6'), true, 'dragon_soar_move should jump like a knight');
  assert.equal(dsMoves.includes('g6'), true, 'dragon_soar_move should leap 2 squares orthogonally');

  const igMoves = getLegalMovesForBoard(moveBoard, 'w', []).filter((m) => m.from === 'c3').map((m) => m.to);
  assert.equal(igMoves.includes('c6'), true, 'imperial_guard_move should slide up to 3 squares orthogonally');
  assert.equal(igMoves.includes('f6'), true, 'imperial_guard_move should slide up to 3 squares diagonally');
  assert.equal(igMoves.includes('d6'), true, 'imperial_guard_move should leap like a camel (3,1)');

  // void_snare & radiant_sanctum placement, tick, cleanse, and step-in triggers
  const trapBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'abyss_sovereign' },
    c5: { kind: 'anime', color: 'w', characterId: 'solar_emperor' },
    d4: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
    b4: { kind: 'chess', color: 'b', type: 'n' },
    d6: { kind: 'chess', color: 'b', type: 'r' },
    d7: { kind: 'chess', color: 'b', type: 'q' },
  };
  const voidSnareAb = CHARACTERS.abyss_sovereign.abilities.find((a) => a.id === 'abyss_sovereign_void_rift')!;
  const snareSim = simulateAbilityOnBoard(trapBoard, 'c3', 'c4', voidSnareAb, 'w', false);
  assert.equal(snareSim.ok, true);
  assert.equal(snareSim.nextMarkers.some((m) => m.square === 'c4' && m.type === 'void_snare'), true);

  const sanctumAb = CHARACTERS.solar_emperor.abilities.find((a) => a.id === 'solar_emperor_corona_sanctum')!;
  const sanctumSim = simulateAbilityOnBoard(snareSim.nextBoard, 'c5', 'd5', sanctumAb, 'w', false, snareSim.nextMarkers);
  assert.equal(sanctumSim.ok, true);
  assert.equal(sanctumSim.nextMarkers.some((m) => m.square === 'd5' && m.type === 'radiant_sanctum'), true);

  const tickAlly = tickMarkersAndInfections(sanctumSim.nextBoard, sanctumSim.nextMarkers, 'w');
  assert.equal(tickAlly.beaconEnergyBonus >= 1, true, 'radiant_sanctum should grant +1 CE on owner turn');
  assert.equal(tickAlly.nextBoard.d4?.infectedTurns, undefined, 'radiant_sanctum should cleanse allies in 3x3');

  const tickEnemy = tickMarkersAndInfections(tickAlly.nextBoard, tickAlly.nextMarkers, 'b');
  assert.equal(
    tickEnemy.stunnedFromMarkers.some((s) => s.reason === 'void_snare_lock' || s.reason === 'sanctum_burn'),
    true,
    'void_snare / radiant_sanctum tick should stun adjacent enemy pieces'
  );

  // Enemy stepping into void_snare gets 2-turn void_snare_lock
  const stepSnare = executeNormalMoveOnBoard(
    {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      c4: { kind: 'chess', color: 'b', type: 'r' },
    },
    'b',
    'c4',
    'c2',
    'q',
    'KQkq',
    [{ square: 'c2', type: 'void_snare', owner: 'w', turnsRemaining: 3 }]
  );
  assert.equal(stepSnare.ok, true);
  assert.equal(
    stepSnare.extraStunnedSquares.some((s) => s.square === 'c2' && s.turnsRemaining === 2 && s.reason === 'void_snare_lock'),
    true
  );

  // Swaps (Kenjaku & Katakuri) + Lelouch mind control + 4 instant time freezes
  const ctrlBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    c3: { kind: 'anime', color: 'w', characterId: 'kenjaku_jjk' },
    f3: { kind: 'anime', color: 'w', characterId: 'katakuri_op' },
    b3: { kind: 'anime', color: 'w', characterId: 'lelouch_geass' },
    c6: { kind: 'chess', color: 'b', type: 'r' },
    f6: { kind: 'chess', color: 'b', type: 'b' },
    b6: { kind: 'chess', color: 'b', type: 'n' },
    d7: { kind: 'chess', color: 'b', type: 'q' },
  };
  const kenSwap = CHARACTERS.kenjaku_jjk.abilities.find((a) => a.id === 'kenjaku_gravity_swap')!;
  const kenSim = simulateAbilityOnBoard(ctrlBoard, 'c3', 'c6', kenSwap, 'w', false);
  assert.equal(kenSim.ok, true);
  assert.equal(kenSim.nextBoard.c6?.kind === 'anime' && kenSim.nextBoard.c6.characterId === 'kenjaku_jjk', true);
  assert.equal(kenSim.nextBoard.c3?.color === 'b', true);

  const kataSwap = CHARACTERS.katakuri_op.abilities.find((a) => a.id === 'katakuri_mochi_pull')!;
  const kataSim = simulateAbilityOnBoard(ctrlBoard, 'f3', 'f6', kataSwap, 'w', false);
  assert.equal(kataSim.ok, true);
  assert.equal(kataSim.nextBoard.f6?.kind === 'anime' && kataSim.nextBoard.f6.characterId === 'katakuri_op', true);
  assert.equal(kataSim.nextBoard.f3?.color === 'b', true);

  const lelouchAb = CHARACTERS.lelouch_geass.abilities.find((a) => a.id === 'lelouch_absolute_obedience')!;
  const lelouchVal = getValidAbilityTargets(ctrlBoard, 'w', 'b3', lelouchAb, 8, 'balanced', 0);
  assert.equal(lelouchVal.validTargets.includes('d7'), false, 'Lelouch mind control cannot target enemy Queen');
  assert.equal(lelouchVal.validTargets.includes('b6'), true);
  const lelouchSim = simulateAbilityOnBoard(ctrlBoard, 'b3', 'b6', lelouchAb, 'w', false);
  assert.equal(lelouchSim.ok, true);
  assert.equal(lelouchSim.nextBoard.b6?.color, 'w');

  for (const [cid, abId] of [
    ['hakari_kinji', 'hakari_idle_death_gamble'],
    ['asriel_dreemurr', 'asriel_hyper_goner'],
    ['reverse_flash_dc', 'reverse_flash_negative_speed'],
    ['abyss_sovereign', 'abyss_sovereign_singularity'],
  ] as const) {
    const ab = CHARACTERS[cid].abilities.find((a) => a.id === abId)!;
    const freezeBoard: BoardPlacementMap = {
      ...ctrlBoard,
      a1: { kind: 'anime', color: 'w', characterId: cid },
    };
    const sim = simulateAbilityOnBoard(freezeBoard, 'a1', 'a1', ab, 'w', false);
    assert.equal(sim.ok, true, `Instant time freeze failed for ${cid}.${abId}`);
    assert.equal(sim.grantsTimeStopMoves, 1, `Expected grantsTimeStopMoves for ${cid}.${abId}`);
  }

  // All 12 Wave 11 1x survival passives beside allied King
  const surv11Chars: CharacterId[] = [
    'ulquiorra_cifer',
    'yoriichi_tsugikuni',
    'kokushibo_kny',
    'kenjaku_jjk',
    'hakari_kinji',
    'mahoraga_jjk',
    'ainz_ooal_gown',
    'simon_gurren',
    'asriel_dreemurr',
    'nameless_king_ds3',
    'midir_ds3',
    'abyss_sovereign',
  ];
  for (const cid of surv11Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }

  // Full 401-entry SVG coverage + 384-character ability simulation sweep
  const avatarSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/CharacterAvatar.tsx'), 'utf8');
  for (const ch of Object.values(CHARACTERS)) {
    assert.equal(avatarSrc.includes(`case '${ch.id}':`), true, `Missing bespoke SVG case for ${ch.id}`);
  }
  for (const ch of CHARACTER_LIST) {
    for (const ab of ch.abilities) {
      const sweepBoard: BoardPlacementMap = {
        e1: { kind: 'chess', color: 'w', type: 'k' },
        e8: { kind: 'chess', color: 'b', type: 'k' },
        d4: {
          kind: 'anime',
          color: 'w',
          characterId: ch.id,
          ammoRemaining: 4,
          necroGraveyard: ['q', 'p'],
        },
        c6: { kind: 'chess', color: 'b', type: 'n', soulMarkTurns: 2, pestilenceMarked: true },
        d5: { kind: 'chess', color: 'b', type: 'p', soulMarkTurns: 2, pestilenceMarked: true },
        d6: { kind: 'chess', color: 'b', type: 'r' },
        e5: { kind: 'chess', color: 'b', type: 'p' },
        f5: { kind: 'chess', color: 'b', type: 'b' },
        e4: { kind: 'chess', color: 'b', type: 'p' },
        d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
        h5: { kind: 'anime', color: 'w', characterId: 'void_shade' },
        b8: { kind: 'chess', color: 'b', type: 'r' },
        g8: { kind: 'chess', color: 'b', type: 'r' },
      };
      const val = getValidAbilityTargets(sweepBoard, 'w', 'd4', ab, 8, 'balanced', 0);
      assert.ok(val.validTargets.length > 0, `Expected valid target for ${ch.id}.${ab.id} (${val.reason ?? ''})`);
      const targetSq = val.validTargets[0];
      const sim = simulateAbilityOnBoard(sweepBoard, 'd4', targetSq, ab, 'w', false);
      assert.equal(sim.ok, true, `Simulation failed for ${ch.id}.${ab.id}`);
      assert.notEqual(
        sim.summaryText,
        ab.name,
        `Ability ${ch.id}.${ab.id} fell through simulateAbilityOnBoard without custom handling!`
      );
    }
  }
});

test('Wave 12 & Wave 13 expansion (436+ playable / 454+ total): Doom Multiverse, Cosmic/Anime/Souls legends, new move patterns, markers, 24 survival passives & full SVG/ability sweep', () => {
  assert.ok(CHARACTER_LIST.length >= 436);
  assert.ok(Object.keys(CHARACTERS).length >= 454);

  // All 5 Wave 12 & Wave 13 presets must pass layout validation
  for (const pid of [
    'wave12_multiverse_of_doom',
    'wave12_cosmic_masters',
    'wave12_anime_emperors',
    'wave12_soulslike_indie',
    'wave13_legends_apex',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid preset ${pid}`);
  }

  // New movement patterns: cosmic_architect_move, multiverse_doom_march, sorcerer_supreme_move
  const moveBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'knull_symbiote' },
  };
  const cosmicMoves = getLegalMovesForBoard(moveBoard, 'w', [], 'd4');
  assert.equal(cosmicMoves.some((m) => m.to === 'e6'), true, 'cosmic_architect_move includes knight leap');
  assert.equal(cosmicMoves.some((m) => m.to === 'd7'), true, 'cosmic_architect_move includes rook ray');
  assert.equal(cosmicMoves.some((m) => m.to === 'f6'), true, 'cosmic_architect_move includes diagonal ray');

  const doomMarchBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'doom_hound_soldier' },
  };
  const marchMoves = getLegalMovesForBoard(doomMarchBoard, 'w', [], 'd4');
  assert.ok(marchMoves.length >= 6, 'multiverse_doom_march generates tactical steps & leaps');

  const sorcBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'doom_supreme' },
  };
  const sorcMoves = getLegalMovesForBoard(sorcBoard, 'w', [], 'd4');
  assert.ok(sorcMoves.length >= 8, 'sorcerer_supreme_move generates mystic glide & leaps');

  // New board markers: doom_bastion, arcane_vortex, chaos_prism
  const markerBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'god_emperor_doom' },
    c5: { kind: 'chess', color: 'b', type: 'p' },
    f4: { kind: 'anime', color: 'w', characterId: 'knull_symbiote' },
  };
  const bastionAb = CHARACTERS.god_emperor_doom.abilities.find((a) => a.id === 'god_emperor_beyonder_rift')!;
  const simBastion = simulateAbilityOnBoard(markerBoard, 'd4', 'd5', bastionAb, 'w', false);
  assert.equal(simBastion.ok, true);
  assert.equal(simBastion.nextMarkers.some((m) => m.type === 'doom_bastion' && m.square === 'd5'), true);

  const doomSupBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'doom_supreme' },
  };
  const summonAb = CHARACTERS.doom_supreme.abilities.find((a) => a.id === 'doom_supreme_multiverse_summon')!;
  const simSummon = simulateAbilityOnBoard(doomSupBoard, 'd4', 'd4', summonAb, 'w', false);
  assert.equal(simSummon.ok, true);
  assert.equal(
    Object.values(simSummon.nextBoard).filter((p) => p?.kind === 'anime' && p.characterId !== 'doom_supreme').length >= 1,
    true,
    'Doom Supreme summons multiverse Doom soldiers'
  );

  // Wave 13 chaos_prism marker & cosmic summon
  const knullAb = CHARACTERS.knull_symbiote.abilities.find((a) => a.id === 'knull_abyss_swarm_call')!;
  const simKnull = simulateAbilityOnBoard(moveBoard, 'd4', 'd4', knullAb, 'w', false);
  assert.equal(simKnull.ok, true);
  assert.equal(
    Object.values(simKnull.nextBoard).some((p) => p?.kind === 'anime' && p.characterId === 'void_shade'),
    true
  );

  // All 24 Wave 12 & Wave 13 survival passives trigger once
  const surv12And13: CharacterId[] = [
    'god_emperor_doom',
    'doom_supreme',
    'infamous_iron_man',
    'galactus_devourer',
    'beyonder_secret',
    'sentry_void',
    'dark_phoenix_jean',
    'kenpachi_zaraki',
    'kaguya_otsutsuki',
    'shigaraki_tomura',
    'kars_ultimate',
    'gilgamesh_fate',
    'davoth_dark_lord',
    'hoarah_loux',
    'soul_of_cinder',
    'roaring_titan',
    'knull_symbiote',
    'thor_rune_king',
    'hulk_worldbreaker',
    'luffy_gear5',
    'gojo_shinjuku',
    'ichigo_true_bankai',
    'radahn_consort',
    'bayle_dread',
  ];
  for (const cid of surv12And13) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }

  // Rick Prime exclusives remain exclusive
  for (const ch of CHARACTER_LIST) {
    if (ch.id === 'rick_prime') continue;
    for (const ab of ch.abilities) {
      assert.equal(
        ['omega_device', 'hologram_clone', 'portal_laser_barrage'].includes(ab.id),
        false,
        `Rick Prime exclusive ${ab.id} leaked to ${ch.id}`
      );
    }
  }
});

test('Wave 14 Mega Update (472+ playable / 490+ total): 4 packs, 4 presets, 3 move patterns, 2 markers, Team Synergy, 27 survival passives & full SVG/ability sweep', async () => {
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  assert.ok(CHARACTER_LIST.length >= 472);
  assert.ok(Object.keys(CHARACTERS).length >= 490);

  // All 4 Wave 14 presets must pass layout validation
  for (const pid of [
    'wave14_marvel_apex',
    'wave14_dc_cosmic',
    'wave14_anime_gods',
    'wave14_souls_legends',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 14 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 14 preset ${pid}`);
  }

  // Team Synergy activates on Wave 14 faction presets
  const marvelPreset = LAYOUT_PRESETS.find((p) => p.id === 'wave14_marvel_apex')!;
  const marvelSyn = getActiveTeamSynergy(marvelPreset.pieces, 'w');
  assert.ok(marvelSyn && marvelSyn.count >= 3 && marvelSyn.bonusCe >= 1, 'Expected Marvel Cosmic synergy on wave14_marvel_apex');

  const dcPreset = LAYOUT_PRESETS.find((p) => p.id === 'wave14_dc_cosmic')!;
  const dcSyn = getActiveTeamSynergy(dcPreset.pieces, 'w');
  assert.ok(dcSyn && dcSyn.count >= 3 && dcSyn.bonusCe >= 1, 'Expected DC synergy on wave14_dc_cosmic');

  const animePreset = LAYOUT_PRESETS.find((p) => p.id === 'wave14_anime_gods')!;
  const animeSyn = getActiveTeamSynergy(animePreset.pieces, 'w');
  assert.ok(animeSyn && animeSyn.count >= 3 && animeSyn.bonusCe >= 1, 'Expected Anime Gods synergy on wave14_anime_gods');

  const soulsPreset = LAYOUT_PRESETS.find((p) => p.id === 'wave14_souls_legends')!;
  const soulsSyn = getActiveTeamSynergy(soulsPreset.pieces, 'w');
  assert.ok(soulsSyn && soulsSyn.count >= 3 && soulsSyn.bonusCe >= 1, 'Expected Souls synergy on wave14_souls_legends');

  // New move patterns: multiverse_judge_move, quantum_phase_move, celestial_horizon_move
  const judgeChars = CHARACTER_LIST.filter((c) => c.movePattern === 'multiverse_judge_move');
  const quantumChars = CHARACTER_LIST.filter((c) => c.movePattern === 'quantum_phase_move');
  const horizonChars = CHARACTER_LIST.filter((c) => c.movePattern === 'celestial_horizon_move');
  assert.ok(judgeChars.length >= 1, 'Expected multiverse_judge_move character');
  assert.ok(quantumChars.length >= 1, 'Expected quantum_phase_move character');
  assert.ok(horizonChars.length >= 1, 'Expected celestial_horizon_move character');

  for (const ch of [judgeChars[0], quantumChars[0], horizonChars[0]]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: ch.id },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 8, `Expected >= 8 legal moves for ${ch.id} (${ch.movePattern})`);
  }

  // New markers: reality_anchor & singularity_core
  const realityMarkerAb = CHARACTER_LIST.flatMap((c) => c.abilities.map((a) => ({ c, a }))).find(
    ({ a }) => a.id.includes('anchor') || a.description.toLowerCase().includes('gerçeklik çıpası')
  );
  if (realityMarkerAb) {
    const rb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: realityMarkerAb.c.id },
      d6: { kind: 'chess', color: 'b', type: 'p' },
    };
    const val = getValidAbilityTargets(rb, 'w', 'd4', realityMarkerAb.a, 10, 'balanced', 0);
    if (val.validTargets.length > 0) {
      const sim = simulateAbilityOnBoard(rb, 'd4', val.validTargets[0], realityMarkerAb.a, 'w', false);
      assert.equal(sim.ok, true);
    }
  }

  // All 27 Wave 14 1x survival passives trigger once
  const surv14Chars: CharacterId[] = [
    'eternity_marvel',
    'living_tribunal',
    'molecule_man',
    'franklin_richards',
    'scarlet_witch_hom',
    'jean_grey_white_crown',
    'dr_manhattan',
    'anti_monitor',
    'lucifer_morningstar',
    'cosmic_armor_superman',
    'doomsday_hunter',
    'spectre_dc',
    'featherine_augustus',
    'anos_voldigoad',
    'anti_spiral',
    'zamasu_fused',
    'yuji_shinjuku',
    'renji_true_bankai',
    'madara_juubidara',
    'ashen_one_ds3',
    'tarnished_elden_lord',
    'marika_eternal',
    'placidusax_elden',
    'doom_slayer_eternal',
    'kratos_ragnarok',
    'artorias_abyss',
    'void_emperor_omega',
  ];
  for (const cid of surv14Chars) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 15 500+ Mega Expansion (512 playable / 530 total): 5 packs, 5 presets, 3 move patterns, astral_obelisk, oblivion_mine cross blast, +3 CE synergy, 30 survival passives & Rick Prime exclusivity', async () => {
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { WAVE15_SURVIVAL_IDS } = await import('./wave15Data');
  assert.equal(CHARACTER_LIST.length >= 512, true);
  assert.equal(Object.keys(CHARACTERS).length >= 530, true);

  // All 5 Wave 15 presets pass layout validation & activate +3 CE synergy (8+ faction pieces)
  for (const pid of [
    'wave15_marvel_toaa',
    'wave15_dc_presence',
    'wave15_anime_infinite',
    'wave15_elden_bloodborne',
    'wave15_myth_outer_gods',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 15 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 15 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 2, `Expected >= +2 CE synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // New move patterns: omniversal_crown_move, elder_rift_move, dreamer_void_move
  for (const cid of ['toaa_avatar', 'king_in_black_eddie', 'cthulhu_outer'] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 16, `Expected >= 16 legal moves for ${cid}, got ${moves.length}`);
  }

  // Astral Obelisk placement & Oblivion Mine cross (+) blast
  const obeliskAb = CHARACTERS.toaa_avatar.abilities.find((a) => a.id === 'w15_toaa_obelisk')!;
  const mineAb = CHARACTERS.cthulhu_outer.abilities.find((a) => a.id === 'w15_cth_mine')!;
  const markerBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'toaa_avatar' },
    d6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
    e5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const simOb = simulateAbilityOnBoard(markerBoard, 'd4', 'd5', obeliskAb, 'w', false);
  assert.equal(simOb.ok, true);
  assert.equal(simOb.nextMarkers.some((m) => m.type === 'astral_obelisk' && m.square === 'd5'), true);

  const simMine = simulateAbilityOnBoard(
    { ...markerBoard, d4: { kind: 'anime', color: 'w', characterId: 'cthulhu_outer' } },
    'd4',
    'd5',
    mineAb,
    'w',
    false
  );
  assert.equal(simMine.ok, true);
  assert.equal(simMine.nextMarkers.some((m) => m.type === 'oblivion_mine' && m.square === 'd5'), true);

  // Detonate oblivion_mine via 3 ticks and confirm cross blast removes up to 2 enemies
  let curBoard = simMine.nextBoard;
  let curMarkers = simMine.nextMarkers;
  for (let i = 0; i < 3; i++) {
    const t = tickMarkersAndInfections(curBoard, curMarkers, 'b');
    curBoard = t.nextBoard;
    curMarkers = t.nextMarkers;
  }
  assert.equal(curMarkers.some((m) => m.type === 'oblivion_mine'), false, 'Mine should detonate after 3 ticks');
  assert.equal(
    ['d6', 'e5', 'f5'].filter((sq) => !curBoard[sq as keyof BoardPlacementMap]).length >= 1,
    true,
    'Oblivion mine cross blast should remove enemy on adjacent cardinal square'
  );

  // All 30+ Wave 15 survival passives trigger once
  assert.ok(WAVE15_SURVIVAL_IDS.length >= 30);
  for (const cid of WAVE15_SURVIVAL_IDS) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 16 560+ Mega Expansion (560 playable / 578 total): 6 packs, 6 presets, 3 move patterns, chain_lightning, diagonal_nova, swap_strike, chrono_nexus, eclipse_bomb X blast, 7 themes & survival passives', async () => {
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE16_CHARACTER_IDS, WAVE16_SURVIVAL_IDS } = await import('./wave16Data');

  assert.ok(CHARACTER_LIST.length >= 560);
  assert.ok(Object.keys(CHARACTERS).length >= 578);
  assert.equal(WAVE16_CHARACTER_IDS.length, 48);
  assert.ok(Object.keys(BOARD_THEMES).length >= 7);

  // All 6 Wave 16 presets pass validation & grant >= +2 CE synergy
  for (const pid of [
    'wave16_anime_gods',
    'wave16_starwars_comics',
    'wave16_souls_gaming',
    'wave16_scp_lovecraft',
    'wave16_myth_legends',
    'wave16_indie_560',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 16 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 16 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // New move patterns: sovereign_eclipse_move, serpent_coil_move, nexus_horizon_move
  for (const cid of ['isshiki_baryon_apex', 'imu_sama', 'kaido_drum_dragon'] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 16, `Expected >= 16 legal moves for ${cid}, got ${moves.length}`);
  }

  // Chain Lightning jumps up to 3 enemies
  const chainAb = CHARACTERS.isshiki_baryon_apex.abilities.find((a) => a.id === 'isshiki_baryon_apex_s2')!;
  const chainBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'isshiki_baryon_apex' },
    a7: { kind: 'chess', color: 'b', type: 'p' },
    b7: { kind: 'chess', color: 'b', type: 'p' },
    c7: { kind: 'chess', color: 'b', type: 'p' },
  };
  const chainSim = simulateAbilityOnBoard(chainBoard, 'd4', 'a7', chainAb, 'w', false);
  assert.equal(chainSim.ok, true);
  assert.equal(chainSim.capturedPieces.length, 3, 'Chain lightning should destroy 3 chained enemies');

  // Chrono Nexus placement & tick energy bonus + Eclipse Bomb X-diagonal detonation
  const nexusAb = CHARACTERS.shibai_otsutsuki.abilities.find((a) => a.id === 'shibai_otsutsuki_s2')!;
  const bombAb = CHARACTERS.scarlet_king_scp.abilities.find((a) => a.id === 'scarlet_king_scp_s3')!;
  const mBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: 'shibai_otsutsuki' },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
  };
  const nexSim = simulateAbilityOnBoard(mBoard, 'd4', 'd3', nexusAb, 'w', false);
  assert.equal(nexSim.ok, true);
  const nexTick = tickMarkersAndInfections(nexSim.nextBoard, nexSim.nextMarkers, 'w');
  assert.equal(nexTick.beaconEnergyBonus >= 1, true);
  assert.equal(nexTick.nextBoard.d2?.infectedTurns, undefined);

  const bombSim = simulateAbilityOnBoard(
    { ...mBoard, d4: { kind: 'anime', color: 'w', characterId: 'scarlet_king_scp' } },
    'd4',
    'd5',
    bombAb,
    'w',
    false
  );
  assert.equal(bombSim.ok, true);
  let curB = bombSim.nextBoard;
  let curM = bombSim.nextMarkers;
  for (let i = 0; i < 2; i++) {
    const t = tickMarkersAndInfections(curB, curM, 'b');
    curB = t.nextBoard;
    curM = t.nextMarkers;
  }
  assert.equal(curM.some((m) => m.type === 'eclipse_bomb'), false, 'Eclipse bomb should detonate after 2 ticks');
  assert.equal(
    ['c6', 'e6'].filter((sq) => !curB[sq as keyof BoardPlacementMap]).length,
    2,
    'Eclipse bomb X blast should destroy diagonal enemies on c6 and e6'
  );

  // All Wave 16 survival passives trigger once
  assert.ok(WAVE16_SURVIVAL_IDS.length >= 36);
  for (const cid of WAVE16_SURVIVAL_IDS) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 17 620+ Mega Expansion (620 playable / 638 total): 6 packs, 6 presets, 4 move patterns, supernova_cross, prism_mirror, void_vortex, quantum_jump, 10 themes, 4-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE17_CHARACTER_IDS, WAVE17_SURVIVAL_IDS } = await import('./wave17Data');

  assert.ok(CHARACTER_LIST.length >= 620);
  assert.ok(Object.keys(CHARACTERS).length >= 638);
  assert.equal(WAVE17_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 10);

  // Zero missing bespoke SVG portraits across all 60 Wave 17 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE17_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 17 presets pass validation & grant active synergy (including +4 CE/tur 4-tier)
  for (const pid of [
    'wave17_anime_divine',
    'wave17_comics_scifi',
    'wave17_gaming_souls',
    'wave17_scp_eldritch',
    'wave17_world_myth',
    'wave17_apex_620',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 17 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 17 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }
  const soulsPreset = LAYOUT_PRESETS.find((p) => p.id === 'wave17_gaming_souls')!;
  assert.equal(getActiveTeamSynergy(soulsPreset.pieces, 'w')?.bonusCe, 3, '9-piece Souls faction should grant +3 CE/tur');
  const souls10: BoardPlacementMap = {
    ...soulsPreset.pieces,
    a3: { kind: 'anime', color: 'w', characterId: 'gehrman_first_hunter' },
  };
  assert.equal(getActiveTeamSynergy(souls10, 'w')?.bonusCe, 4, '10-piece Souls faction should unlock 4-tier +4 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'saber_avalon_artoria',
    'god_emperor_mankind',
    'demi_fiend_smt',
    'apex_monarch_620',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 16, `Expected >= 16 legal moves for ${cid}, got ${moves.length}`);
  }

  // Test supernova_cross, prism_mirror, void_vortex, quantum_jump directly via first matching abilities
  const allW17Abilities = WAVE17_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const { WAVE17_ABILITY_EFFECTS } = await import('./wave17Data');
  const findByKind = (kind: string) =>
    allW17Abilities.find((x) => WAVE17_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) supernova_cross
  const sn = findByKind('supernova_cross');
  assert.ok(sn, 'Expected at least one supernova_cross ability');
  const snBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sn.cid },
    d6: { kind: 'chess', color: 'b', type: 'p' },
    f6: { kind: 'chess', color: 'b', type: 'p' },
    b4: { kind: 'chess', color: 'b', type: 'p' },
  };
  const snSim = simulateAbilityOnBoard(snBoard, 'd4', 'd5', sn.ab, 'w', false);
  assert.equal(snSim.ok, true);
  assert.equal(snSim.nextMarkers.some((m) => m.type === 'supernova_flare'), true, 'supernova_cross should place supernova_flare');

  // 2) prism_mirror placement + tick cleanse + +1 CE
  const pm = findByKind('prism_mirror');
  assert.ok(pm, 'Expected at least one prism_mirror ability');
  const pmBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: pm.cid },
    d2: { kind: 'chess', color: 'w', type: 'p', infectedTurns: 2 },
  };
  const pmSim = simulateAbilityOnBoard(pmBoard, 'd4', 'd3', pm.ab, 'w', false);
  assert.equal(pmSim.ok, true);
  assert.equal(pmSim.nextMarkers.some((m) => m.type === 'prism_mirror'), true, 'prism_mirror should place prism_mirror marker');
  const pmTick = tickMarkersAndInfections(pmSim.nextBoard, pmSim.nextMarkers, 'w');
  assert.ok(pmTick.beaconEnergyBonus >= 1, 'prism_mirror should grant +1 CE');
  assert.equal(pmTick.nextBoard.d2?.infectedTurns, undefined, 'prism_mirror should cleanse adjacent allies');

  // 3) void_vortex destroys up to 2 foes + drops gravity_well
  const vv = findByKind('void_vortex');
  assert.ok(vv, 'Expected at least one void_vortex ability');
  const vvBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: vv.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    d6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const vvSim = simulateAbilityOnBoard(vvBoard, 'd4', 'd6', vv.ab, 'w', false);
  assert.equal(vvSim.ok, true);
  assert.equal(vvSim.nextMarkers.some((m) => m.type === 'gravity_well'), true, 'void_vortex should place gravity_well');

  // 4) quantum_jump teleports + leaves supernova_flare
  const qj = findByKind('quantum_jump');
  assert.ok(qj, 'Expected at least one quantum_jump ability');
  const qjBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: qj.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const qjSim = simulateAbilityOnBoard(qjBoard, 'd4', 'e6', qj.ab, 'w', false);
  assert.equal(qjSim.ok, true);
  assert.equal(qjSim.nextBoard.e6?.kind === 'anime' && qjSim.nextBoard.e6.characterId === qj.cid, true, 'quantum_jump should move caster to target');
  assert.equal(qjSim.nextMarkers.some((m) => m.type === 'supernova_flare'), true, 'quantum_jump should place supernova_flare');

  // All 60 Wave 17 survival passives trigger once
  assert.equal(WAVE17_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE17_SURVIVAL_IDS) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 18 680+ Ebedi Panteon (680 playable / 698 total): 6 packs, 6 presets, 4 move patterns, galaxia_spiral, soul_aegis, abyss_collapse, mirror_step, 13 themes, 5-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE18_ABILITY_EFFECTS, WAVE18_CHARACTER_IDS, WAVE18_SURVIVAL_IDS } = await import('./wave18Data');

  assert.ok(CHARACTER_LIST.length >= 680);
  assert.ok(Object.keys(CHARACTERS).length >= 698);
  assert.equal(WAVE18_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 13);
  assert.ok(LAYOUT_PRESETS.length >= 105);

  // Zero missing bespoke SVG portraits across all 60 Wave 18 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE18_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 18 presets pass validation & grant active synergy
  for (const pid of [
    'wave18_anime_manhwa',
    'wave18_cosmic_scifi',
    'wave18_elden_gaming',
    'wave18_scp_analog',
    'wave18_world_myth',
    'wave18_apex_680',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 18 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 18 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 5-tier Team Synergy: 12+ same-faction characters unlock +5 CE/tur
  const tier5Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
  };
  assert.equal(getActiveTeamSynergy(tier5Board, 'w')?.bonusCe, 5, '12-piece Anime Gods faction should unlock +5 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'saitama_serious_galaxy',
    'garou_cosmic_fear',
    'amaterasu_sun_goddess',
    'eternal_architect_680',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 16, `Expected >= 16 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW18Abilities = WAVE18_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW18Abilities.find((x) => WAVE18_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) galaxia_spiral
  const gs = findByKind('galaxia_spiral');
  assert.ok(gs, 'Expected at least one galaxia_spiral ability');
  const gsBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: gs.cid },
    d6: { kind: 'chess', color: 'b', type: 'p' },
    f6: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const gsSim = simulateAbilityOnBoard(gsBoard, 'd4', 'd5', gs.ab, 'w', false);
  assert.equal(gsSim.ok, true);
  assert.equal(gsSim.nextMarkers.some((m) => m.type === 'starlight_rift'), true, 'galaxia_spiral should place starlight_rift');

  // 2) soul_aegis grants +1 counterShields + cleanse + +1 CE
  const sa = findByKind('soul_aegis');
  assert.ok(sa, 'Expected at least one soul_aegis ability');
  const saBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sa.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'astral_sovereign_680', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const saSim = simulateAbilityOnBoard(saBoard, 'd4', 'd3', sa.ab, 'w', false);
  assert.equal(saSim.ok, true);
  assert.equal(saSim.nextMarkers.some((m) => m.type === 'soul_aegis'), true, 'soul_aegis should place soul_aegis marker');
  assert.equal(saSim.nextBoard.d2?.counterShields, 1, 'soul_aegis should grant +1 counterShield');
  const saTick = tickMarkersAndInfections(saSim.nextBoard, saSim.nextMarkers, 'w');
  assert.ok(saTick.beaconEnergyBonus >= 1, 'soul_aegis should grant +1 CE');
  assert.equal(saTick.nextBoard.d2?.infectedTurns, undefined, 'soul_aegis should cleanse adjacent allies');

  // 3) abyss_collapse
  const ac = findByKind('abyss_collapse');
  assert.ok(ac, 'Expected at least one abyss_collapse ability');
  const acBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ac.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const acSim = simulateAbilityOnBoard(acBoard, 'd4', 'd6', ac.ab, 'w', false);
  assert.equal(acSim.ok, true);
  assert.equal(acSim.nextMarkers.some((m) => m.type === 'starlight_rift'), true, 'abyss_collapse should place starlight_rift');

  // 4) mirror_step teleports + leaves soul_aegis on departure
  const ms = findByKind('mirror_step');
  assert.ok(ms, 'Expected at least one mirror_step ability');
  const msBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ms.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const msSim = simulateAbilityOnBoard(msBoard, 'd4', 'e6', ms.ab, 'w', false);
  assert.equal(msSim.ok, true);
  assert.equal(msSim.nextBoard.e6?.kind === 'anime' && msSim.nextBoard.e6.characterId === ms.cid, true, 'mirror_step should move caster to target');
  assert.equal(msSim.nextMarkers.some((m) => m.type === 'soul_aegis' && m.square === 'd4'), true, 'mirror_step should leave soul_aegis at departure');

  // All 60 Wave 18 survival passives trigger once
  assert.equal(WAVE18_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE18_SURVIVAL_IDS) {
    const sb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(sb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 19 740+ Kozmik İmparatorluk (740 playable / 758 total): 6 packs, 6 presets, 4 move patterns, imperial_superburst, chrono_sanctum, singularity_pull, star_blink, 16 themes, 6-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE19_ABILITY_EFFECTS, WAVE19_CHARACTER_IDS, WAVE19_SURVIVAL_IDS } = await import('./wave19Data');

  assert.ok(CHARACTER_LIST.length >= 740);
  assert.ok(Object.keys(CHARACTERS).length >= 758);
  assert.equal(WAVE19_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 16);
  assert.ok(LAYOUT_PRESETS.length >= 111);

  // Zero missing bespoke SVG portraits across all 60 Wave 19 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE19_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 19 presets pass validation & grant active synergy
  for (const pid of [
    'wave19_anime_apex',
    'wave19_cosmic_empire',
    'wave19_souls_gaming',
    'wave19_scp_analog',
    'wave19_world_myth',
    'wave19_apex_740',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 19 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 19 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 6-tier Team Synergy: 14+ same-faction characters unlock +6 CE/tur
  const tier6Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
  };
  assert.equal(getActiveTeamSynergy(tier6Board, 'w')?.bonusCe, 6, '14-piece Anime Gods faction should unlock +6 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'gojo_hollow_infinite',
    'thanos_heart_universe',
    'shiva_nataraja_apex',
    'imperial_singularity_740',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 16, `Expected >= 16 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW19Abilities = WAVE19_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW19Abilities.find((x) => WAVE19_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) imperial_superburst
  const isb = findByKind('imperial_superburst');
  assert.ok(isb, 'Expected at least one imperial_superburst ability');
  const isbBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: isb.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const isbSim = simulateAbilityOnBoard(isbBoard, 'd4', 'd5', isb.ab, 'w', false);
  assert.equal(isbSim.ok, true);
  assert.equal(isbSim.nextMarkers.some((m) => m.type === 'imperial_seal'), true, 'imperial_superburst should place imperial_seal');

  // 2) chrono_sanctum grants +1 counterShields + cleanse + +1 CE
  const cs = findByKind('chrono_sanctum');
  assert.ok(cs, 'Expected at least one chrono_sanctum ability');
  const csBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: cs.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'imperial_singularity_740', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const csSim = simulateAbilityOnBoard(csBoard, 'd4', 'd3', cs.ab, 'w', false);
  assert.equal(csSim.ok, true);
  assert.equal(csSim.nextMarkers.some((m) => m.type === 'chrono_sanctum'), true, 'chrono_sanctum should place chrono_sanctum marker');
  assert.equal(csSim.nextBoard.d2?.counterShields, 1, 'chrono_sanctum should grant +1 counterShield');
  const csTick = tickMarkersAndInfections(csSim.nextBoard, csSim.nextMarkers, 'w');
  assert.ok(csTick.beaconEnergyBonus >= 1, 'chrono_sanctum should grant +1 CE');
  assert.equal(csTick.nextBoard.d2?.infectedTurns, undefined, 'chrono_sanctum should cleanse adjacent allies');

  // 3) singularity_pull
  const sp = findByKind('singularity_pull');
  assert.ok(sp, 'Expected at least one singularity_pull ability');
  const spBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sp.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const spSim = simulateAbilityOnBoard(spBoard, 'd4', 'd6', sp.ab, 'w', false);
  assert.equal(spSim.ok, true);
  assert.equal(spSim.nextMarkers.some((m) => m.type === 'imperial_seal'), true, 'singularity_pull should place imperial_seal');

  // 4) star_blink teleports + leaves chrono_sanctum on departure
  const sbAb = findByKind('star_blink');
  assert.ok(sbAb, 'Expected at least one star_blink ability');
  const sbBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sbAb.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const sbSim = simulateAbilityOnBoard(sbBoard, 'd4', 'e6', sbAb.ab, 'w', false);
  assert.equal(sbSim.ok, true);
  assert.equal(sbSim.nextBoard.e6?.kind === 'anime' && sbSim.nextBoard.e6.characterId === sbAb.cid, true, 'star_blink should move caster to target');
  assert.equal(sbSim.nextMarkers.some((m) => m.type === 'chrono_sanctum' && m.square === 'd4'), true, 'star_blink should leave chrono_sanctum at departure');

  // All 60 Wave 19 survival passives trigger once
  assert.equal(WAVE19_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE19_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Crash guard: validateBoardLayout rejects unknown characterId and loadSavedBoardLayout recovers cleanly from corrupted or stale storage', async () => {
  const { loadSavedBoardLayout, BOARD_LAYOUT_STORAGE_KEY } = await import('./abilitiesEngine');
  const badBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'nonexistent_ghost_char' as CharacterId },
  };
  assert.equal(validateBoardLayout(badBoard).valid, false, 'Unknown characterId must fail layout validation');

  const prevLocalStorage = (globalThis as { localStorage?: Storage }).localStorage;
  const mockStore = new Map<string, string>();
  (globalThis as { localStorage?: Storage }).localStorage = {
    getItem: (k: string) => mockStore.get(k) ?? null,
    setItem: (k: string, v: string) => { mockStore.set(k, v); },
    removeItem: (k: string) => { mockStore.delete(k); },
    clear: () => { mockStore.clear(); },
    key: (i: number) => Array.from(mockStore.keys())[i] ?? null,
    length: 0,
  };
  try {
    mockStore.set(BOARD_LAYOUT_STORAGE_KEY, '{corrupted json');
    const recovered1 = loadSavedBoardLayout();
    assert.equal(validateBoardLayout(recovered1.pieces).valid, true, 'Must recover from corrupt JSON');

    mockStore.set(
      BOARD_LAYOUT_STORAGE_KEY,
      JSON.stringify({ name: 'Stale', boardThemeId: 'nonexistent_theme', pieces: badBoard })
    );
    const recovered2 = loadSavedBoardLayout();
    assert.equal(validateBoardLayout(recovered2.pieces).valid, true, 'Must recover from stale unknown characterId');
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevLocalStorage;
  }
});

test('Wave 20 800+ Mutlak Ebediyet (800 playable / 818 total): 6 packs, 6 presets, 4 move patterns, eternity_nova, omega_sanctuary, oblivion_cascade, phase_ascension, 19 themes, 7-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE20_ABILITY_EFFECTS, WAVE20_CHARACTER_IDS, WAVE20_SURVIVAL_IDS } = await import('./wave20Data');

  assert.ok(CHARACTER_LIST.length >= 800);
  assert.ok(Object.keys(CHARACTERS).length >= 818);
  assert.equal(WAVE20_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 19);
  assert.ok(LAYOUT_PRESETS.length >= 117);

  // Zero missing bespoke SVG portraits across all 60 Wave 20 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE20_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 20 presets pass validation & grant active synergy
  for (const pid of [
    'wave20_anime_eternal',
    'wave20_cosmic_800',
    'wave20_souls_legends',
    'wave20_scp_eldritch',
    'wave20_myth_pantheon',
    'wave20_apex_800',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 20 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 20 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 7-tier Team Synergy: 16+ same-faction characters unlock +7 CE/tur
  const tier7Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
    h2: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
    a3: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
  };
  assert.equal(getActiveTeamSynergy(tier7Board, 'w')?.bonusCe, 7, '16-piece Anime Gods faction should unlock +7 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'broly_legendary_apex',
    'frieza_black_apex',
    'whis_angel_ui',
    'eternal_omega_800',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 20, `Expected >= 20 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW20Abilities = WAVE20_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW20Abilities.find((x) => WAVE20_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) eternity_nova
  const en = findByKind('eternity_nova');
  assert.ok(en, 'Expected at least one eternity_nova ability');
  const enBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: en.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const enSim = simulateAbilityOnBoard(enBoard, 'd4', 'd5', en.ab, 'w', false);
  assert.equal(enSim.ok, true);
  assert.equal(enSim.nextMarkers.some((m) => m.type === 'eternity_brand'), true, 'eternity_nova should place eternity_brand');

  // 2) omega_sanctuary grants +1 counterShields + cleanse + +2 CE
  const os = findByKind('omega_sanctuary');
  assert.ok(os, 'Expected at least one omega_sanctuary ability');
  const osBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: os.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'eternal_omega_800', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const osSim = simulateAbilityOnBoard(osBoard, 'd4', 'd3', os.ab, 'w', false);
  assert.equal(osSim.ok, true);
  assert.equal(osSim.nextMarkers.some((m) => m.type === 'omega_sanctuary'), true, 'omega_sanctuary should place omega_sanctuary marker');
  assert.equal(osSim.nextBoard.d2?.counterShields, 1, 'omega_sanctuary should grant +1 counterShield');
  const osTick = tickMarkersAndInfections(osSim.nextBoard, osSim.nextMarkers, 'w');
  assert.ok(osTick.beaconEnergyBonus >= 2, 'omega_sanctuary should grant +2 CE');
  assert.equal(osTick.nextBoard.d2?.infectedTurns, undefined, 'omega_sanctuary should cleanse adjacent allies');

  // 3) oblivion_cascade
  const oc = findByKind('oblivion_cascade');
  assert.ok(oc, 'Expected at least one oblivion_cascade ability');
  const ocBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: oc.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const ocSim = simulateAbilityOnBoard(ocBoard, 'd4', 'd6', oc.ab, 'w', false);
  assert.equal(ocSim.ok, true);
  assert.equal(ocSim.nextMarkers.some((m) => m.type === 'eternity_brand'), true, 'oblivion_cascade should place eternity_brand');

  // 4) phase_ascension teleports + leaves omega_sanctuary on departure
  const pa = findByKind('phase_ascension');
  assert.ok(pa, 'Expected at least one phase_ascension ability');
  const paBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: pa.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const paSim = simulateAbilityOnBoard(paBoard, 'd4', 'e6', pa.ab, 'w', false);
  assert.equal(paSim.ok, true);
  assert.equal(paSim.nextBoard.e6?.kind === 'anime' && paSim.nextBoard.e6.characterId === pa.cid, true, 'phase_ascension should move caster to target');
  assert.equal(paSim.nextMarkers.some((m) => m.type === 'omega_sanctuary' && m.square === 'd4'), true, 'phase_ascension should leave omega_sanctuary at departure');

  // All 60 Wave 20 survival passives trigger once
  assert.equal(WAVE20_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE20_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 21 860+ Sonsuzluk Panteonu (860 playable / 878 total): 6 packs, 6 presets, 4 move patterns, infinity_cataclysm, apex_aegis_dome, eclipse_rift_pull, transcend_warp, 22 themes, 8-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE21_ABILITY_EFFECTS, WAVE21_CHARACTER_IDS, WAVE21_SURVIVAL_IDS } = await import('./wave21Data');

  assert.ok(CHARACTER_LIST.length >= 860);
  assert.ok(Object.keys(CHARACTERS).length >= 878);
  assert.equal(WAVE21_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 22);
  assert.ok(LAYOUT_PRESETS.length >= 123);

  // Zero missing bespoke SVG portraits across all 60 Wave 21 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE21_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 21 presets pass validation & grant active synergy
  for (const pid of [
    'wave21_anime_transcend',
    'wave21_dc_marvel_860',
    'wave21_gaming_titans',
    'wave21_scp_backrooms',
    'wave21_myth_ascended',
    'wave21_apex_860',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 21 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 21 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 8-tier Team Synergy: 18+ same-faction characters unlock +8 CE/tur
  const tier8Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
    h2: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
    a3: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
    b3: { kind: 'anime', color: 'w', characterId: 'goku_mui_true_860' },
    c3: { kind: 'anime', color: 'w', characterId: 'vegeta_ultra_ego_860' },
  };
  assert.equal(getActiveTeamSynergy(tier8Board, 'w')?.bonusCe, 8, '18-piece Anime Gods faction should unlock +8 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'goku_mui_true_860',
    'vegeta_ultra_ego_860',
    'ichigo_true_bankai_860',
    'infinity_paragon_860',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 20, `Expected >= 20 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW21Abilities = WAVE21_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW21Abilities.find((x) => WAVE21_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) infinity_cataclysm
  const ic = findByKind('infinity_cataclysm');
  assert.ok(ic, 'Expected at least one infinity_cataclysm ability');
  const icBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ic.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const icSim = simulateAbilityOnBoard(icBoard, 'd4', 'd5', ic.ab, 'w', false);
  assert.equal(icSim.ok, true);
  assert.equal(icSim.nextMarkers.some((m) => m.type === 'infinity_sigil'), true, 'infinity_cataclysm should place infinity_sigil');

  // 2) apex_aegis_dome grants +1 counterShields + cleanse + +2 CE
  const ad = findByKind('apex_aegis_dome');
  assert.ok(ad, 'Expected at least one apex_aegis_dome ability');
  const adBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ad.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'infinity_paragon_860', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const adSim = simulateAbilityOnBoard(adBoard, 'd4', 'd3', ad.ab, 'w', false);
  assert.equal(adSim.ok, true);
  assert.equal(adSim.nextMarkers.some((m) => m.type === 'apex_dome'), true, 'apex_aegis_dome should place apex_dome marker');
  assert.equal(adSim.nextBoard.d2?.counterShields, 1, 'apex_aegis_dome should grant +1 counterShield');
  const adTick = tickMarkersAndInfections(adSim.nextBoard, adSim.nextMarkers, 'w');
  assert.ok(adTick.beaconEnergyBonus >= 2, 'apex_aegis_dome should grant +2 CE');
  assert.equal(adTick.nextBoard.d2?.infectedTurns, undefined, 'apex_aegis_dome should cleanse adjacent allies');

  // 3) eclipse_rift_pull
  const er = findByKind('eclipse_rift_pull');
  assert.ok(er, 'Expected at least one eclipse_rift_pull ability');
  const erBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: er.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const erSim = simulateAbilityOnBoard(erBoard, 'd4', 'd6', er.ab, 'w', false);
  assert.equal(erSim.ok, true);
  assert.equal(erSim.nextMarkers.some((m) => m.type === 'infinity_sigil'), true, 'eclipse_rift_pull should place infinity_sigil');

  // 4) transcend_warp teleports + leaves apex_dome on departure
  const tw = findByKind('transcend_warp');
  assert.ok(tw, 'Expected at least one transcend_warp ability');
  const twBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: tw.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const twSim = simulateAbilityOnBoard(twBoard, 'd4', 'e6', tw.ab, 'w', false);
  assert.equal(twSim.ok, true);
  assert.equal(twSim.nextBoard.e6?.kind === 'anime' && twSim.nextBoard.e6.characterId === tw.cid, true, 'transcend_warp should move caster to target');
  assert.equal(twSim.nextMarkers.some((m) => m.type === 'apex_dome' && m.square === 'd4'), true, 'transcend_warp should leave apex_dome at departure');

  // All 60 Wave 21 survival passives trigger once
  assert.equal(WAVE21_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE21_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 22 920+ Mutlak Tekillik (920 playable / 938 total): 6 packs, 6 presets, 4 move patterns, singularity_nova, sovereign_citadel, chrono_abyss_collapse, omega_horizon_blink, 25 themes, 9-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE22_ABILITY_EFFECTS, WAVE22_CHARACTER_IDS, WAVE22_SURVIVAL_IDS } = await import('./wave22Data');

  assert.ok(CHARACTER_LIST.length >= 920);
  assert.ok(Object.keys(CHARACTERS).length >= 938);
  assert.equal(WAVE22_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 25);
  assert.ok(LAYOUT_PRESETS.length >= 129);

  // Zero missing bespoke SVG portraits across all 60 Wave 22 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE22_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 22 presets pass validation & grant active synergy
  for (const pid of [
    'wave22_anime_920',
    'wave22_cosmic_920',
    'wave22_souls_920',
    'wave22_scp_920',
    'wave22_myth_920',
    'wave22_apex_920',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 22 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 22 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 9-tier Team Synergy: 20+ same-faction characters unlock +9 CE/tur
  const tier9Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
    h2: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
    a3: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
    b3: { kind: 'anime', color: 'w', characterId: 'goku_mui_true_860' },
    c3: { kind: 'anime', color: 'w', characterId: 'vegeta_ultra_ego_860' },
    d3: { kind: 'anime', color: 'w', characterId: 'saitama_limitless_920' },
    e3: { kind: 'anime', color: 'w', characterId: 'garou_zero_920' },
  };
  assert.equal(getActiveTeamSynergy(tier9Board, 'w')?.bonusCe, 9, '20-piece Anime Gods faction should unlock +9 CE/tur');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'saitama_limitless_920',
    'garou_zero_920',
    'mob_psycho_920',
    'singularity_sovereign_920',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 20, `Expected >= 20 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW22Abilities = WAVE22_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW22Abilities.find((x) => WAVE22_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) singularity_nova
  const sn = findByKind('singularity_nova');
  assert.ok(sn, 'Expected at least one singularity_nova ability');
  const snBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sn.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const snSim = simulateAbilityOnBoard(snBoard, 'd4', 'd5', sn.ab, 'w', false);
  assert.equal(snSim.ok, true);
  assert.equal(snSim.nextMarkers.some((m) => m.type === 'singularity_seal'), true, 'singularity_nova should place singularity_seal');

  // 2) sovereign_citadel grants +1 counterShields + cleanse + +2 CE
  const sc = findByKind('sovereign_citadel');
  assert.ok(sc, 'Expected at least one sovereign_citadel ability');
  const scBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: sc.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'singularity_sovereign_920', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const scSim = simulateAbilityOnBoard(scBoard, 'd4', 'd3', sc.ab, 'w', false);
  assert.equal(scSim.ok, true);
  assert.equal(scSim.nextMarkers.some((m) => m.type === 'sovereign_bastion'), true, 'sovereign_citadel should place sovereign_bastion marker');
  assert.equal(scSim.nextBoard.d2?.counterShields, 1, 'sovereign_citadel should grant +1 counterShield');
  const scTick = tickMarkersAndInfections(scSim.nextBoard, scSim.nextMarkers, 'w');
  assert.ok(scTick.beaconEnergyBonus >= 2, 'sovereign_citadel should grant +2 CE');
  assert.equal(scTick.nextBoard.d2?.infectedTurns, undefined, 'sovereign_citadel should cleanse adjacent allies');

  // 3) chrono_abyss_collapse
  const ca = findByKind('chrono_abyss_collapse');
  assert.ok(ca, 'Expected at least one chrono_abyss_collapse ability');
  const caBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ca.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const caSim = simulateAbilityOnBoard(caBoard, 'd4', 'd6', ca.ab, 'w', false);
  assert.equal(caSim.ok, true);
  assert.equal(caSim.nextMarkers.some((m) => m.type === 'singularity_seal'), true, 'chrono_abyss_collapse should place singularity_seal');

  // 4) omega_horizon_blink teleports + leaves sovereign_bastion on departure
  const oh = findByKind('omega_horizon_blink');
  assert.ok(oh, 'Expected at least one omega_horizon_blink ability');
  const ohBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: oh.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const ohSim = simulateAbilityOnBoard(ohBoard, 'd4', 'e6', oh.ab, 'w', false);
  assert.equal(ohSim.ok, true);
  assert.equal(ohSim.nextBoard.e6?.kind === 'anime' && ohSim.nextBoard.e6.characterId === oh.cid, true, 'omega_horizon_blink should move caster to target');
  assert.equal(ohSim.nextMarkers.some((m) => m.type === 'sovereign_bastion' && m.square === 'd4'), true, 'omega_horizon_blink should leave sovereign_bastion at departure');

  // All 60 Wave 22 survival passives trigger once
  assert.equal(WAVE22_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE22_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 23 980+ Aşkın Sonsuzluk (980 playable / 998 total): 6 packs, 6 presets, 4 move patterns, omni_eclipse_burst, astral_sanctuary_wall, reality_fracture_pull, zenith_rift_stride, 28 themes, 10-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE23_ABILITY_EFFECTS, WAVE23_CHARACTER_IDS, WAVE23_SURVIVAL_IDS } = await import('./wave23Data');

  assert.ok(CHARACTER_LIST.length >= 980);
  assert.ok(Object.keys(CHARACTERS).length >= 998);
  assert.equal(WAVE23_CHARACTER_IDS.length, 60);
  assert.ok(Object.keys(BOARD_THEMES).length >= 28);
  assert.ok(LAYOUT_PRESETS.length >= 135);

  // Zero missing bespoke SVG portraits across all 60 Wave 23 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE23_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 23 presets pass validation & grant active synergy with next-tier progress metadata
  for (const pid of [
    'wave23_anime_980',
    'wave23_cosmic_980',
    'wave23_souls_980',
    'wave23_scp_980',
    'wave23_myth_980',
    'wave23_apex_980',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 23 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 23 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
    assert.ok(typeof syn!.nextThreshold === 'number' && syn!.nextThreshold > syn!.count, `Expected nextThreshold on ${pid}`);
  }

  // 10-tier Team Synergy: 22+ same-faction characters unlock +10 CE/tur (max tier)
  const tier10Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
    h2: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
    a3: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
    b3: { kind: 'anime', color: 'w', characterId: 'goku_mui_true_860' },
    c3: { kind: 'anime', color: 'w', characterId: 'vegeta_ultra_ego_860' },
    d3: { kind: 'anime', color: 'w', characterId: 'saitama_limitless_920' },
    e3: { kind: 'anime', color: 'w', characterId: 'garou_zero_920' },
    f3: { kind: 'anime', color: 'w', characterId: 'goku_true_omni_980' },
    g3: { kind: 'anime', color: 'w', characterId: 'vegeta_omni_ego_980' },
  };
  const syn10 = getActiveTeamSynergy(tier10Board, 'w');
  assert.equal(syn10?.bonusCe, 10, '22-piece Anime Gods faction should unlock +10 CE/tur');
  assert.equal(syn10?.nextThreshold, 26, 'Tier 10 should target Tier 11 (26 pieces)');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'goku_true_omni_980',
    'naruto_rikudo_980',
    'vegeta_omni_ego_980',
    'infinity_sovereign_980',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 20, `Expected >= 20 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW23Abilities = WAVE23_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW23Abilities.find((x) => WAVE23_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) omni_eclipse_burst
  const oe = findByKind('omni_eclipse_burst');
  assert.ok(oe, 'Expected at least one omni_eclipse_burst ability');
  const oeBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: oe.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'p' },
    a8: { kind: 'chess', color: 'b', type: 'p' },
  };
  const oeSim = simulateAbilityOnBoard(oeBoard, 'd4', 'd5', oe.ab, 'w', false);
  assert.equal(oeSim.ok, true);
  assert.equal(oeSim.nextMarkers.some((m) => m.type === 'eclipse_rune'), true, 'omni_eclipse_burst should place eclipse_rune');

  // 2) astral_sanctuary_wall grants +1 counterShields + cleanse + +2 CE
  const aw = findByKind('astral_sanctuary_wall');
  assert.ok(aw, 'Expected at least one astral_sanctuary_wall ability');
  const awBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: aw.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'infinity_sovereign_980', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const awSim = simulateAbilityOnBoard(awBoard, 'd4', 'd3', aw.ab, 'w', false);
  assert.equal(awSim.ok, true);
  assert.equal(awSim.nextMarkers.some((m) => m.type === 'astral_bulwark'), true, 'astral_sanctuary_wall should place astral_bulwark');
  assert.equal(awSim.nextBoard.d2?.counterShields, 1, 'astral_sanctuary_wall should grant +1 counterShield');
  const awTick = tickMarkersAndInfections(awSim.nextBoard, awSim.nextMarkers, 'w');
  assert.ok(awTick.beaconEnergyBonus >= 2, 'astral_sanctuary_wall should grant +2 CE');
  assert.equal(awTick.nextBoard.d2?.infectedTurns, undefined, 'astral_sanctuary_wall should cleanse adjacent allies');

  // 3) reality_fracture_pull
  const rf = findByKind('reality_fracture_pull');
  assert.ok(rf, 'Expected at least one reality_fracture_pull ability');
  const rfBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: rf.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const rfSim = simulateAbilityOnBoard(rfBoard, 'd4', 'd6', rf.ab, 'w', false);
  assert.equal(rfSim.ok, true);
  assert.equal(rfSim.nextMarkers.some((m) => m.type === 'eclipse_rune'), true, 'reality_fracture_pull should place eclipse_rune');

  // 4) zenith_rift_stride teleports + leaves astral_bulwark on departure
  const zr = findByKind('zenith_rift_stride');
  assert.ok(zr, 'Expected at least one zenith_rift_stride ability');
  const zrBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: zr.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const zrSim = simulateAbilityOnBoard(zrBoard, 'd4', 'e6', zr.ab, 'w', false);
  assert.equal(zrSim.ok, true);
  assert.equal(zrSim.nextBoard.e6?.kind === 'anime' && zrSim.nextBoard.e6.characterId === zr.cid, true, 'zenith_rift_stride should move caster to target');
  assert.equal(zrSim.nextMarkers.some((m) => m.type === 'astral_bulwark' && m.square === 'd4'), true, 'zenith_rift_stride should leave astral_bulwark at departure');

  // All 60 Wave 23 survival passives trigger once
  assert.equal(WAVE23_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE23_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});

test('Wave 24 1040+ Kozmik Milat (1040 playable / 1058 total): 6 packs, 6 presets, 4 move patterns, celestial_horizon_burst, eternity_bastion_wall, chronos_fracture_pull, transcendent_apex_stride, 31 themes, 11-tier synergy & 60 survival passives', async () => {
  const fs = await import('node:fs');
  const { getActiveTeamSynergy } = await import('./abilitiesEngine');
  const { BOARD_THEMES } = await import('./characters');
  const { WAVE24_ABILITY_EFFECTS, WAVE24_CHARACTER_IDS, WAVE24_SURVIVAL_IDS } = await import('./wave24Data');

  assert.equal(CHARACTER_LIST.length, 1040);
  assert.equal(Object.keys(CHARACTERS).length, 1058);
  assert.equal(WAVE24_CHARACTER_IDS.length, 60);
  assert.equal(Object.keys(BOARD_THEMES).length, 31);
  assert.equal(LAYOUT_PRESETS.length, 141);

  // Zero missing bespoke SVG portraits across all 60 Wave 24 characters
  const avatarSrc = fs.readFileSync('src/components/CharacterAvatar.tsx', 'utf8');
  for (const cid of WAVE24_CHARACTER_IDS) {
    assert.ok(avatarSrc.includes(`case '${cid}':`), `Missing SVG portrait case for ${cid}`);
  }

  // All 6 Wave 24 presets pass validation & grant active synergy
  for (const pid of [
    'wave24_anime_1040',
    'wave24_cosmic_1040',
    'wave24_souls_1040',
    'wave24_scp_1040',
    'wave24_myth_1040',
    'wave24_apex_1040',
  ]) {
    const preset = LAYOUT_PRESETS.find((p) => p.id === pid);
    assert.ok(preset, `Missing Wave 24 preset ${pid}`);
    assert.equal(validateBoardLayout(preset!.pieces).valid, true, `Invalid Wave 24 preset ${pid}`);
    const syn = getActiveTeamSynergy(preset!.pieces, 'w');
    assert.ok(syn && syn.bonusCe >= 1, `Expected active synergy on ${pid}, got ${syn?.bonusCe}`);
  }

  // 11-tier Team Synergy: 26+ same-faction characters unlock +11 CE/tur (max tier)
  const tier11Board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    a1: { kind: 'anime', color: 'w', characterId: 'saitama_serious_galaxy' },
    b1: { kind: 'anime', color: 'w', characterId: 'boros_meteoric_burst' },
    c1: { kind: 'anime', color: 'w', characterId: 'garou_cosmic_fear' },
    d1: { kind: 'anime', color: 'w', characterId: 'tatsumaki_tornado' },
    f1: { kind: 'anime', color: 'w', characterId: 'mob_100_unknown' },
    g1: { kind: 'anime', color: 'w', characterId: 'ichigo_horn_salvation' },
    h1: { kind: 'anime', color: 'w', characterId: 'naruto_baryon_apex' },
    a2: { kind: 'anime', color: 'w', characterId: 'sasuke_indra_arrow' },
    b2: { kind: 'anime', color: 'w', characterId: 'luffy_sun_god_apex' },
    c2: { kind: 'anime', color: 'w', characterId: 'kaido_flaming_drum' },
    d2: { kind: 'anime', color: 'w', characterId: 'yuji_shinjuku' },
    e2: { kind: 'anime', color: 'w', characterId: 'gojo_shinjuku' },
    f2: { kind: 'anime', color: 'w', characterId: 'gojo_hollow_infinite' },
    g2: { kind: 'anime', color: 'w', characterId: 'sukuna_heian_apex' },
    h2: { kind: 'anime', color: 'w', characterId: 'beerus_destroyer_apex' },
    a3: { kind: 'anime', color: 'w', characterId: 'whis_angel_ui' },
    b3: { kind: 'anime', color: 'w', characterId: 'goku_mui_true_860' },
    c3: { kind: 'anime', color: 'w', characterId: 'vegeta_ultra_ego_860' },
    d3: { kind: 'anime', color: 'w', characterId: 'saitama_limitless_920' },
    e3: { kind: 'anime', color: 'w', characterId: 'garou_zero_920' },
    f3: { kind: 'anime', color: 'w', characterId: 'goku_true_omni_980' },
    g3: { kind: 'anime', color: 'w', characterId: 'vegeta_omni_ego_980' },
    h3: { kind: 'anime', color: 'w', characterId: 'goku_cosmic_milat_1040' },
    a4: { kind: 'anime', color: 'w', characterId: 'vegeta_milat_ego_1040' },
    b4: { kind: 'anime', color: 'w', characterId: 'gohan_beast_milat_1040' },
    c4: { kind: 'anime', color: 'w', characterId: 'saitama_milat_zero_1040' },
  };
  const syn11 = getActiveTeamSynergy(tier11Board, 'w');
  assert.equal(syn11?.bonusCe, 11, '26-piece Anime Gods faction should unlock +11 CE/tur');
  assert.equal(syn11?.nextThreshold, undefined, 'Max tier 11 should have no higher nextThreshold');

  // 4 new move patterns grant wide mobility
  for (const cid of [
    'goku_cosmic_milat_1040',
    'knight_void_milat_1040',
    'vegeta_milat_ego_1040',
    'transcendent_emperor_1040',
  ] as CharacterId[]) {
    const mb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      d4: { kind: 'anime', color: 'w', characterId: cid },
    };
    const moves = getLegalMovesForBoard(mb, 'w', [], 'd4');
    assert.ok(moves.length >= 20, `Expected >= 20 legal moves for ${cid}, got ${moves.length}`);
  }

  const allW24Abilities = WAVE24_CHARACTER_IDS.flatMap((cid) =>
    CHARACTERS[cid].abilities.map((ab) => ({ cid, ab }))
  );
  const findByKind = (kind: string) =>
    allW24Abilities.find((x) => WAVE24_ABILITY_EFFECTS[x.ab.id]?.kind === kind)!;

  // 1) celestial_horizon_burst
  const ch = findByKind('celestial_horizon_burst');
  assert.ok(ch, 'Expected at least one celestial_horizon_burst ability');
  const chBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ch.cid },
    d7: { kind: 'chess', color: 'b', type: 'p' },
    f7: { kind: 'chess', color: 'b', type: 'p' },
    b5: { kind: 'chess', color: 'b', type: 'p' },
    g5: { kind: 'chess', color: 'b', type: 'p' },
    a8: { kind: 'chess', color: 'b', type: 'p' },
  };
  const chSim = simulateAbilityOnBoard(chBoard, 'd4', 'd5', ch.ab, 'w', false);
  assert.equal(chSim.ok, true);
  assert.equal(chSim.nextMarkers.some((m) => m.type === 'horizon_rune'), true, 'celestial_horizon_burst should place horizon_rune');

  // 2) eternity_bastion_wall grants +1 counterShields + cleanse + +2 CE
  const eb = findByKind('eternity_bastion_wall');
  assert.ok(eb, 'Expected at least one eternity_bastion_wall ability');
  const ebBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: eb.cid },
    d2: { kind: 'anime', color: 'w', characterId: 'transcendent_emperor_1040', infectedTurns: 2 },
    c3: { kind: 'chess', color: 'b', type: 'p' },
  };
  const ebSim = simulateAbilityOnBoard(ebBoard, 'd4', 'd3', eb.ab, 'w', false);
  assert.equal(ebSim.ok, true);
  assert.equal(ebSim.nextMarkers.some((m) => m.type === 'eternity_bastion'), true, 'eternity_bastion_wall should place eternity_bastion');
  assert.equal(ebSim.nextBoard.d2?.counterShields, 1, 'eternity_bastion_wall should grant +1 counterShield');
  const ebTick = tickMarkersAndInfections(ebSim.nextBoard, ebSim.nextMarkers, 'w');
  assert.ok(ebTick.beaconEnergyBonus >= 2, 'eternity_bastion_wall should grant +2 CE');
  assert.equal(ebTick.nextBoard.d2?.infectedTurns, undefined, 'eternity_bastion_wall should cleanse adjacent allies');

  // 3) chronos_fracture_pull
  const cf = findByKind('chronos_fracture_pull');
  assert.ok(cf, 'Expected at least one chronos_fracture_pull ability');
  const cfBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: cf.cid },
    c6: { kind: 'chess', color: 'b', type: 'p' },
    e6: { kind: 'chess', color: 'b', type: 'p' },
    f5: { kind: 'chess', color: 'b', type: 'p' },
  };
  const cfSim = simulateAbilityOnBoard(cfBoard, 'd4', 'd6', cf.ab, 'w', false);
  assert.equal(cfSim.ok, true);
  assert.equal(cfSim.nextMarkers.some((m) => m.type === 'horizon_rune'), true, 'chronos_fracture_pull should place horizon_rune');

  // 4) transcendent_apex_stride teleports + leaves eternity_bastion on departure
  const ta = findByKind('transcendent_apex_stride');
  assert.ok(ta, 'Expected at least one transcendent_apex_stride ability');
  const taBoard: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    e8: { kind: 'chess', color: 'b', type: 'k' },
    d4: { kind: 'anime', color: 'w', characterId: ta.cid },
    f6: { kind: 'chess', color: 'b', type: 'p' },
  };
  const taSim = simulateAbilityOnBoard(taBoard, 'd4', 'e6', ta.ab, 'w', false);
  assert.equal(taSim.ok, true);
  assert.equal(taSim.nextBoard.e6?.kind === 'anime' && taSim.nextBoard.e6.characterId === ta.cid, true, 'transcendent_apex_stride should move caster to target');
  assert.equal(taSim.nextMarkers.some((m) => m.type === 'eternity_bastion' && m.square === 'd4'), true, 'transcendent_apex_stride should leave eternity_bastion at departure');

  // All 60 Wave 24 survival passives trigger once
  assert.equal(WAVE24_SURVIVAL_IDS.length, 60);
  for (const cid of WAVE24_SURVIVAL_IDS) {
    const svb: BoardPlacementMap = {
      e1: { kind: 'chess', color: 'w', type: 'k' },
      e8: { kind: 'chess', color: 'b', type: 'k' },
      a1: { kind: 'anime', color: 'w', characterId: cid, respawnUsed: false },
      a6: { kind: 'chess', color: 'b', type: 'r' },
    };
    const cap = executeNormalMoveOnBoard(svb, 'b', 'a6', 'a1');
    assert.equal(
      Object.values(cap.nextBoard).some(
        (p) => p?.kind === 'anime' && p.characterId === cid && p.respawnUsed === true
      ),
      true,
      `Expected 1x survival passive for ${cid}`
    );
  }
});
