import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_BOTS, BOSS_BOTS, MARVEL_BOTS, NORMAL_BOTS, getBotById, getMarvelBotById, pickBotDialogue } from './bots';
import { CHARACTERS } from './characters';
import type { BotDialogueEvent } from './types';

const ALL_EVENTS: BotDialogueEvent[] = [
  'greeting',
  'botMove',
  'botCapture',
  'playerCapture',
  'botCheck',
  'playerCheck',
  'abilityHit',
  'timeFreeze',
  'win',
  'lose',
];

test('Normal, Marvel, and Boss bots have valid ELO/Stockfish profiles and ordering', () => {
  assert.equal(NORMAL_BOTS.length, 8);
  assert.equal(MARVEL_BOTS.length, 8);
  assert.equal(BOSS_BOTS.length, 82);
  assert.equal(ALL_BOTS.length, 98);

  const seenIds = new Set<string>();

  for (const group of [NORMAL_BOTS, MARVEL_BOTS]) {
    for (let i = 0; i < group.length; i++) {
      const bot = group[i];
      assert.equal(seenIds.has(bot.id), false);
      seenIds.add(bot.id);

      assert.ok(bot.elo >= 600 && bot.elo <= 3000);
      assert.ok(bot.skill >= 0 && bot.skill <= 20);
      assert.ok(bot.depth >= 1 && bot.depth <= 14);
      assert.ok(bot.moveTimeMs >= 100);
      assert.ok(bot.abilityRate > 0 && bot.abilityRate <= 1);

      if (i > 0) {
        const prev = group[i - 1];
        assert.ok(bot.elo > prev.elo, `${bot.id} ELO should exceed ${prev.id}`);
        assert.ok(bot.skill >= prev.skill, `${bot.id} skill should be >= ${prev.id}`);
        assert.ok(bot.depth >= prev.depth, `${bot.id} depth should be >= ${prev.id}`);
      }
    }
  }

  for (const boss of BOSS_BOTS) {
    assert.equal(seenIds.has(boss.id), false);
    seenIds.add(boss.id);
    assert.equal(boss.category, 'boss');
    assert.ok(boss.characterId);
    assert.ok(CHARACTERS[boss.characterId], `Boss ${boss.id} references missing characterId ${boss.characterId}`);
    assert.ok(boss.elo >= 2000 && boss.elo <= 3050);
    assert.ok(boss.skill >= 15 && boss.skill <= 20);
    assert.ok(boss.depth >= 8 && boss.depth <= 14);
    assert.ok(boss.moveTimeMs >= 500);
    assert.ok(boss.abilityRate >= 0.3 && boss.abilityRate <= 1);
  }
  for (const mb of MARVEL_BOTS) {
    assert.ok(mb.characterId && CHARACTERS[mb.characterId], `Marvel bot ${mb.id} references missing characterId ${mb.characterId}`);
  }

  for (const nb of NORMAL_BOTS) {
    assert.equal(nb.category, 'normal');
    assert.ok(nb.normalAvatarVariant);
  }
  assert.equal(getBotById('acemi_can').elo, 600);
  assert.equal(getBotById('ustad_demir').elo, 1650);
  assert.equal(getBotById('sampiyon_arya').elo, 2850);
  assert.equal(getMarvelBotById('deadpool').elo, 650);
  assert.equal(getMarvelBotById('doctor_doom').elo, 2850);
  assert.equal(getBotById('rick_prime').elo, 2550);
  assert.equal(getBotById('hk_radiance').elo, 2650);
  assert.equal(getBotById('muzan_kibutsuji').elo, 2450);
  assert.equal(getBotById('meruem_hxh').elo, 2620);
  assert.equal(getBotById('flowey_omega').elo, 2780);
  assert.equal(getBotById('darkseid_dc').elo, 2900);
  assert.equal(getBotById('yamamoto_genryusai').elo, 2500);
  assert.equal(getBotById('trafalgar_law').elo, 2600);
  assert.equal(getBotById('superman_dc').elo, 2820);
  assert.equal(getBotById('kronos_titan').elo, 2950);
  assert.equal(getBotById('ulquiorra_cifer').elo, 2520);
  assert.equal(getBotById('kizaru_op').elo, 2640);
  assert.equal(getBotById('ainz_ooal_gown').elo, 2760);
  assert.equal(getBotById('abyss_sovereign').elo, 2980);
  assert.equal(getBotById('god_emperor_doom').elo, 2880);
  assert.equal(getBotById('doom_supreme').elo, 2930);
  assert.equal(getBotById('galactus_devourer').elo, 2970);
  assert.equal(getBotById('davoth_dark_lord').elo, 2990);
  assert.equal(getBotById('knull_symbiote').elo, 2995);
  assert.equal(getBotById('luffy_gear5').elo, 2960);
  assert.equal(getBotById('anos_voldigoad').elo, 2992);
  assert.equal(getBotById('dr_manhattan').elo, 2996);
  assert.equal(getBotById('lucifer_morningstar').elo, 2998);
  assert.equal(getBotById('featherine_augustus').elo, 2999);
  assert.equal(getBotById('eldritch_cthulhu').elo, 2993);
  assert.equal(getBotById('elden_beast').elo, 2994);
  assert.equal(getBotById('hajun_shinza').elo, 2997);
  assert.equal(getBotById('toaa_avatar').elo, 3000);
  assert.equal(getBotById('scarlet_king_bot').elo, 2991);
  assert.equal(getBotById('sun_wukong_bot').elo, 2996);
  assert.equal(getBotById('yogiri_bot').elo, 2999);
  assert.equal(getBotById('omega_sovereign_bot').elo, 3000);
  assert.equal(getBotById('hakari_jackpot_bot').elo, 2989);
  assert.equal(getBotById('god_emperor_mankind_bot').elo, 2994);
  assert.equal(getBotById('demi_fiend_bot').elo, 2997);
  assert.equal(getBotById('apex_monarch_bot').elo, 3000);
  assert.equal(getBotById('garou_cosmic_bot').elo, 2991);
  assert.equal(getBotById('amaterasu_sun_bot').elo, 2993);
  assert.equal(getBotById('radahn_consort_bot').elo, 2995);
  assert.equal(getBotById('scp_3812_bot').elo, 2998);
  assert.equal(getBotById('radiance_apex_bot').elo, 2999);
  assert.equal(getBotById('eternal_architect_bot').elo, 3000);
  assert.equal(getBotById('sukuna_heian_bot').elo, 2992);
  assert.equal(getBotById('thanos_heart_bot').elo, 2994);
  assert.equal(getBotById('malenia_rot_bot').elo, 2995);
  assert.equal(getBotById('nyarlathotep_bot').elo, 2997);
  assert.equal(getBotById('shiva_nataraja_bot').elo, 2998);
  assert.equal(getBotById('imperial_singularity_bot').elo, 3000);
  assert.equal(getBotById('beerus_destroyer_bot').elo, 2993);
  assert.equal(getBotById('celestial_toaa_bot').elo, 2995);
  assert.equal(getBotById('radagon_marika_bot').elo, 2996);
  assert.equal(getBotById('scp_001_ouroboros_bot').elo, 2998);
  assert.equal(getBotById('odin_allfather_bot').elo, 2999);
  assert.equal(getBotById('eternal_omega_800_bot').elo, 3000);
  assert.equal(getBotById('goku_mui_860_bot').elo, 2994);
  assert.equal(getBotById('presence_celestial_860_bot').elo, 2996);
  assert.equal(getBotById('kratos_hope_860_bot').elo, 2997);
  assert.equal(getBotById('scp_3812_transcend_860_bot').elo, 2998);
  assert.equal(getBotById('sun_wukong_buddha_860_bot').elo, 2999);
  assert.equal(getBotById('infinity_paragon_860_bot').elo, 3000);
  assert.equal(getBotById('saitama_limitless_920_bot').elo, 2995);
  assert.equal(getBotById('beyonder_supreme_920_bot').elo, 2996);
  assert.equal(getBotById('malenia_goddess_920_bot').elo, 2997);
  assert.equal(getBotById('azathoth_waking_920_bot').elo, 2998);
  assert.equal(getBotById('odin_rune_920_bot').elo, 2999);
  assert.equal(getBotById('singularity_sovereign_920_bot').elo, 3000);
  assert.equal(getBotById('goku_true_omni_980_bot').elo, 2995);
  assert.equal(getBotById('lucifer_morningstar_980_bot').elo, 2996);
  assert.equal(getBotById('kratos_hope_980_bot').elo, 2997);
  assert.equal(getBotById('scarlet_king_980_bot').elo, 2998);
  assert.equal(getBotById('zeus_olympus_980_bot').elo, 2999);
  assert.equal(getBotById('infinity_sovereign_980_bot').elo, 3000);
  assert.equal(getBotById('goku_cosmic_milat_1040_bot').elo, 3005);
  assert.equal(getBotById('lucifer_milat_dawn_1040_bot').elo, 3012);
  assert.equal(getBotById('kratos_milat_sparta_1040_bot').elo, 3020);
  assert.equal(getBotById('scarlet_king_milat_1040_bot').elo, 3030);
  assert.equal(getBotById('zeus_milat_thunder_1040_bot').elo, 3040);
  assert.equal(getBotById('transcendent_emperor_1040_bot').elo, 3050);
});

test('Every Normal, Marvel, and Boss bot has authentic non-empty dialogues for all events and avoids repeating previous line', () => {
  for (const bot of ALL_BOTS) {
    for (const ev of ALL_EVENTS) {
      const pool = bot.dialogues[ev];
      assert.ok(Array.isArray(pool) && pool.length >= 2, `${bot.id}.${ev} needs >= 2 lines`);
      for (const line of pool) {
        assert.ok(line.trim().length > 8, `${bot.id}.${ev} line too short`);
      }

      const first = pool[0];
      const next = pickBotDialogue(bot.id, ev, first);
      assert.notEqual(next, first, `${bot.id}.${ev} should not repeat previous line`);
    }
  }
});
