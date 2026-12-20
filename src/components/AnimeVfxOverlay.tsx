import React, { useEffect, useRef } from 'react';
import type { Square } from 'chess.js';
import { squareToCoords } from '../game/abilitiesEngine';
import { CHARACTERS } from '../game/characters';
import type { VfxEvent } from '../game/types';
import { CharacterAvatar } from './CharacterAvatar';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  shape: 'circle' | 'spark' | 'ring' | 'shard';
  rot: number;
  vRot: number;
  drag: number;
  gravity: number;
}

const POOL_SIZE = 240;

function getSquareCenter(sq: Square | undefined, size: number, flipped: boolean): { x: number; y: number } {
  if (!sq) return { x: size * 0.5, y: size * 0.5 };
  const { col, row } = squareToCoords(sq);
  const drawCol = flipped ? 7 - col : col;
  const drawRow = flipped ? 7 - row : row;
  const cell = size / 8;
  return {
    x: (drawCol + 0.5) * cell,
    y: (drawRow + 0.5) * cell,
  };
}

export function AnimeVfxOverlay({
  activeEvent,
  boardFlipped,
}: {
  activeEvent: VfxEvent | null;
  boardFlipped: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>(
    Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 3,
      color: '#fff',
      shape: 'circle',
      rot: 0,
      vRot: 0,
      drag: 0.94,
      gravity: 0,
    }))
  );
  const poolIdxRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!activeEvent) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(240, rect.width);
    const height = Math.max(240, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = width / 8;
    const casterPt = getSquareCenter(activeEvent.casterSquare, width, boardFlipped);
    const targetPt = getSquareCenter(
      activeEvent.targetSquare || activeEvent.affectedSquares[0],
      width,
      boardFlipped
    );

    const spawnBurst = (
      cx: number,
      cy: number,
      count: number,
      color: string,
      speed = 260,
      shape: Particle['shape'] = 'circle',
      gravity = 0
    ) => {
      const pool = particlesRef.current;
      for (let i = 0; i < count; i++) {
        const idx = poolIdxRef.current;
        poolIdxRef.current = (poolIdxRef.current + 1) % POOL_SIZE;
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const spd = speed * (0.45 + Math.random() * 0.85);
        pool[idx].active = true;
        pool[idx].x = cx;
        pool[idx].y = cy;
        pool[idx].vx = Math.cos(angle) * spd;
        pool[idx].vy = Math.sin(angle) * spd;
        pool[idx].life = 0;
        pool[idx].maxLife = 0.48 + Math.random() * 0.42;
        pool[idx].size = shape === 'spark' ? 4 + Math.random() * 6 : 2.5 + Math.random() * 4.5;
        pool[idx].color = color;
        pool[idx].shape = shape;
        pool[idx].rot = angle;
        pool[idx].vRot = (Math.random() - 0.5) * 9;
        pool[idx].drag = shape === 'spark' ? 0.91 : 0.94;
        pool[idx].gravity = gravity;
      }
    };

    // Initial burst depending on VFX type
    if (activeEvent.vfxType === 'hollow_purple') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#a855f7', 220);
      spawnBurst(targetPt.x, targetPt.y, 28, '#e879f9', 320);
    } else if (activeEvent.vfxType === 'za_warudo') {
      spawnBurst(width * 0.5, height * 0.5, 34, '#f59e0b', 360);
    } else if (activeEvent.vfxType === 'infinity_snap') {
      spawnBurst(casterPt.x, casterPt.y, 26, '#facc15', 300);
      for (const sq of activeEvent.affectedSquares) {
        const pt = getSquareCenter(sq, width, boardFlipped);
        spawnBurst(pt.x, pt.y, 18, '#a855f7', 240);
      }
    } else if (activeEvent.vfxType === 'checkmate_da') {
      spawnBurst(targetPt.x, targetPt.y, 40, '#fbbf24', 340);
    } else if (activeEvent.vfxType === 'angel_sword') {
      spawnBurst(targetPt.x, targetPt.y, 34, '#fde047', 350);
    } else if (activeEvent.vfxType === 'reverse_time') {
      spawnBurst(width * 0.5, height * 0.5, 32, '#38bdf8', 320);
    } else if (activeEvent.vfxType === 'orb_erase') {
      spawnBurst(targetPt.x, targetPt.y, 32, '#ec4899', 310);
    } else if (activeEvent.vfxType === 'red_laser') {
      spawnBurst(targetPt.x, targetPt.y, 28, '#ef4444', 320);
    } else if (activeEvent.vfxType === 'rage_slash') {
      spawnBurst(targetPt.x, targetPt.y, 34, '#38bdf8', 340);
    } else if (activeEvent.vfxType === 'vira_spikes') {
      spawnBurst(targetPt.x, targetPt.y, 32, '#ef4444', 320);
    } else if (activeEvent.vfxType === 'the_rook') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#facc15', 360);
    } else if (activeEvent.vfxType === 'ufo_beam') {
      spawnBurst(targetPt.x, targetPt.y, 30, '#4ade80', 300);
    } else if (activeEvent.vfxType === 'venom_blast') {
      spawnBurst(targetPt.x, targetPt.y, 34, '#84cc16', 330);
    } else if (activeEvent.vfxType === 'cerberus_charge') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#38bdf8', 240);
      spawnBurst(targetPt.x, targetPt.y, 36, '#e0f2fe', 340);
    } else if (activeEvent.vfxType === 'sniper_shot') {
      spawnBurst(casterPt.x, casterPt.y, 18, '#fbbf24', 200);
      spawnBurst(targetPt.x, targetPt.y, 38, '#f59e0b', 380);
    } else if (activeEvent.vfxType === 'beast_slash') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#84cc16', 350);
    } else if (activeEvent.vfxType === 'reaper_scythe') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#e11d48', 340);
    } else if (activeEvent.vfxType === 'phoenix_fire') {
      spawnBurst(casterPt.x, casterPt.y, 26, '#f97316', 280);
      spawnBurst(targetPt.x, targetPt.y, 40, '#fde047', 370);
    } else if (activeEvent.vfxType === 'necro_ritual') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#22c55e', 310);
    } else if (activeEvent.vfxType === 'rider_charge') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#ef4444', 280);
      spawnBurst(targetPt.x, targetPt.y, 36, '#f87171', 380);
    } else if (activeEvent.vfxType === 'scp_cure') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#10b981', 310);
    } else if (activeEvent.vfxType === 'hex_magic') {
      spawnBurst(targetPt.x, targetPt.y, 38, '#a855f7', 350);
    } else if (activeEvent.vfxType === 'soul_void') {
      spawnBurst(casterPt.x, casterPt.y, 20, '#e2e8f0', 220);
      spawnBurst(targetPt.x, targetPt.y, 38, '#94a3b8', 350);
    } else if (activeEvent.vfxType === 'silk_needle') {
      spawnBurst(casterPt.x, casterPt.y, 18, '#fb7185', 240);
      spawnBurst(targetPt.x, targetPt.y, 32, '#fda4af', 360);
    } else if (activeEvent.vfxType === 'radiance_light') {
      spawnBurst(targetPt.x, targetPt.y, 44, '#fde047', 380);
    } else if (activeEvent.vfxType === 'scarlet_flame') {
      spawnBurst(targetPt.x, targetPt.y, 38, '#ef4444', 360);
    } else if (activeEvent.vfxType === 'force_choke') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#dc2626', 330);
    } else if (activeEvent.vfxType === 'arcade_volt') {
      spawnBurst(targetPt.x, targetPt.y, 40, '#38bdf8', 390, 'spark');
    } else if (activeEvent.vfxType === 'black_hole') {
      spawnBurst(targetPt.x, targetPt.y, 44, '#a855f7', 310, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 36, '#312e81', 210, 'circle');
    } else if (activeEvent.vfxType === 'lightning_storm') {
      spawnBurst(targetPt.x, targetPt.y, 46, '#38bdf8', 420, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 24, '#fef08a', 320, 'spark');
    } else if (activeEvent.vfxType === 'dragon_breath') {
      spawnBurst(casterPt.x, casterPt.y, 28, '#f97316', 280, 'spark', -90);
      spawnBurst(targetPt.x, targetPt.y, 46, '#fde047', 360, 'circle', -120);
    } else if (activeEvent.vfxType === 'frost_blizzard') {
      spawnBurst(targetPt.x, targetPt.y, 48, '#bae6fd', 340, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 24, '#e0f2fe', 260, 'ring');
    } else if (activeEvent.vfxType === 'tsunami_wave') {
      spawnBurst(targetPt.x, targetPt.y, 46, '#22d3ee', 350, 'circle', 90);
      spawnBurst(targetPt.x, targetPt.y, 24, '#ecfeff', 280, 'ring');
    } else if (activeEvent.vfxType === 'solar_supernova') {
      spawnBurst(targetPt.x, targetPt.y, 50, '#fde047', 420, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 26, '#fb923c', 300, 'ring');
    } else if (activeEvent.vfxType === 'phantom_slash') {
      spawnBurst(targetPt.x, targetPt.y, 44, '#e879f9', 400, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 22, '#22d3ee', 340, 'shard');
    } else if (activeEvent.vfxType === 'arcane_runes') {
      spawnBurst(targetPt.x, targetPt.y, 36, '#38bdf8', 290, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 28, '#c084fc', 310, 'shard');
    } else if (activeEvent.vfxType === 'orbital_laser') {
      spawnBurst(targetPt.x, targetPt.y, 52, '#f43f5e', 440, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 26, '#fef08a', 320, 'ring');
    } else if (activeEvent.vfxType === 'crimson_portal') {
      spawnBurst(targetPt.x, targetPt.y, 42, '#dc2626', 330, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 32, '#c084fc', 270, 'spark');
    } else if (activeEvent.vfxType === 'anime_speedlines') {
      spawnBurst(targetPt.x, targetPt.y, 52, activeEvent.color || '#facc15', 460, 'spark');
    } else if (activeEvent.vfxType === 'shield_dome') {
      spawnBurst(targetPt.x, targetPt.y, 38, '#34d399', 300, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 24, '#fef08a', 240, 'shard');
    } else if (activeEvent.vfxType === 'omega_device') {
      spawnBurst(width * 0.5, height * 0.5, 40, '#22c55e', 420, 'ring');
      for (const sq of activeEvent.affectedSquares.slice(0, 10)) {
        const pt = getSquareCenter(sq, width, boardFlipped);
        spawnBurst(pt.x, pt.y, 14, '#a855f7', 260, 'shard');
      }
    } else if (activeEvent.vfxType === 'hologram_clone') {
      spawnBurst(casterPt.x, casterPt.y, 16, '#22d3ee', 200, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 38, '#38bdf8', 310, 'ring');
    } else if (activeEvent.vfxType === 'portal_laser_barrage') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#4ade80', 260, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 44, '#22d3ee', 430, 'spark');
      for (const sq of activeEvent.affectedSquares.slice(0, 6)) {
        const pt = getSquareCenter(sq, width, boardFlipped);
        spawnBurst(pt.x, pt.y, 10, '#4ade80', 300, 'spark');
      }
    } else if (activeEvent.vfxType === 'cyber_glitch_hack') {
      spawnBurst(casterPt.x, casterPt.y, 20, '#10b981', 260, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 40, '#22d3ee', 350, 'spark');
      for (const sq of activeEvent.affectedSquares.slice(0, 6)) {
        const pt = getSquareCenter(sq, width, boardFlipped);
        spawnBurst(pt.x, pt.y, 10, '#4ade80', 240, 'shard');
      }
    } else if (activeEvent.vfxType === 'celestial_meteor') {
      spawnBurst(targetPt.x, targetPt.y, 54, '#f97316', 440, 'spark', 140);
      spawnBurst(targetPt.x, targetPt.y, 28, '#fde047', 310, 'ring');
    } else if (activeEvent.vfxType === 'shadow_domain_slash') {
      spawnBurst(targetPt.x, targetPt.y, 48, '#e11d48', 420, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 26, '#a855f7', 340, 'shard');
    } else if (activeEvent.vfxType === 'infernal_chains') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#f97316', 280, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 46, '#ef4444', 390, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 20, '#fbbf24', 250, 'shard');
    } else if (activeEvent.vfxType === 'galactic_supernova') {
      spawnBurst(targetPt.x, targetPt.y, 54, '#facc15', 450, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 32, '#a855f7', 340, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 26, '#38bdf8', 310, 'shard');
    } else if (activeEvent.vfxType === 'chronos_shatter') {
      spawnBurst(targetPt.x, targetPt.y, 44, '#38bdf8', 380, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 30, '#f59e0b', 330, 'ring');
    } else if (activeEvent.vfxType === 'golden_requiem') {
      spawnBurst(targetPt.x, targetPt.y, 50, '#fde047', 420, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 26, '#eab308', 310, 'ring');
    } else if (activeEvent.vfxType === 'tremor_quake') {
      spawnBurst(targetPt.x, targetPt.y, 46, '#38bdf8', 410, 'shard', 180);
      spawnBurst(targetPt.x, targetPt.y, 28, '#f59e0b', 330, 'ring');
    } else if (activeEvent.vfxType === 'sun_breathing') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#f97316', 280, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 50, '#fbbf24', 430, 'spark', -80);
      spawnBurst(targetPt.x, targetPt.y, 26, '#ef4444', 320, 'ring');
    } else if (activeEvent.vfxType === 'thunder_godspeed') {
      spawnBurst(casterPt.x, casterPt.y, 26, '#fde047', 420, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 48, '#38bdf8', 460, 'spark');
    } else if (activeEvent.vfxType === 'alchemy_transmute') {
      spawnBurst(targetPt.x, targetPt.y, 38, '#38bdf8', 320, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 30, '#f43f5e', 300, 'shard');
    } else if (activeEvent.vfxType === 'cosmic_eclipse') {
      spawnBurst(targetPt.x, targetPt.y, 46, '#f43f5e', 380, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 34, '#a855f7', 350, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 28, '#fde047', 410, 'spark');
    } else if (activeEvent.vfxType === 'ope_room') {
      spawnBurst(targetPt.x, targetPt.y, 42, '#22d3ee', 340, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 28, '#e0f2fe', 360, 'shard');
    } else if (activeEvent.vfxType === 'adolla_burst') {
      spawnBurst(casterPt.x, casterPt.y, 24, '#ef4444', 320, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 48, '#fb923c', 440, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 24, '#fde047', 340, 'ring');
    } else if (activeEvent.vfxType === 'big_shot_beam') {
      spawnBurst(casterPt.x, casterPt.y, 22, '#f472b6', 300, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 48, '#facc15', 430, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 24, '#ec4899', 360, 'ring');
    } else if (activeEvent.vfxType === 'cosmic_judgment') {
      spawnBurst(targetPt.x, targetPt.y, 50, '#fde047', 410, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 36, '#38bdf8', 390, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 30, '#ffffff', 450, 'spark');
    } else if (activeEvent.vfxType === 'dimensional_rift') {
      spawnBurst(targetPt.x, targetPt.y, 46, '#a855f7', 370, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 34, '#22d3ee', 340, 'shard');
    } else if (activeEvent.vfxType === 'divine_judgement_slash') {
      spawnBurst(targetPt.x, targetPt.y, 52, '#fde047', 450, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 28, '#f43f5e', 380, 'shard');
    } else if (activeEvent.vfxType === 'eldritch_storm') {
      spawnBurst(targetPt.x, targetPt.y, 54, '#e11d48', 410, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 34, '#8b5cf6', 350, 'ring');
    } else if (activeEvent.vfxType === 'astral_nova') {
      spawnBurst(targetPt.x, targetPt.y, 52, '#38bdf8', 430, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 36, '#fde047', 420, 'spark');
    } else if (activeEvent.vfxType === 'doom_mystic_sigil') {
      spawnBurst(targetPt.x, targetPt.y, 44, '#10b981', 340, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 30, '#f59e0b', 310, 'spark');
    } else if (activeEvent.vfxType === 'battleworld_decree') {
      spawnBurst(targetPt.x, targetPt.y, 56, '#fde047', 460, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 38, '#f8fafc', 440, 'spark');
    } else if (activeEvent.vfxType === 'multiverse_portal_army') {
      spawnBurst(targetPt.x, targetPt.y, 48, '#22c55e', 380, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 36, '#a855f7', 360, 'shard');
    } else if (activeEvent.vfxType === 'chaos_reality_crush') {
      spawnBurst(targetPt.x, targetPt.y, 60, '#e11d48', 480, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 40, '#9333ea', 420, 'ring');
    } else if (activeEvent.vfxType === 'reality_fracture_wave') {
      spawnBurst(targetPt.x, targetPt.y, 52, '#e879f9', 460, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 38, '#38bdf8', 400, 'ring');
    } else if (activeEvent.vfxType === 'celestial_judgment_beam') {
      spawnBurst(targetPt.x, targetPt.y, 48, '#facc15', 490, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 32, '#ffffff', 420, 'ring');
    } else if (activeEvent.vfxType === 'quantum_collapse') {
      spawnBurst(targetPt.x, targetPt.y, 54, '#06b6d4', 440, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 36, '#a5f3fc', 380, 'shard');
    } else if (activeEvent.vfxType === 'entropy_nova') {
      spawnBurst(targetPt.x, targetPt.y, 64, '#ef4444', 520, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 44, '#7c3aed', 450, 'ring');
    } else if (activeEvent.vfxType === 'omniversal_ascension') {
      spawnBurst(targetPt.x, targetPt.y, 68, '#fde047', 540, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 46, '#ffffff', 460, 'ring');
    } else if (activeEvent.vfxType === 'oblivion_cross_blast') {
      spawnBurst(targetPt.x, targetPt.y, 62, '#d946ef', 520, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 40, '#f43f5e', 440, 'ring');
    } else if (activeEvent.vfxType === 'astral_obelisk_pulse') {
      spawnBurst(targetPt.x, targetPt.y, 50, '#38bdf8', 420, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 34, '#fde047', 380, 'spark');
    } else if (activeEvent.vfxType === 'outer_god_collapse') {
      spawnBurst(targetPt.x, targetPt.y, 70, '#14b8a6', 500, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 48, '#a855f7', 460, 'ring');
    } else if (activeEvent.vfxType === 'eclipse_x_blast') {
      spawnBurst(targetPt.x, targetPt.y, 72, '#ef4444', 540, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 44, '#fb923c', 460, 'ring');
    } else if (activeEvent.vfxType === 'chrono_nexus_wave') {
      spawnBurst(targetPt.x, targetPt.y, 58, '#22d3ee', 460, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 42, '#fde047', 420, 'spark');
    } else if (activeEvent.vfxType === 'chain_lightning_arc') {
      spawnBurst(targetPt.x, targetPt.y, 64, '#38bdf8', 560, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 38, '#a855f7', 480, 'shard');
    } else if (activeEvent.vfxType === 'scp_reality_tear') {
      spawnBurst(targetPt.x, targetPt.y, 74, '#dc2626', 520, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 50, '#7c3aed', 480, 'ring');
    } else if (activeEvent.vfxType === 'supernova_starburst') {
      spawnBurst(targetPt.x, targetPt.y, 82, '#fde047', 580, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 56, '#f97316', 520, 'shard');
    } else if (activeEvent.vfxType === 'prism_kaleidoscope') {
      spawnBurst(targetPt.x, targetPt.y, 68, '#38bdf8', 500, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 52, '#ec4899', 460, 'ring');
    } else if (activeEvent.vfxType === 'quantum_implosion') {
      spawnBurst(targetPt.x, targetPt.y, 66, '#818cf8', 510, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 48, '#22d3ee', 470, 'spark');
    } else if (activeEvent.vfxType === 'hydra_maelstrom') {
      spawnBurst(targetPt.x, targetPt.y, 74, '#f43f5e', 530, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 54, '#10b981', 490, 'ring');
    } else if (activeEvent.vfxType === 'galaxia_vortex') {
      spawnBurst(targetPt.x, targetPt.y, 88, '#38bdf8', 590, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 60, '#fde047', 540, 'ring');
    } else if (activeEvent.vfxType === 'aegis_sanctum_pulse') {
      spawnBurst(targetPt.x, targetPt.y, 64, '#34d399', 480, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 48, '#fde047', 450, 'spark');
    } else if (activeEvent.vfxType === 'rift_cataclysm') {
      spawnBurst(targetPt.x, targetPt.y, 84, '#f97316', 580, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 58, '#c084fc', 530, 'ring');
    } else if (activeEvent.vfxType === 'mirror_dimension_fold') {
      spawnBurst(targetPt.x, targetPt.y, 72, '#e879f9', 510, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 52, '#38bdf8', 480, 'ring');
    } else if (activeEvent.vfxType === 'imperial_star_nova') {
      spawnBurst(targetPt.x, targetPt.y, 92, '#fbbf24', 620, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 64, '#fef08a', 550, 'ring');
    } else if (activeEvent.vfxType === 'chrono_sanctum_dome') {
      spawnBurst(targetPt.x, targetPt.y, 68, '#22d3ee', 500, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 54, '#a5f3fc', 460, 'spark');
    } else if (activeEvent.vfxType === 'singularity_collapse') {
      spawnBurst(targetPt.x, targetPt.y, 88, '#c084fc', 590, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 62, '#f472b6', 540, 'ring');
    } else if (activeEvent.vfxType === 'star_blink_arc') {
      spawnBurst(targetPt.x, targetPt.y, 70, '#38bdf8', 520, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 48, '#fbbf24', 470, 'ring');
    } else if (activeEvent.vfxType === 'eternity_star_burst') {
      spawnBurst(targetPt.x, targetPt.y, 98, '#e879f9', 650, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 70, '#fef08a', 580, 'ring');
    } else if (activeEvent.vfxType === 'omega_sanctuary_aura') {
      spawnBurst(targetPt.x, targetPt.y, 74, '#fef08a', 520, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 58, '#38bdf8', 480, 'spark');
    } else if (activeEvent.vfxType === 'oblivion_cascade_wave') {
      spawnBurst(targetPt.x, targetPt.y, 94, '#a855f7', 610, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 68, '#f43f5e', 560, 'ring');
    } else if (activeEvent.vfxType === 'phase_ascension_flash') {
      spawnBurst(targetPt.x, targetPt.y, 78, '#7dd3fc', 550, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 56, '#f472b6', 500, 'ring');
    } else if (activeEvent.vfxType === 'infinity_nova_burst') {
      spawnBurst(targetPt.x, targetPt.y, 108, '#38bdf8', 680, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 76, '#fef08a', 610, 'ring');
    } else if (activeEvent.vfxType === 'apex_dome_pulse') {
      spawnBurst(targetPt.x, targetPt.y, 82, '#22d3ee', 540, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 64, '#fde047', 490, 'spark');
    } else if (activeEvent.vfxType === 'eclipse_rift_wave') {
      spawnBurst(targetPt.x, targetPt.y, 100, '#c084fc', 640, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 72, '#fb7185', 580, 'ring');
    } else if (activeEvent.vfxType === 'transcend_warp_arc') {
      spawnBurst(targetPt.x, targetPt.y, 86, '#a78bfa', 580, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 60, '#5eead4', 520, 'ring');
    } else if (activeEvent.vfxType === 'singularity_nova_wave') {
      spawnBurst(targetPt.x, targetPt.y, 118, '#c084fc', 700, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 84, '#fde047', 630, 'ring');
    } else if (activeEvent.vfxType === 'sovereign_bastion_pulse') {
      spawnBurst(targetPt.x, targetPt.y, 88, '#2dd4bf', 560, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 68, '#fef08a', 510, 'spark');
    } else if (activeEvent.vfxType === 'chrono_abyss_burst') {
      spawnBurst(targetPt.x, targetPt.y, 112, '#f43f5e', 660, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 80, '#a855f7', 600, 'ring');
    } else if (activeEvent.vfxType === 'omega_horizon_flash') {
      spawnBurst(targetPt.x, targetPt.y, 92, '#38bdf8', 600, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 66, '#fde047', 540, 'ring');
    } else if (activeEvent.vfxType === 'omni_eclipse_wave') {
      spawnBurst(targetPt.x, targetPt.y, 126, '#fb7185', 740, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 90, '#fde047', 660, 'ring');
    } else if (activeEvent.vfxType === 'astral_bulwark_dome') {
      spawnBurst(targetPt.x, targetPt.y, 94, '#38bdf8', 580, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 72, '#4ade80', 520, 'spark');
    } else if (activeEvent.vfxType === 'reality_fracture_burst') {
      spawnBurst(targetPt.x, targetPt.y, 118, '#c084fc', 680, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 84, '#f43f5e', 620, 'ring');
    } else if (activeEvent.vfxType === 'zenith_rift_flash') {
      spawnBurst(targetPt.x, targetPt.y, 98, '#fde047', 620, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 70, '#38bdf8', 560, 'ring');
    } else if (activeEvent.vfxType === 'celestial_horizon_wave') {
      spawnBurst(targetPt.x, targetPt.y, 132, '#fde047', 760, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 94, '#38bdf8', 680, 'ring');
    } else if (activeEvent.vfxType === 'eternity_bastion_dome') {
      spawnBurst(targetPt.x, targetPt.y, 98, '#22d3ee', 600, 'ring');
      spawnBurst(targetPt.x, targetPt.y, 76, '#fde047', 540, 'spark');
    } else if (activeEvent.vfxType === 'chronos_fracture_burst') {
      spawnBurst(targetPt.x, targetPt.y, 122, '#c084fc', 700, 'shard');
      spawnBurst(targetPt.x, targetPt.y, 88, '#fb7185', 640, 'ring');
    } else if (activeEvent.vfxType === 'transcendent_apex_flash') {
      spawnBurst(targetPt.x, targetPt.y, 106, '#fde047', 650, 'spark');
      spawnBurst(targetPt.x, targetPt.y, 78, '#e879f9', 580, 'ring');
    } else {
      spawnBurst(targetPt.x, targetPt.y, 28, activeEvent.color, 290, 'spark');
    }

    const duration =
      activeEvent.vfxType === 'checkmate_da' || activeEvent.vfxType === 'omega_device'
        ? 1.35
        : activeEvent.vfxType === 'za_warudo' ||
          activeEvent.vfxType === 'black_hole' ||
          activeEvent.vfxType === 'solar_supernova' ||
          activeEvent.vfxType === 'orbital_laser' ||
          activeEvent.vfxType === 'portal_laser_barrage' ||
          activeEvent.vfxType === 'celestial_meteor' ||
          activeEvent.vfxType === 'shadow_domain_slash' ||
          activeEvent.vfxType === 'infernal_chains' ||
          activeEvent.vfxType === 'galactic_supernova' ||
          activeEvent.vfxType === 'chronos_shatter' ||
          activeEvent.vfxType === 'golden_requiem' ||
          activeEvent.vfxType === 'tremor_quake' ||
          activeEvent.vfxType === 'sun_breathing' ||
          activeEvent.vfxType === 'thunder_godspeed' ||
          activeEvent.vfxType === 'alchemy_transmute' ||
          activeEvent.vfxType === 'cosmic_eclipse' ||
          activeEvent.vfxType === 'ope_room' ||
          activeEvent.vfxType === 'adolla_burst' ||
          activeEvent.vfxType === 'big_shot_beam' ||
          activeEvent.vfxType === 'cosmic_judgment' ||
          activeEvent.vfxType === 'dimensional_rift' ||
          activeEvent.vfxType === 'divine_judgement_slash' ||
          activeEvent.vfxType === 'eldritch_storm' ||
          activeEvent.vfxType === 'astral_nova' ||
          activeEvent.vfxType === 'doom_mystic_sigil' ||
          activeEvent.vfxType === 'battleworld_decree' ||
          activeEvent.vfxType === 'multiverse_portal_army' ||
          activeEvent.vfxType === 'chaos_reality_crush' ||
          activeEvent.vfxType === 'reality_fracture_wave' ||
          activeEvent.vfxType === 'celestial_judgment_beam' ||
          activeEvent.vfxType === 'quantum_collapse' ||
          activeEvent.vfxType === 'entropy_nova' ||
          activeEvent.vfxType === 'omniversal_ascension' ||
          activeEvent.vfxType === 'oblivion_cross_blast' ||
          activeEvent.vfxType === 'astral_obelisk_pulse' ||
          activeEvent.vfxType === 'outer_god_collapse' ||
          activeEvent.vfxType === 'eclipse_x_blast' ||
          activeEvent.vfxType === 'chrono_nexus_wave' ||
          activeEvent.vfxType === 'chain_lightning_arc' ||
          activeEvent.vfxType === 'scp_reality_tear' ||
          activeEvent.vfxType === 'supernova_starburst' ||
          activeEvent.vfxType === 'prism_kaleidoscope' ||
          activeEvent.vfxType === 'quantum_implosion' ||
          activeEvent.vfxType === 'hydra_maelstrom' ||
          activeEvent.vfxType === 'galaxia_vortex' ||
          activeEvent.vfxType === 'aegis_sanctum_pulse' ||
          activeEvent.vfxType === 'rift_cataclysm' ||
          activeEvent.vfxType === 'mirror_dimension_fold' ||
          activeEvent.vfxType === 'imperial_star_nova' ||
          activeEvent.vfxType === 'chrono_sanctum_dome' ||
          activeEvent.vfxType === 'singularity_collapse' ||
          activeEvent.vfxType === 'star_blink_arc' ||
          activeEvent.vfxType === 'eternity_star_burst' ||
          activeEvent.vfxType === 'omega_sanctuary_aura' ||
          activeEvent.vfxType === 'oblivion_cascade_wave' ||
          activeEvent.vfxType === 'phase_ascension_flash' ||
          activeEvent.vfxType === 'infinity_nova_burst' ||
          activeEvent.vfxType === 'apex_dome_pulse' ||
          activeEvent.vfxType === 'eclipse_rift_wave' ||
          activeEvent.vfxType === 'transcend_warp_arc' ||
          activeEvent.vfxType === 'singularity_nova_wave' ||
          activeEvent.vfxType === 'sovereign_bastion_pulse' ||
          activeEvent.vfxType === 'chrono_abyss_burst' ||
          activeEvent.vfxType === 'omega_horizon_flash' ||
          activeEvent.vfxType === 'omni_eclipse_wave' ||
          activeEvent.vfxType === 'astral_bulwark_dome' ||
          activeEvent.vfxType === 'reality_fracture_burst' ||
          activeEvent.vfxType === 'zenith_rift_flash' ||
          activeEvent.vfxType === 'celestial_horizon_wave' ||
          activeEvent.vfxType === 'eternity_bastion_dome' ||
          activeEvent.vfxType === 'chronos_fracture_burst' ||
          activeEvent.vfxType === 'transcendent_apex_flash'
        ? 1.2
        : 0.98;

    let elapsed = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let impactTriggered = false;

    const renderFrame = (now: number) => {
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      elapsed += dt;
      const t = Math.min(1, elapsed / duration);

      ctx.clearRect(0, 0, width, height);

      // Subtle high-impact flash frame on entry (first 14% of animation)
      if (t < 0.14) {
        const flashAlpha = (1 - t / 0.14) * 0.22;
        ctx.save();
        ctx.fillStyle = activeEvent.color || '#ffffff';
        ctx.globalAlpha = flashAlpha;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // 1. ZA WARUDO: Expanding concentric gold-negative rings & clock hands
      if (activeEvent.vfxType === 'za_warudo') {
        const radius = t * width * 0.95;
        ctx.save();
        ctx.strokeStyle = `rgba(245, 158, 11, ${1 - t * 0.65})`;
        ctx.lineWidth = 6 * (1 - t * 0.5);
        ctx.beginPath();
        ctx.arc(casterPt.x, casterPt.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.8 * (1 - t)})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(casterPt.x, casterPt.y, radius * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Giant translucent clock face in center
        const cx = width * 0.5;
        const cy = height * 0.5;
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.75;
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cell * 1.9, 0, Math.PI * 2);
        ctx.stroke();
        // Clock ticks
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * cell * 1.65, cy + Math.sin(a) * cell * 1.65);
          ctx.lineTo(cx + Math.cos(a) * cell * 1.88, cy + Math.sin(a) * cell * 1.88);
          ctx.stroke();
        }
        // Reversing hands
        const handAngle = -t * Math.PI * 3.5;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(handAngle) * cell * 1.45, cy + Math.sin(handAngle) * cell * 1.45);
        ctx.stroke();
        ctx.restore();
      }

      // 2. ROAD ROLLER DA!: Dropping cel-shaded steamroller + impact shockwave
      if (activeEvent.vfxType === 'road_roller') {
        const dropProgress = Math.min(1, t * 2.1);
        const easeDrop = 1 - Math.pow(1 - dropProgress, 3);
        const startY = -cell * 2;
        const curY = startY + (targetPt.y - startY) * easeDrop;
        const curX = targetPt.x + (1 - easeDrop) * cell * 1.2;

        if (dropProgress >= 0.98 && !impactTriggered) {
          impactTriggered = true;
          spawnBurst(targetPt.x, targetPt.y, 35, '#fbbf24', 360);
        }

        ctx.save();
        ctx.translate(curX, curY);
        ctx.rotate((1 - easeDrop) * -0.25);
        // Steamroller body
        ctx.fillStyle = '#eab308';
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3;
        ctx.fillRect(-cell * 0.72, -cell * 0.55, cell * 1.44, cell * 0.72);
        ctx.strokeRect(-cell * 0.72, -cell * 0.55, cell * 1.44, cell * 0.72);
        // Cabin
        ctx.fillStyle = '#ca8a04';
        ctx.fillRect(-cell * 0.1, -cell * 0.92, cell * 0.65, cell * 0.37);
        ctx.strokeRect(-cell * 0.1, -cell * 0.92, cell * 0.65, cell * 0.37);
        // Front steel drum
        ctx.fillStyle = '#71717a';
        ctx.beginPath();
        ctx.arc(-cell * 0.45, cell * 0.22, cell * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Rear wheel
        ctx.fillStyle = '#27272a';
        ctx.beginPath();
        ctx.arc(cell * 0.45, cell * 0.22, cell * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        if (dropProgress >= 0.95) {
          const shockT = (t - 0.45) / 0.55;
          ctx.strokeStyle = `rgba(250, 204, 21, ${Math.max(0, 1 - shockT)})`;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, shockT * cell * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 3. HOLLOW PURPLE / KAMEHAMEHA / FUGA / RASENSHURIKEN / SERIOUS PUNCH RAYS
      if (
        activeEvent.vfxType === 'hollow_purple' ||
        activeEvent.vfxType === 'kamehameha' ||
        activeEvent.vfxType === 'fuga' ||
        activeEvent.vfxType === 'serious_punch' ||
        activeEvent.vfxType === 'rasenshuriken' ||
        activeEvent.vfxType === 'knives'
      ) {
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const dx = endPt.x - casterPt.x;
        const dy = endPt.y - casterPt.y;
        const projX = casterPt.x + dx * Math.min(1, t * 1.4);
        const projY = casterPt.y + dy * Math.min(1, t * 1.4);

        ctx.save();
        if (activeEvent.vfxType === 'hollow_purple') {
          // Beam trail
          const grad = ctx.createLinearGradient(casterPt.x, casterPt.y, projX, projY);
          grad.addColorStop(0, 'rgba(56, 189, 248, 0.2)');
          grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.85)');
          grad.addColorStop(1, 'rgba(232, 121, 249, 0.95)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = cell * 0.65 * (1 - t * 0.4);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();

          // Purple singularity orb
          ctx.fillStyle = '#09090b';
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(projX, projY, cell * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (activeEvent.vfxType === 'serious_punch') {
          // Massive radial speedline cone & fist shockwave
          const angle = Math.atan2(dy, dx);
          ctx.translate(casterPt.x, casterPt.y);
          ctx.rotate(angle);
          const dist = Math.hypot(dx, dy);
          ctx.fillStyle = `rgba(250, 204, 21, ${0.42 * (1 - t)})`;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(dist * Math.min(1, t * 1.6), -cell * 1.3);
          ctx.lineTo(dist * Math.min(1, t * 1.6), cell * 1.3);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.9 * (1 - t)})`;
          ctx.lineWidth = 3;
          for (let i = -3; i <= 3; i++) {
            ctx.beginPath();
            ctx.moveTo(cell * 0.3, i * cell * 0.14);
            ctx.lineTo(dist * Math.min(1, t * 1.8), i * cell * 0.34);
            ctx.stroke();
          }
        } else if (activeEvent.vfxType === 'knives') {
          // Multiple gleaming silver knives flying along ray
          const angle = Math.atan2(dy, dx);
          for (let k = -1; k <= 1; k++) {
            const offset = k * cell * 0.2;
            const kx = projX + Math.cos(angle + Math.PI / 2) * offset;
            const ky = projY + Math.sin(angle + Math.PI / 2) * offset;
            ctx.save();
            ctx.translate(kx, ky);
            ctx.rotate(angle);
            ctx.fillStyle = '#e2e8f0';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cell * 0.25, 0);
            ctx.lineTo(-cell * 0.18, -5);
            ctx.lineTo(-cell * 0.18, 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        } else {
          // Energy beam / Rasenshuriken / Fuga
          ctx.strokeStyle = activeEvent.color;
          ctx.lineWidth = cell * 0.45 * (1 - t * 0.5);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(projX, projY, cell * 0.26 * (1 - t * 0.3), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3B. DOCTOR DOOM PLASMA BEAM, IRON MAN UNIBEAM, GASTER BLASTER & ROARING KNIGHT SWEEP
      if (
        activeEvent.vfxType === 'plasma_beam' ||
        activeEvent.vfxType === 'roaring_slash' ||
        activeEvent.vfxType === 'unibeam' ||
        activeEvent.vfxType === 'gaster_blaster'
      ) {
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const dx = endPt.x - casterPt.x;
        const dy = endPt.y - casterPt.y;
        const projX = casterPt.x + dx * Math.min(1, t * 1.5);
        const projY = casterPt.y + dy * Math.min(1, t * 1.5);

        ctx.save();
        if (activeEvent.vfxType === 'plasma_beam') {
          ctx.strokeStyle = activeEvent.color;
          ctx.lineWidth = cell * 0.42 * (1 - t * 0.45);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();

          ctx.strokeStyle = '#dcfce7';
          ctx.lineWidth = cell * 0.14 * (1 - t * 0.3);
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();
        } else if (activeEvent.vfxType === 'unibeam' || activeEvent.vfxType === 'gaster_blaster') {
          const outer = activeEvent.vfxType === 'unibeam' ? '#0284c7' : '#0ea5e9';
          const core = activeEvent.vfxType === 'unibeam' ? '#fef08a' : '#f8fafc';
          ctx.strokeStyle = outer;
          ctx.lineWidth = cell * 0.56 * (1 - t * 0.35);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();

          ctx.strokeStyle = core;
          ctx.lineWidth = cell * 0.24 * (1 - t * 0.25);
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();

          // Arc/Blaster ring at origin
          ctx.strokeStyle = core;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(casterPt.x, casterPt.y, cell * (0.28 + t * 0.25), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          // Roaring Knight sweeping black-and-white slash wave
          for (const sq of activeEvent.affectedSquares) {
            const pt = getSquareCenter(sq, width, boardFlipped);
            const span = cell * 0.58 * Math.min(1, t * 2.2);
            ctx.strokeStyle = '#09090b';
            ctx.lineWidth = 7 * (1 - t * 0.5);
            ctx.beginPath();
            ctx.moveTo(pt.x - span, pt.y - span);
            ctx.lineTo(pt.x + span, pt.y + span);
            ctx.stroke();

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3 * (1 - t * 0.5);
            ctx.beginPath();
            ctx.moveTo(pt.x - span, pt.y - span);
            ctx.lineTo(pt.x + span, pt.y + span);
            ctx.moveTo(pt.x + span * 0.7, pt.y - span * 0.7);
            ctx.lineTo(pt.x - span * 0.7, pt.y + span * 0.7);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 3B-2. THANOS INFINITY SNAP & SCARLET WITCH CHAOS MAGIC
      if (activeEvent.vfxType === 'infinity_snap') {
        ctx.save();
        const flashAlpha = Math.max(0, 1 - t * 1.3);
        ctx.fillStyle = `rgba(250, 204, 21, ${flashAlpha * 0.35})`;
        ctx.fillRect(0, 0, width, height);

        const snapR = t * width * 0.95;
        ctx.strokeStyle = `rgba(250, 204, 21, ${1 - t * 0.6})`;
        ctx.lineWidth = 5 * (1 - t * 0.5);
        ctx.beginPath();
        ctx.arc(casterPt.x, casterPt.y, snapR, 0, Math.PI * 2);
        ctx.stroke();

        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = `rgba(192, 132, 252, ${1 - t})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * (0.2 + t * 0.6), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'chaos_magic') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.fillStyle = 'rgba(190, 18, 60, 0.34)';
        ctx.fillRect(targetPt.x - cell * 1.5, targetPt.y - cell * 1.5, cell * 3, cell * 3);
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.45 + t * 1.15), 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * 0.72, t * Math.PI * 2, t * Math.PI * 2 + Math.PI * 1.35);
        ctx.stroke();
        ctx.restore();
      }

      // 3C. CRIMSON BANDS / VOID FLOOD / DARK FOUNTAIN
      if (activeEvent.vfxType === 'crimson_bands') {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3.5;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 4 + t * 1.4;
          ctx.beginPath();
          ctx.ellipse(targetPt.x, targetPt.y, cell * 0.52, cell * 0.2, a, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'void_flood') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * 0.55 * (0.4 + t * 0.7), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'dark_fountain') {
        ctx.save();
        const beamW = cell * 0.55 * Math.sin(t * Math.PI);
        ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
        ctx.fillRect(targetPt.x - beamW * 0.5, 0, beamW, targetPt.y + cell * 0.35);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(targetPt.x - beamW * 0.5, 0, beamW, targetPt.y + cell * 0.35);
        ctx.restore();
      }

      // 4. CLEAVE / SLASH
      if (activeEvent.vfxType === 'cleave' || activeEvent.vfxType === 'slash') {
        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.shadowColor = activeEvent.color;
        ctx.shadowBlur = 10;
        ctx.lineWidth = 4 * (1 - t * 0.6);
        const span = cell * 0.85 * Math.min(1, t * 2.4);
        ctx.beginPath();
        ctx.moveTo(targetPt.x - span, targetPt.y - span);
        ctx.lineTo(targetPt.x + span, targetPt.y + span);
        ctx.moveTo(targetPt.x + span, targetPt.y - span);
        ctx.lineTo(targetPt.x - span, targetPt.y + span);
        ctx.stroke();
        ctx.restore();
      }

      // 5. DOMAIN EXPANSIONS (Infinite Void & Malevolent Shrine)
      if (activeEvent.vfxType === 'infinite_void' || activeEvent.vfxType === 'malevolent_shrine') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        if (activeEvent.vfxType === 'infinite_void') {
          const voidRadius = t * width * 0.92;
          const grad = ctx.createRadialGradient(casterPt.x, casterPt.y, 10, casterPt.x, casterPt.y, Math.max(20, voidRadius));
          grad.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
          grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.25)');
          grad.addColorStop(1, 'rgba(15, 23, 42, 0.65)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);

          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(casterPt.x, casterPt.y, voidRadius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.5, voidRadius * 0.58, t * Math.PI, t * Math.PI + Math.PI * 1.45);
          ctx.stroke();
        } else {
          // Malevolent Shrine crimson zone + rapid slashes + Torii arch
          ctx.fillStyle = 'rgba(127, 29, 29, 0.55)';
          ctx.fillRect(targetPt.x - cell * 1.5, targetPt.y - cell * 1.5, cell * 3, cell * 3);
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.5;
          // Torii gate silhouette
          ctx.beginPath();
          ctx.moveTo(targetPt.x - cell * 0.8, targetPt.y - cell * 0.55);
          ctx.lineTo(targetPt.x + cell * 0.8, targetPt.y - cell * 0.55);
          ctx.moveTo(targetPt.x - cell * 0.6, targetPt.y - cell * 0.25);
          ctx.lineTo(targetPt.x + cell * 0.6, targetPt.y - cell * 0.25);
          ctx.moveTo(targetPt.x - cell * 0.45, targetPt.y - cell * 0.55);
          ctx.lineTo(targetPt.x - cell * 0.45, targetPt.y + cell * 0.65);
          ctx.moveTo(targetPt.x + cell * 0.45, targetPt.y - cell * 0.55);
          ctx.lineTo(targetPt.x + cell * 0.45, targetPt.y + cell * 0.65);
          ctx.stroke();

          // Random dismantle slashes inside 3x3
          ctx.strokeStyle = '#fca5a5';
          ctx.lineWidth = 2;
          for (let s = 0; s < 5; s++) {
            const sx = targetPt.x + Math.sin(t * 20 + s * 2.1) * cell * 1.1;
            const sy = targetPt.y + Math.cos(t * 17 + s * 3.4) * cell * 1.1;
            ctx.beginPath();
            ctx.moveTo(sx - 18, sy - 10);
            ctx.lineTo(sx + 18, sy + 10);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 6. TABLE FLIP / BAJRANG GUN / METEOR
      if (
        activeEvent.vfxType === 'table_flip' ||
        activeEvent.vfxType === 'bajrang_gun' ||
        activeEvent.vfxType === 'meteor'
      ) {
        ctx.save();
        ctx.strokeStyle = activeEvent.color;
        ctx.lineWidth = 4 * (1 - t);
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, t * cell * 2.2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 7. CHECKMATE DA! Radial Knives + Glass Shatter
      if (activeEvent.vfxType === 'checkmate_da') {
        ctx.save();
        const count = 8;
        for (let i = 0; i < count; i++) {
          const a = (i * Math.PI * 2) / count + 0.2;
          const dist = cell * (2.6 - Math.min(1, t * 1.8) * 1.9);
          const kx = targetPt.x + Math.cos(a) * dist;
          const ky = targetPt.y + Math.sin(a) * dist;
          ctx.save();
          ctx.translate(kx, ky);
          ctx.rotate(a + Math.PI);
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(14, 0);
          ctx.lineTo(-10, -4);
          ctx.lineTo(-10, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // 8. ANGEL SWORD / REVERSE TIME / ORB ERASE / RED LASER
      if (activeEvent.vfxType === 'angel_sword') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
        ctx.fillRect(targetPt.x - cell * 2.5, targetPt.y - cell * 2.5, cell * 5, cell * 5);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 4;
        ctx.strokeRect(targetPt.x - cell * 2.5, targetPt.y - cell * 2.5, cell * 5, cell * 5);
        // Falling Golden Sword Blade
        const dropY = -cell * 2 + (targetPt.y + cell * 2) * Math.min(1, t * 2);
        ctx.fillStyle = '#fef9c3';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 3;
        ctx.fillRect(targetPt.x - 6, dropY - cell * 1.8, 12, cell * 1.8);
        ctx.strokeRect(targetPt.x - 6, dropY - cell * 1.8, 12, cell * 1.8);
        ctx.fillRect(targetPt.x - 20, dropY - cell * 1.35, 40, 8);
        ctx.restore();
      }

      if (activeEvent.vfxType === 'reverse_time') {
        ctx.save();
        const cx = width * 0.5;
        const cy = height * 0.5;
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, cell * (1.2 + (1 - t) * 2.2), 0, Math.PI * 2);
        ctx.stroke();
        const revA = -t * Math.PI * 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(revA) * cell * 1.9, cy + Math.sin(revA) * cell * 1.9);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'orb_erase') {
        ctx.save();
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = `rgba(236, 72, 153, ${1 - t})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * (0.2 + t * 0.55), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'red_laser') {
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = cell * 0.36 * (1 - t * 0.4);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = cell * 0.12 * (1 - t * 0.3);
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();
        ctx.restore();
      }

      // 9. NEW CHESS BEAST VFX: RAGE SLASH, VIRA SPIKES, THE ROOK, UFO BEAM, VENOM BLAST
      if (activeEvent.vfxType === 'rage_slash') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = activeEvent.color;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.4 + t * 1.3), 0, Math.PI * 2);
        ctx.stroke();
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(pt.x - cell * 0.35, pt.y - cell * 0.35);
          ctx.lineTo(pt.x + cell * 0.35, pt.y + cell * 0.35);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'vira_spikes') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.fillStyle = '#dc2626';
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 2;
          const h = cell * 0.65 * Math.min(1, t * 2);
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y - h);
          ctx.lineTo(pt.x + cell * 0.22, pt.y + cell * 0.28);
          ctx.lineTo(pt.x - cell * 0.22, pt.y + cell * 0.28);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'the_rook') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const dropY = -cell * 1.5 + (targetPt.y + cell * 1.5) * Math.min(1, t * 2.2);
        ctx.fillStyle = '#b91c1c';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3.5;
        ctx.fillRect(targetPt.x - cell * 0.36, dropY - cell * 0.5, cell * 0.72, cell * 0.9);
        ctx.strokeRect(targetPt.x - cell * 0.36, dropY - cell * 0.5, cell * 0.72, cell * 0.9);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.3 + t * 1.9), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'ufo_beam') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
        ctx.beginPath();
        ctx.moveTo(targetPt.x - cell * 0.25, 0);
        ctx.lineTo(targetPt.x + cell * 0.25, 0);
        ctx.lineTo(targetPt.x + cell * 0.95, targetPt.y + cell * 0.45);
        ctx.lineTo(targetPt.x - cell * 0.95, targetPt.y + cell * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'venom_blast') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.fillStyle = 'rgba(132, 204, 22, 0.35)';
          ctx.fillRect(pt.x - cell * 0.45, pt.y - cell * 0.45, cell * 0.9, cell * 0.9);
          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 2;
          ctx.strokeRect(pt.x - cell * 0.45, pt.y - cell * 0.45, cell * 0.9, cell * 0.9);
        }
        ctx.restore();
      }

      // 10. CHESS BEAST PART 3 VFX: CERBERUS CHARGE, SNIPER SHOT, BEAST SLASH, REAPER SCYTHE
      if (activeEvent.vfxType === 'cerberus_charge') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        // Three sweeping icy-white Cerberus shockwave rings & triple fang slash
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = i === 1 ? '#38bdf8' : '#f8fafc';
          ctx.lineWidth = 4 - i * 0.8;
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, cell * (0.35 + t * (1.2 + i * 0.4)), 0, Math.PI * 2);
          ctx.stroke();
        }
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          const sp = cell * 0.42 * Math.min(1, t * 2.2);
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 3;
          for (let k = -1; k <= 1; k++) {
            ctx.beginPath();
            ctx.moveTo(pt.x - sp + k * 7, pt.y - sp);
            ctx.lineTo(pt.x + sp + k * 7, pt.y + sp);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'sniper_shot') {
        ctx.save();
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const beamProg = Math.min(1, t * 2.4);
        const bx = casterPt.x + (endPt.x - casterPt.x) * beamProg;
        const by = casterPt.y + (endPt.y - casterPt.y) * beamProg;
        // Supersonic gold/amber tracer streak
        ctx.strokeStyle = `rgba(245, 158, 11, ${1 - t * 0.45})`;
        ctx.lineWidth = cell * 0.22 * (1 - t * 0.4);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(bx, by);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${1 - t * 0.3})`;
        ctx.lineWidth = cell * 0.08;
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(bx, by);
        ctx.stroke();

        // Scope Crosshair Reticle on each target square (skip caster)
        for (const sq of activeEvent.affectedSquares) {
          if (sq === activeEvent.casterSquare) continue;
          const pt = getSquareCenter(sq, width, boardFlipped);
          const r = cell * (0.48 - Math.min(0.22, t * 0.22));
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.moveTo(pt.x - r * 1.35, pt.y);
          ctx.lineTo(pt.x + r * 1.35, pt.y);
          ctx.moveTo(pt.x, pt.y - r * 1.35);
          ctx.lineTo(pt.x, pt.y + r * 1.35);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'beast_slash') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        // Twin amber-lime antler crescent arcs + emerald claw slashes
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.4 + t * 1.35), -Math.PI * 0.75, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#84cc16';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.4 + t * 1.35), Math.PI * 0.25, Math.PI * 1.25);
        ctx.stroke();
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(pt.x - cell * 0.36, pt.y + cell * 0.36);
          ctx.lineTo(pt.x + cell * 0.36, pt.y - cell * 0.36);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'reaper_scythe') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        // Sweeping Crimson Death Scythe Crescent across target
        const startAngle = -Math.PI * 0.8 + t * Math.PI * 1.4;
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 6 * (1 - t * 0.4);
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * 1.15, startAngle, startAngle + Math.PI * 0.95);
        ctx.stroke();
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * 1.12, startAngle + 0.1, startAngle + Math.PI * 0.85);
        ctx.stroke();
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.fillStyle = 'rgba(225, 29, 72, 0.32)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * 0.34, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fda4af';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'phoenix_fire') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const grad = ctx.createLinearGradient(casterPt.x, casterPt.y, endPt.x, endPt.y);
        grad.addColorStop(0, '#f97316');
        grad.addColorStop(0.5, '#ef4444');
        grad.addColorStop(1, '#fde047');
        ctx.strokeStyle = grad;
        ctx.lineWidth = cell * 0.42 * (1 - t * 0.35);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.fillStyle = 'rgba(249, 115, 22, 0.36)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * (0.28 + t * 0.25), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'necro_ritual') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.35 + t * 0.9), 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.22 + (1 - t) * 0.55), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'rider_charge') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = cell * 0.26 * (1 - t * 0.4);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'scp_cure') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(targetPt.x - cell * 0.32, targetPt.y);
        ctx.lineTo(targetPt.x + cell * 0.32, targetPt.y);
        ctx.moveTo(targetPt.x, targetPt.y - cell * 0.32);
        ctx.lineTo(targetPt.x, targetPt.y + cell * 0.32);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'hex_magic') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          const r = cell * (0.32 + t * 0.16);
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 2;
            const hx = pt.x + Math.cos(a) * r;
            const hy = pt.y + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();
      }

      if (
        activeEvent.vfxType === 'soul_void' ||
        activeEvent.vfxType === 'radiance_light' ||
        activeEvent.vfxType === 'scarlet_flame' ||
        activeEvent.vfxType === 'force_choke' ||
        activeEvent.vfxType === 'arcade_volt'
      ) {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const auraColor =
          activeEvent.vfxType === 'soul_void'
            ? '#e2e8f0'
            : activeEvent.vfxType === 'radiance_light'
            ? '#fde047'
            : activeEvent.vfxType === 'arcade_volt'
            ? '#38bdf8'
            : '#ef4444';
        ctx.strokeStyle = auraColor;
        ctx.lineWidth = 4;
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * (0.25 + t * 0.45), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'silk_needle') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#fda4af';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.restore();
      }

      // 12 BRAND-NEW WAVE 4 MULTI-LAYERED CANVAS2D ANIMATIONS
      if (activeEvent.vfxType === 'black_hole') {
        ctx.save();
        const fade = Math.sin(t * Math.PI);
        const pull = 1 - t * 0.45;
        const holeR = cell * (0.48 + Math.sin(t * Math.PI) * 0.42);
        const grad = ctx.createRadialGradient(targetPt.x, targetPt.y, holeR * 0.2, targetPt.x, targetPt.y, holeR * 3.1);
        grad.addColorStop(0, 'rgba(3, 7, 18, 0.96)');
        grad.addColorStop(0.38, 'rgba(109, 40, 217, 0.72)');
        grad.addColorStop(0.7, 'rgba(56, 189, 248, 0.24)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.globalAlpha = fade;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, holeR * 3.1, 0, Math.PI * 2);
        ctx.fill();

        // Swirling accretion arms
        for (let arm = 0; arm < 5; arm++) {
          const baseA = (arm * Math.PI * 2) / 5 + t * 8;
          ctx.strokeStyle = arm % 2 === 0 ? '#c084fc' : '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, holeR * (1.1 + arm * 0.25) * pull, baseA, baseA + Math.PI * 0.75);
          ctx.stroke();
        }
        ctx.fillStyle = '#020617';
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, holeR * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f5d0fe';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'lightning_storm') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const strikePoints =
          activeEvent.affectedSquares.length > 0
            ? activeEvent.affectedSquares.map((sq) => getSquareCenter(sq, width, boardFlipped))
            : [targetPt];
        for (let k = 0; k < strikePoints.length; k++) {
          const pt = strikePoints[k];
          ctx.strokeStyle = k % 2 === 0 ? '#38bdf8' : '#fef08a';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          let lx = casterPt.x;
          let ly = casterPt.y;
          ctx.moveTo(lx, ly);
          for (let seg = 1; seg <= 4; seg++) {
            const p = seg / 4;
            const jitter = seg === 4 ? 0 : Math.sin(t * 42 + k * 7 + seg * 5) * cell * 0.26;
            lx = casterPt.x + (pt.x - casterPt.x) * p + jitter;
            ly = casterPt.y + (pt.y - casterPt.y) * p - jitter * 0.6;
            ctx.lineTo(lx, ly);
          }
          ctx.stroke();
          ctx.fillStyle = 'rgba(56, 189, 248, 0.26)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, cell * (0.25 + t * 0.3), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'dragon_breath') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const angle = Math.atan2(endPt.y - casterPt.y, endPt.x - casterPt.x);
        const dist = Math.max(cell * 2.2, Math.hypot(endPt.x - casterPt.x, endPt.y - casterPt.y));
        ctx.translate(casterPt.x, casterPt.y);
        ctx.rotate(angle);
        const coneGrad = ctx.createLinearGradient(0, 0, dist, 0);
        coneGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
        coneGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.8)');
        coneGrad.addColorStop(1, 'rgba(220, 38, 38, 0.15)');
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(0, -cell * 0.12);
        ctx.lineTo(dist * Math.min(1, t * 1.45), -cell * (0.55 + t * 0.55));
        ctx.lineTo(dist * Math.min(1, t * 1.45), cell * (0.55 + t * 0.55));
        ctx.lineTo(0, cell * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'frost_blizzard') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(t * Math.PI * 1.8);
        const r = cell * (0.9 + t * 0.95);
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 3;
        for (let arm = 0; arm < 6; arm++) {
          const a = (arm * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.stroke();
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'tsunami_wave') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const lastSq = activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1] || activeEvent.targetSquare;
        const endPt = getSquareCenter(lastSq, width, boardFlipped);
        const wx = casterPt.x + (endPt.x - casterPt.x) * t;
        const wy = casterPt.y + (endPt.y - casterPt.y) * t;
        const waveGrad = ctx.createRadialGradient(wx, wy, cell * 0.2, wx, wy, cell * 1.9);
        waveGrad.addColorStop(0, 'rgba(207, 250, 254, 0.9)');
        waveGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.72)');
        waveGrad.addColorStop(1, 'rgba(14, 116, 144, 0)');
        ctx.fillStyle = waveGrad;
        ctx.beginPath();
        ctx.arc(wx, wy, cell * 1.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ecfeff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(wx, wy, cell * (0.65 + t * 0.8), -Math.PI * 0.75, Math.PI * 0.75);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'solar_supernova') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = t < 0.25 ? cell * (0.8 - t * 2) : cell * (0.3 + (t - 0.25) * 3.1);
        const sunGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, r);
        sunGrad.addColorStop(0, '#ffffff');
        sunGrad.addColorStop(0.45, '#fde047');
        sunGrad.addColorStop(0.8, 'rgba(249, 115, 22, 0.6)');
        sunGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef9c3';
        ctx.lineWidth = 3;
        for (let ray = 0; ray < 10; ray++) {
          const a = (ray * Math.PI * 2) / 10 + t * 1.5;
          ctx.beginPath();
          ctx.moveTo(targetPt.x + Math.cos(a) * r * 0.3, targetPt.y + Math.sin(a) * r * 0.3);
          ctx.lineTo(targetPt.x + Math.cos(a) * r * 1.15, targetPt.y + Math.sin(a) * r * 1.15);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'phantom_slash') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const cuts = 5;
        for (let c = 0; c < cuts; c++) {
          const prog = Math.max(0, Math.min(1, t * 1.8 - c * 0.14));
          if (prog <= 0) continue;
          const a = -Math.PI * 0.4 + c * 0.65;
          const len = cell * 1.65 * prog;
          ctx.strokeStyle = c % 2 === 0 ? '#e879f9' : '#22d3ee';
          ctx.lineWidth = 5 * (1 - t * 0.35);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(targetPt.x - Math.cos(a) * len, targetPt.y - Math.sin(a) * len);
          ctx.lineTo(targetPt.x + Math.cos(a) * len, targetPt.y + Math.sin(a) * len);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'arcane_runes') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (1.25 + t * 0.35);
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(t * Math.PI);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2.2;
        for (let tri = 0; tri < 2; tri++) {
          ctx.beginPath();
          for (let v = 0; v < 4; v++) {
            const a = (v * Math.PI * 2) / 3 + (tri * Math.PI) / 3;
            const px = Math.cos(a) * r * 0.92;
            const py = Math.sin(a) * r * 0.92;
            if (v === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'orbital_laser') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const beamW = cell * (0.85 * Math.sin(t * Math.PI) + 0.18);
        const beamGrad = ctx.createLinearGradient(targetPt.x - beamW, 0, targetPt.x + beamW, 0);
        beamGrad.addColorStop(0, 'rgba(244, 63, 94, 0)');
        beamGrad.addColorStop(0.35, 'rgba(244, 63, 94, 0.85)');
        beamGrad.addColorStop(0.5, '#ffffff');
        beamGrad.addColorStop(0.65, 'rgba(244, 63, 94, 0.85)');
        beamGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(targetPt.x - beamW, 0, beamW * 2, targetPt.y + cell * 0.3);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(targetPt.x, targetPt.y, cell * (0.45 + t * 1.15), cell * (0.2 + t * 0.45), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'crimson_portal') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(-t * Math.PI * 2.2);
        const rx = cell * (0.45 + Math.sin(t * Math.PI) * 0.65);
        const ry = rx * 1.45;
        const pGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, ry);
        pGrad.addColorStop(0, '#09090b');
        pGrad.addColorStop(0.55, 'rgba(220, 38, 38, 0.85)');
        pGrad.addColorStop(1, 'rgba(168, 85, 247, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'anime_speedlines') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.85;
        const lines = 28;
        for (let i = 0; i < lines; i++) {
          const a = (i * Math.PI * 2) / lines + t * 0.4;
          const inner = cell * (0.55 + (i % 3) * 0.35);
          const outer = width * 0.9;
          ctx.strokeStyle = i % 3 === 0 ? '#ffffff' : activeEvent.color || '#facc15';
          ctx.lineWidth = i % 2 === 0 ? 3 : 1.8;
          ctx.beginPath();
          ctx.moveTo(targetPt.x + Math.cos(a) * inner, targetPt.y + Math.sin(a) * inner);
          ctx.lineTo(targetPt.x + Math.cos(a) * outer, targetPt.y + Math.sin(a) * outer);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'shield_dome') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.85 + t * 1.1);
        const dGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, r * 0.35, targetPt.x, targetPt.y, r);
        dGrad.addColorStop(0, 'rgba(52, 211, 153, 0.05)');
        dGrad.addColorStop(0.75, 'rgba(52, 211, 153, 0.28)');
        dGrad.addColorStop(1, 'rgba(253, 224, 71, 0.65)');
        ctx.fillStyle = dGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6ee7b7';
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'omega_device') {
        const cx = width * 0.5;
        const cy = height * 0.5;
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        // Central Omega Device containment ring & pillar
        const coreR = cell * (1.2 + t * 1.4);
        const oGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR);
        oGrad.addColorStop(0, '#ecfdf5');
        oGrad.addColorStop(0.3, 'rgba(34, 197, 94, 0.85)');
        oGrad.addColorStop(0.7, 'rgba(168, 85, 247, 0.45)');
        oGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = oGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.translate(cx, cy);
        ctx.rotate(t * Math.PI * 2.5);
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3.5;
        ctx.setLineDash([14, 8]);
        ctx.beginPath();
        ctx.arc(0, 0, cell * 1.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.rotate(-t * Math.PI * 4.5);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, cell * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Multiverse erasure beams & deletion crosshairs on every affected square
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.92;
        ctx.setLineDash([]);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();

          const er = cell * (0.35 + t * 0.35);
          ctx.strokeStyle = '#e879f9';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, er, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(pt.x - er * 0.6, pt.y - er * 0.6);
          ctx.lineTo(pt.x + er * 0.6, pt.y + er * 0.6);
          ctx.moveTo(pt.x + er * 0.6, pt.y - er * 0.6);
          ctx.lineTo(pt.x - er * 0.6, pt.y + er * 0.6);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'hologram_clone') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.9;
        // Projection cone from caster to clone square
        const hGrad = ctx.createLinearGradient(casterPt.x, casterPt.y, targetPt.x, targetPt.y);
        hGrad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
        hGrad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();

        // Twin glitching cyan wireframe clone silhouettes + CRT scanlines
        ctx.setLineDash([]);
        const jitter = Math.sin(t * 42) * cell * 0.08;
        for (let g = -1; g <= 1; g += 2) {
          ctx.strokeStyle = g < 0 ? '#22d3ee' : '#a5f3fc';
          ctx.lineWidth = 2.4;
          ctx.strokeRect(
            targetPt.x - cell * 0.36 + g * jitter,
            targetPt.y - cell * 0.42,
            cell * 0.72,
            cell * 0.84
          );
        }
        for (let row = -3; row <= 3; row++) {
          const sy = targetPt.y + row * (cell * 0.12);
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.75)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(targetPt.x - cell * 0.45, sy);
          ctx.lineTo(targetPt.x + cell * 0.45, sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'portal_laser_barrage') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const lastAffPt =
          activeEvent.affectedSquares.length > 0
            ? getSquareCenter(
                activeEvent.affectedSquares[activeEvent.affectedSquares.length - 1],
                width,
                boardFlipped
              )
            : targetPt;
        const dTarget = Math.hypot(targetPt.x - casterPt.x, targetPt.y - casterPt.y);
        const dAff = Math.hypot(lastAffPt.x - casterPt.x, lastAffPt.y - casterPt.y);
        const endPt = dTarget > dAff ? targetPt : lastAffPt;

        // Swirling Rick-green portals on caster & target
        for (const portalPt of [casterPt, endPt]) {
          ctx.save();
          ctx.translate(portalPt.x, portalPt.y);
          ctx.rotate(t * Math.PI * 3);
          const pr = cell * (0.52 + Math.sin(t * Math.PI) * 0.35);
          const pGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, pr);
          pGrad.addColorStop(0, '#ecfdf5');
          pGrad.addColorStop(0.5, 'rgba(74, 222, 128, 0.9)');
          pGrad.addColorStop(1, 'rgba(21, 128, 61, 0)');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, pr, pr * 1.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 2.4;
          ctx.setLineDash([7, 4]);
          ctx.beginPath();
          ctx.ellipse(0, 0, pr * 0.85, pr * 1.05, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        // Concentrated cyan-emerald-purple plasma beam across portals
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.72)';
        ctx.lineWidth = cell * 0.44 * Math.sin(t * Math.PI);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(74, 222, 128, 0.92)';
        ctx.lineWidth = cell * 0.28 * Math.sin(t * Math.PI);
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = cell * 0.1 * Math.sin(t * Math.PI);
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(endPt.x, endPt.y);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'cyber_glitch_hack') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        for (const sq of activeEvent.affectedSquares) {
          const pt = getSquareCenter(sq, width, boardFlipped);
          const jx = Math.sin(t * 48 + pt.x) * cell * 0.08;
          ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
          ctx.fillRect(pt.x - cell * 0.42 + jx, pt.y - cell * 0.42, cell * 0.84, cell * 0.84);
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2;
          ctx.strokeRect(pt.x - cell * 0.36 - jx * 0.5, pt.y - cell * 0.36, cell * 0.72, cell * 0.72);
          for (let s = -1; s <= 1; s++) {
            ctx.strokeStyle = s === 0 ? '#4ade80' : '#38bdf8';
            ctx.beginPath();
            ctx.moveTo(pt.x - cell * 0.44, pt.y + s * cell * 0.18);
            ctx.lineTo(pt.x + cell * 0.44, pt.y + s * cell * 0.18);
            ctx.stroke();
          }
        }
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 4]);
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'celestial_meteor') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const startX = targetPt.x - cell * 2.4;
        const startY = Math.max(-cell * 0.5, targetPt.y - cell * 3.8);
        const fall = Math.min(1, t * 1.9);
        const mx = startX + (targetPt.x - startX) * fall;
        const my = startY + (targetPt.y - startY) * fall;
        const trailGrad = ctx.createLinearGradient(startX, startY, mx, my);
        trailGrad.addColorStop(0, 'rgba(249, 115, 22, 0)');
        trailGrad.addColorStop(0.6, 'rgba(249, 115, 22, 0.75)');
        trailGrad.addColorStop(1, '#fef08a');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = cell * 0.55;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(mx, my);
        ctx.stroke();

        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.arc(mx, my, cell * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(mx, my, cell * 0.16, 0, Math.PI * 2);
        ctx.fill();

        if (t > 0.35) {
          const blast = (t - 0.35) / 0.65;
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 4 * (1 - blast * 0.6);
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, cell * (0.45 + blast * 1.75), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'shadow_domain_slash') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const auraR = cell * (1.2 + Math.sin(t * Math.PI) * 0.75);
        const dGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, auraR);
        dGrad.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
        dGrad.addColorStop(0.55, 'rgba(168, 85, 247, 0.55)');
        dGrad.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = dGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, auraR, 0, Math.PI * 2);
        ctx.fill();

        const slashAngles = [-Math.PI * 0.25, Math.PI * 0.25, -Math.PI * 0.08, Math.PI * 0.42];
        slashAngles.forEach((ang, idx) => {
          const p = Math.max(0, Math.min(1, t * 2 - idx * 0.15));
          if (p <= 0) return;
          const len = cell * 1.75 * p;
          ctx.strokeStyle = idx % 2 === 0 ? '#f43f5e' : '#c084fc';
          ctx.lineWidth = 5.5 * (1 - t * 0.35);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(targetPt.x - Math.cos(ang) * len, targetPt.y - Math.sin(ang) * len);
          ctx.lineTo(targetPt.x + Math.cos(ang) * len, targetPt.y + Math.sin(ang) * len);
          ctx.stroke();
        });
        ctx.restore();
      }

      if (activeEvent.vfxType === 'infernal_chains') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const nodes =
          activeEvent.affectedSquares.length > 0
            ? activeEvent.affectedSquares.slice(0, 9).map((sq) => getSquareCenter(sq, width, boardFlipped))
            : [targetPt];
        // Crossed blazing chains converging on target + affected squares
        for (let i = 0; i < nodes.length; i++) {
          const pt = nodes[i];
          ctx.strokeStyle = i % 2 === 0 ? '#f97316' : '#ef4444';
          ctx.lineWidth = 4 * (1 - t * 0.25);
          ctx.setLineDash([10, 5]);
          ctx.lineDashOffset = -t * 60;
          ctx.beginPath();
          ctx.moveTo(casterPt.x, casterPt.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.y, cell * 0.34, cell * 0.16, t * 4 + i, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'galactic_supernova') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const expandR = t < 0.22 ? cell * (0.9 - t * 2.5) : cell * (0.35 + (t - 0.22) * 3.4);
        const gGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, Math.max(10, expandR));
        gGrad.addColorStop(0, '#ffffff');
        gGrad.addColorStop(0.28, '#fde047');
        gGrad.addColorStop(0.62, 'rgba(168, 85, 247, 0.72)');
        gGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = gGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, Math.max(10, expandR), 0, Math.PI * 2);
        ctx.fill();

        // Twin orbital shockwave rings
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(targetPt.x, targetPt.y, expandR * 0.9, expandR * 0.36, t * 2.8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#facc15';
        ctx.beginPath();
        ctx.ellipse(targetPt.x, targetPt.y, expandR * 0.9, expandR * 0.36, -t * 2.8 + Math.PI * 0.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'chronos_shatter') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.55 + t * 1.45);
        // Crystalline clock ring + glass fracture rays
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4 + t * 0.9;
          ctx.beginPath();
          ctx.moveTo(targetPt.x + Math.cos(ang) * cell * 0.25, targetPt.y + Math.sin(ang) * cell * 0.25);
          ctx.lineTo(targetPt.x + Math.cos(ang) * r * 1.25, targetPt.y + Math.sin(ang) * r * 1.25);
          ctx.stroke();
        }
        // Rotating fractured diamond shards around impact
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        for (let s = 0; s < 6; s++) {
          const a = (s * Math.PI) / 3 - t * 2.2;
          const sx = targetPt.x + Math.cos(a) * r * 0.78;
          const sy = targetPt.y + Math.sin(a) * r * 0.78;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(a + t * 3);
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(6, 0);
          ctx.lineTo(0, 10);
          ctx.lineTo(-6, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'golden_requiem') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.45 + t * 2.1);
        const rGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, r);
        rGrad.addColorStop(0, '#ffffff');
        rGrad.addColorStop(0.35, 'rgba(253, 224, 71, 0.85)');
        rGrad.addColorStop(0.75, 'rgba(234, 179, 8, 0.35)');
        rGrad.addColorStop(1, 'rgba(234, 179, 8, 0)');
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();

        for (let ring = 0; ring < 3; ring++) {
          ctx.strokeStyle = ring === 1 ? '#fef08a' : '#eab308';
          ctx.lineWidth = 3 - ring * 0.6;
          ctx.beginPath();
          ctx.ellipse(
            targetPt.x,
            targetPt.y,
            r * (0.55 + ring * 0.25),
            r * (0.28 + ring * 0.14),
            t * 2.4 + ring * 1.1,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'tremor_quake') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const maxR = cell * (0.65 + t * 2.0);
        // Whitebeard-style air-shatter dome & radiating fracture cracks
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, maxR * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        for (let crack = 0; crack < 10; crack++) {
          const ang = (crack * Math.PI * 2) / 10 + 0.15;
          const midR = maxR * 0.55;
          const jitter = crack % 2 === 0 ? 0.22 : -0.22;
          ctx.beginPath();
          ctx.moveTo(targetPt.x, targetPt.y);
          ctx.lineTo(targetPt.x + Math.cos(ang + jitter) * midR, targetPt.y + Math.sin(ang + jitter) * midR);
          ctx.lineTo(targetPt.x + Math.cos(ang) * maxR, targetPt.y + Math.sin(ang) * maxR);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'sun_breathing') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const radius = cell * (0.7 + t * 1.95);
        for (let ring = 0; ring < 2; ring++) {
          ctx.strokeStyle = ring === 0 ? '#f97316' : '#fef08a';
          ctx.lineWidth = ring === 0 ? 5 : 2.5;
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, radius * (1 - ring * 0.22), t * 4, t * 4 + Math.PI * 1.45);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'thunder_godspeed') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        const midX = (casterPt.x + targetPt.x) * 0.5 + (Math.sin(t * 24) * 18);
        const midY = (casterPt.y + targetPt.y) * 0.5 - 16;
        ctx.lineTo(midX, midY);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.45 + t * 1.3), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'alchemy_transmute') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const hexR = cell * (0.8 + t * 1.35);
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(t * 2.4);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, hexR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const ang = (i * Math.PI * 2) / 6;
          const x = Math.cos(ang) * hexR;
          const y = Math.sin(ang) * hexR;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'cosmic_eclipse') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const coreR = cell * (0.55 + t * 0.9);
        ctx.fillStyle = '#09090b';
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, coreR * 1.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'ope_room') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const roomR = cell * (0.7 + Math.min(1, t * 1.3) * 1.75);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, roomR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(targetPt.x - roomR * 0.65, targetPt.y);
        ctx.lineTo(targetPt.x + roomR * 0.65, targetPt.y);
        ctx.moveTo(targetPt.x, targetPt.y - roomR * 0.65);
        ctx.lineTo(targetPt.x, targetPt.y + roomR * 0.65);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'adolla_burst') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.45 + t * 1.45), 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.25 + t * 0.95), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'big_shot_beam') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const grad = ctx.createLinearGradient(casterPt.x, casterPt.y, targetPt.x, targetPt.y);
        grad.addColorStop(0, '#ec4899');
        grad.addColorStop(0.5, '#facc15');
        grad.addColorStop(1, '#ffffff');
        ctx.strokeStyle = grad;
        ctx.lineWidth = cell * 0.42 * (1 - t * 0.45);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(casterPt.x, casterPt.y);
        ctx.lineTo(targetPt.x, targetPt.y);
        ctx.stroke();
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(
          targetPt.x - cell * (0.35 + t * 0.4),
          targetPt.y - cell * (0.35 + t * 0.4),
          cell * (0.7 + t * 0.8),
          cell * (0.7 + t * 0.8)
        );
        ctx.restore();
      }

      if (activeEvent.vfxType === 'cosmic_judgment') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const beamW = cell * 0.65 * (1 - t * 0.35);
        const grad = ctx.createLinearGradient(targetPt.x, 0, targetPt.x, targetPt.y);
        grad.addColorStop(0, 'rgba(253, 224, 71, 0.1)');
        grad.addColorStop(1, 'rgba(253, 224, 71, 0.95)');
        ctx.fillStyle = grad;
        ctx.fillRect(targetPt.x - beamW * 0.5, 0, beamW, targetPt.y);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.4 + t * 1.4), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'dimensional_rift') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.65 + t * 1.45);
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(t * 2.6);
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.15, r * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.42, r * 1.15, Math.PI * 0.25, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.beginPath();
        ctx.arc(0, 0, cell * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'divine_judgement_slash') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const span = cell * (1.2 + Math.min(1, t * 1.8) * 1.4);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 6 * (1 - t * 0.35);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(targetPt.x - span, targetPt.y - span * 0.75);
        ctx.lineTo(targetPt.x + span, targetPt.y + span * 0.75);
        ctx.moveTo(targetPt.x + span, targetPt.y - span * 0.75);
        ctx.lineTo(targetPt.x - span, targetPt.y + span * 0.75);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, cell * (0.45 + t * 1.4), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'eldritch_storm') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.9 + t * 1.85);
        const sGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, r);
        sGrad.addColorStop(0, 'rgba(225, 29, 72, 0.55)');
        sGrad.addColorStop(0.55, 'rgba(139, 92, 246, 0.38)');
        sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 3;
        for (let b = 0; b < 6; b++) {
          const ang = (b * Math.PI) / 3 + t * 2.2;
          ctx.beginPath();
          ctx.moveTo(targetPt.x, targetPt.y);
          ctx.lineTo(
            targetPt.x + Math.cos(ang + 0.25) * r * 0.55,
            targetPt.y + Math.sin(ang + 0.25) * r * 0.55
          );
          ctx.lineTo(targetPt.x + Math.cos(ang) * r, targetPt.y + Math.sin(ang) * r);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'astral_nova') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.55 + t * 2.15);
        const aGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, r);
        aGrad.addColorStop(0, '#ffffff');
        aGrad.addColorStop(0.35, 'rgba(253, 224, 71, 0.85)');
        aGrad.addColorStop(0.72, 'rgba(56, 189, 248, 0.38)');
        aGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = aGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'doom_mystic_sigil') {
        ctx.save();
        ctx.translate(targetPt.x, targetPt.y);
        ctx.rotate(t * Math.PI * 1.4);
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.65 + t * 1.35);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.2;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.lineTo(Math.cos(a + (2 * Math.PI) / 3) * r, Math.sin(a + (2 * Math.PI) / 3) * r);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'battleworld_decree') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.7 + t * 2.5);
        const bGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 4, targetPt.x, targetPt.y, r);
        bGrad.addColorStop(0, '#ffffff');
        bGrad.addColorStop(0.32, 'rgba(253, 224, 71, 0.85)');
        bGrad.addColorStop(0.7, 'rgba(248, 250, 252, 0.35)');
        bGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (activeEvent.vfxType === 'multiverse_portal_army') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.5 + t * 1.45);
        for (let k = -1; k <= 1; k++) {
          const px = targetPt.x + k * cell * 0.85;
          const pGrad = ctx.createRadialGradient(px, targetPt.y, 2, px, targetPt.y, r * 0.52);
          pGrad.addColorStop(0, '#ecfdf5');
          pGrad.addColorStop(0.5, k === 0 ? 'rgba(16, 185, 129, 0.78)' : 'rgba(168, 85, 247, 0.72)');
          pGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.ellipse(px, targetPt.y, r * 0.34, r * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (activeEvent.vfxType === 'chaos_reality_crush') {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.65 + t * 2.45);
        const cGrad = ctx.createRadialGradient(targetPt.x, targetPt.y, 6, targetPt.x, targetPt.y, r);
        cGrad.addColorStop(0, '#fff1f2');
        cGrad.addColorStop(0.3, 'rgba(225, 29, 72, 0.88)');
        cGrad.addColorStop(0.68, 'rgba(126, 34, 206, 0.45)');
        cGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 3.5;
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4 + t * 0.9;
          ctx.beginPath();
          ctx.moveTo(targetPt.x + Math.cos(ang) * (r * 0.25), targetPt.y + Math.sin(ang) * (r * 0.25));
          ctx.lineTo(targetPt.x + Math.cos(ang) * r, targetPt.y + Math.sin(ang) * r);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (
        activeEvent.vfxType === 'reality_fracture_wave' ||
        activeEvent.vfxType === 'celestial_judgment_beam' ||
        activeEvent.vfxType === 'quantum_collapse' ||
        activeEvent.vfxType === 'entropy_nova' ||
        activeEvent.vfxType === 'omniversal_ascension' ||
        activeEvent.vfxType === 'oblivion_cross_blast' ||
        activeEvent.vfxType === 'astral_obelisk_pulse' ||
        activeEvent.vfxType === 'outer_god_collapse' ||
        activeEvent.vfxType === 'eclipse_x_blast' ||
        activeEvent.vfxType === 'chrono_nexus_wave' ||
        activeEvent.vfxType === 'chain_lightning_arc' ||
        activeEvent.vfxType === 'scp_reality_tear' ||
        activeEvent.vfxType === 'supernova_starburst' ||
        activeEvent.vfxType === 'prism_kaleidoscope' ||
        activeEvent.vfxType === 'quantum_implosion' ||
        activeEvent.vfxType === 'hydra_maelstrom' ||
        activeEvent.vfxType === 'galaxia_vortex' ||
        activeEvent.vfxType === 'aegis_sanctum_pulse' ||
        activeEvent.vfxType === 'rift_cataclysm' ||
        activeEvent.vfxType === 'mirror_dimension_fold' ||
        activeEvent.vfxType === 'imperial_star_nova' ||
        activeEvent.vfxType === 'chrono_sanctum_dome' ||
        activeEvent.vfxType === 'singularity_collapse' ||
        activeEvent.vfxType === 'star_blink_arc' ||
        activeEvent.vfxType === 'eternity_star_burst' ||
        activeEvent.vfxType === 'omega_sanctuary_aura' ||
        activeEvent.vfxType === 'oblivion_cascade_wave' ||
        activeEvent.vfxType === 'phase_ascension_flash'
      ) {
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        const r = cell * (0.75 + t * 2.95);
        const g = ctx.createRadialGradient(targetPt.x, targetPt.y, 8, targetPt.x, targetPt.y, r);
        if (
          activeEvent.vfxType === 'celestial_judgment_beam' ||
          activeEvent.vfxType === 'omniversal_ascension' ||
          activeEvent.vfxType === 'supernova_starburst' ||
          activeEvent.vfxType === 'rift_cataclysm' ||
          activeEvent.vfxType === 'imperial_star_nova' ||
          activeEvent.vfxType === 'eternity_star_burst'
        ) {
          g.addColorStop(0, '#fefce8');
          g.addColorStop(
            0.35,
            activeEvent.vfxType === 'eternity_star_burst'
              ? 'rgba(232, 121, 249, 0.96)'
              : activeEvent.vfxType === 'imperial_star_nova'
                ? 'rgba(251, 191, 36, 0.96)'
                : activeEvent.vfxType === 'supernova_starburst' || activeEvent.vfxType === 'rift_cataclysm'
                  ? 'rgba(251, 146, 60, 0.94)'
                  : 'rgba(250, 204, 21, 0.92)'
          );
          g.addColorStop(0.7, 'rgba(234, 179, 8, 0.42)');
          g.addColorStop(1, 'rgba(15, 23, 42, 0)');
        } else if (
          activeEvent.vfxType === 'quantum_collapse' ||
          activeEvent.vfxType === 'astral_obelisk_pulse' ||
          activeEvent.vfxType === 'chrono_nexus_wave' ||
          activeEvent.vfxType === 'chain_lightning_arc' ||
          activeEvent.vfxType === 'quantum_implosion' ||
          activeEvent.vfxType === 'galaxia_vortex' ||
          activeEvent.vfxType === 'chrono_sanctum_dome' ||
          activeEvent.vfxType === 'star_blink_arc' ||
          activeEvent.vfxType === 'omega_sanctuary_aura' ||
          activeEvent.vfxType === 'phase_ascension_flash'
        ) {
          g.addColorStop(0, '#ecfeff');
          g.addColorStop(
            0.35,
            activeEvent.vfxType === 'omega_sanctuary_aura'
              ? 'rgba(254, 240, 138, 0.94)'
              : activeEvent.vfxType === 'phase_ascension_flash'
                ? 'rgba(125, 211, 252, 0.96)'
                : activeEvent.vfxType === 'quantum_implosion'
                  ? 'rgba(129, 140, 248, 0.92)'
                  : activeEvent.vfxType === 'galaxia_vortex' || activeEvent.vfxType === 'star_blink_arc'
                    ? 'rgba(56, 189, 248, 0.95)'
                    : activeEvent.vfxType === 'chrono_sanctum_dome'
                      ? 'rgba(34, 211, 238, 0.94)'
                      : 'rgba(6, 182, 212, 0.9)'
          );
          g.addColorStop(0.72, 'rgba(56, 189, 248, 0.35)');
          g.addColorStop(1, 'rgba(15, 23, 42, 0)');
        } else if (
          activeEvent.vfxType === 'reality_fracture_wave' ||
          activeEvent.vfxType === 'oblivion_cross_blast' ||
          activeEvent.vfxType === 'eclipse_x_blast' ||
          activeEvent.vfxType === 'prism_kaleidoscope' ||
          activeEvent.vfxType === 'mirror_dimension_fold' ||
          activeEvent.vfxType === 'singularity_collapse' ||
          activeEvent.vfxType === 'oblivion_cascade_wave'
        ) {
          g.addColorStop(0, '#fdf4ff');
          g.addColorStop(
            0.35,
            activeEvent.vfxType === 'eclipse_x_blast'
              ? 'rgba(239, 68, 68, 0.92)'
              : activeEvent.vfxType === 'singularity_collapse'
                ? 'rgba(168, 85, 247, 0.95)'
                : activeEvent.vfxType === 'prism_kaleidoscope' || activeEvent.vfxType === 'mirror_dimension_fold'
                  ? 'rgba(236, 72, 153, 0.92)'
                  : 'rgba(217, 70, 239, 0.9)'
          );
          g.addColorStop(
            0.72,
            activeEvent.vfxType === 'prism_kaleidoscope' ||
              activeEvent.vfxType === 'mirror_dimension_fold' ||
              activeEvent.vfxType === 'singularity_collapse'
              ? 'rgba(56, 189, 248, 0.42)'
              : 'rgba(244, 63, 94, 0.4)'
          );
          g.addColorStop(1, 'rgba(15, 23, 42, 0)');
        } else {
          g.addColorStop(0, '#ccfbf1');
          g.addColorStop(0.32, activeEvent.vfxType === 'scp_reality_tear' ? 'rgba(220, 38, 38, 0.92)' : activeEvent.vfxType === 'hydra_maelstrom' ? 'rgba(244, 63, 94, 0.92)' : activeEvent.vfxType === 'aegis_sanctum_pulse' ? 'rgba(52, 211, 153, 0.92)' : 'rgba(20, 184, 166, 0.92)');
          g.addColorStop(0.7, activeEvent.vfxType === 'hydra_maelstrom' || activeEvent.vfxType === 'aegis_sanctum_pulse' ? 'rgba(16, 185, 129, 0.48)' : 'rgba(124, 58, 237, 0.5)');
          g.addColorStop(1, 'rgba(15, 23, 42, 0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = activeEvent.color || '#facc15';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(targetPt.x, targetPt.y, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        if (
          activeEvent.vfxType === 'oblivion_cross_blast' ||
          activeEvent.vfxType === 'supernova_starburst' ||
          activeEvent.vfxType === 'rift_cataclysm' ||
          activeEvent.vfxType === 'imperial_star_nova' ||
          activeEvent.vfxType === 'eternity_star_burst' ||
          activeEvent.vfxType === 'infinity_nova_burst' ||
          activeEvent.vfxType === 'singularity_nova_wave' ||
          activeEvent.vfxType === 'omni_eclipse_wave' ||
          activeEvent.vfxType === 'celestial_horizon_wave'
        ) {
          ctx.fillStyle =
            activeEvent.vfxType === 'celestial_horizon_wave'
              ? 'rgba(253, 224, 71, 0.84)'
              : activeEvent.vfxType === 'omni_eclipse_wave'
              ? 'rgba(251, 113, 133, 0.8)'
              : activeEvent.vfxType === 'singularity_nova_wave'
              ? 'rgba(192, 132, 252, 0.78)'
              : activeEvent.vfxType === 'infinity_nova_burst'
              ? 'rgba(56, 189, 248, 0.76)'
              : activeEvent.vfxType === 'eternity_star_burst'
              ? 'rgba(232, 121, 249, 0.72)'
              : activeEvent.vfxType === 'imperial_star_nova'
                ? 'rgba(251, 191, 36, 0.72)'
                : activeEvent.vfxType === 'supernova_starburst'
                  ? 'rgba(253, 224, 71, 0.62)'
                  : activeEvent.vfxType === 'rift_cataclysm'
                    ? 'rgba(249, 115, 22, 0.58)'
                    : 'rgba(217, 70, 239, 0.55)';
          ctx.fillRect(targetPt.x - r, targetPt.y - cell * 0.16, r * 2, cell * 0.32);
          ctx.fillRect(targetPt.x - cell * 0.16, targetPt.y - r, cell * 0.32, r * 2);
        }
        if (
          activeEvent.vfxType === 'eclipse_x_blast' ||
          activeEvent.vfxType === 'supernova_starburst' ||
          activeEvent.vfxType === 'rift_cataclysm' ||
          activeEvent.vfxType === 'imperial_star_nova' ||
          activeEvent.vfxType === 'eternity_star_burst' ||
          activeEvent.vfxType === 'infinity_nova_burst' ||
          activeEvent.vfxType === 'singularity_nova_wave' ||
          activeEvent.vfxType === 'omni_eclipse_wave' ||
          activeEvent.vfxType === 'celestial_horizon_wave'
        ) {
          ctx.save();
          ctx.translate(targetPt.x, targetPt.y);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle =
            activeEvent.vfxType === 'celestial_horizon_wave'
              ? 'rgba(56, 189, 248, 0.84)'
              : activeEvent.vfxType === 'omni_eclipse_wave'
              ? 'rgba(253, 224, 71, 0.82)'
              : activeEvent.vfxType === 'singularity_nova_wave'
              ? 'rgba(253, 224, 71, 0.8)'
              : activeEvent.vfxType === 'infinity_nova_burst'
              ? 'rgba(254, 240, 138, 0.78)'
              : activeEvent.vfxType === 'eternity_star_burst'
              ? 'rgba(254, 240, 138, 0.72)'
              : activeEvent.vfxType === 'imperial_star_nova'
                ? 'rgba(254, 240, 138, 0.68)'
                : activeEvent.vfxType === 'supernova_starburst' || activeEvent.vfxType === 'rift_cataclysm'
                  ? 'rgba(249, 115, 22, 0.56)'
                  : 'rgba(239, 68, 68, 0.58)';
          ctx.fillRect(-r, -cell * 0.15, r * 2, cell * 0.3);
          ctx.fillRect(-cell * 0.15, -r, cell * 0.3, r * 2);
          ctx.restore();
        }
        if (
          activeEvent.vfxType === 'prism_kaleidoscope' ||
          activeEvent.vfxType === 'mirror_dimension_fold' ||
          activeEvent.vfxType === 'chrono_sanctum_dome' ||
          activeEvent.vfxType === 'omega_sanctuary_aura' ||
          activeEvent.vfxType === 'apex_dome_pulse' ||
          activeEvent.vfxType === 'sovereign_bastion_pulse' ||
          activeEvent.vfxType === 'astral_bulwark_dome' ||
          activeEvent.vfxType === 'eternity_bastion_dome'
        ) {
          ctx.save();
          ctx.translate(targetPt.x, targetPt.y);
          ctx.rotate(t * Math.PI * 2);
          ctx.strokeStyle = activeEvent.vfxType === 'eternity_bastion_dome' ? '#22d3ee' : activeEvent.vfxType === 'astral_bulwark_dome' ? '#4ade80' : activeEvent.vfxType === 'sovereign_bastion_pulse' ? '#2dd4bf' : activeEvent.vfxType === 'apex_dome_pulse' ? '#22d3ee' : activeEvent.vfxType === 'omega_sanctuary_aura' ? '#fef08a' : activeEvent.vfxType === 'chrono_sanctum_dome' ? '#22d3ee' : '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(-r * 0.48, -r * 0.48, r * 0.96, r * 0.96);
          ctx.rotate(Math.PI / 4);
          ctx.strokeStyle = activeEvent.vfxType === 'eternity_bastion_dome' ? '#fde047' : activeEvent.vfxType === 'astral_bulwark_dome' ? '#38bdf8' : activeEvent.vfxType === 'sovereign_bastion_pulse' ? '#fde047' : activeEvent.vfxType === 'apex_dome_pulse' ? '#fde047' : activeEvent.vfxType === 'omega_sanctuary_aura' ? '#38bdf8' : activeEvent.vfxType === 'chrono_sanctum_dome' ? '#fde047' : '#f472b6';
          ctx.strokeRect(-r * 0.48, -r * 0.48, r * 0.96, r * 0.96);
          ctx.restore();
        }
        if (
          activeEvent.vfxType === 'hydra_maelstrom' ||
          activeEvent.vfxType === 'quantum_implosion' ||
          activeEvent.vfxType === 'galaxia_vortex' ||
          activeEvent.vfxType === 'aegis_sanctum_pulse' ||
          activeEvent.vfxType === 'singularity_collapse' ||
          activeEvent.vfxType === 'star_blink_arc' ||
          activeEvent.vfxType === 'oblivion_cascade_wave' ||
          activeEvent.vfxType === 'phase_ascension_flash' ||
          activeEvent.vfxType === 'eclipse_rift_wave' ||
          activeEvent.vfxType === 'transcend_warp_arc' ||
          activeEvent.vfxType === 'chrono_abyss_burst' ||
          activeEvent.vfxType === 'omega_horizon_flash' ||
          activeEvent.vfxType === 'reality_fracture_burst' ||
          activeEvent.vfxType === 'zenith_rift_flash' ||
          activeEvent.vfxType === 'chronos_fracture_burst' ||
          activeEvent.vfxType === 'transcendent_apex_flash'
        ) {
          ctx.strokeStyle =
            activeEvent.vfxType === 'hydra_maelstrom' || activeEvent.vfxType === 'aegis_sanctum_pulse'
              ? '#34d399'
              : activeEvent.vfxType === 'chrono_abyss_burst' || activeEvent.vfxType === 'reality_fracture_burst' || activeEvent.vfxType === 'chronos_fracture_burst'
                ? '#f43f5e'
              : activeEvent.vfxType === 'singularity_collapse' || activeEvent.vfxType === 'eclipse_rift_wave'
                ? '#c084fc'
                : activeEvent.vfxType === 'transcend_warp_arc'
                  ? '#5eead4'
                : activeEvent.vfxType === 'zenith_rift_flash' || activeEvent.vfxType === 'transcendent_apex_flash'
                  ? '#fde047'
                : '#38bdf8';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(targetPt.x, targetPt.y, Math.max(8, r * (1 - t * 0.65)), 0, Math.PI * 2);
          ctx.stroke();
          if (activeEvent.vfxType === 'galaxia_vortex' || activeEvent.vfxType === 'singularity_collapse' || activeEvent.vfxType === 'star_blink_arc') {
            ctx.strokeStyle = activeEvent.vfxType === 'singularity_collapse' ? '#f472b6' : '#fde047';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(targetPt.x, targetPt.y, Math.max(10, r * 0.55), t * Math.PI * 3, t * Math.PI * 3 + Math.PI * 1.3);
            ctx.stroke();
          }
        }
        if (activeEvent.vfxType === 'chain_lightning_arc' && activeEvent.affectedSquares && activeEvent.affectedSquares.length > 1) {
          ctx.strokeStyle = '#67e8f9';
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let idx = 0; idx < activeEvent.affectedSquares.length; idx++) {
            const pt = squareToCanvasCenter(activeEvent.affectedSquares[idx]);
            if (!pt) continue;
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Update & draw pooled particles (supports circle, spark, ring, shard with zero allocation)
      const pool = particlesRef.current;
      for (let i = 0; i < POOL_SIZE; i++) {
        const p = pool[i];
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.rot += p.vRot * dt;
        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        if (p.shape === 'spark') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.5, p.size * 0.32 * alpha);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
          ctx.stroke();
        } else if (p.shape === 'ring') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1.1 + (1 - alpha) * 1.4), 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.shape === 'shard') {
          const s = p.size * (0.6 + alpha * 0.7);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.55, 0);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.55, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (elapsed < duration) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [activeEvent, boardFlipped]);

  const char = activeEvent ? CHARACTERS[activeEvent.characterId] : null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-lg">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {activeEvent && char && (
        <div
          key={activeEvent.id}
          className="animate-cutin absolute left-3 right-3 top-3 flex items-center gap-3 rounded-md border-2 bg-[#0b0d13]/94 px-3 py-2 shadow-2xl"
          style={{
            borderColor: activeEvent.color,
            boxShadow: `0 12px 30px -6px rgba(0,0,0,0.85), 0 0 20px -4px ${activeEvent.color}`,
          }}
        >
          <div
            className="w-1.5 self-stretch rounded-full shrink-0"
            style={{ backgroundColor: activeEvent.color }}
          />
          <div className="w-9 h-9 shrink-0">
            <CharacterAvatar characterId={char.id} size="sm" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-display text-lg font-extrabold tracking-wide uppercase leading-tight text-white truncate">
              {activeEvent.title}
            </div>
            <div className="text-xs text-slate-300 truncate">{activeEvent.subtitle}</div>
          </div>
        </div>
      )}
    </div>
  );
}
