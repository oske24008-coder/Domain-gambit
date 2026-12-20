import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACHIEVEMENTS,
  ARENA_EVENTS,
  DEFAULT_CAREER_PROFILE,
  GAME_MODES,
  RELICS,
  SHOP_ELIXIRS,
  TOWER_STAGES,
  applyArenaEvent,
  applyElixirAction,
  computeThreatMap,
  createMatchMissions,
  evaluateMissions,
  getLevelFromXp,
  isRelicUnlocked,
  pickRelicDraftOptions,
  purchaseElixir,
  purchaseShopRelic,
  recordMatchOutcome,
} from './gameSystems';
import { ALL_BOTS } from './bots';
import type { BoardPlacementMap } from './types';

test('Game modes, relics, tower stages, arena events, and achievements are defined and valid', () => {
  assert.equal(GAME_MODES.length, 4);
  assert.equal(RELICS.length, 21);
  assert.equal(SHOP_ELIXIRS.length, 3);
  assert.equal(TOWER_STAGES.length, 5);
  assert.equal(ARENA_EVENTS.length, 8);
  assert.equal(ACHIEVEMENTS.length, 18);

  const uniqueRelics = new Set(RELICS.map((r) => r.id));
  assert.equal(uniqueRelics.size, RELICS.length);

  const uniqueEvents = new Set(ARENA_EVENTS.map((e) => e.id));
  assert.equal(uniqueEvents.size, ARENA_EVENTS.length);

  const botIds = new Set(ALL_BOTS.map((b) => b.id));
  for (const stage of TOWER_STAGES) {
    assert.ok(botIds.has(stage.botId), `Tower bot ${stage.botId} must exist in ALL_BOTS`);
  }
});

test('pickRelicDraftOptions returns distinct unowned relics when available', () => {
  const owned = ['sun_core', 'hourglass', 'crimson_blade'] as const;
  const draft = pickRelicDraftOptions([...owned], 3, () => 0.42);
  assert.equal(draft.length, 3);
  const ids = new Set(draft.map((d) => d.id));
  assert.equal(ids.size, 3);
  for (const r of draft) {
    assert.ok(!owned.includes(r.id as (typeof owned)[number]));
  }
});

test('applyArenaEvent transforms board, stuns, markers, and resurrection safely', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', type: 'k', color: 'w' },
    e8: { kind: 'chess', type: 'k', color: 'b' },
    d7: { kind: 'chess', type: 'q', color: 'b' },
    b5: { kind: 'chess', type: 'r', color: 'b' },
  };

  const storm = applyArenaEvent('golden_storm', board, [], [], []);
  assert.equal(storm.playerEnergyDelta, 3);
  assert.equal(storm.botEnergyDelta, 3);

  const freeze = applyArenaEvent('time_fracture', board, [], [], []);
  assert.equal(freeze.nextStunned.length, 2);

  const revive = applyArenaEvent(
    'holy_resurrection',
    board,
    [],
    [],
    [{ kind: 'anime', characterId: 'gojo', color: 'w' }]
  );
  assert.equal(revive.resurrectedFromBlackCapIndex, 0);
  assert.ok(revive.affectedSquares.length === 1);
  assert.equal(revive.nextBoard[revive.affectedSquares[0]]?.kind, 'anime');

  const traps = applyArenaEvent('shadow_traps', board, [], [], [], () => 0.1);
  assert.equal(traps.nextMarkers.length, 2);

  const over = applyArenaEvent('overcharge', board, [], [], []);
  assert.equal(over.resetCooldowns, true);
});

test('createMatchMissions and evaluateMissions reward newly completed quests once', () => {
  const missions = createMatchMissions(() => 0.2);
  assert.equal(missions.length, 3);

  const forced = [
    { ...missions[0], type: 'use_abilities' as const, target: 2, progress: 0, completed: false },
    { ...missions[1], type: 'capture_pieces' as const, target: 3, progress: 0, completed: false },
    { ...missions[2], type: 'reach_combo' as const, target: 2, progress: 0, completed: false },
  ];

  const step1 = evaluateMissions(forced, {
    abilitiesUsed: 2,
    enemiesDefeated: 1,
    maxCombo: 0,
    playerMoves: 3,
    checksGiven: 0,
  });
  assert.equal(step1.newlyCompleted.length, 1);
  assert.equal(step1.nextMissions[0].completed, true);

  const step2 = evaluateMissions(step1.nextMissions, {
    abilitiesUsed: 3,
    enemiesDefeated: 4,
    maxCombo: 2,
    playerMoves: 5,
    checksGiven: 1,
  });
  assert.equal(step2.newlyCompleted.length, 2);
});

test('recordMatchOutcome unlocks achievements, awards XP/gold, and advances tower floor', () => {
  const res = recordMatchOutcome(DEFAULT_CAREER_PROFILE, {
    winner: 'w',
    mode: 'boss_rush',
    towerFloor: 5,
    botElo: 3000,
    abilitiesUsed: 5,
    enemiesDefeated: 7,
    maxCombo: 3,
    equippedRelicCount: 3,
    missionsCompleted: 3,
    missionBonusGold: 150,
  });

  assert.equal(res.nextProfile.wins, 1);
  assert.equal(res.nextProfile.bestTowerFloor, 5);
  assert.ok(res.xpEarned > 500);
  assert.ok(res.goldEarned >= 280);
  assert.ok(res.leveledUp);
  const unlocked = new Set(res.nextProfile.unlockedAchievements);
  assert.ok(unlocked.has('first_win'));
  assert.ok(unlocked.has('tower_floor_3'));
  assert.ok(unlocked.has('tower_champion'));
  assert.ok(unlocked.has('combo_master'));
  assert.ok(unlocked.has('quest_hunter'));
  assert.ok(unlocked.has('relic_collector'));
  assert.ok(unlocked.has('elo_giant_slayer'));

  const lvl = getLevelFromXp(res.nextProfile.xp);
  assert.ok(lvl.level >= 2);
});

test('computeThreatMap flags enemy attacked and threatened player squares', () => {
  const board: BoardPlacementMap = {
    e1: { kind: 'chess', type: 'k', color: 'w' },
    d5: { kind: 'chess', type: 'p', color: 'w' },
    e8: { kind: 'chess', type: 'k', color: 'b' },
    d8: { kind: 'chess', type: 'r', color: 'b' },
  };
  const threat = computeThreatMap(board, []);
  assert.ok(threat.enemyAttackedSquares.has('d5'));
  assert.ok(threat.threatenedWhiteSquares.has('d5'));
  assert.ok(!threat.threatenedWhiteSquares.has('e1'));
});

test('Gold Shop unlocks relics, stocks elixirs, gates relic draft options, and triggers achievements', () => {
  assert.equal(isRelicUnlocked('storm_battery', []), false);
  assert.equal(isRelicUnlocked('sun_core', []), true);
  assert.equal(isRelicUnlocked('storm_battery', ['storm_battery']), true);

  for (let i = 0; i < 10; i++) {
    const draft = pickRelicDraftOptions([], 5, () => i / 10, []);
    assert.ok(draft.every((r) => !r.shopPriceGold));
  }

  const profile = { ...DEFAULT_CAREER_PROFILE, gold: 600 };
  const relic1 = purchaseShopRelic(profile, 'storm_battery');
  assert.equal(relic1.ok, true);
  assert.equal(relic1.nextProfile.gold, 460);
  assert.ok(relic1.nextProfile.unlockedRelics.includes('storm_battery'));
  assert.ok(relic1.nextProfile.unlockedAchievements.includes('shop_spender'));

  const relic2 = purchaseShopRelic(relic1.nextProfile, 'celestial_anvil');
  assert.equal(relic2.ok, true);
  assert.ok(relic2.nextProfile.unlockedAchievements.includes('relic_architect'));

  const dup = purchaseShopRelic(relic2.nextProfile, 'storm_battery');
  assert.equal(dup.ok, false);

  const broke = purchaseShopRelic({ ...DEFAULT_CAREER_PROFILE, gold: 10 }, 'sovereign_crest');
  assert.equal(broke.ok, false);

  const elixBuy = purchaseElixir(relic2.nextProfile, 'elixir_surge');
  assert.equal(elixBuy.ok, true);
  assert.equal(elixBuy.nextProfile.elixirs.elixir_surge, 2);

  const board: BoardPlacementMap = {
    e1: { kind: 'chess', color: 'w', type: 'k' },
    d1: { kind: 'anime', color: 'w', characterId: 'transcendent_emperor_1040', infectedTurns: 2 },
    e8: { kind: 'chess', color: 'b', type: 'k' },
  };
  const surgeRes = applyElixirAction('elixir_surge', board, [], 3, 10, { a1: 2 });
  assert.equal(surgeRes.nextPlayerEnergy, 7);

  const cleanseRes = applyElixirAction(
    'elixir_cleanse',
    board,
    [{ square: 'd1', turnsRemaining: 2, reason: 'time_stop' }],
    5,
    10,
    {}
  );
  assert.equal(cleanseRes.nextStunned.length, 0);
  assert.equal(cleanseRes.nextBoard.d1?.infectedTurns, undefined);
  assert.equal(cleanseRes.nextBoard.d1?.counterShields, 1);

  const resetRes = applyElixirAction('elixir_reset', board, [], 4, 10, { w24_transcendent_emperor_1040_sig: 3 });
  assert.deepEqual(resetRes.nextCooldowns, {});
  assert.equal(resetRes.nextPlayerEnergy, 5);

  const matchRes = recordMatchOutcome(elixBuy.nextProfile, {
    winner: 'w',
    mode: 'normal',
    towerFloor: 0,
    botElo: 3050,
    abilitiesUsed: 4,
    enemiesDefeated: 5,
    maxCombo: 2,
    equippedRelicCount: 2,
    missionsCompleted: 1,
    missionBonusGold: 40,
    elixirsUsedInMatch: 3,
    bestSynergyInMatch: 7,
    usedWave24Char: true,
  });
  const unlocked = new Set(matchRes.nextProfile.unlockedAchievements);
  assert.ok(unlocked.has('thousand_club'));
  assert.ok(unlocked.has('elixir_tactician'));
  assert.ok(unlocked.has('grand_synergy'));
  assert.ok(unlocked.has('apex_legend'));
});
