import React, { useState } from 'react';
import type { Color } from 'chess.js';
import { CHARACTERS } from '../game/characters';
import type { CharacterId, NormalBotId } from '../game/types';
import { CHARACTER_IMAGES } from './characterImages';

function CustomCharacterSvgModel({
  id,
  color = 'w',
  awakened = false,
  sniperAimAngle,
}: {
  id: CharacterId;
  color?: Color;
  awakened?: boolean;
  sniperAimAngle?: number;
}) {
  switch (id) {
    case 'guardian': {
      const armorMain = awakened ? '#7f1d1d' : '#2563eb';
      const armorDark = awakened ? '#450a0a' : '#1e3a8a';
      const trimGold = awakened ? '#fde047' : '#eab308';
      const bladeColor = awakened ? '#fca5a5' : '#bae6fd';
      const eyeColor = awakened ? '#fbbf24' : '#38bdf8';

      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`guardBg_${awakened ? 'f' : 'b'}`} cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#ef4444' : '#3b82f6'} stopOpacity="0.45" />
              <stop offset="100%" stopColor="#090c14" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#guardBg_${awakened ? 'f' : 'b'})`} />
          {/* Behind-Shoulders Shield Silhouette */}
          <path
            d="M20 56 L18 32 L50 18 L82 32 L80 56 L50 74 Z"
            fill="#0f172a"
            stroke="#f8fafc"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 54 L23 35 L50 23 L77 35 L76 54"
            fill="none"
            stroke={trimGold}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Rounded Armored Cloak Torso */}
          <path
            d="M22 76 Q22 46 50 46 Q78 46 78 76 Z"
            fill={armorMain}
            stroke="#09090b"
            strokeWidth="2.8"
          />
          <path d="M50 46 Q72 48 75 76 L50 76 Z" fill={armorDark} opacity="0.55" />
          {/* Golden Shoulder Pauldrons */}
          <path
            d="M12 52 Q16 38 35 42 L36 52 Q24 56 12 52 Z"
            fill={trimGold}
            stroke="#09090b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M88 52 Q84 38 65 42 L64 52 Q76 56 88 52 Z"
            fill={trimGold}
            stroke="#09090b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Vertical Ice-Blue Broadsword & Crossguard */}
          <polygon points="46,76 46,44 50,37 54,44 54,76" fill={bladeColor} stroke="#09090b" strokeWidth="2" />
          <line x1="50" y1="44" x2="50" y2="75" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M36 47 L50 42 L64 47" fill="none" stroke={trimGold} strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="50,38 55,43 50,48 45,43" fill="#38bdf8" stroke="#09090b" strokeWidth="1.4" />
          {/* Dark Visor Helmet */}
          <path
            d="M34 25 L66 25 L64 41 Q50 46 36 41 Z"
            fill="#111827"
            stroke="#09090b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* 3-Peak Golden Crown */}
          <path
            d="M32 25 L36 12 L44 19 L50 9 L56 19 L64 12 L68 25 Z"
            fill={trimGold}
            stroke="#09090b"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Glowing Cyan Visor Eyes */}
          <polygon points="38,31 47,33 44,36 39,35" fill={eyeColor} />
          <polygon points="62,31 53,33 56,36 61,35" fill={eyeColor} />
          {/* Pedestal Base with Gold Bar */}
          <rect x="16" y="75" width="68" height="7" rx="3" fill="#1e293b" stroke="#09090b" strokeWidth="2.2" />
          <rect x="11" y="82" width="78" height="10" rx="4" fill={trimGold} stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'dark_lord':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="darkLordBg" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#090608" />
            </radialGradient>
            <linearGradient id="dlFlame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="60%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#darkLordBg)" />
          {/* Diagonal Fiery ViraBlade Greatsword Behind Head */}
          <polygon
            points="12,48 88,16 94,21 76,34 15,52"
            fill="#991b1b"
            stroke="#fb923c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polyline
            points="24,46 38,39 46,40 60,31 72,30 86,21"
            fill="none"
            stroke="#fef08a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Flames Rising From Ring Head */}
          <path
            d="M35 30 Q32 18 40 16 Q42 8 50 6 Q58 10 60 17 Q68 18 65 30 Z"
            fill="url(#dlFlame)"
          />
          {/* Hollow Ring Stickman Head */}
          <circle cx="50" cy="34" r="14" fill="rgba(15, 6, 8, 0.55)" stroke="#f97316" strokeWidth="4.2" />
          <circle cx="50" cy="34" r="14" fill="none" stroke="#dc2626" strokeWidth="2" />
          {/* Crimson Stickman Torso, Raised Sword Arm & Legs */}
          <line x1="50" y1="48" x2="50" y2="68" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M50 51 L34 57 L29 44" fill="none" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 51 L67 60 L72 72" fill="none" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Dark Wristbands */}
          <rect x="25" y="46" width="8" height="4" rx="1" fill="#09090b" stroke="#f97316" strokeWidth="0.9" />
          <rect x="66" y="65" width="8" height="4" rx="1" fill="#09090b" stroke="#f97316" strokeWidth="0.9" />
          <path d="M50 67 L35 90 M50 67 L66 90" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="34" cy="91" rx="6" ry="2.5" fill="#991b1b" stroke="#f97316" strokeWidth="1" />
          <ellipse cx="67" cy="91" rx="6" ry="2.5" fill="#991b1b" stroke="#f97316" strokeWidth="1" />
        </svg>
      );

    case 'gotham_rook':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="gothamBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#facc15' : '#ef4444'} stopOpacity="0.4" />
              <stop offset="100%" stopColor="#090b12" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#gothamBg)" />
          {/* Flowing Outer Navy & Inner Crimson Cape */}
          <path
            d="M30 34 Q16 54 10 86 L28 84 L72 84 L90 86 Q84 54 70 34 Z"
            fill="#0f172a"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M29 38 L16 83 L29 81 Z" fill="#7f1d1d" />
          <path d="M71 38 L84 83 L71 81 Z" fill="#7f1d1d" />
          {/* Silver 4-Spike Rook Crown */}
          <path
            d="M27 33 L24 12 L37 22 L43 9 L50 21 L57 9 L63 22 L76 12 L73 33 Z"
            fill="#e2e8f0"
            stroke="#09090b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Silver Collar Bar & Gold Clasp */}
          <rect x="28" y="32" width="44" height="6" rx="2" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          {/* Navy Tower Body */}
          <polygon points="31,38 69,38 74,78 26,78" fill="#1e293b" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="50" cy="40" r="4" fill="#facc15" stroke="#09090b" strokeWidth="1.6" />
          {/* Red Diamond Band */}
          <rect x="29" y="45" width="42" height="9" fill="#b91c1c" stroke="#09090b" strokeWidth="1.5" />
          <polygon points="39,46 43,49.5 39,53 35,49.5" fill="#ffffff" />
          <polygon points="50,46 54,49.5 50,53 46,49.5" fill="#facc15" />
          <polygon points="61,46 65,49.5 61,53 57,49.5" fill="#ffffff" />
          {/* White Checkered Red-Black Band */}
          <rect x="28" y="60" width="44" height="8" fill="#f8fafc" stroke="#09090b" strokeWidth="1.5" />
          <rect x="31" y="61.5" width="6" height="5" fill="#09090b" />
          <rect x="41" y="61.5" width="6" height="5" fill="#dc2626" />
          <rect x="52" y="61.5" width="6" height="5" fill="#09090b" />
          <rect x="62" y="61.5" width="6" height="5" fill="#dc2626" />
          {/* Silver Ledge & Crimson-Gold Pedestal Base */}
          <rect x="21" y="77" width="58" height="6" rx="2" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <rect x="15" y="83" width="70" height="10" rx="3" fill="#b91c1c" stroke="#09090b" strokeWidth="2.4" />
          <line x1="25" y1="88" x2="75" y2="88" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'alien_pawn':
      if (awakened) {
        // Evolved UFO Saucer
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id="ufoBg" cx="50%" cy="42%" r="60%">
                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#05130d" />
              </radialGradient>
            </defs>
            <rect width="100" height="100" fill="url(#ufoBg)" />
            {/* Tractor Beam Cone */}
            <polygon points="34,58 66,58 84,96 16,96" fill="#4ade80" opacity="0.28" />
            {/* Glass Dome + Alien Pilot */}
            <path d="M30 42 Q32 16 50 16 Q68 16 70 42 Z" fill="#bbf7d0" fillOpacity="0.72" stroke="#166534" strokeWidth="2.2" />
            <circle cx="50" cy="31" r="8" fill="#22c55e" stroke="#09090b" strokeWidth="1.6" />
            <ellipse cx="46.5" cy="30" rx="2.4" ry="1.4" fill="#09090b" />
            <ellipse cx="53.5" cy="30" rx="2.4" ry="1.4" fill="#09090b" />
            {/* Metallic Green Flying Saucer Disc */}
            <ellipse cx="50" cy="48" rx="40" ry="13" fill="#16a34a" stroke="#f8fafc" strokeWidth="2.4" />
            <ellipse cx="50" cy="45" rx="33" ry="7" fill="#4ade80" opacity="0.45" />
            <circle cx="24" cy="49" r="3.2" fill="#fef08a" />
            <circle cx="38" cy="52" r="3.2" fill="#fef08a" />
            <circle cx="50" cy="53" r="3.2" fill="#fef08a" />
            <circle cx="62" cy="52" r="3.2" fill="#fef08a" />
            <circle cx="76" cy="49" r="3.2" fill="#fef08a" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="alienBg" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#05140b" />
            </radialGradient>
            <radialGradient id="alienSkin" cx="42%" cy="32%" r="62%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="55%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#alienBg)" />
          {/* Twin Curved Alien Antennae */}
          <path d="M35 23 Q26 16 20 14" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="19" cy="14" r="4.5" fill="#86efac" stroke="#09090b" strokeWidth="1.8" />
          <path d="M65 23 Q74 16 80 14" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="81" cy="14" r="4.5" fill="#86efac" stroke="#09090b" strokeWidth="1.8" />
          {/* Flared Collar & Striped Pawn Body */}
          <polygon points="31,51 69,51 64,57 36,57" fill="#4ade80" stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 57 L64 57 L71 78 L29 78 Z" fill="url(#alienSkin)" stroke="#09090b" strokeWidth="2.4" />
          <path d="M33 65 H67 M31 72 H69" stroke="#14532d" strokeWidth="2.4" />
          {/* Glowing Lime Chest Gem */}
          <ellipse cx="50" cy="67" rx="5.5" ry="7.5" fill="#a3e635" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="48.5" cy="65" rx="2" ry="3.5" fill="#fef9c3" />
          {/* Alien Pawn Pedestal Base */}
          <rect x="20" y="78" width="60" height="13" rx="6" fill="url(#alienSkin)" stroke="#09090b" strokeWidth="2.5" />
          {/* Glossy Green Alien Head */}
          <circle cx="50" cy="34" r="18" fill="url(#alienSkin)" stroke="#09090b" strokeWidth="2.5" />
          <ellipse cx="45" cy="22" rx="7" ry="3.5" fill="#dcfce7" opacity="0.65" />
          {/* Slanted Black Eyes + Lime Pupils + Smile */}
          <ellipse cx="42" cy="34" rx="5.5" ry="3.5" transform="rotate(20 42 34)" fill="#09090b" />
          <ellipse cx="58" cy="34" rx="5.5" ry="3.5" transform="rotate(-20 58 34)" fill="#09090b" />
          <circle cx="43" cy="34" r="1.8" fill="#a3e635" />
          <circle cx="57" cy="34" r="1.8" fill="#a3e635" />
          <path d="M44 43 Q50 47 56 43" fill="none" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'hazard_insect':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="hazardBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#ef4444' : '#84cc16'} stopOpacity="0.45" />
              <stop offset="100%" stopColor="#080d06" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#hazardBg)" />
          {/* Side Armor Fins */}
          <polygon points="24,62 12,72 28,76" fill="#1a2e05" stroke="#f8fafc" strokeWidth="1.6" />
          <polygon points="76,62 88,72 72,76" fill="#1a2e05" stroke="#f8fafc" strokeWidth="1.6" />
          {/* Raised Pincer Claws with Neon Lime Tips */}
          <path d="M29 58 L15 44 L22 28 L31 35 L25 44 L34 52 Z" fill="#365314" stroke="#09090b" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="18,36 22,28 31,35 27,40" fill="#a3e635" stroke="#09090b" strokeWidth="1.6" />
          <path d="M71 58 L85 44 L78 28 L69 35 L75 44 L66 52 Z" fill="#365314" stroke="#09090b" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="82,36 78,28 69,35 73,40" fill="#a3e635" stroke="#09090b" strokeWidth="1.6" />
          {/* Twin Curved Insect Antennae */}
          <path d="M39 20 Q28 10 18 12" fill="none" stroke="#84cc16" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M61 20 Q72 10 82 12" fill="none" stroke="#84cc16" strokeWidth="3.2" strokeLinecap="round" />
          {/* Armored Torso */}
          <path d="M28 74 Q28 45 50 45 Q72 45 72 74 Z" fill={awakened ? '#7f1d1d' : '#365314'} stroke="#09090b" strokeWidth="2.4" />
          {/* Biohazard Core Emblem */}
          <circle cx="50" cy="60" r="11" fill="#09090b" stroke="#a3e635" strokeWidth="2.4" />
          <circle cx="50" cy="60" r="7" fill="#a3e635" />
          <circle cx="50" cy="55.5" r="2.1" fill="#09090b" />
          <circle cx="46" cy="62.5" r="2.1" fill="#09090b" />
          <circle cx="54" cy="62.5" r="2.1" fill="#09090b" />
          <circle cx="50" cy="60" r="2.2" fill="#fef08a" />
          {/* Armored Insect Head */}
          <ellipse cx="50" cy="31" rx="16" ry="14" fill={awakened ? '#991b1b' : '#2f4520'} stroke="#09090b" strokeWidth="2.4" />
          <polygon points="50,19 54,24 50,29 46,24" fill="#a3e635" stroke="#09090b" strokeWidth="1.2" />
          <ellipse cx="42" cy="32" rx="4.5" ry="3" transform="rotate(15 42 32)" fill="#facc15" stroke="#09090b" strokeWidth="1.3" />
          <ellipse cx="58" cy="32" rx="4.5" ry="3" transform="rotate(-15 58 32)" fill="#facc15" stroke="#09090b" strokeWidth="1.3" />
          {/* Hazard Warning Striped Pedestal Base */}
          <polygon points="22,74 78,74 84,91 16,91" fill="#09090b" stroke="#f8fafc" strokeWidth="1.8" />
          <polygon points="21,88 28,76 35,76 28,88" fill="#facc15" />
          <polygon points="36,88 43,76 50,76 43,88" fill="#facc15" />
          <polygon points="51,88 58,76 65,76 58,88" fill="#facc15" />
          <polygon points="66,88 73,76 79,76 72,88" fill="#facc15" />
        </svg>
      );

    case 'hazard_minion':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d1507" />
          <ellipse cx="50" cy="60" rx="28" ry="22" fill="#4d7c0f" stroke="#a3e635" strokeWidth="2.4" />
          <circle cx="38" cy="48" r="5" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="62" cy="48" r="5" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="50" cy="66" r="8" fill="#09090b" stroke="#facc15" strokeWidth="2" />
          <circle cx="50" cy="66" r="3" fill="#a3e635" />
          {/* Fuse Spark on Top */}
          <path d="M50 38 Q56 24 62 20" fill="none" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
          <circle cx="63" cy="19" r="5" fill="#facc15" />
        </svg>
      );

    case 'immortal_gm':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="immortalBg" cx="50%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0b1020" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#immortalBg)" />
          {/* Golden Immunity Shield Aura */}
          <circle cx="50" cy="50" r="41" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="5 3" opacity="0.85" />
          {/* Grandmaster Tuxedo Shoulders */}
          <path d="M16 98 L24 68 Q38 60 50 62 Q62 60 76 68 L84 98 Z" fill="#111827" stroke="#fbbf24" strokeWidth="2.2" />
          <polygon points="42,62 50,86 58,62" fill="#f8fafc" />
          <polygon points="47,65 53,65 50,74" fill="#d97706" />
          {/* Sculpted Gold-Trimmed Grandmaster Head & Crown */}
          <path d="M35 36 Q50 28 65 36 L63 59 Q50 67 37 59 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <path d="M33 34 L36 16 L45 26 L50 11 L55 26 L64 16 L67 34 Z" fill="#facc15" stroke="#09090b" strokeWidth="2" strokeLinejoin="round" />
          {/* Glowing Golden Eyes */}
          <rect x="40" y="43" width="7" height="3.5" rx="1" fill="#f59e0b" />
          <rect x="53" y="43" width="7" height="3.5" rx="1" fill="#f59e0b" />
          {/* Chess Cross Crest */}
          <path d="M50 15 V22 M47 18.5 H53" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'the_angel':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="angelBg" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#angelBg)" />
          {/* Sweeping White-Gold Feathered Wings */}
          <path d="M46 56 Q16 20 6 32 Q12 52 24 62 Q14 70 28 74 L46 68 Z" fill="#f8fafc" stroke="#eab308" strokeWidth="2" strokeLinejoin="round" />
          <path d="M54 56 Q84 20 94 32 Q88 52 76 62 Q86 70 72 74 L54 68 Z" fill="#f8fafc" stroke="#eab308" strokeWidth="2" strokeLinejoin="round" />
          {/* Floating Golden Halo */}
          <ellipse cx="50" cy="18" rx="17" ry="5.5" fill="none" stroke="#fde047" strokeWidth="3" />
          {/* Robe & Celestial Armor */}
          <path d="M32 98 L38 56 L62 56 L68 98 Z" fill="#f8fafc" stroke="#ca8a04" strokeWidth="2" />
          <path d="M41 58 L50 82 L59 58" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.6" />
          {/* Radiant Faceless / Hooded Seraph Head */}
          <circle cx="50" cy="40" r="13" fill="#fef9c3" stroke="#eab308" strokeWidth="2.2" />
          <path d="M44 40 L50 34 L56 40 L50 46 Z" fill="#facc15" />
          {/* Angelic Sword Held Upright */}
          <line x1="80" y1="14" x2="80" y2="86" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" />
          <line x1="72" y1="68" x2="88" y2="68" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'god_of_the_board':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="gotbBg" cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#05040a" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#gotbBg)" />
          {/* Floating Cosmic Orbit & Checkered Crown Ring */}
          <circle cx="50" cy="44" r="35" fill="none" stroke="#c084fc" strokeWidth="2" strokeDasharray="7 5" />
          {/* Regal Void Cape */}
          <path d="M16 98 L28 58 Q50 50 72 58 L84 98 Z" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2.2" />
          {/* Checkered Board Emblem on Chest */}
          <rect x="42" y="68" width="8" height="8" fill="#f8fafc" />
          <rect x="50" y="68" width="8" height="8" fill="#581c87" />
          <rect x="42" y="76" width="8" height="8" fill="#581c87" />
          <rect x="50" y="76" width="8" height="8" fill="#f8fafc" />
          {/* Celestial Crown & Face */}
          <path d="M36 33 L41 15 L50 24 L59 15 L64 33 Z" fill="#e879f9" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="44" r="14" fill="#0f0720" stroke="#c084fc" strokeWidth="2.4" />
          {/* All-Seeing Astral Eye */}
          <ellipse cx="50" cy="44" rx="8" ry="4.5" fill="#e0f2fe" />
          <circle cx="50" cy="44" r="2.6" fill="#7e22ce" />
        </svg>
      );

    case 'orb_of_death':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="orbCore" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="45%" stopColor="#9d174d" />
              <stop offset="100%" stopColor="#09030f" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="#09040e" />
          {/* Orbiting Chaos Rings */}
          <ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(-28 50 50)" fill="none" stroke="#ec4899" strokeWidth="2.4" />
          <ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(28 50 50)" fill="none" stroke="#f8fafc" strokeWidth="1.8" opacity="0.7" />
          {/* Dark Singularity Sphere */}
          <circle cx="50" cy="50" r="26" fill="url(#orbCore)" stroke="#fbcfe8" strokeWidth="2.4" />
          {/* Cracks & Chaotic White-Pink Splatter Eye */}
          <path d="M34 40 L45 48 L38 62 M66 38 L55 49 L64 64" fill="none" stroke="#fdf2f8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="7" fill="#09090b" stroke="#f472b6" strokeWidth="2" />
          <circle cx="50" cy="50" r="2.6" fill="#ffffff" />
          {/* Green Moss Speck Hint */}
          <circle cx="78" cy="24" r="4" fill="#22c55e" opacity="0.85" />
          <circle cx="22" cy="78" r="3.5" fill="#f8fafc" opacity="0.85" />
        </svg>
      );

    case 'red_death':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="redDeathBg" cx="50%" cy="44%" r="58%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#07040a" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#redDeathBg)" />
          {/* Frost Crystals Around Perimeter */}
          <polygon points="15,18 20,26 15,34 10,26" fill="#38bdf8" opacity="0.85" />
          <polygon points="85,18 90,26 85,34 80,26" fill="#38bdf8" opacity="0.85" />
          {/* Crimson Hooded Mantle */}
          <path d="M16 98 L24 58 Q36 22 50 14 Q64 22 76 58 L84 98 Z" fill="#991b1b" stroke="#09090b" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M30 58 Q34 26 50 22 Q66 26 70 58 Q50 68 30 58 Z" fill="#09090b" />
          {/* Spectral Skull Mask + Diagonal Red Laser Glare */}
          <path d="M38 35 Q50 28 62 35 L60 54 L54 61 L46 61 L40 54 Z" fill="#fecaca" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="45" r="4" fill="#dc2626" />
          <circle cx="56" cy="45" r="4" fill="#dc2626" />
          <line x1="44" y1="45" x2="88" y2="88" stroke="#ef4444" strokeWidth="2.8" opacity="0.85" />
          <line x1="56" y1="45" x2="12" y2="88" stroke="#ef4444" strokeWidth="2.8" opacity="0.85" />
        </svg>
      );

    case 'doctor_doom': {
      // 1:1 Doctor Doom (Green Hood & Iron Mask) -> Awakened God Emperor Doom (White & Gold)
      const cloakMain = awakened ? '#f8fafc' : '#15803d';
      const cloakShadow = awakened ? '#cbd5e1' : '#052e16';
      const cloakTrim = awakened ? '#facc15' : '#16a34a';
      const claspGold = awakened ? '#fbbf24' : '#eab308';
      const eyeGlow = awakened ? '#fef08a' : '#38bdf8';

      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`doomAura_${awakened ? 'god' : 'base'}`} cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#fde047' : '#22c55e'} stopOpacity="0.45" />
              <stop offset="100%" stopColor={awakened ? '#1e1b4b' : '#07140e'} />
            </radialGradient>
            <linearGradient id="doomSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#doomAura_${awakened ? 'god' : 'base'})`} />

          {/* God Emperor Cosmic Halo */}
          {awakened && (
            <circle
              cx="50"
              cy="46"
              r="38"
              fill="none"
              stroke="#facc15"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.8"
            />
          )}

          {/* Armored Chest & Cloak Shoulders */}
          <path
            d="M10 98 L20 64 Q36 56 50 58 Q64 56 80 64 L90 98 Z"
            fill={cloakMain}
            stroke="#09090b"
            strokeWidth="2.6"
          />
          {/* Steel Chestplate */}
          <path d="M32 66 L50 96 L68 66 Z" fill="url(#doomSteel)" stroke="#09090b" strokeWidth="2.2" />
          {/* Belt & Gold Medallions */}
          <circle cx="31" cy="71" r="4.5" fill={claspGold} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="69" cy="71" r="4.5" fill={claspGold} stroke="#09090b" strokeWidth="1.8" />
          <path d="M35 71 Q50 78 65 71" fill="none" stroke={claspGold} strokeWidth="2.2" />

          {/* Iconic Doctor Doom Draped Hood */}
          <path
            d="M22 68 Q17 34 33 14 Q50 5 67 14 Q83 34 78 68 L67 60 Q50 66 33 60 Z"
            fill={cloakMain}
            stroke="#09090b"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M27 64 Q24 36 37 20 Q50 13 63 20 Q76 36 73 64 Q64 56 50 58 Q36 56 27 64 Z"
            fill={cloakShadow}
          />
          <path
            d="M24 64 Q21 36 35 16 Q50 8 65 16 Q79 36 76 64"
            fill="none"
            stroke={cloakTrim}
            strokeWidth="2"
          />

          {/* Sculpted Iron Mask */}
          <path
            d="M34 32 Q50 24 66 32 L64 57 Q50 67 36 57 Z"
            fill="url(#doomSteel)"
            stroke="#09090b"
            strokeWidth="2.4"
          />
          {/* Brow Ridge & Rivets */}
          <path d="M35 39 L47 43 M65 39 L53 43" stroke="#09090b" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="39" cy="33" r="1.4" fill="#334155" />
          <circle cx="61" cy="33" r="1.4" fill="#334155" />

          {/* Fierce Glowing Eyes */}
          <polygon points="38,44 47,45 45,48 39,47" fill={eyeGlow} stroke="#09090b" strokeWidth="1.2" />
          <polygon points="62,44 53,45 55,48 61,47" fill={eyeGlow} stroke="#09090b" strokeWidth="1.2" />

          {/* Iconic Mouth Grille Slits */}
          <rect x="41" y="53" width="18" height="7" rx="2" fill="#1e293b" stroke="#09090b" strokeWidth="1.6" />
          <line x1="45" y1="53" x2="45" y2="60" stroke="#94a3b8" strokeWidth="1.3" />
          <line x1="50" y1="53" x2="50" y2="60" stroke="#94a3b8" strokeWidth="1.3" />
          <line x1="55" y1="53" x2="55" y2="60" stroke="#94a3b8" strokeWidth="1.3" />
        </svg>
      );
    }

    case 'shade_lord': {
      // 1:1 Shade Lord (Hollow Knight God of Void): Abyssal Crowned Horns, 4 Pure-White Eyes, Billowing Void Tendrils
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="shadeBg" cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#9333ea' : '#4c1d95'} stopOpacity="0.6" />
              <stop offset="100%" stopColor="#050509" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#shadeBg)" />

          {/* Swirling Abyssal Void Aura / Tendrils */}
          {awakened && (
            <>
              <path d="M8 85 Q18 56 12 28" fill="none" stroke="#c084fc" strokeWidth="2.5" opacity="0.55" />
              <path d="M92 85 Q82 56 88 28" fill="none" stroke="#c084fc" strokeWidth="2.5" opacity="0.55" />
            </>
          )}
          <path
            d="M12 98 Q18 72 30 68 L70 68 Q82 72 88 98 L72 90 L60 98 L50 88 L40 98 L28 90 Z"
            fill="#09090c"
            stroke={awakened ? '#a855f7' : '#3f3f46'}
            strokeWidth="2"
          />

          {/* Massive Sweeping Abyssal Horns (Shade Lord Crown) */}
          <path
            d="M28 52 Q10 30 22 6 Q32 22 40 34 L45 14 L50 28 L55 14 L60 34 Q68 22 78 6 Q90 30 72 52 Q66 72 50 74 Q34 72 28 52 Z"
            fill="#040407"
            stroke={awakened ? '#c084fc' : '#52525b'}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Inner Horn Highlights */}
          <path d="M25 22 Q24 34 32 45" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
          <path d="M75 22 Q76 34 68 45" fill="none" stroke="#3f3f46" strokeWidth="1.5" />

          {/* Four Iconic Pure-White Hollow Knight Void Eyes */}
          <path d="M35 45 Q41 49 46 53 Q39 54 35 45 Z" fill="#ffffff" />
          <path d="M65 45 Q59 49 54 53 Q61 54 65 45 Z" fill="#ffffff" />
          <path d="M37 58 Q42 60 46 63 Q41 64 37 58 Z" fill="#f8fafc" opacity={awakened ? 1 : 0.72} />
          <path d="M63 58 Q58 60 54 63 Q59 64 63 58 Z" fill="#f8fafc" opacity={awakened ? 1 : 0.72} />

          {/* Dormant vs Awakened Void Tendrils */}
          <path
            d="M36 72 Q33 85 26 94 M50 74 Q50 88 46 96 M64 72 Q67 85 74 94"
            fill="none"
            stroke="#020204"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    case 'roaring_knight': {
      // 1:1 The Roaring Knight (Deltarune): Curved Antler-Horns, Glowing White Crescent Visor, Jagged Cloak & Crystal Broadsword
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="roaringBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#06070c" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#roaringBg)" />

          {/* Diagonal Roaring Black-White Sword Behind Shoulder */}
          <polygon
            points="74,8 86,14 48,84 39,79"
            fill="#f8fafc"
            stroke="#09090b"
            strokeWidth="2.4"
          />
          <polygon points="74,8 80,11 43,81 39,79" fill="#09090b" />

          {/* Jagged Obsidian Armor & Cloak */}
          <path
            d="M12 98 L20 62 L35 54 L50 62 L65 54 L80 62 L88 98 Z"
            fill="#07080d"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* White Chest Star/Slit Mark */}
          <polygon points="50,68 54,78 50,88 46,78" fill="#f8fafc" />

          {/* Curved Sweeping Deltarune Knight Horns */}
          <path
            d="M35 34 Q14 26 16 8 Q26 18 39 24 L45 14 L50 22 L55 14 L61 24 Q74 18 84 8 Q86 26 65 34 Z"
            fill="#05060a"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Pitch-Black Helmet Head */}
          <path
            d="M34 30 L66 30 L62 58 L50 65 L38 58 Z"
            fill="#05060a"
            stroke="#f8fafc"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Piercing Pure-White Crescent Visor / Roaring Smile Slit */}
          <path
            d="M38 43 Q50 51 62 43 Q50 47 38 43 Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1.4"
          />
          <path d="M42 52 Q50 58 58 52" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'void_shade': {
      // Hollow Knight Void Shade minion sprite
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090812" />
          <path
            d="M28 94 Q26 70 36 62 L64 62 Q74 70 72 94 L60 86 L50 96 L40 86 Z"
            fill="#040407"
            stroke="#6b7280"
            strokeWidth="1.8"
          />
          <path
            d="M30 46 Q20 26 30 12 Q37 22 42 28 Q50 26 58 28 Q63 22 70 12 Q80 26 70 46 Q68 66 50 66 Q32 66 30 46 Z"
            fill="#040407"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <ellipse cx="42" cy="48" rx="4.2" ry="5.5" fill="#ffffff" />
          <ellipse cx="58" cy="48" rx="4.2" ry="5.5" fill="#ffffff" />
        </svg>
      );
    }

    case 'titan': {
      // Colossal Deltarune Roaring Titan
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140710" />
          <path d="M10 98 L24 54 L76 54 L90 98 Z" fill="#09090b" stroke="#f43f5e" strokeWidth="2.2" />
          <path
            d="M26 54 L14 14 L38 28 L50 8 L62 28 L86 14 L74 54 Z"
            fill="#09090b"
            stroke="#f8fafc"
            strokeWidth="2"
          />
          {/* 4-Pointed Roaring Star Face */}
          <polygon points="50,24 55,38 69,43 55,48 50,62 45,48 31,43 45,38" fill="#ffffff" />
        </svg>
      );
    }

    case 'luffy':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="luffyBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b2e" />
              <stop offset="100%" stopColor="#3b0d16" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#luffyBg)" />
          <path d="M12 72 Q22 54 36 66 Q45 50 62 62 Q78 52 88 74 L92 98 L8 98 Z" fill="#f8fafc" opacity="0.22" />
          <path d="M22 98 L30 68 L70 68 L78 98 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2.5" />
          <path d="M40 68 L50 94 L60 68 Z" fill="#f5d0a9" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="52" rx="18" ry="20" fill="#f5d0a9" stroke="#09090b" strokeWidth="2.5" />
          <path d="M31 44 L27 53 L35 50 M69 44 L73 53 L65 50" fill="#18181b" stroke="#09090b" strokeWidth="2" />
          <path d="M37 49 L44 48 M56 48 L63 49" stroke="#09090b" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="41" cy="52" r="2.2" fill="#09090b" />
          <circle cx="59" cy="52" r="2.2" fill="#09090b" />
          <path d="M37 56 Q41 60 44 57" fill="none" stroke="#7f1d1d" strokeWidth="1.8" />
          <path d="M41 62 Q50 68 59 62" fill="none" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="50" cy="34" rx="34" ry="8" fill="#facc15" stroke="#09090b" strokeWidth="2.5" />
          <path d="M28 32 Q50 8 72 32 Z" fill="#fde047" stroke="#09090b" strokeWidth="2.5" />
          <path d="M28 29 Q50 34 72 29 L73 34 Q50 38 27 34 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
        </svg>
      );

    case 'goku':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="gokuAura" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0b1120" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#gokuAura)" />
          <path d="M18 98 L28 68 L72 68 L82 98 Z" fill="#ea580c" stroke="#09090b" strokeWidth="2.5" />
          <path d="M36 68 L50 90 L64 68 Z" fill="#1d4ed8" stroke="#09090b" strokeWidth="2" />
          <path
            d="M22 48 L12 36 L28 32 L18 16 L38 22 L48 6 L58 22 L78 14 L68 30 L88 34 L74 48 L66 38 L50 40 L34 38 Z"
            fill="#e2e8f0"
            stroke="#09090b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M33 44 L36 64 Q50 76 64 64 L67 44 Z" fill="#f3cfa8" stroke="#09090b" strokeWidth="2.4" />
          <path d="M37 49 L46 52 M63 49 L54 52" stroke="#09090b" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="42" cy="54" rx="3" ry="2" fill="#e0f2fe" stroke="#09090b" strokeWidth="1.2" />
          <ellipse cx="58" cy="54" rx="3" ry="2" fill="#e0f2fe" stroke="#09090b" strokeWidth="1.2" />
          <path d="M44 65 L56 65" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'levi':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f1b17" />
          <path d="M6 22 L94 78" stroke="#34d399" strokeWidth="2" opacity="0.45" />
          <path d="M10 78 L92 18" stroke="#34d399" strokeWidth="1.5" opacity="0.3" />
          <path d="M16 98 L28 66 L72 66 L84 98 Z" fill="#14532d" stroke="#09090b" strokeWidth="2.5" />
          <path d="M42 68 L50 92 L58 68 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M34 38 L36 64 Q50 74 64 64 L66 38 Z" fill="#f1d2b6" stroke="#09090b" strokeWidth="2.4" />
          <path
            d="M28 48 Q26 16 50 14 Q74 16 72 48 L66 36 L58 46 L50 32 L42 46 L34 36 Z"
            fill="#18181b"
            stroke="#09090b"
            strokeWidth="2.4"
          />
          <path d="M37 49 L46 50 M54 50 L63 49" stroke="#09090b" strokeWidth="2.4" />
          <rect x="38" y="51" width="7" height="3.2" rx="1" fill="#64748b" stroke="#09090b" strokeWidth="1" />
          <rect x="55" y="51" width="7" height="3.2" rx="1" fill="#64748b" stroke="#09090b" strokeWidth="1" />
          <path d="M45 64 L55 64" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );

    case 'madara':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="madaraBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#120b1e" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#madaraBg)" />
          <path d="M14 98 L26 68 L74 68 L86 98 Z" fill="#991b1b" stroke="#09090b" strokeWidth="2.5" />
          <path d="M36 68 L50 86 L64 68 Z" fill="#18181b" stroke="#09090b" strokeWidth="2" />
          <path
            d="M18 82 L16 52 L24 30 L38 14 L52 20 L68 12 L80 34 L84 56 L82 82 L68 62 L32 62 Z"
            fill="#09090b"
            stroke="#312e81"
            strokeWidth="1.5"
          />
          <path d="M35 38 L37 64 Q50 75 63 64 L65 38 Z" fill="#e7cbb0" stroke="#09090b" strokeWidth="2.3" />
          <path d="M34 36 L44 54 L50 38 L58 52 L66 36 Z" fill="#09090b" />
          <circle cx="42" cy="52" r="3.4" fill="#c084fc" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="42" cy="52" r="1.2" fill="#09090b" />
          <circle cx="58" cy="52" r="3.4" fill="#ef4444" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="58" cy="52" r="1.2" fill="#09090b" />
          <path d="M44 65 Q50 62 56 65" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );

    case 'thanos':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="thanosBg" cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor="#9333ea" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#120822" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#thanosBg)" />
          {/* Gold & Blue Titan Armor */}
          <path d="M12 98 L22 66 L78 66 L88 98 Z" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.4" />
          <path d="M32 66 L50 90 L68 66 Z" fill="#eab308" stroke="#09090b" strokeWidth="2" />
          {/* Purple Titan Head & Ridged Chin */}
          <path d="M32 34 L68 34 L64 64 L50 74 L36 64 Z" fill="#a855f7" stroke="#09090b" strokeWidth="2.3" />
          <path d="M44 66 L44 72 M50 67 L50 74 M56 66 L56 72" stroke="#581c87" strokeWidth="1.6" />
          {/* Iconic Gold War Helmet */}
          <path d="M28 38 L33 14 L50 20 L67 14 L72 38 L60 32 L50 38 L40 32 Z" fill="#facc15" stroke="#09090b" strokeWidth="2.2" />
          <rect x="46" y="16" width="8" height="14" rx="2" fill="#2563eb" stroke="#09090b" strokeWidth="1.5" />
          {/* Fierce Eyes */}
          <polygon points="38,44 46,46 44,49 38,48" fill="#fef08a" stroke="#09090b" strokeWidth="1" />
          <polygon points="62,44 54,46 56,49 62,48" fill="#fef08a" stroke="#09090b" strokeWidth="1" />
          {/* Infinity Stones Halo Dots */}
          <circle cx="16" cy="24" r="3.2" fill="#38bdf8" />
          <circle cx="84" cy="24" r="3.2" fill="#ef4444" />
          <circle cx="14" cy="40" r="3.2" fill="#a855f7" />
          <circle cx="86" cy="40" r="3.2" fill="#22c55e" />
          <circle cx="50" cy="10" r="3.4" fill="#facc15" />
        </svg>
      );

    case 'magneto':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180a1f" />
          <path d="M10 98 L22 60 L78 60 L90 98 Z" fill="#7e22ce" stroke="#09090b" strokeWidth="2.4" />
          <path d="M26 62 L50 88 L74 62 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          {/* Classic Horned Magneto Helmet */}
          <path
            d="M28 66 Q24 26 50 14 Q76 26 72 66 L62 62 L62 42 Q50 34 38 42 L38 62 Z"
            fill="#dc2626"
            stroke="#09090b"
            strokeWidth="2.4"
          />
          <path d="M36 42 L50 28 L64 42" fill="none" stroke="#c026d3" strokeWidth="3.2" />
          {/* Face inside Helmet */}
          <path d="M38 42 L62 42 L60 63 Q50 70 40 63 Z" fill="#f1d2b6" stroke="#09090b" strokeWidth="2" />
          <polygon points="40,48 47,50 45,52 40,51" fill="#e0f2fe" stroke="#09090b" strokeWidth="1" />
          <polygon points="60,48 53,50 55,52 60,51" fill="#e0f2fe" stroke="#09090b" strokeWidth="1" />
          <path d="M44 60 L56 60" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'venom':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06070a" />
          {/* Muscular Symbiote Shoulders & White Spider Mark */}
          <path d="M10 98 L22 64 L78 64 L90 98 Z" fill="#09090b" stroke="#64748b" strokeWidth="2" />
          <path d="M40 72 L50 84 L60 72 M34 78 L50 88 L66 78" fill="none" stroke="#f8fafc" strokeWidth="2.6" />
          {/* Pitch-Black Symbiote Head */}
          <path d="M26 42 Q26 14 50 14 Q74 14 74 42 Q72 68 50 72 Q28 68 26 42 Z" fill="#040407" stroke="#94a3b8" strokeWidth="2" />
          {/* Jagged White Venom Eyes */}
          <path d="M31 32 Q42 36 46 47 Q35 46 31 32 Z" fill="#ffffff" />
          <path d="M69 32 Q58 36 54 47 Q65 46 69 32 Z" fill="#ffffff" />
          {/* Fang Maw & Crimson Tongue */}
          <path d="M32 54 Q50 68 68 54 Q50 57 32 54 Z" fill="#991b1b" />
          <polygon points="35,54 38,61 41,55" fill="#ffffff" />
          <polygon points="44,56 47,62 50,56" fill="#ffffff" />
          <polygon points="52,56 55,62 58,56" fill="#ffffff" />
          <polygon points="60,55 63,61 65,54" fill="#ffffff" />
          <path d="M47 62 Q52 78 64 82 Q55 72 52 62 Z" fill="#ef4444" stroke="#09090b" strokeWidth="1.2" />
        </svg>
      );

    case 'spider_man':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b132b" />
          <path d="M16 98 L26 66 L74 66 L84 98 Z" fill="#1d4ed8" stroke="#09090b" strokeWidth="2.2" />
          <path d="M34 66 L50 96 L66 66 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          {/* Spider-Man Crimson Masked Head */}
          <ellipse cx="50" cy="42" rx="22" ry="26" fill="#dc2626" stroke="#09090b" strokeWidth="2.4" />
          {/* Web Pattern Lines */}
          <path d="M50 16 L50 68 M30 34 L70 50 M70 34 L30 50 M34 26 Q50 32 66 26" fill="none" stroke="#450a0a" strokeWidth="1.3" opacity="0.7" />
          {/* Iconic White Lenses */}
          <path d="M32 34 Q42 38 46 47 Q35 48 32 34 Z" fill="#ffffff" stroke="#09090b" strokeWidth="2.4" />
          <path d="M68 34 Q58 38 54 47 Q65 48 68 34 Z" fill="#ffffff" stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );

    case 'iron_man':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f0808" />
          {/* Crimson & Gold Armor Chest + Cyan Arc Reactor */}
          <path d="M14 98 L24 64 L76 64 L86 98 Z" fill="#b91c1c" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="50" cy="80" r="8" fill="#38bdf8" stroke="#facc15" strokeWidth="2.4" />
          <circle cx="50" cy="80" r="4" fill="#e0f2fe" />
          {/* Mark 85 Helmet */}
          <path d="M30 30 Q50 12 70 30 L67 60 Q50 70 33 60 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2.4" />
          {/* Gold Faceplate */}
          <path d="M36 28 L46 32 L54 32 L64 28 L62 56 L55 62 L45 62 L38 56 Z" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          {/* Glowing Cyan Eye Slits */}
          <polygon points="38,42 47,44 45,47 39,46" fill="#38bdf8" stroke="#09090b" strokeWidth="1.1" />
          <polygon points="62,42 53,44 55,47 61,46" fill="#38bdf8" stroke="#09090b" strokeWidth="1.1" />
          <path d="M43 56 L57 56" stroke="#7f1d1d" strokeWidth="2" />
        </svg>
      );

    case 'scarlet_witch':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f0610" />
          <circle cx="20" cy="40" r="9" fill="#f43f5e" opacity="0.45" />
          <circle cx="80" cy="40" r="9" fill="#f43f5e" opacity="0.45" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill="#9f1239" stroke="#09090b" strokeWidth="2.3" />
          {/* Flowing Auburn Hair */}
          <path d="M24 72 Q22 24 50 18 Q78 24 76 72 Z" fill="#451a03" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="48" rx="16" ry="19" fill="#f3cfa8" stroke="#09090b" strokeWidth="2.2" />
          {/* Iconic Scarlet Witch Crown Tiara */}
          <path d="M32 38 L28 16 L44 28 L50 10 L56 28 L72 16 L68 38 Q50 32 32 38 Z" fill="#e11d48" stroke="#09090b" strokeWidth="2" />
          {/* Glowing Red Chaos Eyes */}
          <circle cx="43" cy="48" r="2.6" fill="#f43f5e" />
          <circle cx="57" cy="48" r="2.6" fill="#f43f5e" />
          <path d="M45 58 Q50 60 55 58" fill="none" stroke="#9f1239" strokeWidth="2" />
        </svg>
      );

    case 'deadpool':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140909" />
          {/* Twin Katanas Crossed Behind Back */}
          <line x1="18" y1="14" x2="82" y2="86" stroke="#cbd5e1" strokeWidth="4" />
          <line x1="82" y1="14" x2="18" y2="86" stroke="#cbd5e1" strokeWidth="4" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="50" cy="44" rx="20" ry="24" fill="#dc2626" stroke="#09090b" strokeWidth="2.4" />
          {/* Black Eye Patches + Expressive White Eyes */}
          <ellipse cx="40" cy="43" rx="6.5" ry="9" fill="#09090b" />
          <ellipse cx="60" cy="43" rx="6.5" ry="9" fill="#09090b" />
          <polygon points="36,41 44,43 43,46 37,45" fill="#ffffff" />
          <polygon points="64,40 56,43 57,46 63,45" fill="#ffffff" />
        </svg>
      );

    case 'loki':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061710" />
          <path d="M16 98 L28 66 L72 66 L84 98 Z" fill="#065f46" stroke="#facc15" strokeWidth="2" />
          <ellipse cx="50" cy="52" rx="16" ry="18" fill="#f1d2b6" stroke="#09090b" strokeWidth="2.2" />
          {/* Sweeping Gold Loki Horns */}
          <path d="M35 34 Q18 18 26 4 Q34 18 42 28 L58 28 Q66 18 74 4 Q82 18 65 34 Z" fill="#eab308" stroke="#09090b" strokeWidth="2.2" />
          <rect x="33" y="30" width="34" height="10" rx="2" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="50" r="2.2" fill="#059669" />
          <circle cx="57" cy="50" r="2.2" fill="#059669" />
          <path d="M43 60 Q50 65 57 59" fill="none" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'kratos':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180a0a" />
          <path d="M14 98 L24 64 L76 64 L86 98 Z" fill="#451a03" stroke="#09090b" strokeWidth="2.4" />
          <path d="M22 64 L66 96" stroke="#dc2626" strokeWidth="7" opacity="0.85" />
          {/* Ash-White Spartan Head */}
          <ellipse cx="50" cy="40" rx="18" ry="22" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.4" />
          {/* Crimson Spartan Tattoo Over Left Eye */}
          <path d="M36 24 L42 38 L37 54" fill="none" stroke="#dc2626" strokeWidth="4.2" strokeLinecap="round" />
          {/* Thick Dark Beard */}
          <path d="M32 48 L36 68 L50 76 L64 68 L68 48 L56 54 L44 54 Z" fill="#18181b" stroke="#09090b" strokeWidth="2" />
          <path d="M38 40 L46 43 M62 40 L54 43" stroke="#09090b" strokeWidth="2.6" />
          <circle cx="42" cy="44" r="2" fill="#09090b" />
          <circle cx="58" cy="44" r="2" fill="#09090b" />
        </svg>
      );

    case 'vergil':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071124" />
          <path d="M16 98 L26 64 L74 64 L84 98 Z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
          {/* Slicked-Back Silver Hair */}
          <path d="M30 42 L28 20 L40 14 L50 12 L60 14 L72 20 L70 42 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M34 38 L36 62 Q50 72 64 62 L66 38 Z" fill="#f1d2b6" stroke="#09090b" strokeWidth="2.2" />
          {/* Yamato Blade Diagonal */}
          <line x1="78" y1="12" x2="26" y2="88" stroke="#bae6fd" strokeWidth="3.5" />
          <path d="M37 45 L46 47 M63 45 L54 47" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="49" r="2" fill="#1d4ed8" />
          <circle cx="58" cy="49" r="2" fill="#1d4ed8" />
        </svg>
      );

    case 'sans':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040812" />
          {/* Blue Hoodie */}
          <path d="M14 98 L24 64 L76 64 L86 98 Z" fill="#2563eb" stroke="#09090b" strokeWidth="2.4" />
          <path d="M40 64 L50 92 L60 64 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          {/* Iconic Round White Skull */}
          <ellipse cx="50" cy="42" rx="22" ry="20" fill="#f8fafc" stroke="#09090b" strokeWidth="2.6" />
          {/* Left Dark Socket, Right Glowing Cyan Bad-Time Eye */}
          <circle cx="41" cy="40" r="5" fill="#09090b" />
          <circle cx="59" cy="40" r="5.5" fill="#09090b" />
          <circle cx="59" cy="40" r="3.2" fill="#38bdf8" />
          {/* Nose & Wide Sans Grin */}
          <polygon points="50,45 47,50 53,50" fill="#09090b" />
          <path d="M36 53 Q50 61 64 53" fill="none" stroke="#09090b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="42" y1="54" x2="42" y2="58" stroke="#09090b" strokeWidth="1.5" />
          <line x1="50" y1="56" x2="50" y2="60" stroke="#09090b" strokeWidth="1.5" />
          <line x1="58" y1="54" x2="58" y2="58" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );

    case 'steve':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091a1c" />
          {/* Cyan Shirt */}
          <rect x="20" y="66" width="60" height="32" fill="#06b6d4" stroke="#09090b" strokeWidth="2.4" />
          {/* Blocky Head + Diamond Helmet Top */}
          <rect x="30" y="22" width="40" height="42" fill="#d9a077" stroke="#09090b" strokeWidth="2.4" />
          <path d="M30 22 L70 22 L70 36 L58 36 L58 30 L42 30 L42 36 L30 36 Z" fill="#22d3ee" stroke="#09090b" strokeWidth="2" />
          {/* Pixel Eyes & Goatee */}
          <rect x="36" y="42" width="8" height="4" fill="#ffffff" />
          <rect x="40" y="42" width="4" height="4" fill="#312e81" />
          <rect x="56" y="42" width="8" height="4" fill="#ffffff" />
          <rect x="56" y="42" width="4" height="4" fill="#312e81" />
          <rect x="44" y="54" width="12" height="5" fill="#78350f" />
          {/* Diamond Sword */}
          <line x1="80" y1="20" x2="66" y2="76" stroke="#22d3ee" strokeWidth="5" />
        </svg>
      );

    case 'sephiroth':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0b14" />
          {/* One Black Wing */}
          <path d="M56 54 Q88 18 94 6 Q86 42 74 68 Z" fill="#09090b" stroke="#64748b" strokeWidth="1.8" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill="#18181b" stroke="#94a3b8" strokeWidth="2" />
          {/* Long Flowing Silver Hair */}
          <path d="M26 78 Q24 20 50 14 Q76 20 74 78 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <path d="M35 34 L37 60 Q50 70 63 60 L65 34 Z" fill="#f3d8c0" stroke="#09090b" strokeWidth="2" />
          <path d="M34 32 L46 46 L50 28 L54 46 L66 32 Z" fill="#e2e8f0" />
          {/* Glowing Mako-Green Eyes */}
          <circle cx="43" cy="48" r="2.3" fill="#22c55e" />
          <circle cx="57" cy="48" r="2.3" fill="#22c55e" />
          {/* Masamune Blade */}
          <line x1="12" y1="88" x2="88" y2="14" stroke="#f8fafc" strokeWidth="2.4" />
        </svg>
      );

    case 'three_headed_knight': {
      // 1:1 Chess Beast Three-Headed Knight (White glossy knight + twin winged knight heads + double pedestal)
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="cerbBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#090d16" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#cerbBg)" />
          {/* Crisp White Outer Sticker Contour */}
          <path
            d="M12 40 L20 44 L23 26 L33 34 Q40 24 44 13 L50 20 L56 13 Q60 24 67 34 L77 26 L80 44 L88 40 L84 62 L73 72 L79 84 H21 L27 72 L16 62 Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Left Winged Knight Head */}
          <path
            d="M13 38 Q12 56 32 64 L38 40 L27 33 L24 25 L20 33 L15 30 Z"
            fill="#f8fafc"
            stroke="#09090b"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M18 45 Q24 52 31 54" fill="none" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="39" r="2.6" fill="#09090b" />
          {/* Right Winged Knight Head */}
          <path
            d="M87 38 Q88 56 68 64 L62 40 L73 33 L76 25 L80 33 L85 30 Z"
            fill="#f8fafc"
            stroke="#09090b"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M82 45 Q76 52 69 54" fill="none" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="76" cy="39" r="2.6" fill="#09090b" />
          {/* Central Large Knight Body & Ears */}
          <path
            d="M35 76 Q37 56 42 46 Q35 50 32 45 Q31 39 39 31 L44 15 L50 22 L56 15 L60 29 Q70 39 67 60 L66 76 Z"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="45" cy="31" r="3.4" fill="#09090b" />
          {/* Double-Tiered Pedestal Base */}
          <rect x="26" y="75" width="48" height="7" rx="3.5" fill="#ffffff" stroke="#09090b" strokeWidth="2.8" />
          <rect x="20" y="82" width="60" height="8" rx="4" fill="#ffffff" stroke="#09090b" strokeWidth="3" />
        </svg>
      );
    }

    case 'sniper_king': {
      // Two-Color Sniper King (White King or Black Obsidian King + 360° rotatable scoped sniper rifle)
      const isBlack = color === 'b';
      const defaultAngle = isBlack ? 180 : 0;
      const aimDeg = typeof sniperAimAngle === 'number' ? sniperAimAngle : defaultAngle;
      const bodyFill = isBlack ? '#181e2c' : '#ffffff';
      const bodyStroke = isBlack ? '#e2e8f0' : '#09090b';
      const crossOutline = isBlack ? '#0f172a' : '#ffffff';
      const crossInner = isBlack ? '#f8fafc' : '#09090b';
      const rifleBarrel = isBlack ? '#cbd5e1' : '#cbd5e1';
      const rifleReceiver = isBlack ? '#64748b' : '#94a3b8';
      const rifleStock = isBlack ? '#334155' : '#475569';
      const scopeFill = isBlack ? '#1e293b' : '#334155';
      const bgId = isBlack ? 'sniperBg_b' : 'sniperBg_w';

      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={bgId} cx="55%" cy="48%" r="58%">
              <stop offset="0%" stopColor={isBlack ? '#ef4444' : '#f59e0b'} stopOpacity="0.32" />
              <stop offset="100%" stopColor={isBlack ? '#05070e' : '#090c14'} />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#${bgId})`} />
          {/* King Crown Cross & Body Silhouette */}
          <path d="M58 14 V25 M52 19 H64" stroke={crossOutline} strokeWidth="5.2" strokeLinecap="round" />
          <path d="M58 14 V25 M52 19 H64" stroke={crossInner} strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M58 46 Q50 31 58 25 Q66 31 58 46 Z"
            fill={bodyFill}
            stroke={bodyStroke}
            strokeWidth="2.8"
          />
          <path
            d="M36 74 Q24 54 35 42 Q45 34 58 47 Q71 34 81 42 Q92 54 80 74 Z"
            fill={bodyFill}
            stroke={bodyStroke}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Double-Banded King Base */}
          <path
            d="M34 74 Q58 68 82 74 L80 86 Q58 92 36 86 Z"
            fill={bodyFill}
            stroke={bodyStroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M36 79 Q58 74 80 79 M37 83 Q58 78 79 83"
            fill="none"
            stroke={isBlack ? '#ef4444' : '#09090b'}
            strokeWidth="2"
          />

          {/* 360° Aim-Rotatable Scoped Sniper Rifle */}
          <g transform={`rotate(${aimDeg}, 50, 52)`}>
            {/* Laser muzzle emitter */}
            <circle cx="30" cy="9" r="2.6" fill="#ef4444" opacity="0.95" />
            <rect x="27.5" y="11" width="5" height="8" fill={rifleReceiver} stroke="#09090b" strokeWidth="1.7" />
            <rect x="28.6" y="19" width="2.8" height="22" fill={rifleBarrel} stroke="#09090b" strokeWidth="1.5" />
            {/* Rifle Foregrip & Receiver */}
            <polygon points="25.5,40 33.5,40 35,54 24.5,54" fill={rifleStock} stroke="#09090b" strokeWidth="1.7" />
            <rect x="24.5" y="54" width="10.5" height="15" fill={rifleReceiver} stroke="#09090b" strokeWidth="1.7" />
            {/* Scope + Crimson Lens */}
            <rect x="17" y="52" width="5.5" height="16" rx="2" fill={scopeFill} stroke={isBlack ? '#cbd5e1' : '#09090b'} strokeWidth="1.6" />
            <circle cx="19.75" cy="54.2" r="1.4" fill="#ef4444" />
            <line x1="22.5" y1="56" x2="24.5" y2="56" stroke="#09090b" strokeWidth="1.8" />
            <line x1="22.5" y1="64" x2="24.5" y2="64" stroke="#09090b" strokeWidth="1.8" />
            {/* Rifle Stock & Grip */}
            <polygon points="24.5,69 33.5,69 35,85 22.5,85" fill={rifleStock} stroke="#09090b" strokeWidth="1.8" />
            <polygon points="35,65 41,70 38,74 32,69" fill="#64748b" stroke="#09090b" strokeWidth="1.5" />
          </g>
        </svg>
      );
    }

    case 'beast_bishop': {
      // 1:1 Chess Beast Beast Bishop (White bishop + lime gem + gold horns + green scar & bandanna)
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="beastBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#facc15' : '#4ade80'} stopOpacity="0.38" />
              <stop offset="100%" stopColor="#07120c" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#beastBg)" />
          {/* Floating Lime-Green Diamond Jewel */}
          <polygon
            points="50,7 58,17 50,27 42,17"
            fill="#84cc16"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="50,9 54,17 50,25 46,17" fill="#bef264" />
          {/* Left & Right Golden Antler/Flame Horns */}
          <path
            d="M32 42 Q16 32 16 14 L26 26 L30 16 L38 30 Z"
            fill="#d97706"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M68 42 Q84 32 84 14 L74 26 L70 16 L62 30 Z"
            fill="#d97706"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Small Green Ears */}
          <ellipse cx="26" cy="54" rx="5" ry="7" transform="rotate(-25 26 54)" fill="#65a30d" stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="74" cy="54" rx="5" ry="7" transform="rotate(25 74 54)" fill="#65a30d" stroke="#09090b" strokeWidth="2.2" />
          {/* White Rounded Bishop Pedestal */}
          <rect x="20" y="75" width="60" height="16" rx="7" fill="#f8fafc" stroke="#09090b" strokeWidth="2.8" />
          {/* White Bishop Head */}
          <path
            d="M30 75 L27 52 Q27 30 50 27 Q73 30 73 52 L70 75 Z"
            fill="#ffffff"
            stroke="#09090b"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Diagonal Lime-Green Slash Scar */}
          <path d="M62 32 L50 47" stroke="#65a30d" strokeWidth="7" strokeLinecap="round" />
          <path d="M62 32 L50 47" stroke="#a3e635" strokeWidth="3.2" strokeLinecap="round" />
          {/* Glowing Green Triangular Eyes */}
          <polygon points="35,49 45,53 38,57" fill="#09090b" />
          <polygon points="65,49 55,53 62,57" fill="#09090b" />
          <circle cx="39" cy="53" r="1.8" fill="#bef264" />
          <circle cx="61" cy="53" r="1.8" fill="#bef264" />
          {/* Two-Tone Green Bandanna Mouth-Guard */}
          <path d="M29 58 Q50 64 71 58 L70 74 H30 Z" fill="#65a30d" stroke="#09090b" strokeWidth="2.2" />
          <path d="M29 58 Q50 64 71 58 L70 66 Q50 71 30 66 Z" fill="#15803d" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'grim_reaper': {
      // 1:1 Chess Beast Grim Reaper (Dark hood, crimson eyes, diamond chest gem, diagonal scythe, crimson pedestal bar)
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="reaperBg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor={awakened ? '#ef4444' : '#be123c'} stopOpacity="0.48" />
              <stop offset="100%" stopColor="#05060b" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#reaperBg)" />
          {/* Sweeping Death Scythe Blade */}
          <path
            d="M16 32 Q46 10 88 26 Q56 26 24 38 Z"
            fill="#cbd5e1"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M22 33 Q48 16 80 25" fill="none" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
          {/* Dark Hooded Cloak Silhouette */}
          <path
            d="M22 76 Q22 44 37 36 Q37 18 50 16 Q63 18 63 36 Q78 44 78 76 Z"
            fill="#0f172a"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Deep Hood Shadow + Sharp Crimson Eyes */}
          <ellipse cx="50" cy="34" rx="11" ry="12" fill="#020617" stroke="#334155" strokeWidth="1.5" />
          <polygon points="41,32 47,34 45,37" fill="#ef4444" />
          <polygon points="59,32 53,34 55,37" fill="#ef4444" />
          {/* Crimson Diamond Chest Gem */}
          <polygon points="54,48 59,55 54,62 49,55" fill="#ef4444" stroke="#09090b" strokeWidth="1.6" />
          <polygon points="54,50 57,55 54,60 51,55" fill="#fca5a5" />
          {/* Diagonal Scythe Shaft & Skeletal Gloved Hands */}
          <line x1="20" y1="35" x2="66" y2="78" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="38" cy="52" r="4.5" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="56" cy="68" r="4.5" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
          {/* Dark Pedestal with Glowing Horizontal Crimson Bar */}
          <rect x="18" y="75" width="64" height="16" rx="7" fill="#090d16" stroke="#ffffff" strokeWidth="2.4" />
          <rect x="24" y="81" width="52" height="5.5" rx="2.75" fill="#e11d48" />
          <line x1="28" y1="83.7" x2="72" y2="83.7" stroke="#fecaca" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    }

    case 'phoenix': {
      const uid = `${color}_${awakened ? 'r' : 'f'}`;
      const wingOuter = color === 'w' ? '#7f1d1d' : '#450a0a';
      const wingMid = color === 'w' ? '#dc2626' : '#991b1b';
      const wingInner = color === 'w' ? '#f97316' : '#ea580c';
      const contour = color === 'w' ? '#f8fafc' : '#fb923c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`phxBg_${uid}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#140705" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#phxBg_${uid})`} />
          {/* Tail Feathers */}
          <path d="M44 68 L38 92 L47 83 L50 95 L53 83 L62 92 L56 68 Z" fill={wingMid} stroke={contour} strokeWidth="1.4" strokeLinejoin="round" />
          {/* Spread Layered Flame Wings */}
          <path d="M46 48 Q26 24 6 20 Q12 36 22 44 Q10 42 7 50 Q20 55 34 55 Q18 60 18 68 Q34 65 45 58 Z" fill={wingOuter} stroke={contour} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M54 48 Q74 24 94 20 Q88 36 78 44 Q90 42 93 50 Q80 55 66 55 Q82 60 82 68 Q66 65 55 58 Z" fill={wingOuter} stroke={contour} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M46 49 Q30 31 15 30 Q22 43 36 51 Z" fill={wingInner} opacity="0.9" />
          <path d="M54 49 Q70 31 85 30 Q78 43 64 51 Z" fill={wingInner} opacity="0.9" />
          {/* 3 Dark Crest Feathers */}
          <path d="M45 22 L39 7 L49 18 L50 5 L53 18 L62 8 L55 22 Z" fill="#451a03" stroke={contour} strokeWidth="1.3" strokeLinejoin="round" />
          {/* Torso & Glowing Yellow Chest Diamond */}
          <ellipse cx="50" cy="54" rx="12" ry="18" fill={wingInner} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="50,43 56,54 50,65 44,54" fill="#fde047" stroke="#b45309" strokeWidth="1.4" />
          {/* Gold Talons */}
          <path d="M43 70 L39 78 M45 71 L44 79 M57 70 L61 78 M55 71 L56 79" stroke="#facc15" strokeWidth="2.4" strokeLinecap="round" />
          {/* Fierce Red-Orange Head, Eyes & Beak */}
          <circle cx="50" cy="29" r="11" fill={wingMid} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="40,26 47,29 41,31" fill="#fde047" />
          <polygon points="60,26 53,29 59,31" fill="#fde047" />
          <polygon points="46,31 54,31 50,39" fill="#facc15" stroke="#09090b" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    }

    case 'necromancer': {
      const uid = `${color}_${awakened ? 'p' : 'n'}`;
      const robeFill = color === 'w' ? '#111827' : '#05080f';
      const greenTrim = '#22c55e';
      const starEye = awakened ? '#fde047' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`necBg_${uid}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#040806" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#necBg_${uid})`} />
          {/* Floating Ghost Wisps */}
          <g fill="#f8fafc" opacity="0.88">
            <path d="M16 42 Q20 33 24 42 L24 50 L21 47 L19 50 L16 47 Z" />
            <circle cx="19" cy="40" r="1" fill="#09090b" />
            <path d="M77 36 Q81 27 85 36 L85 44 L82 41 L80 44 L77 41 Z" />
            <circle cx="80" cy="34" r="1" fill="#09090b" />
            <path d="M79 65 Q82 58 85 65 L85 71 L82 69 L79 71 Z" />
          </g>
          {/* Pointed Black Cloak + Emerald Lapels + 3 White Buttons */}
          <path d="M22 82 L32 45 L68 45 L78 82 Z" fill={robeFill} stroke="#4ade80" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="34,46 43,46 39,80 28,80" fill={greenTrim} opacity="0.92" />
          <polygon points="66,46 57,46 61,80 72,80" fill={greenTrim} opacity="0.92" />
          <circle cx="50" cy="54" r="2.2" fill="#f8fafc" />
          <circle cx="50" cy="63" r="2.2" fill="#f8fafc" />
          <circle cx="50" cy="72" r="2.2" fill="#f8fafc" />
          {/* Tilted 5-Point Dark Star Head with Lime Edge & Red 4-Point Eye */}
          <polygon
            points="50,20 55,30 66,31 58,38 60,49 50,43 40,49 42,38 34,31 45,30"
            fill="#090d16"
            stroke="#4ade80"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon points="50,27 52,33 58,35 52,37 50,43 48,37 42,35 48,33" fill={starEye} />
          {/* Floating Green 3-Spike Crown with Sky-Blue Soul Orb */}
          <path d="M36 18 L41 8 L50 14 L59 8 L64 18 Z" fill={greenTrim} stroke="#052e16" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="50" cy="11" r="4" fill={awakened ? '#38bdf8' : '#7dd3fc'} stroke="#09090b" strokeWidth="1.4" />
          {/* Pedestal */}
          <rect x="20" y="80" width="60" height="10" rx="4" fill="#090d16" stroke={greenTrim} strokeWidth="2" />
        </svg>
      );
    }

    case 'the_rider': {
      const uid = `${color}`;
      const bodyMetal = color === 'w' ? '#334155' : '#0f172a';
      const bodyTrim = color === 'w' ? '#e2e8f0' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`rdrBg_${uid}`} cx="50%" cy="45%" r="58%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#070a12" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#rdrBg_${uid})`} />
          {/* Spiked Cyber-Mane with Crimson Tips */}
          <path d="M62 15 L76 11 L68 24 L82 25 L70 36 L81 42 L67 48 L75 58 L62 60 Z" fill="#dc2626" stroke="#09090b" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Angular Mechanical Knight Horse Head & Torso */}
          <path
            d="M32 76 L37 52 L22 44 L16 32 L32 22 L42 12 L48 21 L64 20 L66 76 Z"
            fill={bodyMetal}
            stroke={bodyTrim}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Silver Cyber-Bridle + Muzzle Dot */}
          <line x1="20" y1="36" x2="46" y2="30" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="21" cy="36" r="2.6" fill="#ef4444" />
          {/* Fierce Crimson Triangular Eye */}
          <polygon points="35,28 45,25 41,33" fill="#ef4444" />
          {/* Bright Crimson Chest Chevron */}
          <polyline points="42,52 51,63 60,52" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Tiered Chess Pedestal with Glowing Crimson Bar */}
          <rect x="20" y="75" width="60" height="15" rx="6" fill="#090d16" stroke={bodyTrim} strokeWidth="2" />
          <rect x="26" y="80" width="48" height="5" rx="2.5" fill="#ef4444" />
        </svg>
      );
    }

    case 'scp_049': {
      const uid = `${color}`;
      const cloak = color === 'w' ? '#1e293b' : '#090d16';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`scpBg_${uid}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#050b09" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#scpBg_${uid})`} />
          {/* Hooded Plague Doctor Cloak */}
          <path d="M18 82 Q24 44 50 40 Q76 44 82 82 Z" fill={cloak} stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
          {/* Dark Hood */}
          <path d="M29 44 Q32 14 50 12 Q68 14 71 44 Z" fill={cloak} stroke="#09090b" strokeWidth="2.2" />
          {/* White Pointed Plague Mask */}
          <path d="M36 27 Q50 18 64 27 L60 44 L50 53 L40 44 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" strokeLinejoin="round" />
          {/* Stitched Beak Line */}
          <line x1="50" y1="36" x2="50" y2="51" stroke="#334155" strokeWidth="1.8" />
          <line x1="47" y1="41" x2="53" y2="41" stroke="#334155" strokeWidth="1.4" />
          <line x1="47" y1="45" x2="53" y2="45" stroke="#334155" strokeWidth="1.4" />
          {/* Glowing Emerald Circular Eyes */}
          <circle cx="43" cy="30" r="3.4" fill="#10b981" stroke="#09090b" strokeWidth="1.3" />
          <circle cx="57" cy="30" r="3.4" fill="#10b981" stroke="#09090b" strokeWidth="1.3" />
          {/* Bright Emerald Chest Cross */}
          <rect x="47" y="56" width="6" height="16" rx="1.5" fill="#10b981" />
          <rect x="42" y="61" width="16" height="6" rx="1.5" fill="#10b981" />
          {/* Pedestal */}
          <rect x="20" y="79" width="60" height="12" rx="5" fill="#090d16" stroke="#34d399" strokeWidth="2" />
          <rect x="28" y="83" width="44" height="4" rx="2" fill="#10b981" />
        </svg>
      );
    }

    case 'scp_049_2': {
      const uid = `${color}`;
      const body = color === 'w' ? '#3f4f46' : '#1f2923';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill={`#09120e`} />
          <circle cx="50" cy="31" r="14" fill={body} stroke="#34d399" strokeWidth="2" />
          <path d="M28 80 Q32 48 50 48 Q68 48 72 80 Z" fill={body} stroke="#34d399" strokeWidth="2" />
          {/* Stitches & Zombie Green Eye */}
          <circle cx="44" cy="30" r="3.2" fill="#4ade80" />
          <line x1="55" y1="26" x2="60" y2="34" stroke="#09090b" strokeWidth="2.2" />
          <line x1="54" y1="34" x2="61" y2="26" stroke="#09090b" strokeWidth="2.2" />
          <path d="M43 40 L57 40" stroke="#86efac" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="48" y="56" width="4" height="12" fill="#34d399" />
          <rect x="44" y="60" width="12" height="4" fill="#34d399" />
          <rect x="24" y="79" width="52" height="10" rx="4" fill="#090d16" stroke="#34d399" strokeWidth="1.8" data-bg={uid} />
        </svg>
      );
    }

    case 'hex_king': {
      const uid = `${color}`;
      const armor = color === 'w' ? '#f8fafc' : '#1e1b2e';
      const armorStroke = color === 'w' ? '#581c87' : '#c084fc';
      const purpleCore = color === 'w' ? '#9333ea' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id={`hxkBg_${uid}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#0d0718" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#hxkBg_${uid})`} />
          {/* Top Cross Finial with Purple/Gold Hex Jewel */}
          <rect x="47" y="5" width="6" height="15" rx="1.5" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          <rect x="41" y="9" width="18" height="6" rx="1.5" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          {/* Side Crown Lobes */}
          <path d="M16 44 Q18 24 34 32 L38 66 L18 66 Z" fill={armor} stroke={armorStroke} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M84 44 Q82 24 66 32 L62 66 L82 66 Z" fill={armor} stroke={armorStroke} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Side Hex Emblems */}
          <polygon points="27,42 32,45 32,51 27,54 22,51 22,45" fill={purpleCore} stroke="#facc15" strokeWidth="1.4" />
          <polygon points="73,42 78,45 78,51 73,54 68,51 68,45" fill={purpleCore} stroke="#facc15" strokeWidth="1.4" />
          {/* Tall Central Purple Dome */}
          <path d="M35 68 L37 26 Q50 15 63 26 L65 68 Z" fill={purpleCore} stroke={armorStroke} strokeWidth="2.2" />
          {/* Central White Hexagon + Diamond Gem */}
          <polygon points="50,33 59,39 59,50 50,56 41,50 41,39" fill="#f8fafc" stroke="#facc15" strokeWidth="1.8" />
          <polygon points="50,37 55,44.5 50,52 45,44.5" fill="#c084fc" />
          {/* Purple Waist Band + Gold Hex Clasp & Golden Bottom Glow */}
          <rect x="18" y="67" width="64" height="10" rx="3" fill={armor} stroke={armorStroke} strokeWidth="2" />
          <polygon points="50,66 56,70 56,75 50,79 44,75 44,70" fill="#facc15" stroke="#09090b" strokeWidth="1.4" />
          <rect x="14" y="79" width="72" height="12" rx="5" fill="#1e1b2e" stroke="#facc15" strokeWidth="2" />
          <rect x="24" y="83" width="52" height="4" rx="2" fill="#a855f7" />
        </svg>
      );
    }

    case 'hex_pawn': {
      const armor = color === 'w' ? '#f8fafc' : '#1e1b2e';
      const rim = color === 'w' ? '#7e22ce' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#110920" />
          <polygon points="50,15 64,23 64,39 50,47 36,39 36,23" fill={armor} stroke={rim} strokeWidth="2.4" />
          <polygon points="50,23 56,27 56,35 50,39 44,35 44,27" fill="#a855f7" stroke="#facc15" strokeWidth="1.3" />
          <path d="M29 79 Q34 50 50 48 Q66 50 71 79 Z" fill={armor} stroke={rim} strokeWidth="2.4" />
          <rect x="24" y="78" width="52" height="11" rx="4" fill="#1e1b2e" stroke="#facc15" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'hex_knight': {
      const armor = color === 'w' ? '#f8fafc' : '#1e1b2e';
      const rim = color === 'w' ? '#7e22ce' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#110920" />
          <path d="M32 76 L37 50 L20 40 L28 24 L46 15 L64 22 L68 76 Z" fill={armor} stroke={rim} strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="48,26 57,31 57,41 48,46 39,41 39,31" fill="#9333ea" stroke="#facc15" strokeWidth="1.5" />
          <polygon points="34,29 40,27 38,34" fill="#facc15" />
          <rect x="22" y="76" width="56" height="12" rx="5" fill="#1e1b2e" stroke="#facc15" strokeWidth="2" />
        </svg>
      );
    }

    case 'hex_rook': {
      const armor = color === 'w' ? '#f8fafc' : '#1e1b2e';
      const rim = color === 'w' ? '#7e22ce' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#110920" />
          <path d="M26 22 H38 V30 H44 V22 H56 V30 H62 V22 H74 V38 L66 44 V76 H34 V44 L26 38 Z" fill={armor} stroke={rim} strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="50,43 60,49 60,60 50,66 40,60 40,49" fill="#9333ea" stroke="#facc15" strokeWidth="1.6" />
          <rect x="20" y="76" width="60" height="12" rx="5" fill="#1e1b2e" stroke="#facc15" strokeWidth="2" />
        </svg>
      );
    }

    case 'hk_knight': {
      const shell = color === 'w' ? '#f8fafc' : '#cbd5e1';
      const cloak = color === 'w' ? '#334155' : '#0f172a';
      const voidRim = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#060911" />
          <circle cx="50" cy="48" r="38" fill={voidRim} opacity="0.14" />
          <path d="M24 94 L34 62 L66 62 L76 94 Z" fill={cloak} stroke={voidRim} strokeWidth="2" />
          <path d="M38 66 L50 92 L62 66" fill="none" stroke="#1e293b" strokeWidth="2" />
          <path d="M74 36 L88 18 L82 44 Z" fill="#94a3b8" stroke="#f8fafc" strokeWidth="1.4" />
          <path d="M32 42 L26 14 L38 22 L44 30 L56 30 L62 22 L74 14 L68 42 C72 56 64 68 50 68 C36 68 28 56 32 42 Z" fill={shell} stroke="#09090b" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="41" cy="50" rx="5.5" ry="7.5" fill="#09090b" />
          <ellipse cx="59" cy="50" rx="5.5" ry="7.5" fill="#09090b" />
          <circle cx="40" cy="48" r="1.5" fill="#e2e8f0" opacity="0.6" />
          <circle cx="58" cy="48" r="1.5" fill="#e2e8f0" opacity="0.6" />
        </svg>
      );
    }

    case 'hk_hornet': {
      const mask = color === 'w' ? '#f8fafc' : '#e2e8f0';
      const cloak = color === 'w' ? '#e11d48' : '#9f1239';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18050b" />
          <path d="M12 82 L88 18" stroke="#fda4af" strokeWidth="2" opacity="0.5" />
          <path d="M20 96 L35 58 L65 58 L80 96 L50 86 Z" fill={cloak} stroke="#09090b" strokeWidth="2.3" />
          <path d="M78 24 L90 12 L84 30 Z" fill="#e2e8f0" />
          <line x1="22" y1="88" x2="86" y2="16" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="86" r="4" fill="none" stroke="#e2e8f0" strokeWidth="2" />
          <path d="M35 42 L28 10 L46 32 L54 32 L72 10 L65 42 C68 56 60 64 50 64 C40 64 32 56 35 42 Z" fill={mask} stroke="#09090b" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M38 48 L46 52 L42 57 Z" fill="#09090b" />
          <path d="M62 48 L54 52 L58 57 Z" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_pure_vessel': {
      const shell = color === 'w' ? '#f8fafc' : '#cbd5e1';
      const cape = color === 'w' ? '#475569' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0e17" />
          <circle cx="50" cy="46" r="38" fill="#e2e8f0" opacity="0.12" />
          <path d="M18 96 L32 58 L68 58 L82 96 Z" fill={cape} stroke="#cbd5e1" strokeWidth="2" />
          <line x1="16" y1="78" x2="84" y2="26" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
          <path d="M34 40 L26 8 L40 24 L45 14 L50 26 L55 14 L60 24 L74 8 L66 40 C69 55 61 66 50 66 C39 66 31 55 34 40 Z" fill={shell} stroke="#09090b" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M38 46 Q43 52 46 47 L42 54 Z" fill="#09090b" />
          <path d="M62 46 Q57 52 54 47 L58 54 Z" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_radiance': {
      const body = color === 'w' ? '#fffbeb' : '#fef3c7';
      const aura = color === 'w' ? '#f59e0b' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d02" />
          <circle cx="50" cy="48" r="40" fill={aura} opacity="0.28" />
          <path d="M50 6 L56 26 L76 14 L66 32 L88 34 L68 46 L90 58 L66 58 L74 82 L50 66 L26 82 L34 58 L10 58 L32 46 L12 34 L34 32 L24 14 L44 26 Z" fill={aura} opacity="0.8" />
          <path d="M22 68 Q34 44 50 48 Q66 44 78 68 Q62 84 50 88 Q38 84 22 68 Z" fill={body} stroke="#b45309" strokeWidth="2" />
          <path d="M36 32 L28 10 L44 28 L50 12 L56 28 L72 10 L64 32 C66 44 59 54 50 54 C41 54 34 44 36 32 Z" fill={body} stroke="#78350f" strokeWidth="2" />
          <ellipse cx="43" cy="40" rx="4" ry="6" fill="#f97316" />
          <ellipse cx="57" cy="40" rx="4" ry="6" fill="#f97316" />
          <ellipse cx="43" cy="40" rx="1.6" ry="3" fill="#fef08a" />
          <ellipse cx="57" cy="40" rx="1.6" ry="3" fill="#fef08a" />
        </svg>
      );
    }

    case 'hk_grimm': {
      const cloak = color === 'w' ? '#dc2626' : '#7f1d1d';
      const face = color === 'w' ? '#f8fafc' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170407" />
          <path d="M16 96 L32 54 L50 68 L68 54 L84 96 Z" fill={cloak} stroke="#09090b" strokeWidth="2.4" />
          <path d="M26 60 L14 40 L34 46 Z" fill="#991b1b" />
          <path d="M74 60 L86 40 L66 46 Z" fill="#991b1b" />
          <path d="M34 42 L24 10 L44 28 L56 28 L76 10 L66 42 C68 58 60 66 50 66 C40 66 32 58 34 42 Z" fill={face} stroke="#09090b" strokeWidth="2.4" />
          <path d="M37 44 L45 50 L39 54 Z" fill="#ef4444" />
          <path d="M63 44 L55 50 L61 54 Z" fill="#ef4444" />
          <path d="M39 54 L41 62 M61 54 L59 62" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'hk_mantis_lords': {
      const shell = color === 'w' ? '#5eead4' : '#0f766e';
      const highlight = color === 'w' ? '#f0fdfa' : '#2dd4bf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041517" />
          <line x1="16" y1="88" x2="84" y2="14" stroke={highlight} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M26 96 L38 56 L62 56 L74 96 Z" fill={shell} stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 38 L22 10 L42 28 L58 28 L78 10 L64 38 L58 60 L50 66 L42 60 Z" fill={highlight} stroke="#09090b" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M38 42 L46 47 L41 51 Z" fill="#09090b" />
          <path d="M62 42 L54 47 L59 51 Z" fill="#09090b" />
          <circle cx="42" cy="46" r="1.6" fill="#fef08a" />
          <circle cx="58" cy="46" r="1.6" fill="#fef08a" />
        </svg>
      );
    }

    case 'hk_zote': {
      const shell = color === 'w' ? '#cbd5e1' : '#64748b';
      const cloak = color === 'w' ? '#475569' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1019" />
          <path d="M28 94 L36 64 L64 64 L72 94 Z" fill={cloak} stroke="#09090b" strokeWidth="2.2" />
          <path d="M72 72 L88 26 L93 30 L78 76 Z" fill="#92400e" stroke="#09090b" strokeWidth="1.6" />
          <path d="M33 44 L29 14 L41 26 L59 26 L71 14 L67 44 C70 58 62 68 50 68 C38 68 30 58 33 44 Z" fill={shell} stroke="#09090b" strokeWidth="2.4" />
          <path d="M36 46 L46 49 L41 54 Z" fill="#09090b" />
          <path d="M64 46 L54 49 L59 54 Z" fill="#09090b" />
          <path d="M40 58 Q50 53 60 58" fill="none" stroke="#09090b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'hk_mantis_ally': {
      const shell = color === 'w' ? '#2dd4bf' : '#115e59';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05191a" />
          <path d="M32 94 L42 60 L58 60 L68 94 Z" fill={shell} stroke="#09090b" strokeWidth="2" />
          <path d="M38 40 L28 16 L44 30 L56 30 L72 16 L62 40 L50 64 Z" fill="#99f6e4" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="44" cy="45" r="2.5" fill="#09090b" />
          <circle cx="56" cy="45" r="2.5" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_zoteling': {
      const shell = color === 'w' ? '#94a3b8' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f172a" />
          <path d="M32 54 L28 24 L42 36 L58 36 L72 24 L68 54 C68 72 60 80 50 80 C40 80 32 72 32 54 Z" fill={shell} stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="42" cy="56" rx="4" ry="5" fill="#09090b" />
          <ellipse cx="58" cy="56" rx="4" ry="5" fill="#09090b" />
          <path d="M42 68 Q50 63 58 68" fill="none" stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'darth_vader': {
      const armor = color === 'w' ? '#334155' : '#09090b';
      const trim = color === 'w' ? '#e2e8f0' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140407" />
          <line x1="82" y1="86" x2="82" y2="12" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          <line x1="82" y1="86" x2="82" y2="16" stroke="#fecaca" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 96 L28 66 L72 66 L82 96 Z" fill={armor} stroke={trim} strokeWidth="2" />
          <rect x="40" y="72" width="20" height="14" rx="2" fill="#1e293b" stroke={trim} strokeWidth="1.4" />
          <rect x="43" y="75" width="4" height="4" fill="#ef4444" />
          <rect x="53" y="75" width="4" height="4" fill="#38bdf8" />
          <path d="M22 64 L32 32 C34 16 66 16 68 32 L78 64 L62 68 L50 60 L38 68 Z" fill={armor} stroke={trim} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="41,42 48,44 43,49" fill="#ef4444" />
          <polygon points="59,42 52,44 57,49" fill="#ef4444" />
          <polygon points="50,48 41,62 59,62" fill="#475569" stroke={trim} strokeWidth="1.4" />
        </svg>
      );
    }

    case 'gandalf': {
      const robe = color === 'w' ? '#f8fafc' : '#cbd5e1';
      const rim = color === 'w' ? '#fbbf24' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f172a" />
          <circle cx="80" cy="24" r="14" fill="#fef08a" opacity="0.3" />
          <line x1="80" y1="92" x2="80" y2="24" stroke="#f8fafc" strokeWidth="3.5" />
          <circle cx="80" cy="22" r="5" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.8" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill={robe} stroke={rim} strokeWidth="2" />
          <path d="M36 44 C36 22 64 22 64 44 L66 64 L34 64 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
          <circle cx="50" cy="40" r="12" fill="#f2d2b6" />
          <path d="M38 46 L50 76 L62 46 Q50 52 38 46 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <circle cx="45" cy="39" r="2" fill="#0ea5e9" />
          <circle cx="55" cy="39" r="2" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'john_wick': {
      const suit = color === 'w' ? '#334155' : '#09090b';
      const tie = color === 'w' ? '#f59e0b' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0f17" />
          <path d="M18 96 L30 62 L70 62 L82 96 Z" fill={suit} stroke="#64748b" strokeWidth="2" />
          <polygon points="44,62 56,62 50,82" fill="#f8fafc" />
          <polygon points="48,64 52,64 50,86" fill={tie} />
          <path d="M32 54 C30 22 70 22 68 54 L66 60 L34 60 Z" fill="#1e293b" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="44" rx="13" ry="16" fill="#e5b899" />
          <path d="M38 48 C40 60 60 60 62 48 Q50 56 38 48 Z" fill="#1e293b" />
          <circle cx="44" cy="41" r="2.2" fill="#09090b" />
          <circle cx="56" cy="41" r="2.2" fill="#09090b" />
          <rect x="68" y="60" width="20" height="7" rx="1.5" fill="#94a3b8" stroke="#09090b" strokeWidth="1.4" />
        </svg>
      );
    }

    case 'harry_potter': {
      const robe = color === 'w' ? '#7f1d1d' : '#18181b';
      const scarf = color === 'w' ? '#dc2626' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120916" />
          <path d="M22 96 L32 62 L68 62 L78 96 Z" fill={robe} stroke="#facc15" strokeWidth="1.8" />
          <rect x="34" y="60" width="32" height="9" rx="3" fill={scarf} stroke="#facc15" strokeWidth="1.6" />
          <path d="M32 38 C32 18 68 18 68 38 L66 48 L34 48 Z" fill="#1e293b" />
          <circle cx="50" cy="44" r="14" fill="#f3cfb6" stroke="#09090b" strokeWidth="2" />
          <path d="M47 32 L51 35 L48 39" fill="none" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="43" cy="44" r="5" fill="none" stroke="#09090b" strokeWidth="2" />
          <circle cx="57" cy="44" r="5" fill="none" stroke="#09090b" strokeWidth="2" />
          <line x1="48" y1="44" x2="52" y2="44" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="1.8" fill="#16a34a" />
          <circle cx="57" cy="44" r="1.8" fill="#16a34a" />
          <line x1="72" y1="74" x2="90" y2="28" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="90" cy="28" r="4" fill="#7dd3fc" />
        </svg>
      );
    }

    case 'terminator': {
      const metal = color === 'w' ? '#cbd5e1' : '#64748b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14090b" />
          <path d="M20 96 L32 66 L68 66 L80 96 Z" fill="#18181b" stroke={metal} strokeWidth="2" />
          <path d="M33 40 C33 18 67 18 67 40 L63 62 L37 62 Z" fill={metal} stroke="#09090b" strokeWidth="2.3" />
          <path d="M33 40 C33 18 50 18 50 40 L50 62 L37 62 Z" fill="#e5b899" />
          <rect x="37" y="38" width="12" height="7" rx="2" fill="#09090b" />
          <circle cx="58" cy="42" r="4.5" fill="#09090b" />
          <circle cx="58" cy="42" r="2.6" fill="#ef4444" />
          <rect x="42" y="54" width="16" height="5" rx="1" fill="#f8fafc" stroke="#09090b" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'elsa': {
      const gown = color === 'w' ? '#7dd3fc' : '#0284c7';
      const hair = color === 'w' ? '#fef9c3' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081a2b" />
          <polygon points="50,8 54,18 64,18 56,24 59,34 50,28 41,34 44,24 36,18 46,18" fill="#bae6fd" opacity="0.45" />
          <path d="M20 96 L35 60 L65 60 L80 96 Z" fill={gown} stroke="#e0f2fe" strokeWidth="2" />
          <path d="M34 38 C34 18 66 18 66 38 L72 64 L28 64 Z" fill={hair} stroke="#94a3b8" strokeWidth="1.6" />
          <circle cx="50" cy="42" r="13" fill="#fde2d2" stroke="#09090b" strokeWidth="1.6" />
          <polygon points="40,28 50,18 60,28" fill="#38bdf8" stroke="#f8fafc" strokeWidth="1.4" />
          <circle cx="45" cy="41" r="2" fill="#0284c7" />
          <circle cx="55" cy="41" r="2" fill="#0284c7" />
          <path d="M46 49 Q50 52 54 49" fill="none" stroke="#e11d48" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'sonic': {
      const fur = color === 'w' ? '#3b82f6' : '#1d4ed8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061229" />
          <circle cx="50" cy="52" r="38" fill="#facc15" opacity="0.16" />
          <path d="M36 28 L14 26 L26 42 L10 52 L28 60 L18 74 L40 68 L62 66 L70 40 L60 18 L48 28 Z" fill={fur} stroke="#09090b" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="54" cy="46" r="15" fill={fur} />
          <ellipse cx="56" cy="53" rx="11" ry="8" fill="#fde68a" />
          <path d="M46 44 Q52 34 62 42 L62 50 L46 50 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="52" cy="45" r="2.5" fill="#16a34a" />
          <circle cx="60" cy="45" r="2.5" fill="#16a34a" />
          <ellipse cx="66" cy="50" rx="3" ry="2" fill="#09090b" />
        </svg>
      );
    }

    case 'geralt': {
      const armor = color === 'w' ? '#64748b' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#11131a" />
          <line x1="20" y1="84" x2="78" y2="14" stroke="#e2e8f0" strokeWidth="3.5" />
          <line x1="80" y1="84" x2="22" y2="14" stroke="#94a3b8" strokeWidth="3.5" />
          <path d="M22 96 L32 62 L68 62 L78 96 Z" fill={armor} stroke="#cbd5e1" strokeWidth="2" />
          <path d="M32 40 C32 18 68 18 68 40 L72 62 L28 62 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="1.6" />
          <circle cx="50" cy="44" r="13" fill="#e5c2a6" stroke="#09090b" strokeWidth="1.8" />
          <line x1="42" y1="34" x2="46" y2="52" stroke="#dc2626" strokeWidth="2.2" />
          <ellipse cx="44" cy="42" rx="2.4" ry="3.2" fill="#facc15" stroke="#09090b" strokeWidth="1" />
          <ellipse cx="56" cy="42" rx="2.4" ry="3.2" fill="#facc15" stroke="#09090b" strokeWidth="1" />
        </svg>
      );
    }

    case 'master_chief': {
      const armor = color === 'w' ? '#22c55e' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06170c" />
          <path d="M18 96 L30 64 L70 64 L82 96 Z" fill={armor} stroke="#09090b" strokeWidth="2.3" />
          <path d="M30 42 L34 22 L66 22 L70 42 L66 64 L34 64 Z" fill={armor} stroke="#09090b" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="35,34 65,34 61,48 39,48" fill="#f59e0b" stroke="#09090b" strokeWidth="2" />
          <line x1="40" y1="38" x2="54" y2="38" stroke="#fef08a" strokeWidth="2" />
          <rect x="42" y="54" width="16" height="6" rx="2" fill="#1e293b" />
        </svg>
      );
    }

    case 'link_zelda': {
      const tunic = color === 'w' ? '#10b981' : '#047857';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061913" />
          <line x1="78" y1="84" x2="78" y2="14" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
          <line x1="71" y1="70" x2="85" y2="70" stroke="#3b82f6" strokeWidth="4" />
          <path d="M22 96 L34 62 L66 62 L78 96 Z" fill={tunic} stroke="#facc15" strokeWidth="1.8" />
          <path d="M36 36 L24 14 L52 24 L66 28 L66 44 L34 44 Z" fill={tunic} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="46" r="13" fill="#f3cfb6" stroke="#09090b" strokeWidth="1.8" />
          <path d="M36 42 L44 30 L56 30 L64 42 Z" fill="#facc15" />
          <circle cx="45" cy="46" r="2.2" fill="#0284c7" />
          <circle cx="55" cy="46" r="2.2" fill="#0284c7" />
        </svg>
      );
    }

    case 'pacman': {
      const body = color === 'w' ? '#facc15' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070a1c" />
          <rect x="6" y="6" width="88" height="88" rx="14" fill="none" stroke="#2563eb" strokeWidth="3" />
          <circle cx="72" cy="50" r="4" fill="#fef08a" />
          <circle cx="84" cy="50" r="4" fill="#fef08a" />
          <path d="M46 50 L74 28 A34 34 0 1 0 74 72 Z" fill={body} stroke="#09090b" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="50" cy="30" r="4.5" fill="#09090b" />
        </svg>
      );
    }

    case 'doom_slayer': {
      const armor = color === 'w' ? '#22c55e' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120905" />
          <path d="M18 96 L30 64 L70 64 L82 96 Z" fill={armor} stroke="#09090b" strokeWidth="2.4" />
          <path d="M28 42 L34 18 L66 18 L72 42 L66 64 L34 64 Z" fill={armor} stroke="#09090b" strokeWidth="2.4" />
          <polygon points="34,34 66,34 62,48 38,48" fill="#38bdf8" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="41" r="2.2" fill="#ef4444" />
          <circle cx="56" cy="41" r="2.2" fill="#ef4444" />
          <path d="M40 54 L60 54 L56 62 L44 62 Z" fill="#475569" stroke="#09090b" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'chrono_weaver': {
      const coat = color === 'w' ? '#06b6d4' : '#0e7490';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05131c" />
          <circle cx="50" cy="48" r="36" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M24 96 L36 60 L64 60 L76 96 Z" fill={coat} stroke="#bae6fd" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="50" y1="42" x2="50" y2="32" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="50" y1="42" x2="58" y2="46" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="44,18 56,18 50,27" fill="#38bdf8" />
        </svg>
      );
    }

    case 'solar_colossus': {
      const shell = color === 'w' ? '#f97316' : '#c2410c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0902" />
          <circle cx="50" cy="46" r="36" fill="#facc15" opacity="0.22" />
          <path d="M18 96 L28 56 L72 56 L82 96 Z" fill={shell} stroke="#fde047" strokeWidth="2.2" />
          <polygon points="50,14 66,30 62,56 38,56 34,30" fill={shell} stroke="#fef08a" strokeWidth="2.2" />
          <circle cx="50" cy="38" r="9" fill="#fef08a" stroke="#ea580c" strokeWidth="2" />
        </svg>
      );
    }

    case 'mirror_phantom': {
      const glass = color === 'w' ? '#f0abfc' : '#a21caf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#16071c" />
          <polygon points="50,12 72,38 66,86 34,86 28,38" fill={glass} fillOpacity="0.82" stroke="#fae8ff" strokeWidth="2.2" />
          <line x1="50" y1="12" x2="50" y2="86" stroke="#fdf4ff" strokeWidth="1.5" opacity="0.7" />
          <polygon points="38,44 47,48 41,53" fill="#09090b" />
          <polygon points="62,44 53,48 59,53" fill="#09090b" />
        </svg>
      );
    }

    case 'abyssal_kraken': {
      const body = color === 'w' ? '#0ea5e9' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04121f" />
          <path d="M30 62 C18 72 16 86 26 92 M42 64 C36 78 36 90 42 94 M58 64 C64 78 64 90 58 94 M70 62 C82 72 84 86 74 92" fill="none" stroke={body} strokeWidth="6" strokeLinecap="round" />
          <path d="M30 46 C28 18 72 18 70 46 L64 66 L36 66 Z" fill={body} stroke="#bae6fd" strokeWidth="2" />
          <circle cx="43" cy="48" r="3.5" fill="#fde047" />
          <circle cx="57" cy="48" r="3.5" fill="#fde047" />
        </svg>
      );
    }

    case 'volt_valkyrie': {
      const armor = color === 'w' ? '#fde047' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d1326" />
          <path d="M18 32 L40 44 L16 54 Z" fill="#38bdf8" />
          <path d="M82 32 L60 44 L84 54 Z" fill="#38bdf8" />
          <path d="M24 96 L36 60 L64 60 L76 96 Z" fill={armor} stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 44 L30 16 L46 32 L54 32 L70 16 L64 44 C64 56 58 62 50 62 C42 62 36 56 36 44 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <polygon points="44,44 50,36 56,44 50,52" fill="#38bdf8" />
        </svg>
      );
    }

    case 'mirror_echo': {
      const glass = color === 'w' ? '#e879f9' : '#86198f';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#17081e" />
          <polygon points="50,16 68,46 50,84 32,46" fill={glass} stroke="#f5d0fe" strokeWidth="2" />
          <circle cx="44" cy="46" r="2.5" fill="#09090b" />
          <circle cx="56" cy="46" r="2.5" fill="#09090b" />
        </svg>
      );
    }

    case 'kraken_tentacle': {
      const skin = color === 'w' ? '#38bdf8' : '#0c4a6e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041524" />
          <path d="M34 90 C32 62 66 56 54 30 C48 18 36 22 42 32" fill="none" stroke={skin} strokeWidth="12" strokeLinecap="round" />
          <circle cx="48" cy="64" r="3" fill="#bae6fd" />
          <circle cx="54" cy="48" r="3" fill="#bae6fd" />
          <circle cx="48" cy="34" r="2.5" fill="#bae6fd" />
        </svg>
      );
    }

    case 'dante': {
      const coat = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18080b" />
          <line x1="20" y1="84" x2="82" y2="16" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 96 L28 58 L72 58 L82 96 Z" fill={coat} stroke="#fca5a5" strokeWidth="1.5" />
          <circle cx="50" cy="40" r="16" fill="#fde6d8" />
          <path d="M30 40 Q34 18 50 18 Q68 18 70 40 L62 34 L50 40 L38 34 Z" fill="#f8fafc" />
          <circle cx="44" cy="42" r="2" fill="#0f172a" />
          <circle cx="56" cy="42" r="2" fill="#0f172a" />
        </svg>
      );
    }

    case 'sub_zero': {
      const hood = color === 'w' ? '#0284c7' : '#0c4a6e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061424" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M24 96 L32 54 L68 54 L76 96 Z" fill={hood} />
          <circle cx="50" cy="40" r="18" fill="#0f172a" stroke={hood} strokeWidth="3" />
          <path d="M34 42 Q50 58 66 42 L62 56 L38 56 Z" fill={hood} />
          <ellipse cx="42" cy="36" rx="4" ry="2.2" fill="#7dd3fc" />
          <ellipse cx="58" cy="36" rx="4" ry="2.2" fill="#7dd3fc" />
        </svg>
      );
    }

    case 'scorpion': {
      const armor = color === 'w' ? '#eab308' : '#854d0e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d04" />
          <path d="M16 90 Q50 10 84 90" fill="none" stroke="#f97316" strokeWidth="3" opacity="0.5" />
          <path d="M24 96 L32 54 L68 54 L76 96 Z" fill={armor} />
          <circle cx="50" cy="40" r="18" fill="#18181b" stroke={armor} strokeWidth="3" />
          <path d="M34 42 Q50 58 66 42 L62 56 L38 56 Z" fill={armor} />
          <ellipse cx="42" cy="36" rx="4" ry="2.2" fill="#fef08a" />
          <ellipse cx="58" cy="36" rx="4" ry="2.2" fill="#fef08a" />
        </svg>
      );
    }

    case 'ezio': {
      const hood = color === 'w' ? '#f1f5f9' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f1117" />
          <path d="M18 96 L32 56 L68 56 L82 96 Z" fill={hood} />
          <path d="M34 62 L50 92 L66 62" fill="#dc2626" opacity="0.85" />
          <polygon points="50,14 72,44 62,56 38,56 28,44" fill={hood} stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="50,24 62,44 50,52 38,44" fill="#0f172a" />
          <line x1="42" y1="40" x2="47" y2="41" stroke="#f8fafc" strokeWidth="2" />
          <line x1="53" y1="41" x2="58" y2="40" stroke="#f8fafc" strokeWidth="2" />
        </svg>
      );
    }

    case 'elden_malenia': {
      const helm = color === 'w' ? '#f59e0b' : '#9f1239';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a060e" />
          <path d="M30 42 L10 14 L34 26 Z" fill="#fbbf24" />
          <path d="M70 42 L90 14 L66 26 Z" fill="#fbbf24" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#9f1239" />
          <ellipse cx="50" cy="40" rx="16" ry="18" fill={helm} stroke="#fde68a" strokeWidth="1.5" />
          <path d="M38 44 Q50 50 62 44" fill="none" stroke="#1f2937" strokeWidth="3" />
          <circle cx="72" cy="72" r="9" fill="#f43f5e" opacity="0.85" />
        </svg>
      );
    }

    case 'cuphead': {
      const cup = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d14" />
          <path d="M58 28 L68 12 L78 14" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          <path d="M26 28 L74 28 L68 62 Q50 70 32 62 Z" fill={cup} stroke="#0f172a" strokeWidth="2.5" />
          <path d="M72 34 C84 34 84 52 70 52" fill="none" stroke={cup} strokeWidth="5" />
          <ellipse cx="43" cy="44" rx="5" ry="7" fill="#09090b" />
          <ellipse cx="57" cy="44" rx="5" ry="7" fill="#09090b" />
          <ellipse cx="50" cy="54" rx="5" ry="3.5" fill="#ef4444" />
          <path d="M34 66 L66 66 L72 96 L28 96 Z" fill="#dc2626" />
        </svg>
      );
    }

    case 'arthur_morgan': {
      const hat = color === 'w' ? '#92400e' : '#451a03';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1108" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#78350f" />
          <circle cx="50" cy="46" r="15" fill="#f1c29b" />
          <path d="M18 34 Q50 40 82 34 L66 30 L62 16 L38 16 L34 30 Z" fill={hat} stroke="#f59e0b" strokeWidth="1.2" />
          <path d="M36 52 Q50 62 64 52 L58 62 L42 62 Z" fill="#451a03" />
          <circle cx="44" cy="44" r="2" fill="#1e293b" />
          <circle cx="56" cy="44" r="2" fill="#1e293b" />
        </svg>
      );
    }

    case 'pikachu': {
      const fur = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171406" />
          <polygon points="34,36 20,10 42,26" fill={fur} />
          <polygon points="24,18 20,10 30,18" fill="#09090b" />
          <polygon points="66,36 80,10 58,26" fill={fur} />
          <polygon points="76,18 80,10 70,18" fill="#09090b" />
          <circle cx="50" cy="54" r="24" fill={fur} />
          <circle cx="34" cy="58" r="5" fill="#ef4444" />
          <circle cx="66" cy="58" r="5" fill="#ef4444" />
          <circle cx="42" cy="48" r="3.5" fill="#09090b" />
          <circle cx="58" cy="48" r="3.5" fill="#09090b" />
          <path d="M45 60 Q50 64 55 60" fill="none" stroke="#09090b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    }

    case 'neo': {
      const coat = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#03140b" />
          <line x1="18" y1="10" x2="18" y2="90" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 6" opacity="0.6" />
          <line x1="82" y1="14" x2="82" y2="86" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 6" opacity="0.6" />
          <path d="M22 96 L32 54 L68 54 L78 96 Z" fill={coat} stroke="#22c55e" strokeWidth="1.5" />
          <circle cx="50" cy="40" r="16" fill="#f3d2bc" />
          <path d="M34 36 Q38 22 50 22 Q62 22 66 36 Z" fill="#0f172a" />
          <rect x="35" y="36" width="13" height="6" rx="2" fill="#020617" stroke="#4ade80" strokeWidth="1" />
          <rect x="52" y="36" width="13" height="6" rx="2" fill="#020617" stroke="#4ade80" strokeWidth="1" />
        </svg>
      );
    }

    case 'jack_sparrow': {
      const hat = color === 'w' ? '#78350f' : '#292524';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170f08" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#f1f5f9" />
          <circle cx="50" cy="48" r="15" fill="#e7b993" />
          <rect x="34" y="32" width="32" height="7" fill="#dc2626" />
          <path d="M16 34 Q50 14 84 34 L70 38 L30 38 Z" fill={hat} stroke="#f59e0b" strokeWidth="1.4" />
          <path d="M44 62 L44 74 M56 62 L56 74" stroke="#451a03" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="46" r="2" fill="#0f172a" />
          <circle cx="56" cy="46" r="2" fill="#0f172a" />
        </svg>
      );
    }

    case 'batman': {
      const cowl = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090c14" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill={cowl} />
          <polygon points="34,36 32,12 44,28 56,28 68,12 66,36 62,56 38,56" fill={cowl} stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="39,40 47,42 41,45" fill="#f8fafc" />
          <polygon points="61,40 53,42 59,45" fill="#f8fafc" />
          <ellipse cx="50" cy="72" rx="14" ry="8" fill="#facc15" />
        </svg>
      );
    }

    case 'joker': {
      const suit = color === 'w' ? '#9333ea' : '#581c87';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14071f" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={suit} />
          <circle cx="50" cy="42" r="16" fill="#f8fafc" />
          <path d="M32 34 Q40 16 52 20 Q66 16 68 34 Z" fill="#22c55e" />
          <circle cx="43" cy="39" r="2.5" fill="#09090b" />
          <circle cx="57" cy="39" r="2.5" fill="#09090b" />
          <path d="M38 47 Q50 58 62 47" fill="none" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    }

    case 'godzilla': {
      const hide = color === 'w' ? '#334155' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041322" />
          <polygon points="22,68 12,50 28,46 18,28 38,32 34,14 50,24" fill="#38bdf8" />
          <path d="M26 92 L34 40 L70 34 L82 48 L64 56 L78 66 L62 92 Z" fill={hide} stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="62" cy="42" r="3" fill="#7dd3fc" />
          <line x1="68" y1="54" x2="94" y2="54" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'wolverine': {
      const mask = color === 'w' ? '#eab308' : '#a16207';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171204" />
          <circle cx="50" cy="46" r="18" fill={mask} />
          <path d="M22 20 L40 42 L34 48 Z" fill="#09090b" />
          <path d="M78 20 L60 42 L66 48 Z" fill="#09090b" />
          <path d="M40 50 L60 50 L56 62 L44 62 Z" fill="#f1c29b" />
          <line x1="20" y1="88" x2="42" y2="66" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="30" y1="92" x2="52" y2="70" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="40" y1="96" x2="62" y2="74" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    }

    case 'walter_white': {
      const hat = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#08141c" />
          <path d="M22 96 L32 60 L68 60 L78 96 Z" fill="#1e293b" />
          <circle cx="50" cy="46" r="16" fill="#f1c29b" />
          <path d="M18 34 L82 34 L66 30 L62 16 L38 16 L34 30 Z" fill={hat} stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="35" y="39" width="12" height="6" rx="1.5" fill="#09090b" />
          <rect x="53" y="39" width="12" height="6" rx="1.5" fill="#09090b" />
          <path d="M43 55 Q50 62 57 55" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <polygon points="78,70 86,82 78,90 70,82" fill="#38bdf8" />
        </svg>
      );
    }

    case 'zeus': {
      const robe = color === 'w' ? '#fef3c7' : '#92400e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141004" />
          <polygon points="76,12 64,42 74,42 62,74 84,36 73,36" fill="#fde047" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={robe} />
          <circle cx="50" cy="38" r="16" fill="#fde6d8" />
          <path d="M32 34 Q50 18 68 34" fill="none" stroke="#f8fafc" strokeWidth="8" strokeLinecap="round" />
          <path d="M36 44 Q50 66 64 44 L50 62 Z" fill="#f8fafc" />
          <circle cx="44" cy="36" r="2.2" fill="#facc15" />
          <circle cx="56" cy="36" r="2.2" fill="#facc15" />
        </svg>
      );
    }

    case 'anubis': {
      const fur = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140d04" />
          <polygon points="36,36 28,10 44,28" fill={fur} stroke="#f59e0b" strokeWidth="1.5" />
          <polygon points="64,36 72,10 56,28" fill={fur} stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#d97706" />
          <polygon points="34,36 66,36 58,58 42,58" fill={fur} stroke="#fbbf24" strokeWidth="1.5" />
          <ellipse cx="44" cy="43" rx="3" ry="1.8" fill="#facc15" />
          <ellipse cx="56" cy="43" rx="3" ry="1.8" fill="#facc15" />
        </svg>
      );
    }

    case 'dracula': {
      const cape = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170408" />
          <polygon points="18,96 24,36 50,62 76,36 82,96" fill={cape} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#e2e8f0" />
          <path d="M36 36 L50 28 L64 36 L50 22 Z" fill="#f8fafc" />
          <circle cx="44" cy="42" r="2.4" fill="#ef4444" />
          <circle cx="56" cy="42" r="2.4" fill="#ef4444" />
          <polygon points="45,50 47,55 49,50" fill="#ffffff" />
          <polygon points="51,50 53,55 55,50" fill="#ffffff" />
        </svg>
      );
    }

    case 'slenderman': {
      const suit = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090a0f" />
          <path d="M26 70 Q10 42 18 18 M74 70 Q90 42 82 18" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <path d="M28 96 L36 56 L64 56 L72 96 Z" fill={suit} />
          <polygon points="47,56 53,56 51,82 49,82" fill="#dc2626" />
          <ellipse cx="50" cy="36" rx="14" ry="18" fill="#f8fafc" />
        </svg>
      );
    }

    case 'ben10': {
      const jacket = color === 'w' ? '#22c55e' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05170c" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={jacket} />
          <circle cx="50" cy="76" r="10" fill="#09090b" stroke="#4ade80" strokeWidth="2" />
          <polygon points="45,70 55,70 50,76 55,82 45,82 50,76" fill="#4ade80" />
          <circle cx="50" cy="38" r="15" fill="#f1c29b" />
          <path d="M34 34 L38 20 L48 26 L56 18 L66 34 Z" fill="#78350f" />
          <circle cx="44" cy="39" r="2.2" fill="#16a34a" />
          <circle cx="56" cy="39" r="2.2" fill="#16a34a" />
        </svg>
      );
    }

    case 'avatar_aang': {
      const robe = color === 'w' ? '#f97316' : '#c2410c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071624" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={robe} stroke="#facc15" strokeWidth="1.5" />
          <circle cx="50" cy="40" r="16" fill="#fde6d8" />
          <polygon points="46,24 54,24 54,32 58,32 50,40 42,32 46,32" fill="#38bdf8" />
          <circle cx="44" cy="42" r="2.4" fill="#7dd3fc" />
          <circle cx="56" cy="42" r="2.4" fill="#7dd3fc" />
          <circle cx="20" cy="24" r="4" fill="#38bdf8" />
          <circle cx="80" cy="24" r="4" fill="#f97316" />
        </svg>
      );
    }

    case 'edward_elric': {
      const coat = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0909" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.55" />
          <path d="M20 96 L30 56 L70 56 L80 96 Z" fill={coat} />
          <circle cx="50" cy="40" r="15" fill="#fde6d8" />
          <path d="M34 38 Q40 16 50 18 Q60 16 66 38 L58 32 L42 32 Z" fill="#facc15" />
          <circle cx="44" cy="41" r="2.2" fill="#d97706" />
          <circle cx="56" cy="41" r="2.2" fill="#d97706" />
        </svg>
      );
    }

    case 'tanjiro': {
      const haori = color === 'w' ? '#10b981' : '#065f46';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071712" />
          <path d="M14 84 Q50 18 86 24" fill="none" stroke="#f97316" strokeWidth="4" opacity="0.65" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={haori} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="40" r="15" fill="#fde6d8" />
          <path d="M33 36 L38 20 L50 24 L62 18 L67 36 Z" fill="#7f1d1d" />
          <circle cx="38" cy="30" r="3" fill="#ef4444" />
          <circle cx="44" cy="42" r="2.2" fill="#991b1b" />
          <circle cx="56" cy="42" r="2.2" fill="#991b1b" />
        </svg>
      );
    }

    case 'cyber_samurai': {
      const helm = color === 'w' ? '#ec4899' : '#831843';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170618" />
          <line x1="16" y1="86" x2="86" y2="16" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 96 L32 56 L68 56 L76 96 Z" fill="#0f172a" stroke={helm} strokeWidth="2" />
          <polygon points="32,48 38,24 50,30 62,24 68,48 50,56" fill={helm} />
          <rect x="37" y="38" width="26" height="4" rx="2" fill="#22d3ee" />
        </svg>
      );
    }

    case 'void_architect': {
      const core = color === 'w' ? '#a855f7' : '#581c87';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0e061c" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5 5" />
          <path d="M24 96 L36 58 L64 58 L76 96 Z" fill={core} />
          <polygon points="50,14 68,38 50,58 32,38" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2.5" />
          <circle cx="50" cy="38" r="5" fill="#e879f9" />
        </svg>
      );
    }

    case 'frost_lich': {
      const ice = color === 'w' ? '#67e8f9' : '#155e75';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04151f" />
          <polygon points="34,30 28,12 42,24 50,10 58,24 72,12 66,30" fill={ice} />
          <path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#0f172a" stroke={ice} strokeWidth="1.5" />
          <circle cx="50" cy="40" r="15" fill="#cbd5e1" />
          <circle cx="44" cy="40" r="3" fill="#22d3ee" />
          <circle cx="56" cy="40" r="3" fill="#22d3ee" />
        </svg>
      );
    }

    case 'void_construct': {
      const stone = color === 'w' ? '#8b5cf6' : '#4c1d95';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0718" />
          <polygon points="50,14 74,46 64,86 36,86 26,46" fill={stone} stroke="#ddd6fe" strokeWidth="2" />
          <circle cx="50" cy="46" r="6" fill="#f0abfc" />
        </svg>
      );
    }

    case 'elden_radahn': {
      const armor = color === 'w' ? '#d97706' : '#78350f';
      const plume = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180a08" />
          <circle cx="50" cy="44" r="36" fill="#a855f7" opacity="0.18" />
          <line x1="16" y1="84" x2="84" y2="20" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <line x1="84" y1="84" x2="16" y2="20" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 38 Q50 4 78 38 Q62 24 50 26 Q38 24 22 38 Z" fill={plume} />
          <path d="M16 96 L28 58 L72 58 L84 96 Z" fill={armor} stroke="#fde047" strokeWidth="2" />
          <path d="M28 50 L20 20 L38 40 L62 40 L80 20 L72 50 Z" fill="#fbbf24" stroke="#09090b" strokeWidth="2" />
          <rect x="36" y="40" width="28" height="22" rx="6" fill={armor} stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="50" r="2.8" fill="#fef08a" />
          <circle cx="57" cy="50" r="2.8" fill="#fef08a" />
        </svg>
      );
    }

    case 'sekiro': {
      const coat = color === 'w' ? '#ea580c' : '#7c2d12';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170c08" />
          <line x1="20" y1="80" x2="86" y2="16" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <path d="M36 62 L50 86 L64 62" fill="#334155" />
          <circle cx="50" cy="42" r="16" fill="#f3cfb6" stroke="#09090b" strokeWidth="2" />
          <path d="M32 42 Q34 18 50 18 Q66 18 68 42 Q58 28 50 32 Q40 28 32 42 Z" fill="#1e293b" />
          <path d="M54 22 L62 34 L56 36 Z" fill="#e2e8f0" />
          <line x1="40" y1="42" x2="46" y2="43" stroke="#09090b" strokeWidth="2.5" />
          <line x1="54" y1="43" x2="60" y2="42" stroke="#09090b" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'lara_croft': {
      const top = color === 'w' ? '#14b8a6' : '#0f766e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071918" />
          <path d="M54 24 Q78 24 76 58 Q68 48 58 34 Z" fill="#451a03" />
          <path d="M26 98 L34 60 L66 60 L74 98 Z" fill={top} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="41" r="15" fill="#f2cbb0" stroke="#09090b" strokeWidth="2" />
          <path d="M34 38 Q50 16 66 38 Q56 26 50 28 Q44 26 34 38 Z" fill="#451a03" />
          <circle cx="44" cy="41" r="2.2" fill="#09090b" />
          <circle cx="56" cy="41" r="2.2" fill="#09090b" />
          <path d="M16 74 L28 66 L28 78 Z" fill="#cbd5e1" />
          <path d="M84 74 L72 66 L72 78 Z" fill="#cbd5e1" />
        </svg>
      );
    }

    case 'agent_47': {
      const suit = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14090a" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={suit} stroke="#475569" strokeWidth="1.8" />
          <polygon points="42,60 50,86 58,60" fill="#f8fafc" />
          <polygon points="47,60 53,60 51,88 49,88" fill="#dc2626" />
          <ellipse cx="50" cy="39" rx="15" ry="18" fill="#f5d5be" stroke="#09090b" strokeWidth="2" />
          <line x1="40" y1="36" x2="46" y2="37" stroke="#09090b" strokeWidth="2.5" />
          <line x1="54" y1="37" x2="60" y2="36" stroke="#09090b" strokeWidth="2.5" />
          <rect x="68" y="68" width="22" height="7" rx="2" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'samus': {
      const armor = color === 'w' ? '#f59e0b' : '#b45309';
      const helm = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170d06" />
          <circle cx="24" cy="64" r="16" fill={armor} stroke="#09090b" strokeWidth="2" />
          <circle cx="76" cy="64" r="16" fill={armor} stroke="#09090b" strokeWidth="2" />
          <path d="M26 98 L34 62 L66 62 L74 98 Z" fill={helm} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="17" ry="19" fill={helm} stroke="#09090b" strokeWidth="2" />
          <polygon points="36,36 64,36 60,44 53,44 53,54 47,54 47,44 40,44" fill="#4ade80" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'kirby': {
      const body = color === 'w' ? '#f9a8d4' : '#ec4899';
      const shoe = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1e0b1a" />
          <polygon points="78,14 82,24 92,24 84,30 87,40 78,34 69,40 72,30 64,24 74,24" fill="#facc15" />
          <ellipse cx="34" cy="79" rx="14" ry="8" fill={shoe} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="66" cy="79" rx="14" ry="8" fill={shoe} stroke="#09090b" strokeWidth="2" />
          <circle cx="22" cy="52" r="10" fill={body} stroke="#09090b" strokeWidth="2" />
          <circle cx="78" cy="52" r="10" fill={body} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="50" r="27" fill={body} stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="42" cy="44" rx="3.5" ry="6.5" fill="#1d4ed8" />
          <ellipse cx="58" cy="44" rx="3.5" ry="6.5" fill="#1d4ed8" />
          <circle cx="42" cy="41" r="1.8" fill="#ffffff" />
          <circle cx="58" cy="41" r="1.8" fill="#ffffff" />
          <ellipse cx="33" cy="53" rx="4.5" ry="2.5" fill="#f43f5e" opacity="0.7" />
          <ellipse cx="67" cy="53" rx="4.5" ry="2.5" fill="#f43f5e" opacity="0.7" />
          <path d="M46 56 Q50 61 54 56" fill="none" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    }

    case 'mario': {
      const cap = color === 'w' ? '#ef4444' : '#991b1b';
      const overall = color === 'w' ? '#2563eb' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b0a0a" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill={overall} stroke="#09090b" strokeWidth="2" />
          <circle cx="40" cy="72" r="4" fill="#facc15" />
          <circle cx="60" cy="72" r="4" fill="#facc15" />
          <circle cx="50" cy="45" r="16" fill="#f4ccb0" stroke="#09090b" strokeWidth="2" />
          <path d="M28 34 Q50 12 72 34 L78 38 L28 38 Z" fill={cap} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="25" r="7" fill="#ffffff" />
          <path d="M36 52 Q43 46 50 51 Q57 46 64 52 Q58 58 50 55 Q42 58 36 52 Z" fill="#451a03" />
          <circle cx="50" cy="47" r="4.5" fill="#e7a685" />
          <circle cx="42" cy="42" r="2.2" fill="#09090b" />
          <circle cx="58" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'ryu': {
      const gi = color === 'w' ? '#f8fafc' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091526" />
          <circle cx="80" cy="74" r="13" fill="#38bdf8" opacity="0.85" />
          <circle cx="80" cy="74" r="7" fill="#e0f2fe" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={gi} stroke="#09090b" strokeWidth="2" />
          <polygon points="40,60 50,82 60,60" fill="#e8b896" />
          <circle cx="50" cy="40" r="15" fill="#eec3a3" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 L36 16 L46 24 L52 14 L60 24 L68 18 L66 34 Z" fill="#1e293b" />
          <rect x="33" y="29" width="34" height="6" fill="#ef4444" />
          <path d="M67 31 L82 25 L80 33 Z" fill="#ef4444" />
          <line x1="39" y1="40" x2="46" y2="42" stroke="#09090b" strokeWidth="2.5" />
          <line x1="54" y1="42" x2="61" y2="40" stroke="#09090b" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'solid_snake': {
      const suit = color === 'w' ? '#475569' : '#1e293b';
      const band = color === 'w' ? '#65a30d' : '#365314';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a1118" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill={suit} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="40" r="16" fill="#e9bfa0" stroke="#09090b" strokeWidth="2" />
          <path d="M32 38 Q36 16 50 18 Q64 16 68 38 Z" fill="#451a03" />
          <rect x="33" y="28" width="34" height="7" fill={band} />
          <path d="M67 30 L84 24 L82 34 Z" fill={band} />
          <line x1="40" y1="41" x2="46" y2="42" stroke="#09090b" strokeWidth="2.4" />
          <line x1="54" y1="42" x2="60" y2="41" stroke="#09090b" strokeWidth="2.4" />
          <path d="M40 50 Q50 56 60 50" fill="none" stroke="#451a03" strokeWidth="3" />
        </svg>
      );
    }

    case 'iron_giant': {
      const metal = color === 'w' ? '#94a3b8' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09131f" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={metal} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="50" cy="76" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
          <rect x="44" y="10" width="12" height="12" rx="4" fill={metal} stroke="#09090b" strokeWidth="2" />
          <rect x="32" y="20" width="36" height="36" rx="12" fill={metal} stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="36" r="5" fill="#fde047" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="58" cy="36" r="5" fill="#fde047" stroke="#09090b" strokeWidth="1.5" />
          <line x1="36" y1="48" x2="64" y2="48" stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'predator': {
      const mask = color === 'w' ? '#cbd5e1' : '#64748b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07160c" />
          <path d="M24 30 L14 66 M30 26 L20 68 M76 30 L86 66 M70 26 L80 68" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 98 L34 62 L66 62 L76 98 Z" fill="#1e293b" stroke="#22c55e" strokeWidth="1.5" />
          <path d="M33 34 Q50 14 67 34 L63 58 L50 64 L37 58 Z" fill={mask} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="39,37 47,40 40,43" fill="#09090b" />
          <polygon points="61,37 53,40 60,43" fill="#09090b" />
          <circle cx="58" cy="28" r="2" fill="#ef4444" />
          <circle cx="62" cy="32" r="2" fill="#ef4444" />
          <circle cx="56" cy="32" r="2" fill="#ef4444" />
        </svg>
      );
    }

    case 'alien_xeno': {
      const skin = color === 'w' ? '#1e293b' : '#09090b';
      const shine = color === 'w' ? '#64748b' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04120b" />
          <path d="M22 98 L34 62 L66 62 L78 98 Z" fill={skin} stroke={shine} strokeWidth="1.6" />
          <path d="M30 40 Q48 8 84 22 Q74 44 58 52 L44 62 L30 56 Z" fill={skin} stroke={shine} strokeWidth="2" />
          <path d="M40 30 Q58 18 76 24" fill="none" stroke="#94a3b8" strokeWidth="2" opacity="0.65" />
          <polygon points="34,50 48,50 42,58" fill="#cbd5e1" />
          <circle cx="38" cy="53" r="2" fill="#84cc16" />
        </svg>
      );
    }

    case 'indiana_jones': {
      const coat = color === 'w' ? '#92400e' : '#451a03';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170e06" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="43" r="15" fill="#efc7a7" stroke="#09090b" strokeWidth="2" />
          <path d="M20 34 Q50 28 80 34 Q50 38 20 34 Z" fill="#78350f" stroke="#09090b" strokeWidth="1.8" />
          <path d="M32 32 L38 14 Q50 18 62 14 L68 32 Z" fill="#92400e" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="42" r="2.2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.2" fill="#09090b" />
          <path d="M74 74 Q88 60 76 48" fill="none" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    }

    case 'ghostface': {
      const robe = color === 'w' ? '#1e293b' : '#020617';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09090b" />
          <path d="M16 98 Q22 44 36 28 Q50 12 64 28 Q78 44 84 98 Z" fill={robe} stroke="#475569" strokeWidth="1.8" />
          <path d="M34 34 Q50 18 66 34 Q64 56 54 66 Q50 70 46 66 Q36 56 34 34 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M38 38 Q44 34 46 44 Q40 46 38 38 Z" fill="#09090b" />
          <path d="M62 38 Q56 34 54 44 Q60 46 62 38 Z" fill="#09090b" />
          <ellipse cx="50" cy="56" rx="4.5" ry="9" fill="#09090b" />
          <polygon points="74,78 88,48 80,82" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'pennywise': {
      const suit = color === 'w' ? '#e2e8f0' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170709" />
          <ellipse cx="80" cy="28" rx="11" ry="14" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <line x1="80" y1="42" x2="74" y2="66" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d="M22 98 L32 62 L68 62 L78 98 Z" fill={suit} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="72" r="4" fill="#dc2626" />
          <circle cx="50" cy="84" r="4" fill="#dc2626" />
          <circle cx="30" cy="34" r="10" fill="#dc2626" />
          <circle cx="70" cy="34" r="10" fill="#dc2626" />
          <ellipse cx="50" cy="40" rx="16" ry="18" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="4.5" fill="#ef4444" />
          <path d="M40 32 L44 48 M60 32 L56 48" stroke="#ef4444" strokeWidth="2.2" />
          <circle cx="43" cy="36" r="2.5" fill="#facc15" />
          <circle cx="57" cy="36" r="2.5" fill="#facc15" />
          <path d="M39 50 Q50 58 61 50" fill="none" stroke="#dc2626" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'sherlock': {
      const coat = color === 'w' ? '#475569' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091322" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#f2d1b8" stroke="#09090b" strokeWidth="2" />
          <path d="M24 34 Q50 14 76 34 L72 38 L28 38 Z" fill="#64748b" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="41" r="2.2" fill="#09090b" />
          <circle cx="57" cy="41" r="2.2" fill="#09090b" />
          <circle cx="74" cy="64" r="11" fill="#38bdf8" fillOpacity="0.35" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="82" y1="72" x2="90" y2="82" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'thor_myth': {
      const cape = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071526" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill={cape} stroke="#09090b" strokeWidth="2" />
          <path d="M26 98 L34 60 L66 60 L74 98 Z" fill="#334155" />
          <polygon points="24,34 12,18 28,24" fill="#e2e8f0" />
          <polygon points="76,34 88,18 72,24" fill="#e2e8f0" />
          <circle cx="50" cy="41" r="15" fill="#f2cfb6" stroke="#09090b" strokeWidth="2" />
          <path d="M33 34 Q50 18 67 34 L67 28 Q50 14 33 28 Z" fill="#94a3b8" />
          <circle cx="43" cy="40" r="2.5" fill="#38bdf8" />
          <circle cx="57" cy="40" r="2.5" fill="#38bdf8" />
          <rect x="68" y="62" width="22" height="14" rx="2" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="2" />
          <line x1="79" y1="76" x2="79" y2="90" stroke="#78350f" strokeWidth="4" />
        </svg>
      );
    }

    case 'odin_myth': {
      const cloak = color === 'w' ? '#b45309' : '#451a03';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171005" />
          <line x1="80" y1="12" x2="80" y2="92" stroke="#facc15" strokeWidth="3.5" />
          <polygon points="80,6 75,18 85,18" fill="#fef08a" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={cloak} stroke="#fbbf24" strokeWidth="1.8" />
          <circle cx="50" cy="41" r="15" fill="#ecc7ac" stroke="#09090b" strokeWidth="2" />
          <path d="M36 48 L50 64 L64 48 Z" fill="#e2e8f0" />
          <path d="M30 34 Q50 14 70 34 Z" fill="#fbbf24" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="40" r="3" fill="#09090b" />
          <circle cx="57" cy="40" r="2.5" fill="#38bdf8" />
        </svg>
      );
    }

    case 'hades_myth': {
      const robe = color === 'w' ? '#581c87' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0719" />
          <path d="M34 30 Q30 10 44 18 Q50 4 56 18 Q70 10 66 30 Z" fill="#38bdf8" opacity="0.85" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={robe} stroke="#a855f7" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="41" r="2.6" fill="#a855f7" />
          <circle cx="57" cy="41" r="2.6" fill="#a855f7" />
          <path d="M74 22 L74 88 M68 20 L68 32 L80 32 L80 20" fill="none" stroke="#c084fc" strokeWidth="2.8" />
        </svg>
      );
    }

    case 'poseidon': {
      const armor = color === 'w' ? '#0891b2' : '#164e63';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051921" />
          <path d="M78 14 L78 90 M70 16 L70 30 L86 30 L86 16" fill="none" stroke="#facc15" strokeWidth="3" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={armor} stroke="#22d3ee" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#ecc4a7" stroke="#09090b" strokeWidth="2" />
          <path d="M34 48 L50 66 L66 48 Z" fill="#cbd5e1" />
          <polygon points="34,30 38,14 45,24 50,12 55,24 62,14 66,30" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="40" r="2.5" fill="#22d3ee" />
          <circle cx="57" cy="40" r="2.5" fill="#22d3ee" />
        </svg>
      );
    }

    case 'ra_myth': {
      const gold = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1204" />
          <circle cx="50" cy="20" r="12" fill="#f97316" stroke="#fde047" strokeWidth="2.5" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={gold} stroke="#09090b" strokeWidth="2" />
          <path d="M34 40 Q50 22 66 40 L62 60 L38 60 Z" fill="#78350f" stroke="#fbbf24" strokeWidth="2" />
          <polygon points="46,45 54,45 50,55" fill="#facc15" />
          <circle cx="43" cy="41" r="2.6" fill="#fde047" />
          <circle cx="57" cy="41" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'spongebob': {
      const body = color === 'w' ? '#fde047' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#072436" />
          <circle cx="18" cy="24" r="6" fill="#7dd3fc" opacity="0.55" />
          <circle cx="84" cy="28" r="5" fill="#7dd3fc" opacity="0.55" />
          <rect x="26" y="20" width="48" height="48" rx="6" fill={body} stroke="#09090b" strokeWidth="2.2" />
          <rect x="26" y="66" width="48" height="12" fill="#ffffff" stroke="#09090b" strokeWidth="2" />
          <rect x="26" y="76" width="48" height="12" fill="#78350f" stroke="#09090b" strokeWidth="2" />
          <polygon points="47,66 53,66 50,79" fill="#ef4444" />
          <circle cx="41" cy="39" r="7" fill="#ffffff" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="59" cy="39" r="7" fill="#ffffff" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="41" cy="39" r="3" fill="#38bdf8" />
          <circle cx="59" cy="39" r="3" fill="#38bdf8" />
          <path d="M38 52 Q50 61 62 52" fill="none" stroke="#09090b" strokeWidth="2.2" />
          <rect x="44" y="54" width="5" height="5" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <rect x="51" y="54" width="5" height="5" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
        </svg>
      );
    }

    case 'gumball': {
      const fur = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071929" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill="#d6b48a" stroke="#09090b" strokeWidth="2" />
          <polygon points="30,32 24,14 42,24" fill={fur} stroke="#09090b" strokeWidth="2" />
          <polygon points="70,32 76,14 58,24" fill={fur} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="44" rx="22" ry="18" fill={fur} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="42" cy="40" rx="4.5" ry="6" fill="#ffffff" stroke="#09090b" strokeWidth="1.5" />
          <ellipse cx="58" cy="40" rx="4.5" ry="6" fill="#ffffff" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="42" cy="40" r="2.2" fill="#09090b" />
          <circle cx="58" cy="40" r="2.2" fill="#09090b" />
          <path d="M44 50 Q50 56 56 50" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'eren_yeager': {
      const cloak = color === 'w' ? '#16a34a' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07170b" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="41" r="15" fill="#f0cbb2" stroke="#09090b" strokeWidth="2" />
          <path d="M31 44 Q33 16 50 16 Q67 16 69 44 Q60 28 50 30 Q40 28 31 44 Z" fill="#1e1b18" />
          <circle cx="43" cy="41" r="2.6" fill="#22c55e" />
          <circle cx="57" cy="41" r="2.6" fill="#22c55e" />
          <path d="M39 46 L42 52 M61 46 L58 52" stroke="#dc2626" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'mikasa': {
      const scarf = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18080e" />
          <line x1="16" y1="86" x2="36" y2="54" stroke="#cbd5e1" strokeWidth="3.5" />
          <line x1="84" y1="86" x2="64" y2="54" stroke="#cbd5e1" strokeWidth="3.5" />
          <path d="M22 98 L32 62 L68 62 L78 98 Z" fill="#78350f" stroke="#09090b" strokeWidth="2" />
          <rect x="33" y="54" width="34" height="14" rx="5" fill={scarf} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="40" r="15" fill="#f3d2be" stroke="#09090b" strokeWidth="2" />
          <path d="M33 48 Q33 18 50 18 Q67 18 67 48 Q60 30 50 32 Q40 30 33 48 Z" fill="#0f172a" />
          <circle cx="43" cy="41" r="2.2" fill="#09090b" />
          <circle cx="57" cy="41" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'killua': {
      const top = color === 'w' ? '#1e3a8a' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061627" />
          <polyline points="16,28 28,22 22,36 32,30" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <polyline points="84,28 72,22 78,36 68,30" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M22 98 L32 62 L68 62 L78 98 Z" fill={top} stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="50" cy="43" r="15" fill="#f8e3d5" stroke="#09090b" strokeWidth="2" />
          <path d="M28 42 L34 20 L44 26 L52 14 L60 26 L70 20 L72 42 L62 32 L38 32 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="43" r="2.6" fill="#0284c7" />
          <circle cx="57" cy="43" r="2.6" fill="#0284c7" />
        </svg>
      );
    }

    case 'light_yagami': {
      const suit = color === 'w' ? '#334155' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180808" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill={suit} stroke="#09090b" strokeWidth="2" />
          <polygon points="46,62 54,62 51,86 49,86" fill="#dc2626" />
          <circle cx="50" cy="41" r="15" fill="#f4d4be" stroke="#09090b" strokeWidth="2" />
          <path d="M32 39 Q36 16 50 18 Q64 16 68 39 Q58 26 50 28 Q42 26 32 39 Z" fill="#92400e" />
          <circle cx="43" cy="41" r="2.4" fill="#ef4444" />
          <circle cx="57" cy="41" r="2.4" fill="#ef4444" />
          <rect x="66" y="66" width="22" height="26" rx="2" fill="#09090b" stroke="#f8fafc" strokeWidth="1.6" />
          <line x1="71" y1="74" x2="83" y2="74" stroke="#ef4444" strokeWidth="2" />
        </svg>
      );
    }

    case 'star_paladin': {
      const plate = color === 'w' ? '#fbbf24' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b1404" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={plate} stroke="#fef08a" strokeWidth="2" />
          <polygon points="50,66 53,74 61,74 55,79 57,87 50,82 43,87 45,79 39,74 47,74" fill="#ffffff" />
          <path d="M28 38 L16 18 L36 28 L64 28 L84 18 L72 38 Z" fill="#fef08a" />
          <rect x="35" y="28" width="30" height="28" rx="8" fill={plate} stroke="#09090b" strokeWidth="2" />
          <line x1="40" y1="42" x2="60" y2="42" stroke="#09090b" strokeWidth="4" />
          <circle cx="45" cy="42" r="2" fill="#38bdf8" />
          <circle cx="55" cy="42" r="2" fill="#38bdf8" />
        </svg>
      );
    }

    case 'swarm_queen': {
      const chitin = color === 'w' ? '#65a30d' : '#365314';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091506" />
          <ellipse cx="22" cy="46" rx="16" ry="8" fill="#a3e635" opacity="0.35" />
          <ellipse cx="78" cy="46" rx="16" ry="8" fill="#a3e635" opacity="0.35" />
          <path d="M24 98 L34 62 L66 62 L76 98 Z" fill={chitin} stroke="#bef264" strokeWidth="2" />
          <polygon points="34,32 30,14 44,24 50,12 56,24 70,14 66,32" fill="#84cc16" />
          <ellipse cx="50" cy="42" rx="15" ry="17" fill={chitin} stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="40" r="3" fill="#bef264" />
          <circle cx="57" cy="40" r="3" fill="#bef264" />
        </svg>
      );
    }

    case 'obsidian_golem': {
      const rock = color === 'w' ? '#334155' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180a05" />
          <polygon points="18,98 26,56 74,56 82,98" fill={rock} stroke="#f97316" strokeWidth="2" />
          <polygon points="32,20 50,12 68,20 72,54 28,54" fill={rock} stroke="#09090b" strokeWidth="2.2" />
          <polyline points="46,16 50,30 44,44" fill="none" stroke="#f97316" strokeWidth="2.4" />
          <rect x="37" y="32" width="8" height="5" fill="#fb923c" />
          <rect x="55" y="32" width="8" height="5" fill="#fb923c" />
        </svg>
      );
    }

    case 'hive_drone': {
      const shell = color === 'w' ? '#84cc16' : '#3f6212';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081404" />
          <ellipse cx="26" cy="40" rx="14" ry="7" fill="#d9f99d" opacity="0.45" />
          <ellipse cx="74" cy="40" rx="14" ry="7" fill="#d9f99d" opacity="0.45" />
          <ellipse cx="50" cy="54" rx="20" ry="24" fill={shell} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="46" r="3" fill="#fef08a" />
          <circle cx="57" cy="46" r="3" fill="#fef08a" />
        </svg>
      );
    }

    case 'shadow_soldier': {
      const aura = color === 'w' ? '#a855f7' : '#7c3aed';
      const armor = color === 'w' ? '#1e1b4b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070412" />
          <path d="M40 16 Q50 4 60 16 Q56 26 50 28 Q44 26 40 16 Z" fill={aura} opacity="0.85" />
          <path d="M22 98 L30 56 L70 56 L78 98 Z" fill={armor} stroke={aura} strokeWidth="2" />
          <path d="M36 26 L50 18 L64 26 L60 54 L40 54 Z" fill="#0f0a1e" stroke={aura} strokeWidth="2" />
          <polygon points="41,38 47,40 43,43" fill="#c084fc" />
          <polygon points="59,38 53,40 57,43" fill="#c084fc" />
          <line x1="78" y1="26" x2="78" y2="90" stroke="#a855f7" strokeWidth="3" />
        </svg>
      );
    }

    case 'crystal_totem': {
      const gem = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061626" />
          <circle cx="50" cy="50" r="32" fill={gem} opacity="0.16" />
          <polygon points="50,12 68,42 58,88 42,88 32,42" fill={gem} stroke="#e0f2fe" strokeWidth="2.2" />
          <polygon points="24,62 34,42 40,84 26,84" fill="#7dd3fc" stroke="#0f172a" strokeWidth="1.6" />
          <polygon points="76,62 66,42 60,84 74,84" fill="#0ea5e9" stroke="#0f172a" strokeWidth="1.6" />
          <polygon points="50,24 58,44 50,62 42,44" fill="#f0f9ff" opacity="0.7" />
        </svg>
      );
    }

    case 'vegeta': {
      const armor = color === 'w' ? '#1d4ed8' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07152b" />
          <circle cx="50" cy="50" r="38" fill="#38bdf8" opacity="0.15" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={armor} stroke="#09090b" strokeWidth="2" />
          <path d="M26 60 L38 76 L62 76 L74 60 Z" fill="#facc15" stroke="#09090b" strokeWidth="1.8" />
          <path d="M30 44 L24 22 L38 26 L44 10 L50 22 L56 10 L62 26 L76 22 L70 44 Z" fill="#38bdf8" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="45" r="14" fill="#f0cbb0" stroke="#09090b" strokeWidth="2" />
          <path d="M38 35 L50 42 L62 35" fill="#38bdf8" />
          <circle cx="43" cy="45" r="2.3" fill="#0ea5e9" />
          <circle cx="57" cy="45" r="2.3" fill="#0ea5e9" />
          <path d="M40 40 L47 42 M60 40 L53 42" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'roronoa_zoro': {
      const coat = color === 'w' ? '#15803d' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06190d" />
          <line x1="12" y1="84" x2="88" y2="20" stroke="#e2e8f0" strokeWidth="3.2" />
          <line x1="12" y1="70" x2="88" y2="34" stroke="#a855f7" strokeWidth="2.8" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <path d="M33 60 L67 60 L65 70 L35 70 Z" fill="#dc2626" />
          <circle cx="50" cy="42" r="15" fill="#ecc4a7" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 Q50 14 68 34 L64 26 L36 26 Z" fill="#22c55e" stroke="#09090b" strokeWidth="1.8" />
          <rect x="34" y="28" width="32" height="7" fill="#09090b" />
          <line x1="41" y1="36" x2="44" y2="48" stroke="#7f1d1d" strokeWidth="2" />
          <circle cx="57" cy="42" r="2.3" fill="#09090b" />
        </svg>
      );
    }

    case 'itachi_uchiha': {
      const cloak = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180509" />
          <path d="M18 98 L28 54 L72 54 L82 98 Z" fill={cloak} stroke="#dc2626" strokeWidth="1.8" />
          <circle cx="38" cy="76" r="5" fill="#ef4444" />
          <circle cx="62" cy="82" r="5" fill="#ef4444" />
          <circle cx="50" cy="40" r="15" fill="#f3d6c4" stroke="#09090b" strokeWidth="2" />
          <path d="M32 46 Q33 16 50 16 Q67 16 68 46 Q60 28 50 30 Q40 28 32 46 Z" fill="#0f172a" />
          <rect x="35" y="27" width="30" height="6" fill="#94a3b8" stroke="#09090b" strokeWidth="1.2" />
          <circle cx="43" cy="41" r="2.6" fill="#ef4444" />
          <circle cx="57" cy="41" r="2.6" fill="#ef4444" />
        </svg>
      );
    }

    case 'sung_jinwoo': {
      const coat = color === 'w' ? '#312e81' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090518" />
          <circle cx="50" cy="46" r="36" fill="#9333ea" opacity="0.2" />
          <path d="M18 98 L28 56 L72 56 L82 98 Z" fill={coat} stroke="#a855f7" strokeWidth="2" />
          <circle cx="50" cy="40" r="15" fill="#efd4c2" stroke="#09090b" strokeWidth="2" />
          <path d="M32 40 Q36 16 50 16 Q66 16 68 40 Q58 26 50 30 Q42 26 32 40 Z" fill="#0f172a" />
          <circle cx="43" cy="41" r="2.6" fill="#c084fc" />
          <circle cx="57" cy="41" r="2.6" fill="#c084fc" />
          <polygon points="78,24 84,56 76,66 72,56" fill="#c084fc" stroke="#f3e8ff" strokeWidth="1.4" />
        </svg>
      );
    }

    case 'frieren': {
      const robe = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071824" />
          <line x1="80" y1="22" x2="80" y2="92" stroke="#92400e" strokeWidth="3.5" />
          <circle cx="80" cy="20" r="6" fill="#ef4444" stroke="#facc15" strokeWidth="2" />
          <path d="M22 98 L30 60 L70 60 L78 98 Z" fill={robe} stroke="#09090b" strokeWidth="2" />
          <polygon points="40,60 60,60 50,74" fill="#facc15" />
          <polygon points="24,42 35,38 35,46" fill="#f7decb" />
          <polygon points="76,42 65,38 65,46" fill="#f7decb" />
          <path d="M26 36 L22 64 L34 62 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.5" />
          <path d="M74 36 L78 64 L66 62 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="50" cy="41" r="15" fill="#f7decb" stroke="#09090b" strokeWidth="2" />
          <path d="M33 38 Q50 18 67 38 Q58 28 50 30 Q42 28 33 38 Z" fill="#f1f5f9" />
          <circle cx="43" cy="42" r="2.4" fill="#10b981" />
          <circle cx="57" cy="42" r="2.4" fill="#10b981" />
        </svg>
      );
    }

    case 'izuku_midoriya': {
      const suit = color === 'w' ? '#16a34a' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061912" />
          <polyline points="14,30 26,22 20,38 30,32" fill="none" stroke="#4ade80" strokeWidth="2.4" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={suit} stroke="#09090b" strokeWidth="2" />
          <rect x="35" y="56" width="30" height="10" rx="3" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="50" cy="41" r="15" fill="#f2d1ba" stroke="#09090b" strokeWidth="2" />
          <path d="M28 40 Q32 14 50 16 Q68 14 72 40 L64 30 L50 24 L36 30 Z" fill="#166534" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="41" r="2.6" fill="#22c55e" />
          <circle cx="57" cy="41" r="2.6" fill="#22c55e" />
          <circle cx="39" cy="47" r="1" fill="#92400e" />
          <circle cx="61" cy="47" r="1" fill="#92400e" />
        </svg>
      );
    }

    case 'guts': {
      const armor = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140709" />
          <polygon points="74,8 86,8 82,92 70,92" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <path d="M16 98 L28 56 L72 56 L84 98 Z" fill={armor} stroke="#dc2626" strokeWidth="1.8" />
          <circle cx="50" cy="41" r="15" fill="#e6bfa3" stroke="#09090b" strokeWidth="2" />
          <path d="M32 36 L36 18 L50 22 L64 18 L68 36 Z" fill="#0f172a" />
          <polygon points="48,22 54,22 51,34" fill="#f8fafc" />
          <line x1="40" y1="36" x2="46" y2="46" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="57" cy="41" r="2.4" fill="#ef4444" />
        </svg>
      );
    }

    case 'makima': {
      const suit = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c080c" />
          <path d="M22 98 L30 60 L70 60 L78 98 Z" fill={suit} stroke="#09090b" strokeWidth="2" />
          <polygon points="44,60 56,60 50,82" fill="#f8fafc" />
          <line x1="50" y1="62" x2="50" y2="86" stroke="#09090b" strokeWidth="3" />
          <path d="M32 42 L26 78 L36 78 Z" fill="#f97316" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="50" cy="41" r="15" fill="#f6d8c5" stroke="#09090b" strokeWidth="2" />
          <path d="M32 38 Q36 16 50 16 Q64 16 68 38 Q56 26 50 28 Q44 26 32 38 Z" fill="#ea580c" />
          <circle cx="43" cy="41" r="3" fill="#facc15" stroke="#dc2626" strokeWidth="1.2" />
          <circle cx="57" cy="41" r="3" fill="#facc15" stroke="#dc2626" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'bakugo': {
      const suit = color === 'w' ? '#1f2937' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1d0e04" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={suit} stroke="#f97316" strokeWidth="2" />
          <line x1="36" y1="62" x2="64" y2="92" stroke="#f97316" strokeWidth="4" />
          <line x1="64" y1="62" x2="36" y2="92" stroke="#f97316" strokeWidth="4" />
          <circle cx="50" cy="42" r="15" fill="#f3d0b8" stroke="#09090b" strokeWidth="2" />
          <path d="M26 40 L20 20 L36 26 L44 10 L52 24 L62 12 L68 28 L80 20 L74 40 Z" fill="#fde047" stroke="#09090b" strokeWidth="1.8" />
          <rect x="35" y="38" width="30" height="8" fill="#09090b" />
          <circle cx="43" cy="42" r="2.4" fill="#ef4444" />
          <circle cx="57" cy="42" r="2.4" fill="#ef4444" />
        </svg>
      );
    }

    case 'erza_scarlet': {
      const armor = color === 'w' ? '#cbd5e1' : '#64748b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f070c" />
          <line x1="20" y1="14" x2="20" y2="84" stroke="#e2e8f0" strokeWidth="3" />
          <line x1="80" y1="14" x2="80" y2="84" stroke="#e2e8f0" strokeWidth="3" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={armor} stroke="#dc2626" strokeWidth="2" />
          <circle cx="50" cy="41" r="15" fill="#f6d5c1" stroke="#09090b" strokeWidth="2" />
          <path d="M30 48 Q32 16 50 16 Q68 16 70 48 Q58 28 50 30 Q42 28 30 48 Z" fill="#dc2626" />
          <circle cx="43" cy="42" r="2.2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_soul_master': {
      const cloak = color === 'w' ? '#581c87' : '#31104a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120624" />
          <circle cx="22" cy="30" r="7" fill="#fde047" opacity="0.8" />
          <circle cx="78" cy="30" r="7" fill="#fde047" opacity="0.8" />
          <path d="M20 98 L28 54 L72 54 L80 98 Z" fill={cloak} stroke="#f59e0b" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="18" ry="20" fill="#f8fafc" stroke="#09090b" strokeWidth="2.4" />
          <polygon points="32,28 24,14 40,22" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <polygon points="68,28 76,14 60,22" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <ellipse cx="42" cy="42" rx="4" ry="6" fill="#09090b" />
          <ellipse cx="58" cy="42" rx="4" ry="6" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_dung_defender': {
      const shell = color === 'w' ? '#b45309' : '#78350f';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f1106" />
          <path d="M18 98 L26 56 L74 56 L82 98 Z" fill={shell} stroke="#f59e0b" strokeWidth="2" />
          <path d="M30 48 Q20 24 36 16" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <path d="M70 48 Q80 24 64 16" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="44" r="18" fill={shell} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="42" r="3" fill="#fef08a" />
          <circle cx="57" cy="42" r="3" fill="#fef08a" />
        </svg>
      );
    }

    case 'hk_broken_vessel': {
      const cloak = color === 'w' ? '#475569' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d04" />
          <path d="M22 98 L30 58 L70 58 L78 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="16" ry="18" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <path d="M50 24 Q64 8 76 22 Q70 36 56 34 Z" fill="#f97316" />
          <path d="M36 28 L26 12 L42 22 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <ellipse cx="42" cy="43" rx="3.8" ry="5.5" fill="#09090b" />
          <ellipse cx="58" cy="43" rx="3.8" ry="5.5" fill="#f97316" />
        </svg>
      );
    }

    case 'hk_quirrel': {
      const cloak = color === 'w' ? '#0284c7' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071926" />
          <line x1="78" y1="22" x2="78" y2="90" stroke="#e2e8f0" strokeWidth="3" />
          <path d="M22 98 L30 58 L70 58 L78 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="45" rx="15" ry="16" fill="#334155" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="27" rx="13" ry="11" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="27" r="2.2" fill="#09090b" />
          <circle cx="56" cy="27" r="2.2" fill="#09090b" />
          <circle cx="44" cy="47" r="2.8" fill="#e2e8f0" />
          <circle cx="56" cy="47" r="2.8" fill="#e2e8f0" />
        </svg>
      );
    }

    case '2b_nier': {
      const dress = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#121318" />
          <line x1="78" y1="12" x2="78" y2="92" stroke="#f8fafc" strokeWidth="3.5" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={dress} stroke="#cbd5e1" strokeWidth="1.6" />
          <circle cx="50" cy="41" r="15" fill="#f7e3d4" stroke="#09090b" strokeWidth="2" />
          <path d="M32 46 Q34 16 50 16 Q66 16 68 46 Z" fill="#f1f5f9" />
          <rect x="35" y="36" width="30" height="9" fill="#09090b" />
          <circle cx="55" cy="49" r="1.2" fill="#09090b" />
        </svg>
      );
    }

    case 'bayonetta': {
      const suit = color === 'w' ? '#312e81' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18081e" />
          <path d="M22 98 L32 58 L68 58 L78 98 Z" fill={suit} stroke="#ec4899" strokeWidth="1.8" />
          <circle cx="50" cy="42" r="14" fill="#f5d5c1" stroke="#09090b" strokeWidth="2" />
          <path d="M36 28 Q50 4 64 28 Z" fill="#09090b" />
          <rect x="37" y="37" width="10" height="6" rx="2" fill="none" stroke="#ec4899" strokeWidth="1.8" />
          <rect x="53" y="37" width="10" height="6" rx="2" fill="none" stroke="#ec4899" strokeWidth="1.8" />
          <circle cx="42" cy="40" r="1.8" fill="#09090b" />
          <circle cx="58" cy="40" r="1.8" fill="#09090b" />
        </svg>
      );
    }

    case 'cloud_strife': {
      const vest = color === 'w' ? '#1e3a8a' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07181d" />
          <polygon points="74,8 88,8 84,88 70,88" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={vest} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="43" r="15" fill="#f3d2bc" stroke="#09090b" strokeWidth="2" />
          <path d="M24 38 L36 14 L48 24 L58 10 L68 24 L82 28 L68 42 Z" fill="#fde047" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="43" r="2.4" fill="#22d3ee" />
          <circle cx="57" cy="43" r="2.4" fill="#22d3ee" />
        </svg>
      );
    }

    case 'aloy': {
      const tunic = color === 'w' ? '#0284c7' : '#0f766e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061922" />
          <path d="M16 18 Q6 50 16 84" fill="none" stroke="#92400e" strokeWidth="3.5" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={tunic} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#f0c7aa" stroke="#09090b" strokeWidth="2" />
          <path d="M30 48 Q32 16 50 16 Q68 16 70 48 Q58 28 50 30 Q42 28 30 48 Z" fill="#c2410c" />
          <polygon points="62,38 66,42 62,46" fill="#38bdf8" />
          <circle cx="43" cy="42" r="2.3" fill="#16a34a" />
          <circle cx="57" cy="42" r="2.3" fill="#16a34a" />
        </svg>
      );
    }

    case 'mega_man_x': {
      const armor = color === 'w' ? '#2563eb' : '#1d4ed8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06152c" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={armor} stroke="#38bdf8" strokeWidth="2" />
          <rect x="68" y="64" width="22" height="14" rx="5" fill="#38bdf8" stroke="#09090b" strokeWidth="2" />
          <path d="M32 36 Q50 14 68 36 L68 54 L32 54 Z" fill={armor} stroke="#09090b" strokeWidth="2" />
          <rect x="46" y="18" width="8" height="12" fill="#ef4444" />
          <rect x="37" y="34" width="26" height="18" rx="4" fill="#f3d2bc" />
          <circle cx="44" cy="42" r="2.3" fill="#0ea5e9" />
          <circle cx="56" cy="42" r="2.3" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'chun_li': {
      const dress = color === 'w' ? '#2563eb' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09162e" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={dress} stroke="#facc15" strokeWidth="2" />
          <circle cx="31" cy="26" r="10" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="69" cy="26" r="10" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#f4d2bb" stroke="#09090b" strokeWidth="2" />
          <path d="M34 36 Q50 22 66 36 Q56 28 50 30 Q44 28 34 36 Z" fill="#1e1b18" />
          <circle cx="43" cy="42" r="2.2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'bowser': {
      const scale = color === 'w' ? '#f59e0b' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1e0a04" />
          <path d="M18 98 L28 54 L72 54 L82 98 Z" fill="#15803d" stroke="#facc15" strokeWidth="2" />
          <polygon points="30,30 16,14 36,22" fill="#fef08a" stroke="#09090b" strokeWidth="1.6" />
          <polygon points="70,30 84,14 64,22" fill="#fef08a" stroke="#09090b" strokeWidth="1.6" />
          <path d="M40 24 L50 10 L60 24 Z" fill="#ef4444" />
          <circle cx="50" cy="44" r="18" fill={scale} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="50" cy="52" rx="14" ry="8" fill="#fde68a" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="42" cy="39" r="2.8" fill="#ef4444" />
          <circle cx="58" cy="39" r="2.8" fill="#ef4444" />
        </svg>
      );
    }

    case 'luigi': {
      const cap = color === 'w' ? '#16a34a' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07190e" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill="#1d4ed8" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="44" r="15" fill="#f4cfb6" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 Q50 14 68 34 Z" fill={cap} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="24" r="5" fill="#ffffff" />
          <path d="M48 21 L48 27 L53 27" fill="none" stroke="#16a34a" strokeWidth="1.8" />
          <path d="M38 50 Q50 56 62 50" fill="none" stroke="#29170b" strokeWidth="4" strokeLinecap="round" />
          <circle cx="43" cy="41" r="2.3" fill="#0ea5e9" />
          <circle cx="57" cy="41" r="2.3" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'ganondorf': {
      const armor = color === 'w' ? '#4c1d95' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#16071c" />
          <path d="M16 98 L28 56 L72 56 L84 98 Z" fill={armor} stroke="#f59e0b" strokeWidth="2" />
          <circle cx="50" cy="42" r="16" fill="#4d7c0f" stroke="#09090b" strokeWidth="2" />
          <path d="M32 32 L38 14 L50 22 L62 14 L68 32 Z" fill="#dc2626" />
          <circle cx="50" cy="28" r="4" fill="#facc15" />
          <circle cx="43" cy="40" r="2.6" fill="#facc15" />
          <circle cx="57" cy="40" r="2.6" fill="#facc15" />
        </svg>
      );
    }

    case 'jason_voorhees': {
      const jacket = color === 'w' ? '#3f6212' : '#1a2e05';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140709" />
          <polygon points="76,18 84,18 82,86 74,86" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={jacket} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="41" rx="16" ry="19" fill="#f1f5f9" stroke="#09090b" strokeWidth="2.2" />
          <polygon points="50,24 44,32 56,32" fill="#dc2626" />
          <line x1="37" y1="45" x2="43" y2="45" stroke="#dc2626" strokeWidth="2.4" />
          <line x1="57" y1="45" x2="63" y2="45" stroke="#dc2626" strokeWidth="2.4" />
          <circle cx="43" cy="39" r="3.2" fill="#09090b" />
          <circle cx="57" cy="39" r="3.2" fill="#09090b" />
        </svg>
      );
    }

    case 'freddy_krueger': {
      const hat = color === 'w' ? '#78350f' : '#451a03';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180507" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          <rect x="28" y="70" width="44" height="7" fill="#14532d" />
          <rect x="26" y="84" width="48" height="7" fill="#14532d" />
          <circle cx="50" cy="43" r="15" fill="#d97757" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="30" rx="24" ry="5" fill={hat} stroke="#09090b" strokeWidth="1.8" />
          <path d="M36 29 L40 16 L60 16 L64 29 Z" fill={hat} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="42" r="2.4" fill="#fef08a" />
          <circle cx="57" cy="42" r="2.4" fill="#fef08a" />
          <line x1="76" y1="48" x2="90" y2="28" stroke="#cbd5e1" strokeWidth="2.2" />
          <line x1="80" y1="54" x2="94" y2="34" stroke="#cbd5e1" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'john_constantine': {
      const coat = color === 'w' ? '#d97706' : '#92400e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#191005" />
          <circle cx="78" cy="32" r="10" fill="none" stroke="#facc15" strokeWidth="2.2" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <polygon points="46,60 54,60 51,86 49,86" fill="#dc2626" />
          <circle cx="50" cy="41" r="15" fill="#f1cfb6" stroke="#09090b" strokeWidth="2" />
          <path d="M33 34 Q46 16 66 28 L66 36 Z" fill="#facc15" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="41" r="2.2" fill="#09090b" />
          <circle cx="57" cy="41" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'rick_sanchez': {
      const coat = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061f10" />
          <circle cx="78" cy="30" r="14" fill="#22c55e" opacity="0.55" stroke="#4ade80" strokeWidth="2" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <polygon points="42,58 58,58 50,86" fill="#38bdf8" />
          <path d="M24 38 L16 24 L32 22 L38 8 L50 18 L62 8 L68 22 L84 24 L76 38 Z" fill="#7dd3fc" stroke="#09090b" strokeWidth="1.8" />
          <ellipse cx="50" cy="43" rx="14" ry="16" fill="#ebd6c3" stroke="#09090b" strokeWidth="2" />
          <line x1="39" y1="33" x2="61" y2="33" stroke="#7dd3fc" strokeWidth="4" />
          <circle cx="43" cy="41" r="3" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <circle cx="57" cy="41" r="3" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <circle cx="43" cy="41" r="1" fill="#09090b" />
          <circle cx="57" cy="41" r="1" fill="#09090b" />
        </svg>
      );
    }

    case 'finn_mertens': {
      const shirt = color === 'w' ? '#0ea5e9' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061926" />
          <line x1="78" y1="16" x2="78" y2="88" stroke="#facc15" strokeWidth="3.5" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill={shirt} stroke="#09090b" strokeWidth="2" />
          <circle cx="36" cy="24" r="6" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="64" cy="24" r="6" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <rect x="33" y="24" width="34" height="34" rx="12" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="43" rx="12" ry="10" fill="#f5d4bc" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="45" cy="42" r="2" fill="#09090b" />
          <circle cx="55" cy="42" r="2" fill="#09090b" />
        </svg>
      );
    }

    case 'samurai_jack': {
      const robe = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18080a" />
          <line x1="78" y1="14" x2="78" y2="90" stroke="#e2e8f0" strokeWidth="3.2" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={robe} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#f0cdb3" stroke="#09090b" strokeWidth="2" />
          <rect x="46" y="12" width="8" height="14" rx="2" fill="#09090b" />
          <path d="M35 36 Q50 22 65 36 Z" fill="#09090b" />
          <line x1="39" y1="40" x2="47" y2="42" stroke="#09090b" strokeWidth="2.4" />
          <line x1="61" y1="40" x2="53" y2="42" stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'chucky': {
      const overall = color === 'w' ? '#2563eb' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#190808" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill={overall} stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="64" width="32" height="8" fill="#ef4444" />
          <circle cx="50" cy="42" r="16" fill="#f5d5c1" stroke="#09090b" strokeWidth="2" />
          <path d="M30 38 Q36 14 50 16 Q64 14 70 38 Q56 26 50 28 Q44 26 30 38 Z" fill="#ea580c" />
          <line x1="40" y1="45" x2="46" y2="52" stroke="#dc2626" strokeWidth="2" />
          <circle cx="43" cy="40" r="2.6" fill="#0284c7" />
          <circle cx="57" cy="40" r="2.6" fill="#0284c7" />
        </svg>
      );
    }

    case 'athena_myth': {
      const armor = color === 'w' ? '#eab308' : '#a16207';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#191306" />
          <circle cx="22" cy="70" r="12" fill={armor} stroke="#fef08a" strokeWidth="2" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill="#f8fafc" stroke={armor} strokeWidth="2" />
          <circle cx="50" cy="42" r="15" fill="#f4d3bc" stroke="#09090b" strokeWidth="2" />
          <path d="M44 10 L56 10 L54 24 L46 24 Z" fill="#dc2626" />
          <path d="M33 36 Q50 18 67 36 Z" fill={armor} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="42" r="2.3" fill="#0284c7" />
          <circle cx="57" cy="42" r="2.3" fill="#0284c7" />
        </svg>
      );
    }

    case 'fenrir_myth': {
      const fur = color === 'w' ? '#64748b' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071624" />
          <polygon points="30,34 22,12 42,24" fill={fur} stroke="#09090b" strokeWidth="2" />
          <polygon points="70,34 78,12 58,24" fill={fur} stroke="#09090b" strokeWidth="2" />
          <path d="M22 98 L30 56 L70 56 L78 98 Z" fill={fur} stroke="#38bdf8" strokeWidth="1.8" />
          <polygon points="32,32 50,24 68,32 62,62 50,68 38,62" fill={fur} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="42" r="3" fill="#38bdf8" />
          <circle cx="58" cy="42" r="3" fill="#38bdf8" />
          <polygon points="44,56 47,63 50,56 53,63 56,56" fill="#f8fafc" />
        </svg>
      );
    }

    case 'amaterasu_myth': {
      const coat = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b0e04" />
          <circle cx="50" cy="46" r="26" fill="none" stroke="#f97316" strokeWidth="4" />
          <path d="M22 98 L32 58 L68 58 L78 98 Z" fill={coat} stroke="#dc2626" strokeWidth="2" />
          <polygon points="34,36 28,16 44,26" fill={coat} stroke="#09090b" strokeWidth="1.8" />
          <polygon points="66,36 72,16 56,26" fill={coat} stroke="#09090b" strokeWidth="1.8" />
          <polygon points="34,32 50,24 66,32 60,56 50,62 40,56" fill={coat} stroke="#09090b" strokeWidth="2" />
          <path d="M36 42 L44 38 M64 42 L56 38" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="43" cy="42" r="2.2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'chrono_empress': {
      const gown = color === 'w' ? '#7c3aed' : '#312e81';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c051a" />
          <circle cx="50" cy="46" r="34" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={gown} stroke="#e9d5ff" strokeWidth="1.8" />
          <polygon points="36,30 42,14 50,24 58,14 64,30" fill="#facc15" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="50" cy="42" r="14" fill="#f2d6c7" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="42" r="2.6" fill="#c084fc" />
          <circle cx="57" cy="42" r="2.6" fill="#c084fc" />
        </svg>
      );
    }

    case 'tempest_dragon': {
      const scale = color === 'w' ? '#10b981' : '#065f46';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051b14" />
          <polygon points="10,64 28,28 36,56" fill="#34d399" opacity="0.6" />
          <polygon points="90,64 72,28 64,56" fill="#34d399" opacity="0.6" />
          <path d="M24 98 L32 58 L68 58 L76 98 Z" fill={scale} stroke="#fde047" strokeWidth="2" />
          <polygon points="34,30 22,10 42,22" fill="#facc15" />
          <polygon points="66,30 78,10 58,22" fill="#facc15" />
          <polygon points="34,30 50,22 66,30 62,56 50,64 38,56" fill={scale} stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="41" r="2.8" fill="#fef08a" />
          <circle cx="57" cy="41" r="2.8" fill="#fef08a" />
        </svg>
      );
    }

    case 'frost_valkyrie': {
      const plate = color === 'w' ? '#38bdf8' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051726" />
          <path d="M26 32 L10 14 L34 24" fill="#e0f2fe" />
          <path d="M74 32 L90 14 L66 24" fill="#e0f2fe" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={plate} stroke="#e0f2fe" strokeWidth="2" />
          <circle cx="50" cy="42" r="14" fill="#f5dcd0" stroke="#09090b" strokeWidth="2" />
          <path d="M34 36 Q50 18 66 36 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="42" r="2.5" fill="#0ea5e9" />
          <circle cx="57" cy="42" r="2.5" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'tidal_leviathan': {
      const scale = color === 'w' ? '#06b6d4' : '#155e75';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041921" />
          <path d="M20 98 L28 56 L72 56 L80 98 Z" fill={scale} stroke="#67e8f9" strokeWidth="2" />
          <polygon points="44,24 50,8 56,24" fill="#22d3ee" />
          <polygon points="32,36 16,28 30,48" fill="#67e8f9" />
          <polygon points="68,36 84,28 70,48" fill="#67e8f9" />
          <ellipse cx="50" cy="44" rx="18" ry="18" fill={scale} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="41" r="3" fill="#fef08a" />
          <circle cx="58" cy="41" r="3" fill="#fef08a" />
        </svg>
      );
    }

    case 'rick_hologram': {
      const holo = color === 'w' ? '#22d3ee' : '#0891b2';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041923" />
          <path d="M10 22 H90 M10 42 H90 M10 62 H90 M10 82 H90" stroke={holo} strokeWidth="1" opacity="0.28" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill="none" stroke={holo} strokeWidth="2.4" strokeDasharray="4 2" />
          <polygon points="32,44 20,24 38,30 46,10 56,28 72,14 68,34 84,36 72,50 34,50" fill="none" stroke={holo} strokeWidth="2.2" />
          <ellipse cx="50" cy="48" rx="14" ry="16" fill="#0e7490" fillOpacity="0.35" stroke={holo} strokeWidth="2" />
          <path d="M40 43 L60 43" stroke="#67e8f9" strokeWidth="2.5" />
          <circle cx="44" cy="48" r="2.3" fill="#a5f3fc" />
          <circle cx="56" cy="48" r="2.3" fill="#a5f3fc" />
        </svg>
      );
    }

    case 'omega_drone': {
      const shell = color === 'w' ? '#4ade80' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06140c" />
          <circle cx="50" cy="50" r="30" fill="none" stroke={shell} strokeWidth="2" strokeDasharray="8 5" />
          <polygon points="22,64 10,48 24,36" fill={shell} />
          <polygon points="78,64 90,48 76,36" fill={shell} />
          <circle cx="50" cy="50" r="20" fill="#1e293b" stroke={shell} strokeWidth="2.5" />
          <circle cx="50" cy="50" r="8" fill="#22c55e" />
          <circle cx="50" cy="50" r="3.5" fill="#ecfdf5" />
        </svg>
      );
    }

    case 'rick_prime': {
      const armor = color === 'w' ? '#334155' : '#09090b';
      const hair = color === 'w' ? '#67e8f9' : '#06b6d4';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05160e" />
          <circle cx="80" cy="24" r="14" fill="#22c55e" opacity="0.35" />
          <circle cx="80" cy="24" r="9" fill="none" stroke="#4ade80" strokeWidth="2.2" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={armor} stroke="#22c55e" strokeWidth="2.2" />
          <path d="M40 60 L50 86 L60 60" fill="#0f172a" stroke="#4ade80" strokeWidth="1.6" />
          <polygon
            points="26,42 12,24 32,28 36,8 50,24 66,8 68,28 88,24 74,42 64,52 36,52"
            fill={hair}
            stroke="#09090b"
            strokeWidth="2.2"
          />
          <ellipse cx="50" cy="48" rx="15" ry="17" fill="#e2d9d0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M38 38 Q50 42 62 38" stroke={hair} strokeWidth="4" fill="none" />
          <path d="M40 46 H47 M53 46 H60" stroke="#09090b" strokeWidth="2" />
          <circle cx="43.5" cy="46" r="2" fill="#22c55e" />
          <circle cx="56.5" cy="46" r="2" fill="#22c55e" />
          <path d="M58 51 L62 58" stroke="#dc2626" strokeWidth="1.8" />
          <path d="M44 58 Q52 60 58 55" stroke="#09090b" strokeWidth="2" fill="none" />
        </svg>
      );
    }

    case 'evil_morty': {
      const shirt = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171204" />
          <circle cx="50" cy="46" r="34" fill="none" stroke="#eab308" strokeWidth="2" opacity="0.45" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill={shirt} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="44" r="19" fill="#78350f" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="48" r="15" fill="#f3d4b8" stroke="#09090b" strokeWidth="2" />
          <line x1="36" y1="43" x2="64" y2="43" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="57" cy="45" r="5" fill="#09090b" stroke="#facc15" strokeWidth="1.4" />
          <circle cx="43" cy="45" r="2.2" fill="#09090b" />
          <path d="M45 55 L55 54" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'bill_cipher': {
      const gold = color === 'w' ? '#facc15' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#150f03" />
          <rect x="42" y="8" width="16" height="16" fill="#09090b" stroke="#f8fafc" strokeWidth="1.2" />
          <rect x="36" y="22" width="28" height="4" fill="#09090b" />
          <polygon points="50,26 16,84 84,84" fill={gold} stroke="#09090b" strokeWidth="2.6" />
          <path d="M28 66 H72 M22 76 H78" stroke="#ca8a04" strokeWidth="1.6" />
          <ellipse cx="50" cy="54" rx="12" ry="7" fill="#fef9c3" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="54" rx="2.6" ry="6.2" fill="#09090b" />
          <polygon points="40,86 50,92 40,97" fill="#09090b" />
          <polygon points="60,86 50,92 60,97" fill="#09090b" />
        </svg>
      );
    }

    case 'ford_pines': {
      const coat = color === 'w' ? '#92400e' : '#451a03';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061421" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={coat} stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="42" y="60" width="16" height="38" fill="#991b1b" />
          <path d="M32 42 Q50 22 68 42 L66 28 Q50 18 34 28 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
          <rect x="36" y="34" width="28" height="28" rx="8" fill="#ecc7aa" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="42" width="10" height="7" fill="none" stroke="#09090b" strokeWidth="2.2" />
          <rect x="52" y="42" width="10" height="7" fill="none" stroke="#09090b" strokeWidth="2.2" />
          <line x1="48" y1="45" x2="52" y2="45" stroke="#09090b" strokeWidth="2" />
          <polygon points="82,22 90,30 82,38 74,30" fill="#22d3ee" stroke="#e0f2fe" strokeWidth="1.4" />
        </svg>
      );
    }

    case 'ultron': {
      const metal = color === 'w' ? '#cbd5e1' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180607" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={metal} stroke="#ef4444" strokeWidth="2.2" />
          <polygon points="50,62 56,74 50,86 44,74" fill="#facc15" stroke="#ef4444" strokeWidth="1.4" />
          <path d="M30 56 L22 24 L38 30 L50 16 L62 30 L78 24 L70 56 Z" fill={metal} stroke="#09090b" strokeWidth="2.4" />
          <polygon points="36,38 46,42 36,44" fill="#ef4444" />
          <polygon points="64,38 54,42 64,44" fill="#ef4444" />
          <path d="M40 50 H60" stroke="#ef4444" strokeWidth="3" />
        </svg>
      );
    }

    case 'kang_conqueror': {
      const suit = color === 'w' ? '#7c3aed' : '#4c1d95';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a061c" />
          <path d="M18 98 L28 56 L72 56 L82 98 Z" fill={suit} stroke="#22c55e" strokeWidth="2.2" />
          <path d="M32 30 L68 30 L64 58 Q50 66 36 58 Z" fill="#15803d" stroke="#09090b" strokeWidth="2.2" />
          <rect x="34" y="34" width="32" height="22" rx="5" fill="#2563eb" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="42" y1="36" x2="42" y2="54" stroke="#09090b" strokeWidth="1.8" />
          <line x1="58" y1="36" x2="58" y2="54" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="44" r="2.2" fill="#e0f2fe" />
          <circle cx="57" cy="44" r="2.2" fill="#e0f2fe" />
        </svg>
      );
    }

    case 'lex_luthor': {
      const suit = color === 'w' ? '#22c55e' : '#166534';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06140d" />
          <path d="M16 98 L26 52 L74 52 L84 98 Z" fill={suit} stroke="#a855f7" strokeWidth="2.4" />
          <circle cx="50" cy="74" r="8" fill="#4ade80" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="14" ry="17" fill="#eecab1" stroke="#09090b" strokeWidth="2.2" />
          <path d="M39 38 L47 41 M61 38 L53 41" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="43" cy="43" r="2.2" fill="#22c55e" />
          <circle cx="57" cy="43" r="2.2" fill="#22c55e" />
        </svg>
      );
    }

    case 'omni_man': {
      const cape = color === 'w' ? '#f8fafc' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#190809" />
          <path d="M18 98 L28 56 L72 56 L82 98 Z" fill={cape} stroke="#dc2626" strokeWidth="2.4" />
          <circle cx="50" cy="76" r="10" fill="none" stroke="#dc2626" strokeWidth="3.5" />
          <path d="M34 38 Q50 22 66 38 L64 26 Q50 18 36 26 Z" fill="#09090b" />
          <rect x="33" y="34" width="6" height="8" fill="#cbd5e1" />
          <rect x="61" y="34" width="6" height="8" fill="#cbd5e1" />
          <rect x="36" y="34" width="28" height="26" rx="6" fill="#ecc3a5" stroke="#09090b" strokeWidth="2.2" />
          <rect x="42" y="49" width="16" height="4" fill="#1e293b" />
          <circle cx="43" cy="43" r="2.3" fill="#09090b" />
          <circle cx="57" cy="43" r="2.3" fill="#09090b" />
        </svg>
      );
    }

    case 'homelander': {
      const suit = color === 'w' ? '#2563eb' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140919" />
          <path d="M18 98 L28 56 L72 56 L82 98 Z" fill={suit} stroke="#ef4444" strokeWidth="2.4" />
          <polygon points="24,58 38,52 34,68" fill="#facc15" />
          <polygon points="76,58 62,52 66,68" fill="#facc15" />
          <path d="M34 38 Q50 20 66 38 L62 24 Q50 18 36 24 Z" fill="#fde047" stroke="#09090b" strokeWidth="1.8" />
          <rect x="36" y="34" width="28" height="26" rx="7" fill="#f5d3b8" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="44" r="3" fill="#ef4444" />
          <circle cx="57" cy="44" r="3" fill="#ef4444" />
          <line x1="43" y1="44" x2="10" y2="30" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
          <line x1="57" y1="44" x2="90" y2="30" stroke="#ef4444" strokeWidth="2" opacity="0.65" />
        </svg>
      );
    }

    case 'aizen_sosuke': {
      const robe = color === 'w' ? '#f8fafc' : '#312e81';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#11071f" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={robe} stroke="#a855f7" strokeWidth="2.2" />
          <circle cx="50" cy="76" r="7" fill="#c084fc" stroke="#f8fafc" strokeWidth="1.8" />
          <path d="M32 42 L36 20 L66 20 L68 42 Z" fill="#451a03" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="44" rx="14" ry="16" fill="#f3d6c0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M52 30 Q48 40 44 46" stroke="#451a03" strokeWidth="2.5" fill="none" />
          <circle cx="43" cy="44" r="2.2" fill="#a855f7" />
          <circle cx="57" cy="44" r="2.2" fill="#a855f7" />
        </svg>
      );
    }

    case 'yhwach': {
      const cloak = color === 'w' ? '#f8fafc' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#19050b" />
          <path d="M16 98 L28 56 L72 56 L84 98 Z" fill={cloak} stroke="#e11d48" strokeWidth="2.4" />
          <path d="M28 52 L34 22 L66 22 L72 52 Z" fill="#09090b" />
          <ellipse cx="50" cy="44" rx="14" ry="16" fill="#e8c8b4" stroke="#09090b" strokeWidth="2.2" />
          <path d="M38 52 Q50 48 62 52 Q56 60 44 60 Z" fill="#09090b" />
          <circle cx="42" cy="42" r="2.4" fill="#e11d48" />
          <circle cx="58" cy="42" r="2.4" fill="#e11d48" />
          <circle cx="50" cy="36" r="2.4" fill="#e11d48" />
        </svg>
      );
    }

    case 'rimuru_tempest': {
      const coat = color === 'w' ? '#0f172a' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061726" />
          <path d="M24 58 L20 96 L80 96 L76 58 Z" fill={coat} stroke="#38bdf8" strokeWidth="2" />
          <path d="M28 56 L30 22 L70 22 L72 56 Z" fill="#7dd3fc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="44" rx="14" ry="15" fill="#f7decb" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.6" fill="#facc15" />
          <circle cx="57" cy="44" r="2.6" fill="#facc15" />
          <circle cx="80" cy="78" r="10" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'broly_dbs': {
      const hair = color === 'w' ? '#22c55e' : '#16a34a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061909" />
          <path d="M16 98 L24 56 L76 56 L84 98 Z" fill="#7e22ce" stroke="#22c55e" strokeWidth="2.2" />
          <polygon
            points="22,46 10,24 30,28 38,6 50,24 62,6 70,28 90,24 78,46"
            fill={hair}
            stroke="#09090b"
            strokeWidth="2.2"
          />
          <rect x="35" y="34" width="30" height="26" rx="6" fill="#deb896" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="44" r="2.8" fill="#ecfdf5" />
          <circle cx="57" cy="44" r="2.8" fill="#ecfdf5" />
          <line x1="39" y1="50" x2="47" y2="57" stroke="#dc2626" strokeWidth="2" />
        </svg>
      );
    }

    case 'shanks_op': {
      const coat = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180506" />
          <path d="M16 98 L26 58 L74 58 L84 98 Z" fill={coat} stroke="#dc2626" strokeWidth="2" />
          <path d="M30 42 Q50 18 70 42 L66 24 Q50 14 34 24 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="45" rx="14" ry="15" fill="#ecc8ad" stroke="#09090b" strokeWidth="2" />
          <path d="M39 39 L42 48 M42 39 L45 48" stroke="#991b1b" strokeWidth="1.8" />
          <circle cx="43" cy="44" r="2.2" fill="#09090b" />
          <circle cx="57" cy="44" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'mob_psycho': {
      const aura = color === 'w' ? '#818cf8' : '#4f46e5';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09091f" />
          <circle cx="50" cy="48" r="34" fill="none" stroke={aura} strokeWidth="2.4" strokeDasharray="6 4" />
          <path d="M22 98 L30 62 L70 62 L78 98 Z" fill="#09090b" stroke={aura} strokeWidth="2" />
          <path d="M32 42 Q50 22 68 42 Z" fill="#09090b" />
          <ellipse cx="50" cy="48" rx="14" ry="15" fill="#f2d5be" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="47" r="3" fill="#e0e7ff" />
          <circle cx="57" cy="47" r="3" fill="#e0e7ff" />
        </svg>
      );
    }

    case 'kaneki_ken': {
      const coat = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180509" />
          <path d="M12 88 Q26 64 16 40" stroke="#e11d48" strokeWidth="4" fill="none" />
          <path d="M88 88 Q74 64 84 40" stroke="#e11d48" strokeWidth="4" fill="none" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={coat} stroke="#e11d48" strokeWidth="2" />
          <path d="M30 42 L34 20 L66 20 L70 42 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="46" rx="14" ry="15" fill="#ecccb7" stroke="#09090b" strokeWidth="2" />
          <path d="M36 47 H64 V60 Q50 66 36 60 Z" fill="#09090b" />
          <line x1="42" y1="54" x2="58" y2="54" stroke="#f8fafc" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="43" cy="43" r="3" fill="#09090b" />
          <circle cx="43" cy="43" r="1.5" fill="#e11d48" />
          <rect x="52" y="38" width="10" height="8" fill="#09090b" />
        </svg>
      );
    }

    case 'glados_portal': {
      const body = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d131a" />
          <rect x="44" y="4" width="12" height="24" fill="#334155" />
          <path d="M30 28 H70 L64 68 L36 68 Z" fill={body} stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="50" cy="76" rx="14" ry="12" fill="#1e293b" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="76" r="5" fill="#f59e0b" />
          <circle cx="50" cy="76" r="2" fill="#fef08a" />
          <path d="M26 36 L14 60 M74 36 L86 60" stroke="#38bdf8" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'shadow_hedgehog': {
      const quill = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160507" />
          <polygon points="18,46 8,24 34,26 50,8 66,26 92,24 82,46" fill={quill} stroke="#dc2626" strokeWidth="2.4" />
          <circle cx="50" cy="48" r="16" fill={quill} stroke="#dc2626" strokeWidth="1.8" />
          <ellipse cx="50" cy="54" rx="12" ry="8" fill="#ebd0b5" />
          <circle cx="43" cy="45" r="3" fill="#dc2626" />
          <circle cx="57" cy="45" r="3" fill="#dc2626" />
          <path d="M36 74 H64" stroke="#facc15" strokeWidth="4" />
        </svg>
      );
    }

    case 'dragonborn': {
      const helm = color === 'w' ? '#94a3b8' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171108" />
          <path d="M26 30 Q10 18 14 42" fill="none" stroke="#e2e8f0" strokeWidth="5" />
          <path d="M74 30 Q90 18 86 42" fill="none" stroke="#e2e8f0" strokeWidth="5" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
          <path d="M34 32 H66 L64 58 H36 Z" fill={helm} stroke="#09090b" strokeWidth="2.2" />
          <rect x="46" y="34" width="8" height="22" fill="#09090b" />
          <circle cx="43" cy="43" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="43" r="2.2" fill="#38bdf8" />
        </svg>
      );
    }

    case 'hk_collector': {
      const shade = color === 'w' ? '#312e81' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12061c" />
          <path d="M24 98 L30 50 L70 50 L76 98 Z" fill={shade} stroke="#a855f7" strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="14" ry="18" fill={shade} stroke="#a855f7" strokeWidth="2" />
          <circle cx="43" cy="36" r="2.8" fill="#f8fafc" />
          <circle cx="57" cy="36" r="2.8" fill="#f8fafc" />
          <path d="M38 46 Q50 56 62 46 Z" fill="#f8fafc" />
          <rect x="74" y="54" width="16" height="24" rx="4" fill="#c084fc" fillOpacity="0.4" stroke="#f8fafc" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'hk_pale_king': {
      const cloak = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d1117" />
          <path d="M20 98 L32 52 L68 52 L80 98 Z" fill={cloak} stroke="#38bdf8" strokeWidth="2" />
          <polygon
            points="34,48 24,18 36,28 42,10 50,24 58,10 64,28 76,18 66,48"
            fill="#f8fafc"
            stroke="#09090b"
            strokeWidth="2.2"
          />
          <ellipse cx="44" cy="40" rx="2.6" ry="3.8" fill="#09090b" />
          <ellipse cx="56" cy="40" rx="2.6" ry="3.8" fill="#09090b" />
        </svg>
      );
    }

    case 'v1_ultrakill': {
      const hull = color === 'w' ? '#38bdf8' : '#1d4ed8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071221" />
          <polygon points="22,60 6,34 32,48" fill="#facc15" />
          <polygon points="78,60 94,34 68,48" fill="#facc15" />
          <path d="M22 98 L30 58 L70 58 L78 98 Z" fill={hull} stroke="#facc15" strokeWidth="2" />
          <polygon points="36,30 64,30 60,56 40,56" fill={hull} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="50" cy="43" r="8" fill="#09090b" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="50" cy="43" r="4.5" fill="#facc15" />
        </svg>
      );
    }

    case 'dr_strange': {
      const cloak = color === 'w' ? '#dc2626' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170a04" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M16 98 L24 44 L36 58 L64 58 L76 44 L84 98 Z" fill={cloak} stroke="#facc15" strokeWidth="1.8" />
          <circle cx="50" cy="74" r="6" fill="#22c55e" stroke="#facc15" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="13" ry="15" fill="#ecc8ae" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 Q50 22 64 36 Z" fill="#09090b" />
          <circle cx="44" cy="42" r="2" fill="#09090b" />
          <circle cx="56" cy="42" r="2" fill="#09090b" />
        </svg>
      );
    }

    case 'vecna_st': {
      const skin = color === 'w' ? '#b91c1c' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140406" />
          <path d="M20 98 L30 56 L70 56 L80 98 Z" fill={skin} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="50" cy="42" rx="15" ry="17" fill={skin} stroke="#09090b" strokeWidth="2.2" />
          <path d="M38 30 Q44 46 38 58 M62 30 Q56 46 62 58" stroke="#1e293b" strokeWidth="2.2" fill="none" />
          <circle cx="43" cy="40" r="2.6" fill="#fef2f2" />
          <circle cx="57" cy="40" r="2.6" fill="#fef2f2" />
        </svg>
      );
    }

    case 'matrix_smith': {
      const suit = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#031407" />
          <path d="M16 14 V38 M32 10 V32 M72 12 V36 M86 16 V42" stroke="#22c55e" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={suit} stroke="#22c55e" strokeWidth="1.8" />
          <path d="M44 60 L50 86 L56 60" fill="#09090b" stroke="#f8fafc" strokeWidth="1.6" />
          <ellipse cx="50" cy="44" rx="14" ry="16" fill="#ebd0b8" stroke="#09090b" strokeWidth="2" />
          <path d="M36 34 Q50 22 64 34 Z" fill="#1e293b" />
          <rect x="37" y="40" width="11" height="6" fill="#09090b" stroke="#4ade80" strokeWidth="1.2" />
          <rect x="52" y="40" width="11" height="6" fill="#09090b" stroke="#4ade80" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'omega_sentinel': {
      const plate = color === 'w' ? '#e2e8f0' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05170f" />
          <circle cx="50" cy="46" r="34" fill="none" stroke="#4ade80" strokeWidth="2.4" />
          <path d="M20 98 L30 56 L70 56 L80 98 Z" fill={plate} stroke="#4ade80" strokeWidth="2.2" />
          <path d="M34 52 L38 22 L50 14 L62 22 L66 52 Z" fill={plate} stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="34" width="24" height="6" rx="2" fill="#22c55e" />
          <path d="M44 74 A7 7 0 1 1 56 74 M42 80 H46 M54 80 H58" stroke="#22c55e" strokeWidth="2.4" fill="none" />
        </svg>
      );
    }

    case 'david_martinez': {
      const jacket = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181205" />
          <path d="M14 98 L24 54 L34 46 L66 46 L76 54 L86 98 Z" fill={jacket} stroke="#09090b" strokeWidth="2.2" />
          <path d="M42 64 V96" stroke="#22d3ee" strokeWidth="4" strokeDasharray="5 3" />
          <path d="M36 48 L38 28 Q50 22 62 28 L64 48 Q50 58 36 48 Z" fill="#eab696" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 L34 16 L46 20 L54 12 L64 20 L70 34 Q54 24 32 34 Z" fill="#18181b" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="39" r="2.2" fill="#22d3ee" />
          <circle cx="56" cy="39" r="2.2" fill="#22d3ee" />
        </svg>
      );
    }

    case 'lucy_netrunner': {
      const suit = color === 'w' ? '#f8fafc' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0b26" />
          <path d="M10 80 Q50 60 90 36" fill="none" stroke="#f43f5e" strokeWidth="2.2" />
          <path d="M22 98 L32 58 L68 58 L78 98 Z" fill={suit} stroke="#e879f9" strokeWidth="2" />
          <path d="M30 48 Q30 16 50 16 Q70 16 70 48 L64 58 L36 58 Z" fill="#e0e7ff" stroke="#c084fc" strokeWidth="2" />
          <path d="M38 40 Q50 32 62 40 L60 54 Q50 60 40 54 Z" fill="#fde2d8" stroke="#09090b" strokeWidth="1.6" />
          <rect x="39" y="40" width="22" height="6" rx="2" fill="#e879f9" opacity="0.85" />
        </svg>
      );
    }

    case 'ciri_zireael': {
      const hair = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081a24" />
          <circle cx="50" cy="46" r="34" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M28 54 Q28 16 50 16 Q72 16 72 54 L66 64 L34 64 Z" fill={hair} stroke="#09090b" strokeWidth="2" />
          <path d="M38 34 L40 56 Q50 63 60 56 L62 34 Z" fill="#f3d4c2" stroke="#09090b" strokeWidth="1.8" />
          <path d="M40 44 L45 52" stroke="#dc2626" strokeWidth="2" />
          <circle cx="44" cy="40" r="2.2" fill="#22c55e" />
          <circle cx="56" cy="40" r="2.2" fill="#22c55e" />
        </svg>
      );
    }

    case 'raiden_mgr': {
      const plate = color === 'w' ? '#e2e8f0' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07121c" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={plate} stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M28 36 L34 14 L46 22 L54 12 L66 20 L74 36 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L64 36 L60 60 L40 60 Z" fill="#1e293b" stroke="#09090b" strokeWidth="2" />
          <path d="M38 40 L52 44 L38 48 Z" fill="#09090b" />
          <circle cx="56" cy="44" r="3" fill="#e11d48" />
          <path d="M42 54 H58" stroke="#38bdf8" strokeWidth="2" />
        </svg>
      );
    }

    case 'asura_wrath': {
      const skin = color === 'w' ? '#d97706' : '#7c2d12';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0a04" />
          <path d="M14 98 L24 56 L76 56 L86 98 Z" fill={skin} stroke="#f97316" strokeWidth="2.2" />
          <path d="M32 62 L50 86 L68 62" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <path d="M28 38 L34 14 L46 22 L50 10 L56 22 L66 14 L72 38 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M37 36 L63 36 L60 58 L40 58 Z" fill={skin} stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.6" fill="#f8fafc" />
          <circle cx="56" cy="44" r="2.6" fill="#f8fafc" />
        </svg>
      );
    }

    case 'hk_grimm_nightmare': {
      const cloak = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f0408" />
          <path d="M18 98 L28 54 L50 70 L72 54 L82 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2.4" />
          <path d="M32 54 L26 12 L42 32 L58 32 L74 12 L68 54 Q50 64 32 54 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.4" />
          <path d="M40 42 L46 47 L40 50 Z" fill="#dc2626" />
          <path d="M60 42 L54 47 L60 50 Z" fill="#dc2626" />
        </svg>
      );
    }

    case 'hk_grey_prince': {
      const cloak = color === 'w' ? '#94a3b8' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f172a" />
          <path d="M16 98 L26 54 L74 54 L84 98 Z" fill={cloak} stroke="#cbd5e1" strokeWidth="2.2" />
          <path d="M30 56 L26 16 Q38 14 42 30 H58 Q62 14 74 16 L70 56 Q50 66 30 56 Z" fill="#f1f5f9" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="42" r="4" fill="#09090b" />
          <circle cx="58" cy="42" r="4" fill="#09090b" />
          <path d="M44 52 H56" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'hk_sisters_battle': {
      const shell = color === 'w' ? '#38bdf8' : '#0c4a6e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041521" />
          <path d="M12 96 L22 44 L34 52 L28 96 Z" fill={shell} stroke="#09090b" strokeWidth="2" />
          <path d="M72 96 L66 52 L78 44 L88 96 Z" fill={shell} stroke="#09090b" strokeWidth="2" />
          <path d="M30 98 L38 56 L62 56 L70 98 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <path d="M38 52 L30 16 L46 32 H54 L70 16 L62 52 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="44" cy="42" r="2.6" fill="#09090b" />
          <circle cx="56" cy="42" r="2.6" fill="#09090b" />
        </svg>
      );
    }

    case 'yoruichi_bleach': {
      const outfit = color === 'w' ? '#f97316' : '#7c3aed';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140724" />
          <path d="M22 98 L30 58 L70 58 L78 98 Z" fill={outfit} stroke="#09090b" strokeWidth="2.2" />
          <path d="M30 48 Q30 16 50 16 Q70 16 70 48 L78 66 L22 66 Z" fill="#7e22ce" stroke="#09090b" strokeWidth="2" />
          <path d="M37 34 L63 34 L60 56 Q50 62 40 56 Z" fill="#9a5c38" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="44" cy="43" r="2.4" fill="#facc15" />
          <circle cx="56" cy="43" r="2.4" fill="#facc15" />
        </svg>
      );
    }

    case 'escanor_sds': {
      const armor = color === 'w' ? '#f59e0b' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1f1103" />
          <circle cx="50" cy="30" r="24" fill="#fbbf24" opacity="0.35" />
          <path d="M12 98 L24 54 L76 54 L88 98 Z" fill={armor} stroke="#fde047" strokeWidth="2.2" />
          <path d="M36 32 Q50 14 64 32 L62 56 Q50 64 38 56 Z" fill="#f1c5a6" stroke="#09090b" strokeWidth="2" />
          <path d="M34 32 L40 16 L50 22 L60 16 L66 32 Z" fill="#d97706" stroke="#09090b" strokeWidth="1.8" />
          <path d="M38 48 Q46 44 50 48 Q54 44 62 48" stroke="#92400e" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="44" cy="38" r="2.2" fill="#09090b" />
          <circle cx="56" cy="38" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'cell_perfect': {
      const shell = color === 'w' ? '#22c55e' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051a0d" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={shell} stroke="#09090b" strokeWidth="2.2" />
          <path d="M26 40 L18 10 L40 24 H60 L82 10 L74 40 Z" fill="#09090b" stroke={shell} strokeWidth="2" />
          <path d="M38 30 L62 30 L58 58 L42 58 Z" fill="#f8fafc" stroke="#7e22ce" strokeWidth="2.2" />
          <circle cx="50" cy="24" r="3.5" fill="#22c55e" />
          <circle cx="45" cy="40" r="2" fill="#ec4899" />
          <circle cx="55" cy="40" r="2" fill="#ec4899" />
        </svg>
      );
    }

    case 'frieza_black': {
      const skin = color === 'w' ? '#334155' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12051c" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill={skin} stroke="#a855f7" strokeWidth="2.2" />
          <circle cx="50" cy="76" r="9" fill="#9333ea" stroke="#f8fafc" strokeWidth="1.8" />
          <path d="M34 52 Q34 16 50 16 Q66 16 66 52 L60 60 H40 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="28" rx="12" ry="7" fill="#7e22ce" />
          <circle cx="44" cy="42" r="2.4" fill="#ef4444" />
          <circle cx="56" cy="42" r="2.4" fill="#ef4444" />
        </svg>
      );
    }

    case 'sasuke_rinnegan': {
      const cloak = color === 'w' ? '#475569' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#110921" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={cloak} stroke="#7c3aed" strokeWidth="2" />
          <path d="M36 32 L64 32 L60 58 Q50 64 40 58 Z" fill="#f3d4c2" stroke="#09090b" strokeWidth="2" />
          <path d="M26 38 L32 14 L46 22 L52 10 L62 20 L74 36 Q52 24 26 38 Z" fill="#09090b" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="42" r="3.2" fill="#ef4444" />
          <circle cx="57" cy="42" r="3.5" fill="#c084fc" stroke="#09090b" strokeWidth="1" />
        </svg>
      );
    }

    case 'alucard_hellsing': {
      const coat = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0407" />
          <path d="M16 98 L28 54 L72 54 L84 98 Z" fill={coat} stroke="#09090b" strokeWidth="2.4" />
          <path d="M36 34 L64 34 L60 60 L40 60 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M16 32 H84 L74 22 L62 12 H38 L26 22 Z" fill={coat} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="42" r="4.5" fill="#f59e0b" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="57" cy="42" r="4.5" fill="#f59e0b" stroke="#09090b" strokeWidth="1.5" />
          <path d="M42 52 Q50 56 58 52" stroke="#dc2626" strokeWidth="2" fill="none" />
        </svg>
      );
    }

    case 'spike_spiegel': {
      const suit = color === 'w' ? '#3b82f6' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071324" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={suit} stroke="#09090b" strokeWidth="2.2" />
          <path d="M42 60 L50 78 L58 60 Z" fill="#facc15" />
          <path d="M38 36 L62 36 L58 60 H42 Z" fill="#eab696" stroke="#09090b" strokeWidth="2" />
          <path d="M24 38 Q24 12 50 12 Q76 12 76 38 Q62 24 38 24 Z" fill="#064e3b" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2" fill="#09090b" />
          <circle cx="56" cy="44" r="2" fill="#09090b" />
        </svg>
      );
    }

    case 'springtrap_fnaf': {
      const fur = color === 'w' ? '#84cc16' : '#3f6212';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c1405" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={fur} stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 32 L32 10 L44 10 L46 32" fill={fur} stroke="#09090b" strokeWidth="2" />
          <path d="M56 32 L60 16 L70 20 L64 32" fill={fur} stroke="#09090b" strokeWidth="2" />
          <rect x="33" y="28" width="34" height="32" rx="10" fill={fur} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="40" r="4" fill="#09090b" />
          <circle cx="57" cy="40" r="4" fill="#09090b" />
          <circle cx="43" cy="40" r="1.5" fill="#f8fafc" />
          <circle cx="57" cy="40" r="1.5" fill="#f8fafc" />
          <rect x="40" y="50" width="20" height="5" rx="2" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'pyramid_head': {
      const helm = color === 'w' ? '#b91c1c' : '#450a0a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170505" />
          <path d="M20 98 L30 58 L70 58 L80 98 Z" fill="#cbd5e1" stroke="#7f1d1d" strokeWidth="2.2" />
          <path d="M50 8 L82 64 L50 72 L18 64 Z" fill={helm} stroke="#09090b" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="50" y1="8" x2="50" y2="72" stroke="#dc2626" strokeWidth="2" />
        </svg>
      );
    }

    case 'po_dragon': {
      const fur = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1504" />
          <circle cx="50" cy="48" r="36" fill="none" stroke="#facc15" strokeWidth="2.5" />
          <path d="M18 98 Q30 58 50 58 Q70 58 82 98 Z" fill="#09090b" stroke="#facc15" strokeWidth="2" />
          <circle cx="34" cy="24" r="8" fill="#09090b" />
          <circle cx="66" cy="24" r="8" fill="#09090b" />
          <circle cx="50" cy="44" r="20" fill={fur} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="42" cy="42" rx="5" ry="6" fill="#09090b" />
          <ellipse cx="58" cy="42" rx="5" ry="6" fill="#09090b" />
          <circle cx="42" cy="42" r="1.8" fill="#22c55e" />
          <circle cx="58" cy="42" r="1.8" fill="#22c55e" />
          <ellipse cx="50" cy="50" rx="4" ry="2.5" fill="#09090b" />
        </svg>
      );
    }

    case 'sauron_lotr': {
      const armor = color === 'w' ? '#64748b' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0902" />
          <circle cx="50" cy="38" r="28" fill="none" stroke="#facc15" strokeWidth="2.4" />
          <path d="M18 98 L28 56 L72 56 L82 98 Z" fill={armor} stroke="#f97316" strokeWidth="2" />
          <path d="M36 58 L32 24 L42 8 L46 28 H54 L58 8 L68 24 L64 58 Z" fill={armor} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="50" cy="40" rx="8" ry="4" fill="#f97316" />
          <line x1="50" y1="36" x2="50" y2="44" stroke="#09090b" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'optimus_prime': {
      const red = color === 'w' ? '#ef4444' : '#991b1b';
      const blue = color === 'w' ? '#3b82f6' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061224" />
          <path d="M16 98 L24 58 L76 58 L84 98 Z" fill={red} stroke="#cbd5e1" strokeWidth="2" />
          <rect x="34" y="64" width="32" height="16" rx="2" fill="#38bdf8" stroke="#09090b" strokeWidth="1.8" />
          <path d="M34 52 L34 22 L44 16 H56 L66 22 L66 52 Z" fill={blue} stroke="#09090b" strokeWidth="2.2" />
          <rect x="29" y="20" width="5" height="22" fill={blue} />
          <rect x="66" y="20" width="5" height="22" fill={blue} />
          <rect x="39" y="34" width="9" height="4" fill="#38bdf8" />
          <rect x="52" y="34" width="9" height="4" fill="#38bdf8" />
          <path d="M38 44 L50 40 L62 44 L60 54 H40 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'megatron_tf': {
      const steel = color === 'w' ? '#cbd5e1' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12071c" />
          <path d="M16 98 L24 58 L76 58 L84 98 Z" fill={steel} stroke="#a855f7" strokeWidth="2.2" />
          <path d="M44 68 L50 82 L56 68 Z" fill="#9333ea" />
          <path d="M32 52 L34 18 L66 18 L68 52 Z" fill={steel} stroke="#09090b" strokeWidth="2.4" />
          <path d="M40 30 H60 L58 52 H42 Z" fill="#64748b" stroke="#09090b" strokeWidth="1.6" />
          <rect x="41" y="34" width="7" height="4" fill="#ef4444" />
          <rect x="52" y="34" width="7" height="4" fill="#ef4444" />
        </svg>
      );
    }

    case 'shao_kahn': {
      const helm = color === 'w' ? '#94a3b8' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0606" />
          <path d="M14 98 L24 56 L76 56 L86 98 Z" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="2" />
          <path d="M34 54 L28 24 L36 10 L46 24 H54 L64 10 L72 24 L66 54 Z" fill={helm} stroke="#09090b" strokeWidth="2.2" />
          <path d="M40 36 H60 L56 54 H44 Z" fill="#f1f5f9" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="44" cy="40" r="2.4" fill="#ef4444" />
          <circle cx="56" cy="40" r="2.4" fill="#ef4444" />
        </svg>
      );
    }

    case 'steve_herobrine': {
      const shirt = color === 'w' ? '#22d3ee' : '#0e7490';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06141a" />
          <rect x="24" y="58" width="52" height="40" fill={shirt} stroke="#09090b" strokeWidth="2.4" />
          <rect x="32" y="20" width="36" height="36" fill="#d9a07e" stroke="#09090b" strokeWidth="2.4" />
          <rect x="32" y="20" width="36" height="10" fill="#451a03" />
          <rect x="38" y="38" width="8" height="4" fill="#f8fafc" />
          <rect x="54" y="38" width="8" height="4" fill="#f8fafc" />
        </svg>
      );
    }

    case 'zero_megaman': {
      const armor = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0608" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={armor} stroke="#f8fafc" strokeWidth="2" />
          <path d="M32 48 L36 16 L64 16 L68 48 Z" fill={armor} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="50,18 55,30 45,30" fill="#f8fafc" />
          <circle cx="50" cy="26" r="3" fill="#22c55e" />
          <path d="M38 36 H62 L58 56 H42 Z" fill="#f3d4c2" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="45" cy="43" r="2.2" fill="#22c55e" />
          <circle cx="55" cy="43" r="2.2" fill="#22c55e" />
        </svg>
      );
    }

    case 'aetherion_cosmic': {
      const plate = color === 'w' ? '#e0f2fe' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041224" />
          <circle cx="50" cy="46" r="34" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={plate} stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M34 54 L22 22 L42 32 L50 12 L58 32 L78 22 L66 54 Z" fill={plate} stroke="#09090b" strokeWidth="2.2" />
          <path d="M40 38 L50 44 L60 38 L50 50 Z" fill="#38bdf8" />
        </svg>
      );
    }

    case 'abyssal_archon': {
      const shell = color === 'w' ? '#6d28d9' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0317" />
          <circle cx="50" cy="44" r="30" fill="none" stroke="#a855f7" strokeWidth="2.2" />
          <path d="M16 98 L28 56 L72 56 L84 98 Z" fill={shell} stroke="#c084fc" strokeWidth="2.2" />
          <path d="M32 54 L20 14 L42 30 L50 12 L58 30 L80 14 L68 54 Z" fill={shell} stroke="#a855f7" strokeWidth="2" />
          <circle cx="50" cy="42" r="7" fill="#e11d48" stroke="#f8fafc" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'denji_chainsaw': {
      const coat = color === 'w' ? '#f8fafc' : '#18181b';
      const blade = color === 'w' ? '#cbd5e1' : '#64748b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0b07" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill={coat} stroke="#09090b" strokeWidth="2.4" />
          <polygon points="46,66 50,90 54,66" fill="#dc2626" />
          <path d="M30 62 L30 34 Q50 22 70 34 L70 62 Q50 74 30 62 Z" fill="#ea580c" stroke="#09090b" strokeWidth="2.4" />
          {/* Head & Arm Chainsaws */}
          <polygon points="45,36 50,6 55,36" fill={blade} stroke="#09090b" strokeWidth="2" />
          <polygon points="10,48 32,42 32,52" fill={blade} stroke="#09090b" strokeWidth="1.8" />
          <polygon points="90,48 68,42 68,52" fill={blade} stroke="#09090b" strokeWidth="1.8" />
          <polygon points="36,42 46,45 38,49" fill="#facc15" />
          <polygon points="64,42 54,45 62,49" fill="#facc15" />
          <path d="M37 56 L63 56 L58 65 L42 65 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'all_might': {
      const suit = color === 'w' ? '#2563eb' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141824" />
          <path d="M10 98 L24 62 L76 62 L90 98 Z" fill={suit} stroke="#09090b" strokeWidth="2.4" />
          <path d="M36 62 L50 86 L64 62 Z" fill="#dc2626" stroke="#facc15" strokeWidth="1.6" />
          {/* Tall V-Shaped Golden Bangs */}
          <path d="M24 38 L22 10 L42 26 L50 18 L58 26 L78 10 L76 38 Z" fill="#facc15" stroke="#09090b" strokeWidth="2.4" />
          <path d="M34 34 L66 34 L62 64 Q50 70 38 64 Z" fill="#f3c6a5" stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="42" width="10" height="6" rx="1" fill="#09090b" />
          <rect x="52" y="42" width="10" height="6" rx="1" fill="#09090b" />
          <circle cx="43" cy="45" r="1.6" fill="#38bdf8" />
          <circle cx="57" cy="45" r="1.6" fill="#38bdf8" />
          <path d="M40 56 Q50 62 60 56 L58 61 Q50 65 42 61 Z" fill="#ffffff" stroke="#09090b" strokeWidth="1.4" />
        </svg>
      );
    }

    case 'diavolo_kc': {
      const aura = color === 'w' ? '#f43f5e' : '#881337';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18050b" />
          <circle cx="50" cy="48" r="36" fill="none" stroke={aura} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill="#18181b" stroke="#e11d48" strokeWidth="2" />
          <path d="M26 52 Q24 14 50 14 Q76 14 74 52 L66 42 L34 42 Z" fill="#e11d48" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="24" r="3" fill="#09090b" />
          <circle cx="58" cy="26" r="2.5" fill="#09090b" />
          <path d="M35 38 L65 38 L61 65 Q50 72 39 65 Z" fill="#f1c5a8" stroke="#09090b" strokeWidth="2.2" />
          {/* Epitaph Mini Face */}
          <rect x="44" y="29" width="12" height="8" rx="2" fill="#be123c" stroke="#09090b" strokeWidth="1.2" />
          <circle cx="43" cy="49" r="2.6" fill="#22c55e" />
          <circle cx="57" cy="49" r="2.6" fill="#22c55e" />
        </svg>
      );
    }

    case 'naruto_baryon': {
      const cloak = color === 'w' ? '#ea580c' : '#9a3412';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0b04" />
          <path d="M12 98 L26 64 L74 64 L88 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2.4" />
          <path d="M24 38 L22 10 L40 24 L50 16 L60 24 L78 10 L76 38 Z" fill="#f97316" stroke="#09090b" strokeWidth="2.2" />
          <path d="M34 34 L66 34 L63 63 Q50 72 37 63 Z" fill="#f5c9a6" stroke="#09090b" strokeWidth="2.2" />
          <rect x="33" y="31" width="34" height="7" fill="#334155" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="48" r="2.8" fill="#ef4444" />
          <circle cx="57" cy="48" r="2.8" fill="#ef4444" />
          <line x1="35" y1="53" x2="41" y2="54" stroke="#09090b" strokeWidth="1.6" />
          <line x1="65" y1="53" x2="59" y2="54" stroke="#09090b" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'zoro_king_hell': {
      const coat = color === 'w' ? '#166534' : '#052e16';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06160e" />
          <line x1="12" y1="84" x2="88" y2="14" stroke="#4ade80" strokeWidth="3.5" />
          <line x1="16" y1="18" x2="84" y2="86" stroke="#22c55e" strokeWidth="3" />
          <path d="M18 98 L28 65 L72 65 L82 98 Z" fill={coat} stroke="#09090b" strokeWidth="2.4" />
          <path d="M32 36 Q50 18 68 36 L66 64 Q50 72 34 64 Z" fill="#efc2a2" stroke="#09090b" strokeWidth="2.2" />
          <path d="M29 36 Q32 16 50 16 Q68 16 71 36 Z" fill="#15803d" stroke="#09090b" strokeWidth="2.2" />
          <line x1="38" y1="42" x2="44" y2="54" stroke="#7f1d1d" strokeWidth="2" />
          <circle cx="58" cy="48" r="2.5" fill="#09090b" />
          <rect x="24" y="56" width="52" height="5" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.4" />
        </svg>
      );
    }

    case 'meruem_hxh': {
      const shell = color === 'w' ? '#7e22ce' : '#3b0764';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f071a" />
          <path d="M20 98 L30 64 L70 64 L80 98 Z" fill={shell} stroke="#09090b" strokeWidth="2.4" />
          <path d="M30 56 L30 28 Q50 14 70 28 L70 56 Q50 68 30 56 Z" fill="#6ee7b7" stroke="#09090b" strokeWidth="2.4" />
          <path d="M28 36 Q50 12 72 36 L66 20 L34 20 Z" fill="#4c1d95" stroke="#09090b" strokeWidth="2.2" />
          <polygon points="38,44 47,47 39,50" fill="#e11d48" />
          <polygon points="62,44 53,47 61,50" fill="#e11d48" />
          <path d="M44 58 L56 58" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'maliketh_er': {
      const armor = color === 'w' ? '#1f2937' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#13090a" />
          <polygon points="10,78 88,16 93,22 18,84" fill="#09090b" stroke="#ef4444" strokeWidth="2.2" />
          <path d="M18 98 L28 64 L72 64 L82 98 Z" fill={armor} stroke="#eab308" strokeWidth="2.2" />
          <path d="M26 42 L20 14 L42 26 L58 26 L80 14 L74 42 L64 64 L36 64 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M32 34 L68 34 L64 56 L36 56 Z" fill={armor} stroke="#eab308" strokeWidth="1.8" />
          <circle cx="43" cy="45" r="2.8" fill="#ef4444" />
          <circle cx="57" cy="45" r="2.8" fill="#ef4444" />
        </svg>
      );
    }

    case 'joker_p5': {
      const coat = color === 'w' ? '#27272a' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b0507" />
          <path d="M16 98 L26 64 L74 64 L84 98 Z" fill={coat} stroke="#dc2626" strokeWidth="2.2" />
          <path d="M32 40 Q30 16 50 16 Q70 16 68 40 L64 64 Q50 72 36 64 Z" fill="#09090b" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L64 38 L62 62 Q50 70 38 62 Z" fill="#f5d0b5" />
          {/* Phantom White Domino Mask */}
          <path d="M33 40 L48 45 L52 45 L67 40 L64 51 L52 49 L48 49 L36 51 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="42" cy="46" r="2" fill="#dc2626" />
          <circle cx="58" cy="46" r="2" fill="#dc2626" />
          <path d="M44 58 Q50 62 56 57" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'steve_warden': {
      const body = color === 'w' ? '#0f766e' : '#042f2e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#031217" />
          <rect x="20" y="60" width="60" height="38" rx="4" fill={body} stroke="#09090b" strokeWidth="2.4" />
          {/* Glowing Sculk Chest Core */}
          <circle cx="50" cy="78" r="9" fill="#22d3ee" stroke="#083344" strokeWidth="2.5" />
          <rect x="28" y="24" width="44" height="38" rx="4" fill="#134e4a" stroke="#09090b" strokeWidth="2.4" />
          <path d="M16 32 L28 32 L28 20 L16 14 Z" fill="#22d3ee" stroke="#09090b" strokeWidth="2" />
          <path d="M84 32 L72 32 L72 20 L84 14 Z" fill="#22d3ee" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="42" width="24" height="12" rx="2" fill="#020617" />
        </svg>
      );
    }

    case 'hk_traitor_lord': {
      const shell = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0c04" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#292524" stroke="#f97316" strokeWidth="2.2" />
          <path d="M32 60 L30 34 L18 14 L38 24 L50 18 L62 24 L82 14 L70 34 L68 60 Z" fill={shell} stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="44" r="4" fill="#f97316" />
          <circle cx="58" cy="44" r="4" fill="#f97316" />
        </svg>
      );
    }

    case 'raiden_mk': {
      const robe = color === 'w' ? '#1d4ed8' : '#0f172a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071324" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={robe} stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M36 40 L64 40 L60 64 L40 64 Z" fill="#e2c1a0" stroke="#09090b" strokeWidth="2" />
          {/* Conical Bamboo Hat */}
          <polygon points="8,40 50,14 92,40" fill="#d97706" stroke="#09090b" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="43" cy="48" r="2.8" fill="#7dd3fc" />
          <circle cx="57" cy="48" r="2.8" fill="#7dd3fc" />
          <path d="M18 70 L28 62 L24 54" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
          <path d="M82 70 L72 62 L76 54" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'nero_dmc': {
      const coat = color === 'w' ? '#1e40af' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a1122" />
          <path d="M16 98 L28 64 L72 64 L84 98 Z" fill={coat} stroke="#ef4444" strokeWidth="2.2" />
          <path d="M28 42 L26 22 L42 14 L54 12 L68 20 L74 42 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 38 L64 38 L60 64 Q50 71 40 64 Z" fill="#f2c8a6" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="48" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="48" r="2.2" fill="#38bdf8" />
          <polygon points="74,98 78,60 90,72 86,98" fill="#38bdf8" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'solaire_ds': {
      const tabard = color === 'w' ? '#f8fafc' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171206" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={tabard} stroke="#09090b" strokeWidth="2.4" />
          {/* Praise The Sun Chest Emblem */}
          <circle cx="50" cy="80" r="9" fill="#facc15" stroke="#b45309" strokeWidth="2" />
          {/* Bucket Knight Helm + Green Shoulder Mantle */}
          <rect x="32" y="22" width="36" height="40" rx="6" fill="#cbd5e1" stroke="#09090b" strokeWidth="2.4" />
          <rect x="36" y="37" width="28" height="4" fill="#09090b" />
          <path d="M46 22 Q54 8 68 14" fill="none" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'spider_miguel': {
      const suit = color === 'w' ? '#1d4ed8' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f0716" />
          <path d="M18 98 L28 64 L72 64 L82 98 Z" fill={suit} stroke="#e11d48" strokeWidth="2.4" />
          <polygon points="50,68 42,84 50,92 58,84" fill="#e11d48" />
          <ellipse cx="50" cy="40" rx="20" ry="23" fill={suit} stroke="#09090b" strokeWidth="2.4" />
          <polygon points="35,34 47,42 36,44" fill="#ef4444" />
          <polygon points="65,34 53,42 64,44" fill="#ef4444" />
          <path d="M38 50 L62 50 L50 58 Z" fill="#e11d48" opacity="0.85" />
        </svg>
      );
    }

    case 'jinx_arcane': {
      const hair = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170918" />
          <path d="M18 98 L26 42 L34 42 L28 98 Z" fill={hair} stroke="#09090b" strokeWidth="2" />
          <path d="M82 98 L74 42 L66 42 L72 98 Z" fill={hair} stroke="#09090b" strokeWidth="2" />
          <path d="M28 98 L34 66 L66 66 L72 98 Z" fill="#1e1b4b" stroke="#ec4899" strokeWidth="2" />
          <path d="M34 36 Q50 18 66 36 L62 64 Q50 71 38 64 Z" fill="#f1d3c4" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="47" r="2.8" fill="#ec4899" />
          <circle cx="57" cy="47" r="2.8" fill="#ec4899" />
          <path d="M44 58 Q50 62 56 57" fill="none" stroke="#ec4899" strokeWidth="2" />
        </svg>
      );
    }

    case 'invincible_mark': {
      const top = color === 'w' ? '#facc15' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c1524" />
          <path d="M18 98 L28 64 L72 64 L82 98 Z" fill="#0284c7" stroke="#09090b" strokeWidth="2.4" />
          <rect x="44" y="66" width="12" height="24" fill={top} stroke="#09090b" strokeWidth="1.5" />
          <ellipse cx="50" cy="40" rx="19" ry="22" fill={top} stroke="#09090b" strokeWidth="2.4" />
          <path d="M34 26 Q50 16 66 26 L62 34 L38 34 Z" fill="#09090b" />
          <rect x="35" y="38" width="12" height="7" rx="2" fill="#38bdf8" stroke="#09090b" strokeWidth="1.6" />
          <rect x="53" y="38" width="12" height="7" rx="2" fill="#38bdf8" stroke="#09090b" strokeWidth="1.6" />
          <path d="M38 50 L62 50 L60 61 Q50 66 40 61 Z" fill="#f3c8a7" />
        </svg>
      );
    }

    case 'palpatine_sw': {
      const robe = color === 'w' ? '#312e81' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10061d" />
          <path d="M12 40 L26 26 M88 40 L74 26" stroke="#c084fc" strokeWidth="2.6" />
          <path d="M16 98 L28 56 L72 56 L84 98 Z" fill={robe} stroke="#a855f7" strokeWidth="2" />
          <path d="M26 56 Q26 16 50 16 Q74 16 74 56 Z" fill={robe} stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="50" cy="44" rx="14" ry="16" fill="#cbd5e1" opacity="0.88" />
          <circle cx="44" cy="42" r="2.6" fill="#facc15" />
          <circle cx="56" cy="42" r="2.6" fill="#facc15" />
        </svg>
      );
    }

    case 'prism_seraph': {
      const wing = color === 'w' ? '#38bdf8' : '#7dd3fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071324" />
          <polygon points="8,24 38,44 18,62" fill={wing} stroke="#facc15" strokeWidth="1.6" />
          <polygon points="92,24 62,44 82,62" fill={wing} stroke="#facc15" strokeWidth="1.6" />
          <circle cx="50" cy="22" r="10" fill="none" stroke="#fde047" strokeWidth="2.5" />
          <path d="M26 98 L36 62 L64 62 L74 98 Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2.2" />
          <polygon points="50,24 64,44 50,62 36,44" fill="#c084fc" stroke="#f8fafc" strokeWidth="2" />
        </svg>
      );
    }

    case 'chronos_monarch': {
      const armor = color === 'w' ? '#f59e0b' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d111a" />
          <circle cx="50" cy="42" r="30" fill="none" stroke="#facc15" strokeWidth="2.4" strokeDasharray="6 4" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill="#1e293b" stroke={armor} strokeWidth="2.2" />
          <polygon points="36,36 50,14 64,36 60,60 40,60" fill={armor} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="44,38 56,38 50,48 56,56 44,56 50,48" fill="#38bdf8" />
        </svg>
      );
    }

    case 'eclipse_behemoth': {
      const plate = color === 'w' ? '#f43f5e' : '#881337';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120409" />
          <circle cx="50" cy="38" r="24" fill="#09090b" stroke="#fb923c" strokeWidth="3.5" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill="#18181b" stroke={plate} strokeWidth="2.4" />
          <path d="M32 56 L22 18 L42 32 L58 32 L78 18 L68 56 Z" fill={plate} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="40,42 48,45 41,49" fill="#fde047" />
          <polygon points="60,42 52,45 59,49" fill="#fde047" />
        </svg>
      );
    }

    case 'yuta_okkotsu': {
      const coat = color === 'w' ? '#f8fafc' : '#312e81';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0b1a" />
          <path d="M58 14 Q86 24 84 62 Q72 44 62 50 Z" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2" />
          <circle cx="72" cy="34" r="4" fill="#e879f9" />
          <path d="M16 98 L26 62 L74 62 L84 98 Z" fill={coat} stroke="#6366f1" strokeWidth="2" />
          <path d="M32 36 L34 62 Q50 70 64 62 L66 36 Z" fill="#f3d2b6" stroke="#09090b" strokeWidth="2" />
          <path d="M28 40 Q32 16 50 18 Q68 18 70 40 Q56 26 44 34 Z" fill="#09090b" stroke="#6366f1" strokeWidth="1.6" />
          <circle cx="42" cy="46" r="2.3" fill="#09090b" />
          <circle cx="56" cy="46" r="2.3" fill="#09090b" />
          <line x1="20" y1="88" x2="82" y2="52" stroke="#818cf8" strokeWidth="3.2" />
        </svg>
      );
    }

    case 'toji_fushiguro': {
      const tee = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061410" />
          <path d="M16 98 L24 62 L76 62 L84 98 Z" fill={tee} stroke="#10b981" strokeWidth="2" />
          <path d="M62 72 Q78 52 78 36 Q78 24 68 24" fill="none" stroke="#c084fc" strokeWidth="7" strokeLinecap="round" />
          <path d="M34 36 L36 62 Q50 70 64 62 L66 36 Z" fill="#ebbfa0" stroke="#09090b" strokeWidth="2" />
          <path d="M32 38 Q34 16 50 18 Q66 18 68 38 Q56 28 32 38 Z" fill="#09090b" />
          <path d="M54 52 L62 54" stroke="#991b1b" strokeWidth="2" />
          <circle cx="42" cy="46" r="2.2" fill="#09090b" />
          <circle cx="57" cy="46" r="2.2" fill="#09090b" />
          <path d="M14 82 L32 42 L38 46 L20 86 Z" fill="#cbd5e1" stroke="#10b981" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'kaido_op': {
      const scale = color === 'w' ? '#06b6d4' : '#0e7490';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05131a" />
          <path d="M28 32 L14 10 L36 22 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M72 32 L86 10 L64 22 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M14 98 L24 60 L76 60 L86 98 Z" fill={scale} stroke="#a855f7" strokeWidth="2.4" />
          <path d="M32 32 L34 62 Q50 70 66 62 L68 32 Z" fill="#e2b494" stroke="#09090b" strokeWidth="2.2" />
          <path d="M28 34 Q50 18 72 34 L76 66 L24 66 Z" fill="#0f172a" opacity="0.7" />
          <path d="M36 54 Q50 62 64 54 L66 72 Q50 82 34 72 Z" fill="#09090b" />
          <circle cx="43" cy="44" r="2.4" fill="#fde047" />
          <circle cx="57" cy="44" r="2.4" fill="#fde047" />
        </svg>
      );
    }

    case 'whitebeard_op': {
      const coat = color === 'w' ? '#f8fafc' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071320" />
          <circle cx="50" cy="48" r="36" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M14 98 L24 62 L76 62 L86 98 Z" fill={coat} stroke="#38bdf8" strokeWidth="2" />
          <path d="M34 32 L36 62 Q50 70 64 62 L66 32 Z" fill="#ecc19e" stroke="#09090b" strokeWidth="2" />
          <path d="M32 32 Q50 18 68 32 L66 24 Q50 14 34 24 Z" fill="#09090b" />
          <path d="M16 46 Q50 64 84 46 Q68 54 50 52 Q32 54 16 46 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="42" r="2.2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'pain_nagato': {
      const robe = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170b06" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill={robe} stroke="#ef4444" strokeWidth="2" />
          <path d="M26 40 L20 24 L36 26 L46 12 L54 24 L68 14 L78 40 Z" fill="#f97316" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f1cfb6" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="4" fill="#c084fc" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="57" cy="46" r="4" fill="#c084fc" stroke="#09090b" strokeWidth="1.4" />
          <line x1="46" y1="53" x2="54" y2="53" stroke="#94a3b8" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'minato_namikaze': {
      const cloak = color === 'w' ? '#f8fafc' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1404" />
          <path d="M16 98 L26 62 L74 62 L84 98 Z" fill={cloak} stroke="#facc15" strokeWidth="2.2" />
          <path d="M24 38 L18 22 L36 26 L48 12 L56 26 L72 16 L80 38 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f4d1b4" stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="30" width="32" height="7" rx="2" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.3" />
          <circle cx="43" cy="46" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="46" r="2.2" fill="#38bdf8" />
          <polygon points="78,74 88,60 82,78" fill="#eab308" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'giorno_ger': {
      const suit = color === 'w' ? '#ec4899' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1304" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#fde047" strokeWidth="2.2" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={suit} stroke="#facc15" strokeWidth="2.2" />
          <circle cx="38" cy="24" r="8" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="22" r="8" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <circle cx="62" cy="24" r="8" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <path d="M36 34 L38 62 Q50 70 62 62 L64 34 Z" fill="#f4d1b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.3" fill="#22c55e" />
          <circle cx="57" cy="45" r="2.3" fill="#22c55e" />
        </svg>
      );
    }

    case 'jotaro_kujo': {
      const coat = color === 'w' ? '#f8fafc' : '#1e1b4b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d081c" />
          <path d="M16 98 L26 62 L74 62 L84 98 Z" fill={coat} stroke="#8b5cf6" strokeWidth="2.2" />
          <path d="M34 32 L66 32 L64 62 Q50 70 36 62 Z" fill="#ecc4a4" stroke="#09090b" strokeWidth="2" />
          <path d="M30 34 L32 16 L70 16 L78 34 L30 34 Z" fill="#09090b" stroke="#facc15" strokeWidth="1.8" />
          <circle cx="54" cy="24" r="3.5" fill="#facc15" />
          <circle cx="43" cy="45" r="2.2" fill="#22c55e" />
          <circle cx="57" cy="45" r="2.2" fill="#22c55e" />
        </svg>
      );
    }

    case 'meliodas_sds': {
      const mark = color === 'w' ? '#a855f7' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#13081c" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#0f172a" stroke={mark} strokeWidth="2.2" />
          <path d="M28 38 L24 22 L38 26 L48 12 L58 24 L74 18 L72 38 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f3d0b5" stroke="#09090b" strokeWidth="2" />
          <path d="M52 34 Q62 34 62 44 Q56 40 52 42 Z" fill={mark} />
          <circle cx="43" cy="47" r="2.3" fill="#09090b" />
          <circle cx="57" cy="47" r="2.5" fill={mark} />
        </svg>
      );
    }

    case 'hk_nosk': {
      const shell = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170a04" />
          <path d="M18 84 L32 56 L68 56 L82 84" fill="none" stroke="#fb923c" strokeWidth="3.5" />
          <path d="M22 68 L36 52 M78 68 L64 52" stroke="#f97316" strokeWidth="3" />
          <ellipse cx="50" cy="60" rx="22" ry="14" fill="#f97316" stroke="#09090b" strokeWidth="2.2" />
          <path d="M34 38 L30 18 L42 26 L58 26 L70 18 L66 38 Q50 48 34 38 Z" fill={shell} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="36" r="3" fill="#09090b" />
          <circle cx="57" cy="36" r="3" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_hive_knight': {
      const gold = color === 'w' ? '#fde047' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1303" />
          <ellipse cx="26" cy="48" rx="12" ry="7" transform="rotate(-25 26 48)" fill="#fef08a" opacity="0.55" />
          <ellipse cx="74" cy="48" rx="12" ry="7" transform="rotate(25 74 48)" fill="#fef08a" opacity="0.55" />
          <path d="M26 96 L34 62 L66 62 L74 96 Z" fill={gold} stroke="#09090b" strokeWidth="2.2" />
          <ellipse cx="50" cy="42" rx="18" ry="20" fill="#eab308" stroke="#09090b" strokeWidth="2.2" />
          <path d="M34 40 L66 40 M36 50 L64 50" stroke="#09090b" strokeWidth="3" />
          <circle cx="42" cy="34" r="3.2" fill="#09090b" />
          <circle cx="58" cy="34" r="3.2" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_watcher_knight': {
      const shell = color === 'w' ? '#60a5fa' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070e1c" />
          <circle cx="50" cy="54" r="30" fill={shell} stroke="#09090b" strokeWidth="2.8" />
          <path d="M32 34 L42 18 L50 28 L58 18 L68 34 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="42" cy="48" r="3.5" fill="#f97316" />
          <circle cx="58" cy="48" r="3.5" fill="#f97316" />
          <path d="M24 62 Q50 74 76 62" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'hk_markoth': {
      const cloak = color === 'w' ? '#fbbf24' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171003" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="10 6" />
          <path d="M24 94 L34 52 L66 52 L76 94 Z" fill={cloak} stroke="#09090b" strokeWidth="2" />
          <path d="M34 46 L28 22 L44 30 L56 30 L72 22 L66 46 Q50 56 34 46 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="40" r="2.8" fill="#09090b" />
          <circle cx="58" cy="40" r="2.8" fill="#09090b" />
        </svg>
      );
    }

    case 'chara_ut': {
      const sweater = color === 'w' ? '#22c55e' : '#14532d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160404" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={sweater} stroke="#09090b" strokeWidth="2" />
          <rect x="24" y="72" width="52" height="10" fill="#fde047" />
          <path d="M34 34 L36 62 Q50 70 64 62 L66 34 Z" fill="#fde6d0" stroke="#09090b" strokeWidth="2" />
          <path d="M30 38 Q32 16 50 18 Q68 18 70 38 L66 54 L60 36 L40 36 L34 54 Z" fill="#451a03" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="40" cy="52" r="3" fill="#f87171" opacity="0.7" />
          <circle cx="60" cy="52" r="3" fill="#f87171" opacity="0.7" />
          <circle cx="43" cy="45" r="2.3" fill="#dc2626" />
          <circle cx="57" cy="45" r="2.3" fill="#dc2626" />
          <path d="M41 55 Q50 61 59 55" fill="none" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'papyrus_ut': {
      const scarf = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081424" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
          <path d="M26 60 Q50 74 74 60 L82 72 L24 72 Z" fill={scarf} stroke="#09090b" strokeWidth="1.8" />
          <ellipse cx="50" cy="38" rx="15" ry="20" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="36" r="3.5" fill="#09090b" />
          <circle cx="57" cy="36" r="3.5" fill="#09090b" />
          <path d="M40 48 L60 48 M44 45 L44 51 M50 45 L50 51 M56 45 L56 51" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'gael_ds3': {
      const hood = color === 'w' ? '#dc2626' : '#7f1d1d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140505" />
          <path d="M16 98 L24 56 L76 56 L84 98 Z" fill={hood} stroke="#09090b" strokeWidth="2.2" />
          <path d="M32 54 Q30 16 50 14 Q70 16 68 54 Z" fill={hood} stroke="#09090b" strokeWidth="2" />
          <path d="M38 44 Q50 66 62 44 L56 64 L44 64 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="44" cy="38" r="2.2" fill="#fde047" />
          <circle cx="56" cy="38" r="2.2" fill="#fde047" />
        </svg>
      );
    }

    case 'godfrey_er': {
      const crown = color === 'w' ? '#f59e0b' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181004" />
          <path d="M14 98 L24 60 L76 60 L86 98 Z" fill="#334155" stroke={crown} strokeWidth="2.4" />
          <path d="M32 32 L34 62 Q50 70 66 62 L68 32 Z" fill="#e5b894" stroke="#09090b" strokeWidth="2" />
          <path d="M28 32 L34 14 L50 22 L66 14 L72 32 Z" fill={crown} stroke="#09090b" strokeWidth="2" />
          <path d="M34 48 Q50 68 66 48 L62 66 L38 66 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="40" r="2.2" fill="#09090b" />
          <circle cx="57" cy="40" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'artorias_ds': {
      const plume = color === 'w' ? '#6366f1' : '#312e81';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09091c" />
          <path d="M44 18 Q76 10 82 42 Q66 28 52 34 Z" fill={plume} stroke="#09090b" strokeWidth="1.8" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#1e293b" stroke="#818cf8" strokeWidth="2" />
          <path d="M36 58 L38 22 L50 14 L62 22 L64 58 Z" fill="#64748b" stroke="#09090b" strokeWidth="2.2" />
          <path d="M40 34 L60 34 L50 52 Z" fill="#09090b" />
        </svg>
      );
    }

    case 'arthas_lich': {
      const frost = color === 'w' ? '#38bdf8' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04111c" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill="#1e293b" stroke={frost} strokeWidth="2.2" />
          <path d="M32 56 L30 24 L42 12 L50 22 L58 12 L70 24 L68 56 Z" fill="#475569" stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="34" width="24" height="18" fill="#09090b" />
          <circle cx="44" cy="41" r="2.6" fill="#7dd3fc" />
          <circle cx="56" cy="41" r="2.6" fill="#7dd3fc" />
        </svg>
      );
    }

    case 'sylvanas_wow': {
      const hood = color === 'w' ? '#7e22ce' : '#3b0764';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14061f" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill={hood} stroke="#c084fc" strokeWidth="2" />
          <path d="M30 56 Q32 14 50 14 Q68 14 70 56 Z" fill={hood} stroke="#09090b" strokeWidth="2" />
          <path d="M38 36 L40 58 Q50 66 60 58 L62 36 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="44" cy="45" r="2.5" fill="#ef4444" />
          <circle cx="56" cy="45" r="2.5" fill="#ef4444" />
        </svg>
      );
    }

    case 'ghost_cod': {
      const gear = color === 'w' ? '#64748b' : '#1e293b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0f14" />
          <path d="M16 98 L26 62 L74 62 L84 98 Z" fill={gear} stroke="#22c55e" strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="16" ry="20" fill="#09090b" stroke="#475569" strokeWidth="2" />
          <path d="M36 44 L64 44 L62 58 Q50 64 38 58 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.6" />
          <rect x="37" y="34" width="10" height="6" rx="1" fill="#09090b" stroke="#22c55e" strokeWidth="1.3" />
          <rect x="53" y="34" width="10" height="6" rx="1" fill="#09090b" stroke="#22c55e" strokeWidth="1.3" />
        </svg>
      );
    }

    case 'link_totk': {
      const tunic = color === 'w' ? '#10b981' : '#065f46';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051712" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={tunic} stroke="#34d399" strokeWidth="2" />
          <path d="M34 34 L36 62 Q50 70 64 62 L66 34 Z" fill="#f4d1b4" stroke="#09090b" strokeWidth="2" />
          <path d="M28 38 Q34 14 50 18 Q66 14 72 38 Z" fill="#eab308" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="46" r="2.2" fill="#38bdf8" />
          <line x1="74" y1="88" x2="86" y2="34" stroke="#34d399" strokeWidth="3.5" />
        </svg>
      );
    }

    case 'captain_america': {
      const suit = color === 'w' ? '#2563eb' : '#1e3a8a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071022" />
          <path d="M16 98 L26 62 L74 62 L84 98 Z" fill={suit} stroke="#f8fafc" strokeWidth="2" />
          <circle cx="50" cy="40" r="18" fill={suit} stroke="#09090b" strokeWidth="2" />
          <path d="M36 44 L64 44 L60 60 Q50 66 40 60 Z" fill="#f4cfb2" stroke="#09090b" strokeWidth="1.6" />
          <text x="50" y="34" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">A</text>
          <circle cx="76" cy="76" r="16" fill="#dc2626" stroke="#f8fafc" strokeWidth="3" />
          <circle cx="76" cy="76" r="8" fill="#2563eb" />
        </svg>
      );
    }

    case 'hulk_marvel': {
      const skin = color === 'w' ? '#22c55e' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06180a" />
          <path d="M12 98 L22 56 L78 56 L88 98 Z" fill={skin} stroke="#09090b" strokeWidth="2.4" />
          <rect x="30" y="30" width="40" height="34" rx="8" fill={skin} stroke="#09090b" strokeWidth="2.2" />
          <path d="M28 34 Q50 14 72 34 Z" fill="#09090b" />
          <path d="M37 40 L46 43 M63 40 L54 43" stroke="#09090b" strokeWidth="2.6" />
          <circle cx="42" cy="45" r="2.3" fill="#fde047" />
          <circle cx="58" cy="45" r="2.3" fill="#fde047" />
          <rect x="40" y="54" width="20" height="5" fill="#f8fafc" stroke="#09090b" strokeWidth="1.2" />
        </svg>
      );
    }

    case 'luke_skywalker': {
      const robe = color === 'w' ? '#1e293b' : '#09090b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06140c" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={robe} stroke="#22c55e" strokeWidth="2" />
          <path d="M34 34 L36 62 Q50 70 64 62 L66 34 Z" fill="#f4cfb2" stroke="#09090b" strokeWidth="2" />
          <path d="M30 38 Q34 16 50 18 Q66 16 70 38 Z" fill="#a16207" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="46" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="46" r="2.2" fill="#38bdf8" />
          <line x1="78" y1="88" x2="88" y2="20" stroke="#4ade80" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    }

    case 'voldemort_hp': {
      const robe = color === 'w' ? '#0f172a' : '#020617';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05140d" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={robe} stroke="#10b981" strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="15" ry="20" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="38" r="2.5" fill="#dc2626" />
          <circle cx="57" cy="38" r="2.5" fill="#dc2626" />
          <line x1="48" y1="45" x2="48" y2="48" stroke="#09090b" strokeWidth="1.8" />
          <line x1="52" y1="45" x2="52" y2="48" stroke="#09090b" strokeWidth="1.8" />
          <line x1="20" y1="86" x2="36" y2="54" stroke="#4ade80" strokeWidth="2.8" />
        </svg>
      );
    }

    case 'shrek_ogre': {
      const skin = color === 'w' ? '#84cc16' : '#4d7c0f';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#131906" />
          <path d="M22 36 L14 20 L26 26 Z" fill={skin} stroke="#09090b" strokeWidth="1.8" />
          <path d="M78 36 L86 20 L74 26 Z" fill={skin} stroke="#09090b" strokeWidth="1.8" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill="#78350f" stroke="#f8fafc" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="19" ry="18" fill={skin} stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="39" r="2.4" fill="#09090b" />
          <circle cx="58" cy="39" r="2.4" fill="#09090b" />
          <path d="M40 51 Q50 56 60 51" fill="none" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'void_seraphim': {
      const wing = color === 'w' ? '#c084fc' : '#6b21a8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12071e" />
          <path d="M10 38 L38 50 L14 68 Z" fill={wing} stroke="#09090b" strokeWidth="1.8" />
          <path d="M90 38 L62 50 L86 68 Z" fill={wing} stroke="#09090b" strokeWidth="1.8" />
          <path d="M24 98 L34 60 L66 60 L76 98 Z" fill="#1e1b4b" stroke="#fde047" strokeWidth="2" />
          <circle cx="50" cy="36" r="15" fill="#09090b" stroke="#fde047" strokeWidth="2.2" />
          <circle cx="50" cy="36" r="5" fill="#c084fc" />
        </svg>
      );
    }

    case 'astral_chronomancer': {
      const cloak = color === 'w' ? '#0ea5e9' : '#0369a1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04111e" />
          <circle cx="50" cy="48" r="34" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill={cloak} stroke="#38bdf8" strokeWidth="2" />
          <path d="M34 54 Q36 16 50 14 Q64 16 66 54 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="44" cy="38" r="2.6" fill="#fde047" />
          <circle cx="56" cy="38" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'obsidian_dreadlord': {
      const plate = color === 'w' ? '#e11d48' : '#881337';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18040a" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill="#09090b" stroke={plate} strokeWidth="2.4" />
          <path d="M34 56 L26 16 L44 30 L56 30 L74 16 L66 56 Z" fill={plate} stroke="#09090b" strokeWidth="2.2" />
          <polygon points="40,40 48,44 40,48" fill="#fde047" />
          <polygon points="60,40 52,44 60,48" fill="#fde047" />
        </svg>
      );
    }

    case 'rengoku_kyojuro': {
      const flame = color === 'w' ? '#fb923c' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0a04" />
          <path d="M14 98 L28 60 L72 60 L86 98 Z" fill="#f8fafc" stroke={flame} strokeWidth="2.5" />
          <path d="M22 48 L18 22 L34 26 L44 12 L50 22 L56 12 L66 26 L82 22 L78 48 Z" fill="#fde047" stroke="#dc2626" strokeWidth="2.2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f5d2b8" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="48" r="2.6" fill="#f97316" />
          <circle cx="57" cy="48" r="2.6" fill="#f97316" />
        </svg>
      );
    }

    case 'zenitsu_agatsuma': {
      const bolt = color === 'w' ? '#fde047' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1403" />
          <polygon points="18,16 12,36 22,36 16,56 30,30 20,30" fill={bolt} />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={bolt} stroke="#f97316" strokeWidth="2" />
          <path d="M30 44 L26 24 L42 20 L58 20 L74 24 L70 44 Z" fill="#facc15" stroke="#ea580c" strokeWidth="2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f5d2b8" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="48" r="2.4" fill="#eab308" />
          <circle cx="57" cy="48" r="2.4" fill="#eab308" />
        </svg>
      );
    }

    case 'nezuko_kamado': {
      const aura = color === 'w' ? '#fb7185' : '#be123c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0812" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f472b6" stroke="#09090b" strokeWidth="2.2" />
          <path d="M28 54 L26 24 Q50 10 74 24 L72 54 Z" fill="#09090b" stroke={aura} strokeWidth="2" />
          <path d="M58 18 L66 10 L62 24 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.4" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f6d5c1" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="51" width="24" height="7" rx="3" fill="#22c55e" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="44" r="2.4" fill="#fb7185" />
          <circle cx="57" cy="44" r="2.4" fill="#fb7185" />
        </svg>
      );
    }

    case 'muzan_kibutsuji': {
      const crimson = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140406" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#111827" stroke={crimson} strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="30" rx="28" ry="6" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M34 30 L38 14 L62 14 L66 30 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.6" fill={crimson} />
          <circle cx="57" cy="46" r="2.6" fill={crimson} />
        </svg>
      );
    }

    case 'hisoka_morow': {
      const suit = color === 'w' ? '#e879f9' : '#a21caf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a061d" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f8fafc" stroke={suit} strokeWidth="2.2" />
          <path d="M30 34 L36 12 L54 16 L70 12 L72 36 Z" fill="#ec4899" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <polygon points="43,50 40,56 46,56" fill="#f43f5e" />
          <polygon points="57,50 54,56 60,56" fill="#38bdf8" />
          <circle cx="43" cy="45" r="2.2" fill="#f59e0b" />
          <circle cx="57" cy="45" r="2.2" fill="#f59e0b" />
        </svg>
      );
    }

    case 'kurapika_hxh': {
      const chain = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071324" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={chain} stroke="#fde047" strokeWidth="2.2" />
          <path d="M30 42 Q32 16 50 14 Q68 16 70 42 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f5d2b8" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.6" fill="#ef4444" />
          <circle cx="57" cy="46" r="2.6" fill="#ef4444" />
          <circle cx="22" cy="76" r="6" fill="none" stroke="#e2e8f0" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'roy_mustang': {
      const spark = color === 'w' ? '#f97316' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091124" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#1d4ed8" stroke="#fde047" strokeWidth="2" />
          <path d="M32 38 Q34 16 50 16 Q66 16 68 38 Z" fill="#0f172a" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.2" fill="#09090b" />
          <circle cx="57" cy="46" r="2.2" fill="#09090b" />
          <polygon points="78,42 84,54 78,66 72,54" fill={spark} stroke="#fde047" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'esdeath_akame': {
      const ice = color === 'w' ? '#7dd3fc' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061926" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f8fafc" stroke={ice} strokeWidth="2.4" />
          <path d="M26 52 Q30 14 50 14 Q70 14 74 52 Z" fill={ice} stroke="#09090b" strokeWidth="2" />
          <path d="M34 26 L50 16 L66 26 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f8e1d4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.4" fill="#0284c7" />
          <circle cx="57" cy="46" r="2.4" fill="#0284c7" />
        </svg>
      );
    }

    case 'kenpachi_bleach': {
      const rei = color === 'w' ? '#facc15' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181205" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#09090b" stroke="#f8fafc" strokeWidth="2.2" />
          <path d="M24 38 L16 20 L34 24 L42 10 L50 22 L58 10 L66 24 L84 20 L76 38 Z" fill="#111827" stroke={rei} strokeWidth="1.6" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#e5ba96" stroke="#09090b" strokeWidth="2" />
          <rect x="52" y="42" width="12" height="9" rx="2" fill="#09090b" />
          <circle cx="43" cy="47" r="2.4" fill={rei} />
        </svg>
      );
    }

    case 'madara_six_paths': {
      const orb = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10121c" />
          <circle cx="20" cy="28" r="5" fill="#09090b" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="80" cy="28" r="5" fill="#09090b" stroke="#a855f7" strokeWidth="1.5" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={orb} stroke="#09090b" strokeWidth="2.2" />
          <path d="M28 42 L24 20 L40 24 L50 12 L60 24 L76 20 L72 42 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f1d2b6" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.6" fill="#a855f7" />
          <circle cx="57" cy="46" r="2.6" fill="#a855f7" />
        </svg>
      );
    }

    case 'gohan_beast': {
      const beast = color === 'w' ? '#e879f9' : '#a21caf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180822" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#581c87" stroke={beast} strokeWidth="2.2" />
          <path d="M24 44 L18 18 L36 22 L44 6 L56 18 L72 8 L82 44 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f4cfb0" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="48" r="2.6" fill="#ef4444" />
          <circle cx="57" cy="48" r="2.6" fill="#ef4444" />
        </svg>
      );
    }

    case 'sukuna_heian': {
      const mark = color === 'w' ? '#f43f5e' : '#9f1239';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b0509" />
          <path d="M16 98 L28 62 L72 62 L84 98 Z" fill="#1e293b" stroke={mark} strokeWidth="2.5" />
          <path d="M30 36 L26 18 L42 24 L50 12 L58 24 L74 18 L70 36 Z" fill="#fda4af" stroke="#09090b" strokeWidth="2" />
          <path d="M35 36 L37 62 Q50 70 63 62 L65 36 Z" fill="#f2cbb0" stroke="#09090b" strokeWidth="2" />
          <path d="M51 38 L62 46 L59 58" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <circle cx="43" cy="46" r="2.4" fill={mark} />
          <circle cx="57" cy="46" r="2.4" fill={mark} />
          <circle cx="43" cy="52" r="1.6" fill={mark} />
          <circle cx="57" cy="52" r="1.6" fill={mark} />
        </svg>
      );
    }

    case 'hk_false_knight': {
      const shell = color === 'w' ? '#64748b' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f172a" />
          <ellipse cx="50" cy="64" rx="34" ry="26" fill={shell} stroke="#f8fafc" strokeWidth="2.2" />
          <path d="M34 38 L30 16 L42 26 L58 26 L70 16 L66 38 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="36" r="3" fill="#09090b" />
          <circle cx="57" cy="36" r="3" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_crystal_guardian': {
      const crystal = color === 'w' ? '#f472b6' : '#be185d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1e0619" />
          <polygon points="28,28 38,10 48,30" fill={crystal} stroke="#fbcfe8" strokeWidth="1.6" />
          <polygon points="52,30 62,10 72,28" fill={crystal} stroke="#fbcfe8" strokeWidth="1.6" />
          <path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#1e1b4b" stroke={crystal} strokeWidth="2.2" />
          <ellipse cx="50" cy="44" rx="18" ry="15" fill={crystal} stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="40" width="24" height="6" rx="2" fill="#fdf2f8" />
        </svg>
      );
    }

    case 'hk_soul_tyrant': {
      const soul = color === 'w' ? '#60a5fa' : '#1d4ed8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#080d22" />
          <circle cx="20" cy="32" r="6" fill="#e0f2fe" opacity="0.7" />
          <circle cx="80" cy="32" r="6" fill="#e0f2fe" opacity="0.7" />
          <path d="M16 98 L28 54 L72 54 L84 98 Z" fill={soul} stroke="#e0f2fe" strokeWidth="2" />
          <path d="M36 52 L34 22 L44 30 L56 30 L66 22 L64 52 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="41" r="2.8" fill="#09090b" />
          <circle cx="57" cy="41" r="2.8" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_white_defender': {
      const plate = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181207" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill={plate} stroke="#eab308" strokeWidth="2.5" />
          <path d="M32 56 L26 16 L44 28 L56 28 L74 16 L68 56 Z" fill={plate} stroke="#eab308" strokeWidth="2.2" />
          <ellipse cx="43" cy="42" rx="3" ry="4" fill="#09090b" />
          <ellipse cx="57" cy="42" rx="3" ry="4" fill="#09090b" />
        </svg>
      );
    }

    case 'hk_sly': {
      const cloak = color === 'w' ? '#94a3b8' : '#475569';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b111c" />
          <polygon points="12,86 78,10 88,18 22,92" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M24 98 L34 60 L66 60 L76 98 Z" fill={cloak} stroke="#f8fafc" strokeWidth="2" />
          <ellipse cx="50" cy="46" rx="16" ry="13" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="45" r="3" fill="#09090b" />
          <circle cx="57" cy="45" r="3" fill="#09090b" />
        </svg>
      );
    }

    case 'malenia_goddess': {
      const rot = color === 'w' ? '#fb7185' : '#be123c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1d070e" />
          <path d="M10 34 Q28 24 38 56 Q20 62 10 34 Z" fill={rot} opacity="0.85" />
          <path d="M90 34 Q72 24 62 56 Q80 62 90 34 Z" fill={rot} opacity="0.85" />
          <path d="M24 98 L34 60 L66 60 L76 98 Z" fill="#f59e0b" stroke={rot} strokeWidth="2" />
          <path d="M32 54 L26 20 L42 28 L58 28 L74 20 L68 54 Z" fill="#eab308" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.2" fill="#f8fafc" />
          <circle cx="57" cy="44" r="2.2" fill="#f8fafc" />
        </svg>
      );
    }

    case 'messmer_er': {
      const flame = color === 'w' ? '#f97316' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0804" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#1f2937" stroke={flame} strokeWidth="2.4" />
          <path d="M34 56 L30 14 L50 24 L70 14 L66 56 Z" fill="#475569" stroke={flame} strokeWidth="2" />
          <path d="M44 16 Q50 4 56 16" fill="none" stroke="#ef4444" strokeWidth="3.5" />
          <circle cx="44" cy="42" r="2.5" fill="#fde047" />
        </svg>
      );
    }

    case 'radagon_er': {
      const gold = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181204" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#334155" stroke={gold} strokeWidth="2.4" />
          <circle cx="50" cy="78" r="9" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M30 42 Q32 14 50 14 Q68 14 70 42 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 60 Q50 68 62 60 L64 38 Z" fill="#cbd5e1" stroke={gold} strokeWidth="1.8" />
          <circle cx="43" cy="47" r="2.4" fill={gold} />
          <circle cx="57" cy="47" r="2.4" fill={gold} />
        </svg>
      );
    }

    case 'sephiroth_safer': {
      const wing = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0e1a" />
          <path d="M6 26 L38 52 L10 70 Z" fill={wing} stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M94 26 L62 52 L90 70 Z" fill="#0f172a" stroke="#c084fc" strokeWidth="1.6" />
          <path d="M26 98 L34 60 L66 60 L74 98 Z" fill={wing} stroke="#09090b" strokeWidth="2" />
          <path d="M34 42 Q36 14 50 14 Q64 14 66 42 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M37 38 L39 58 Q50 66 61 58 L63 38 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="44" cy="47" r="2.4" fill="#22d3ee" />
          <circle cx="56" cy="47" r="2.4" fill="#22d3ee" />
        </svg>
      );
    }

    case 'asgore_ut': {
      const crown = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18071a" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#6b21a8" stroke={crown} strokeWidth="2.4" />
          <path d="M36 24 L42 12 L50 20 L58 12 L64 24 Z" fill={crown} stroke="#09090b" strokeWidth="1.6" />
          <ellipse cx="50" cy="44" rx="18" ry="18" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 52 Q50 74 64 52 Z" fill="#facc15" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="42" r="2.5" fill="#ef4444" />
          <circle cx="57" cy="42" r="2.5" fill="#ef4444" />
        </svg>
      );
    }

    case 'flowey_omega': {
      const screen = color === 'w' ? '#84cc16' : '#4d7c0f';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0e1406" />
          <path d="M14 96 L28 62 L72 62 L86 96 Z" fill="#14532d" stroke={screen} strokeWidth="2.2" />
          <rect x="24" y="20" width="52" height="38" rx="6" fill="#09090b" stroke={screen} strokeWidth="2.6" />
          <circle cx="38" cy="36" r="4" fill="#ef4444" />
          <circle cx="62" cy="36" r="4" fill="#ef4444" />
          <path d="M34 48 Q50 56 66 48" fill="none" stroke="#fde047" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'bowser_fury': {
      const magma = color === 'w' ? '#f97316' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140606" />
          <path d="M14 98 L26 56 L74 56 L86 98 Z" fill="#09090b" stroke={magma} strokeWidth="2.6" />
          <ellipse cx="50" cy="42" rx="20" ry="18" fill="#111827" stroke={magma} strokeWidth="2.4" />
          <path d="M28 28 L18 14 L34 20 Z" fill="#f8fafc" />
          <path d="M72 28 L82 14 L66 20 Z" fill="#f8fafc" />
          <circle cx="42" cy="40" r="3" fill="#fde047" />
          <circle cx="58" cy="40" r="3" fill="#fde047" />
        </svg>
      );
    }

    case 'zelda_totk': {
      const light = color === 'w' ? '#fde047' : '#2dd4bf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081a18" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f8fafc" stroke={light} strokeWidth="2.2" />
          <path d="M30 42 Q32 14 50 14 Q68 14 70 42 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f5d2b8" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.4" fill="#14b8a6" />
          <circle cx="57" cy="46" r="2.4" fill="#14b8a6" />
          <polygon points="50,70 56,82 50,94 44,82" fill={light} />
        </svg>
      );
    }

    case 'akuma_sf': {
      const satsui = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0406" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#1e293b" stroke={satsui} strokeWidth="2.4" />
          <path d="M24 44 L20 20 L38 22 L50 10 L62 22 L80 20 L76 44 Z" fill={satsui} stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#b45309" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="47" r="2.6" fill="#fde047" />
          <circle cx="57" cy="47" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'kazuya_tekken': {
      const devil = color === 'w' ? '#c084fc' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14061f" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#f8fafc" stroke="#dc2626" strokeWidth="2.2" />
          <path d="M28 38 L22 18 L40 24 L52 12 L68 18 L74 38 Z" fill="#0f172a" stroke={devil} strokeWidth="1.8" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#e5ba96" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="39" r="2.2" fill={devil} />
          <circle cx="43" cy="48" r="2.4" fill="#ef4444" />
          <circle cx="57" cy="48" r="2.4" fill="#ef4444" />
        </svg>
      );
    }

    case 'alduin_skyrim': {
      const fire = color === 'w' ? '#f97316' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140804" />
          <path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#09090b" stroke={fire} strokeWidth="2.4" />
          <path d="M24 38 L12 10 L36 26 L50 18 L64 26 L88 10 L76 38 L62 64 L38 64 Z" fill="#1e293b" stroke={fire} strokeWidth="2.2" />
          <polygon points="38,44 46,48 38,52" fill="#fde047" />
          <polygon points="62,44 54,48 62,52" fill="#fde047" />
        </svg>
      );
    }

    case 'thor_marvel': {
      const thunder = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071222" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#1e293b" stroke="#dc2626" strokeWidth="2.4" />
          <path d="M26 36 L14 20 L32 28 Z" fill="#e2e8f0" />
          <path d="M74 36 L86 20 L68 28 Z" fill="#e2e8f0" />
          <path d="M34 38 Q36 16 50 16 Q64 16 66 38 Z" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.6" fill={thunder} />
          <circle cx="57" cy="46" r="2.6" fill={thunder} />
        </svg>
      );
    }

    case 'black_panther': {
      const vib = color === 'w' ? '#c084fc' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10061a" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#09090b" stroke={vib} strokeWidth="2.4" />
          <path d="M32 48 L30 22 L42 30 L58 30 L70 22 L68 48 Q50 68 32 48 Z" fill="#111827" stroke={vib} strokeWidth="2.2" />
          <polygon points="39,42 47,45 39,48" fill="#e9d5ff" />
          <polygon points="61,42 53,45 61,48" fill="#e9d5ff" />
        </svg>
      );
    }

    case 'flash_barry': {
      const speed = color === 'w' ? '#fde047' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0406" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#dc2626" stroke={speed} strokeWidth="2.4" />
          <ellipse cx="50" cy="42" rx="17" ry="20" fill="#dc2626" stroke="#09090b" strokeWidth="2.2" />
          <polygon points="32,38 20,26 30,44" fill={speed} />
          <polygon points="68,38 80,26 70,44" fill={speed} />
          <path d="M38 48 Q50 58 62 48 L60 58 Q50 65 40 58 Z" fill="#f3d4b4" />
          <circle cx="43" cy="42" r="2.5" fill={speed} />
          <circle cx="57" cy="42" r="2.5" fill={speed} />
        </svg>
      );
    }

    case 'darkseid_dc': {
      const omega = color === 'w' ? '#ef4444' : '#b91c1c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14060b" />
          <path d="M16 98 L26 60 L74 60 L84 98 Z" fill="#1e293b" stroke={omega} strokeWidth="2.4" />
          <rect x="34" y="22" width="32" height="38" rx="4" fill="#475569" stroke="#09090b" strokeWidth="2.2" />
          <path d="M38 42 L46 46 L38 48 Z" fill={omega} />
          <path d="M62 42 L54 46 L62 48 Z" fill={omega} />
        </svg>
      );
    }

    case 'obiwan_sw': {
      const saber = color === 'w' ? '#38bdf8' : '#0ea5e9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06121e" />
          <line x1="80" y1="82" x2="80" y2="16" stroke={saber} strokeWidth="4" strokeLinecap="round" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#78350f" stroke="#d97706" strokeWidth="2" />
          <path d="M34 36 Q36 16 50 16 Q64 16 66 36 Z" fill="#b45309" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <path d="M38 54 Q50 68 62 54 Z" fill="#b45309" />
          <circle cx="43" cy="46" r="2.2" fill="#0284c7" />
          <circle cx="57" cy="46" r="2.2" fill="#0284c7" />
        </svg>
      );
    }

    case 'dumbledore_hp': {
      const star = color === 'w' ? '#c084fc' : '#6366f1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d081c" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#4c1d95" stroke="#fde047" strokeWidth="2" />
          <path d="M32 32 L50 8 L68 32 Z" fill={star} stroke="#fde047" strokeWidth="1.8" />
          <path d="M36 32 L38 60 Q50 68 62 60 L64 32 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <path d="M34 54 L50 86 L66 54 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
          <circle cx="43" cy="44" r="3.5" fill="none" stroke="#fde047" strokeWidth="1.5" />
          <circle cx="57" cy="44" r="3.5" fill="none" stroke="#fde047" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'sun_wukong': {
      const gold = color === 'w' ? '#facc15' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d04" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill="#dc2626" stroke={gold} strokeWidth="2.4" />
          <path d="M34 38 Q36 16 50 16 Q64 16 66 38 Z" fill="#b45309" stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="28" width="32" height="5" rx="2" fill={gold} stroke="#09090b" strokeWidth="1.4" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.5" fill={gold} />
          <circle cx="57" cy="46" r="2.5" fill={gold} />
        </svg>
      );
    }

    case 'storm_sovereign': {
      const bolt = color === 'w' ? '#fde047' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071220" />
          <circle cx="50" cy="46" r="34" fill="none" stroke={bolt} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill="#0f172a" stroke={bolt} strokeWidth="2.4" />
          <polygon points="50,12 64,34 50,56 36,34" fill="#1e293b" stroke={bolt} strokeWidth="2.4" />
          <polygon points="52,20 44,36 52,36 48,50 58,32 50,32" fill="#facc15" />
        </svg>
      );
    }

    case 'glacier_emperor': {
      const frost = color === 'w' ? '#7dd3fc' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041524" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#0c4a6e" stroke={frost} strokeWidth="2.4" />
          <polygon points="34,34 30,14 44,24 50,10 56,24 70,14 66,34" fill={frost} stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#bae6fd" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.6" fill="#ffffff" />
          <circle cx="57" cy="46" r="2.6" fill="#ffffff" />
        </svg>
      );
    }

    case 'crimson_valkyrie': {
      const crest = color === 'w' ? '#f43f5e' : '#9f1239';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a050a" />
          <path d="M12 36 L36 48 L16 66 Z" fill={crest} stroke="#fde047" strokeWidth="1.5" />
          <path d="M88 36 L64 48 L84 66 Z" fill={crest} stroke="#fde047" strokeWidth="1.5" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#991b1b" stroke="#fde047" strokeWidth="2.2" />
          <path d="M36 56 L36 22 L50 14 L64 22 L64 56 Z" fill="#e2e8f0" stroke={crest} strokeWidth="2" />
          <circle cx="44" cy="41" r="2.4" fill="#fde047" />
          <circle cx="56" cy="41" r="2.4" fill="#fde047" />
        </svg>
      );
    }

    case 'celestial_oracle': {
      const star = color === 'w' ? '#fde047' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#100622" />
          <circle cx="50" cy="44" r="32" fill="none" stroke={star} strokeWidth="2" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill="#312e81" stroke={star} strokeWidth="2.2" />
          <path d="M34 56 Q36 16 50 14 Q64 16 66 56 Z" fill="#4c1d95" stroke="#fde047" strokeWidth="2" />
          <polygon points="50,30 54,40 50,50 46,40" fill="#fde047" />
        </svg>
      );
    }

    case 'nexus_overlord': {
      const core = color === 'w' ? '#f43f5e' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090412" />
          <circle cx="50" cy="46" r="35" fill="none" stroke={core} strokeWidth="2" strokeDasharray="8 4" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#0f172a" stroke={core} strokeWidth="2.6" />
          <polygon points="50,12 68,36 50,60 32,36" fill="#09090b" stroke="#fde047" strokeWidth="2.4" />
          <circle cx="50" cy="36" r="7" fill={core} stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'ichibei_hyosube': {
      const ink = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09090b" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#18181b" stroke={ink} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="18" fill="#e5c7a8" stroke="#09090b" strokeWidth="2" />
          <path d="M36 46 Q50 74 64 46 L58 64 L42 64 Z" fill="#0f172a" stroke={ink} strokeWidth="1.5" />
          <circle cx="43" cy="36" r="2.2" fill="#09090b" />
          <circle cx="57" cy="36" r="2.2" fill="#09090b" />
          <circle cx="50" cy="70" r="6" fill="#dc2626" stroke="#f8fafc" strokeWidth="1.5" />
          <rect x="78" y="14" width="6" height="66" rx="2" fill="#09090b" stroke="#f8fafc" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'urahara_kisuke': {
      const stripe = color === 'w' ? '#22c55e' : '#15803d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071a12" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#064e3b" stroke={stripe} strokeWidth="2.2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="28" rx="30" ry="7" fill="#f8fafc" stroke={stripe} strokeWidth="2.5" />
          <path d="M32 28 Q34 12 50 12 Q66 12 68 28 Z" fill="#f8fafc" stroke={stripe} strokeWidth="2" />
          <circle cx="43" cy="46" r="2.2" fill="#09090b" />
          <circle cx="57" cy="46" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'yamamoto_genryusai': {
      const blaze = color === 'w' ? '#f97316' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0604" />
          <circle cx="50" cy="48" r="34" fill="none" stroke={blaze} strokeWidth="2.5" strokeDasharray="7 4" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#f8fafc" stroke={blaze} strokeWidth="2.4" />
          <circle cx="50" cy="38" r="16" fill="#ecc7a4" stroke="#09090b" strokeWidth="2" />
          <path d="M34 42 L50 86 L66 42 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="38" y1="26" x2="60" y2="44" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="44" cy="36" r="2.2" fill="#f97316" />
          <circle cx="56" cy="36" r="2.2" fill="#f97316" />
        </svg>
      );
    }

    case 'hashirama_senju': {
      const wood = color === 'w' ? '#ef4444' : '#b45309';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b170d" />
          <path d="M18 98 L26 60 L74 60 L82 98 Z" fill="#991b1b" stroke="#22c55e" strokeWidth="2" />
          <path d="M26 62 L30 22 Q50 10 70 22 L74 62 Z" fill="#09090b" stroke="#1f2937" strokeWidth="1.8" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#eab892" stroke="#09090b" strokeWidth="2" />
          <rect x="36" y="28" width="28" height="7" rx="2" fill={wood} stroke="#94a3b8" strokeWidth="1.4" />
          <circle cx="43" cy="45" r="2.3" fill="#09090b" />
          <circle cx="57" cy="45" r="2.3" fill="#09090b" />
        </svg>
      );
    }

    case 'obito_ten_tails': {
      const aura = color === 'w' ? '#e2e8f0' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0816" />
          <circle cx="24" cy="24" r="4" fill="#09090b" stroke={aura} strokeWidth="1.5" />
          <circle cx="76" cy="24" r="4" fill="#09090b" stroke={aura} strokeWidth="1.5" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#f8fafc" stroke={aura} strokeWidth="2.2" />
          <path d="M34 38 Q36 16 50 16 Q64 16 66 38 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 60 Q50 68 62 60 L64 38 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.8" fill="#ef4444" />
          <circle cx="57" cy="46" r="2.8" fill="#a855f7" />
        </svg>
      );
    }

    case 'netero_hxh': {
      const bodhi = color === 'w' ? '#fde047' : '#d97706';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171204" />
          <circle cx="50" cy="46" r="35" fill="none" stroke={bodhi} strokeWidth="2.2" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#f8fafc" stroke={bodhi} strokeWidth="2.2" />
          <circle cx="50" cy="36" r="15" fill="#f2cfa9" stroke="#09090b" strokeWidth="2" />
          <path d="M46 22 L50 10 L54 22 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.5" />
          <path d="M38 42 L50 74 L62 42 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <circle cx="44" cy="36" r="2" fill="#09090b" />
          <circle cx="56" cy="36" r="2" fill="#09090b" />
        </svg>
      );
    }

    case 'goku_ui': {
      const silver = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#080d1a" />
          <circle cx="50" cy="46" r="34" fill="none" stroke={silver} strokeWidth="2.4" strokeDasharray="5 3" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill="#1d4ed8" stroke="#f97316" strokeWidth="2.2" />
          <path d="M24 38 L18 20 L34 26 L44 10 L52 22 L66 10 L76 24 L84 22 L72 38 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L38 62 Q50 70 62 62 L64 38 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="47" r="2.6" fill="#cbd5e1" />
          <circle cx="57" cy="47" r="2.6" fill="#cbd5e1" />
        </svg>
      );
    }

    case 'jiren_dbs': {
      const crimson = color === 'w' ? '#ef4444' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160508" />
          <path d="M14 98 L26 58 L74 58 L86 98 Z" fill="#09090b" stroke={crimson} strokeWidth="2.6" />
          <path d="M32 42 Q34 14 50 14 Q66 14 68 42 Q66 64 50 66 Q34 64 32 42 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="42" cy="42" rx="4.5" ry="3.2" fill="#09090b" />
          <ellipse cx="58" cy="42" rx="4.5" ry="3.2" fill="#09090b" />
          <circle cx="42" cy="42" r="1.4" fill={crimson} />
          <circle cx="58" cy="42" r="1.4" fill={crimson} />
        </svg>
      );
    }

    case 'trafalgar_law': {
      const room = color === 'w' ? '#22d3ee' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05131c" />
          <circle cx="50" cy="48" r="35" fill="none" stroke={room} strokeWidth="2" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#facc15" stroke="#09090b" strokeWidth="2.2" />
          <path d="M32 34 Q34 14 50 14 Q66 14 68 34 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="42" cy="24" r="3" fill="#09090b" />
          <circle cx="56" cy="22" r="3" fill="#09090b" />
          <path d="M36 34 L38 60 Q50 68 62 60 L64 34 Z" fill="#f2d2b0" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.2" fill="#09090b" />
          <circle cx="57" cy="45" r="2.2" fill="#09090b" />
          <polygon points="46,56 50,62 54,56" fill="#09090b" />
        </svg>
      );
    }

    case 'blackbeard_op': {
      const dark = color === 'w' ? '#a855f7' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0512" />
          <path d="M14 98 L26 58 L74 58 L86 98 Z" fill="#dc2626" stroke={dark} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="18" fill="#d4a373" stroke="#09090b" strokeWidth="2" />
          <path d="M32 42 L36 66 L50 74 L64 66 L68 42 Z" fill="#09090b" stroke={dark} strokeWidth="1.5" />
          <path d="M30 28 L50 14 L70 28 Z" fill="#09090b" stroke="#facc15" strokeWidth="1.6" />
          <circle cx="43" cy="38" r="2.2" fill="#fef08a" />
          <circle cx="57" cy="38" r="2.2" fill="#fef08a" />
        </svg>
      );
    }

    case 'tatsumaki_opm': {
      const esp = color === 'w' ? '#4ade80' : '#16a34a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04150d" />
          <circle cx="50" cy="48" r="32" fill="none" stroke={esp} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M26 98 L34 60 L66 60 L74 98 Z" fill="#09090b" stroke={esp} strokeWidth="2.2" />
          <path d="M26 44 Q24 14 50 14 Q76 14 74 44 Q64 38 50 38 Q36 38 26 44 Z" fill={esp} stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 60 Q50 66 62 60 L64 36 Z" fill="#f7dec8" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="46" r="2.4" fill={esp} />
          <circle cx="57" cy="46" r="2.4" fill={esp} />
        </svg>
      );
    }

    case 'shinra_fire_force': {
      const adolla = color === 'w' ? '#ef4444' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180506" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#111827" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M32 36 L36 16 L50 22 L64 16 L68 36 Z" fill="#09090b" stroke={adolla} strokeWidth="1.8" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#f2d2b0" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.6" fill={adolla} />
          <circle cx="57" cy="44" r="2.6" fill={adolla} />
          <path d="M40 54 L60 54" stroke="#ffffff" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'hk_sheo': {
      const paint = color === 'w' ? '#38bdf8' : '#f472b6';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b101b" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill="#475569" stroke={paint} strokeWidth="2.2" />
          <path d="M34 56 L30 22 L42 32 L50 18 L58 32 L70 22 L66 56 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="43" cy="42" rx="3.2" ry="4.8" fill="#09090b" />
          <ellipse cx="57" cy="42" rx="3.2" ry="4.8" fill="#09090b" />
          <circle cx="80" cy="30" r="9" fill={paint} stroke="#f8fafc" strokeWidth="2" />
        </svg>
      );
    }

    case 'hk_oro_mato': {
      const nail = color === 'w' ? '#fb923c' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120c08" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#334155" stroke={nail} strokeWidth="2.4" />
          <path d="M32 56 L28 18 L44 30 L56 30 L72 18 L68 56 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="43" cy="42" rx="3.2" ry="4.6" fill="#09090b" />
          <ellipse cx="57" cy="42" rx="3.2" ry="4.6" fill="#09090b" />
          <polygon points="78,14 84,14 82,78 76,78" fill={nail} stroke="#09090b" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'hk_xero': {
      const dream = color === 'w' ? '#fde047' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171005" />
          <circle cx="50" cy="46" r="32" fill="none" stroke={dream} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M24 98 L34 58 L66 58 L76 98 Z" fill="#7c2d12" stroke={dream} strokeWidth="2.2" />
          <polygon points="50,14 66,38 50,58 34,38" fill="#fef3c7" stroke={dream} strokeWidth="2" />
          <circle cx="44" cy="38" r="2.6" fill="#f59e0b" />
          <circle cx="56" cy="38" r="2.6" fill="#f59e0b" />
        </svg>
      );
    }

    case 'hk_galien': {
      const scythe = color === 'w' ? '#c084fc' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0816" />
          <circle cx="50" cy="48" r="34" fill="none" stroke={scythe} strokeWidth="2.4" strokeDasharray="8 5" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#312e81" stroke={scythe} strokeWidth="2" />
          <path d="M32 56 L30 20 L44 30 L56 30 L70 20 L68 56 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="42" r="3" fill={scythe} />
          <circle cx="57" cy="42" r="3" fill={scythe} />
        </svg>
      );
    }

    case 'hk_lace_silksong': {
      const silk = color === 'w' ? '#f8fafc' : '#fb7185';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18080e" />
          <path d="M22 98 L34 58 L66 58 L78 98 Z" fill="#f8fafc" stroke={silk} strokeWidth="2.2" />
          <path d="M34 56 Q28 24 44 16 L50 32 L56 16 Q72 24 66 56 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="44" cy="42" rx="3" ry="4.5" fill="#09090b" />
          <ellipse cx="56" cy="42" rx="3" ry="4.5" fill="#09090b" />
          <line x1="78" y1="12" x2="58" y2="82" stroke="#f43f5e" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'sekiro_isshin': {
      const bolt = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091019" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#1e293b" stroke={bolt} strokeWidth="2.2" />
          <path d="M28 32 L72 32 L64 16 L36 16 Z" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.8" />
          <path d="M36 32 L38 60 Q50 68 62 60 L64 32 Z" fill="#e5c7a8" stroke="#09090b" strokeWidth="2" />
          <path d="M36 46 L50 76 L64 46 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="43" cy="42" r="2.2" fill={bolt} />
          <circle cx="57" cy="42" r="2.2" fill={bolt} />
        </svg>
      );
    }

    case 'ranni_elden': {
      const moon = color === 'w' ? '#7dd3fc' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040e1a" />
          <circle cx="50" cy="42" r="32" fill="none" stroke={moon} strokeWidth="1.8" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill="#f8fafc" stroke={moon} strokeWidth="2.2" />
          <ellipse cx="50" cy="24" rx="34" ry="7" fill="#e2e8f0" stroke={moon} strokeWidth="2" />
          <path d="M34 24 L42 10 L58 10 L66 24 Z" fill="#f8fafc" stroke={moon} strokeWidth="2" />
          <path d="M36 30 L38 60 Q50 66 62 60 L64 30 Z" fill="#bae6fd" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.5" fill={moon} />
          <circle cx="56" cy="44" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'blaidd_elden': {
      const frost = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090d16" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#1e293b" stroke={frost} strokeWidth="2.4" />
          <path d="M34 56 L30 18 L44 30 L56 30 L70 18 L66 56 Z" fill="#64748b" stroke="#09090b" strokeWidth="2" />
          <polygon points="44,48 50,58 56,48" fill="#09090b" />
          <circle cx="43" cy="39" r="2.6" fill="#38bdf8" />
          <circle cx="57" cy="39" r="2.6" fill="#38bdf8" />
        </svg>
      );
    }

    case 'spamton_neo': {
      const bigshot = color === 'w' ? '#facc15' : '#ec4899';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09090b" />
          <path d="M12 40 L36 52 L16 70 Z" fill="#ec4899" stroke="#facc15" strokeWidth="1.5" />
          <path d="M88 40 L64 52 L84 70 Z" fill="#facc15" stroke="#ec4899" strokeWidth="1.5" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#18181b" stroke={bigshot} strokeWidth="2.2" />
          <path d="M36 32 L38 60 L62 60 L64 32 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="5" fill="#ec4899" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="57" cy="44" r="5" fill="#facc15" stroke="#09090b" strokeWidth="1.6" />
          <polygon points="50,48 76,52 50,54" fill="#f8fafc" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'jevil_deltarune': {
      const chaos = color === 'w' ? '#a855f7' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d051a" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#581c87" stroke={chaos} strokeWidth="2.2" />
          <path d="M34 36 L16 14 L44 26 L56 26 L84 14 L66 36 Z" fill="#7e22ce" stroke={chaos} strokeWidth="2" />
          <circle cx="50" cy="46" r="14" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.6" fill="#facc15" />
          <circle cx="56" cy="44" r="2.6" fill="#facc15" />
          <path d="M40 52 Q50 60 60 52" fill="none" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'wesker_re': {
      const ouro = color === 'w' ? '#ef4444' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0a0f" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#09090b" stroke={ouro} strokeWidth="2.2" />
          <path d="M32 36 L34 18 L50 14 L66 18 L68 36 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 34 L38 60 Q50 68 62 60 L64 34 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="40" width="32" height="8" rx="2" fill="#09090b" stroke={ouro} strokeWidth="1.4" />
        </svg>
      );
    }

    case 'nemesis_re': {
      const bio = color === 'w' ? '#f43f5e' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120509" />
          <path d="M14 98 L26 58 L74 58 L86 98 Z" fill="#09090b" stroke={bio} strokeWidth="2.5" />
          <circle cx="50" cy="40" r="18" fill="#64748b" stroke="#09090b" strokeWidth="2" />
          <line x1="48" y1="22" x2="54" y2="58" stroke="#09090b" strokeWidth="3" />
          <rect x="36" y="48" width="28" height="7" rx="2" fill="#f8fafc" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="37" r="2.5" fill={bio} />
          <circle cx="57" cy="37" r="2.5" fill={bio} />
        </svg>
      );
    }

    case 'ryu_hayabusa': {
      const dragon = color === 'w' ? '#38bdf8' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#050b16" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#0f172a" stroke={dragon} strokeWidth="2.2" />
          <circle cx="50" cy="40" r="17" fill="#09090b" stroke={dragon} strokeWidth="2" />
          <rect x="36" y="37" width="28" height="9" rx="2" fill="#f3d4b4" />
          <circle cx="43" cy="41" r="2.2" fill={dragon} />
          <circle cx="57" cy="41" r="2.2" fill={dragon} />
          <line x1="78" y1="12" x2="62" y2="82" stroke="#e2e8f0" strokeWidth="3" />
        </svg>
      );
    }

    case 'ekko_arcane': {
      const zdrive = color === 'w' ? '#22d3ee' : '#10b981';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041517" />
          <circle cx="50" cy="46" r="34" fill="none" stroke={zdrive} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#1e293b" stroke={zdrive} strokeWidth="2.2" />
          <path d="M28 34 L34 12 L48 22 L58 10 L68 20 L74 36 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#8d5524" stroke="#09090b" strokeWidth="2" />
          <path d="M38 42 L48 48 L38 54" fill="none" stroke="#f8fafc" strokeWidth="2.2" />
          <circle cx="44" cy="45" r="2.2" fill={zdrive} />
          <circle cx="56" cy="45" r="2.2" fill={zdrive} />
        </svg>
      );
    }

    case 'vi_arcane': {
      const hex = color === 'w' ? '#f43f5e' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#16070d" />
          <path d="M16 98 L28 60 L72 60 L84 98 Z" fill="#9f1239" stroke={hex} strokeWidth="2.4" />
          <path d="M30 40 L26 20 L48 16 L68 20 L70 40 Z" fill="#fb7185" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#f5d4bc" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.4" fill="#38bdf8" />
          <circle cx="57" cy="45" r="2.4" fill="#38bdf8" />
          <circle cx="20" cy="76" r="10" fill="#475569" stroke={hex} strokeWidth="2" />
          <circle cx="80" cy="76" r="10" fill="#475569" stroke={hex} strokeWidth="2" />
        </svg>
      );
    }

    case 'undyne_ut': {
      const spear = color === 'w' ? '#38bdf8' : '#22d3ee';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04121d" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#1e293b" stroke={spear} strokeWidth="2.4" />
          <path d="M40 24 L50 8 L60 24 Z" fill="#ef4444" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="42" r="16" fill="#0284c7" stroke="#09090b" strokeWidth="2" />
          <rect x="36" y="38" width="12" height="8" rx="2" fill="#09090b" />
          <circle cx="57" cy="42" r="2.8" fill="#fde047" />
          <line x1="78" y1="14" x2="78" y2="86" stroke={spear} strokeWidth="3.5" />
        </svg>
      );
    }

    case 'superman_dc': {
      const hope = color === 'w' ? '#ef4444' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071226" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#1d4ed8" stroke="#ef4444" strokeWidth="2.4" />
          <polygon points="50,64 62,74 50,86 38,74" fill="#facc15" stroke="#ef4444" strokeWidth="2" />
          <path d="M32 36 Q34 16 50 16 Q66 16 68 36 Z" fill="#09090b" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 58 Q50 66 62 58 L64 36 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.5" fill={hope} />
          <circle cx="57" cy="45" r="2.5" fill={hope} />
        </svg>
      );
    }

    case 'wonder_woman': {
      const lasso = color === 'w' ? '#facc15' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170812" />
          <circle cx="50" cy="48" r="34" fill="none" stroke={lasso} strokeWidth="2.2" />
          <path d="M20 98 L30 60 L70 60 L80 98 Z" fill="#dc2626" stroke={lasso} strokeWidth="2.2" />
          <path d="M30 42 Q32 14 50 14 Q68 14 70 42 Z" fill="#09090b" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 60 Q50 68 62 60 L64 36 Z" fill="#f2d2b0" stroke="#09090b" strokeWidth="2" />
          <polygon points="34,34 50,24 66,34 50,31" fill={lasso} stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="46" r="2.2" fill="#38bdf8" />
          <circle cx="57" cy="46" r="2.2" fill="#38bdf8" />
        </svg>
      );
    }

    case 'silver_surfer': {
      const cosmic = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040b18" />
          <ellipse cx="50" cy="84" rx="34" ry="8" fill="#cbd5e1" stroke={cosmic} strokeWidth="2" />
          <path d="M22 86 L32 58 L68 58 L78 86 Z" fill="#94a3b8" stroke="#f8fafc" strokeWidth="2" />
          <ellipse cx="50" cy="38" rx="15" ry="20" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="43" cy="36" r="2.6" fill="#ffffff" />
          <circle cx="57" cy="36" r="2.6" fill="#ffffff" />
        </svg>
      );
    }

    case 'ghost_rider': {
      const hellfire = color === 'w' ? '#f97316' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170703" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#09090b" stroke="#94a3b8" strokeWidth="2.2" />
          <path d="M32 36 Q38 8 50 12 Q62 8 68 36 Z" fill={hellfire} stroke="#fde047" strokeWidth="1.8" />
          <circle cx="50" cy="42" r="15" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="40" r="3" fill={hellfire} />
          <circle cx="57" cy="40" r="3" fill={hellfire} />
          <rect x="42" y="50" width="16" height="6" fill="#09090b" />
        </svg>
      );
    }

    case 'kylo_ren': {
      const saber = color === 'w' ? '#ef4444' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120407" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#09090b" stroke={saber} strokeWidth="2.2" />
          <circle cx="50" cy="38" r="17" fill="#18181b" stroke="#64748b" strokeWidth="2" />
          <path d="M36 38 L64 38 L50 50 Z" fill="#94a3b8" stroke="#09090b" strokeWidth="1.6" />
          <line x1="78" y1="16" x2="78" y2="86" stroke={saber} strokeWidth="4" />
          <line x1="68" y1="68" x2="88" y2="68" stroke={saber} strokeWidth="3.5" />
        </svg>
      );
    }

    case 'quetzalcoatl_myth': {
      const jade = color === 'w' ? '#10b981' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051711" />
          <path d="M20 34 L10 14 L34 22 L50 8 L66 22 L90 14 L80 34 Z" fill={jade} stroke="#fde047" strokeWidth="1.8" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#065f46" stroke="#facc15" strokeWidth="2.2" />
          <polygon points="50,24 68,44 50,64 32,44" fill="#34d399" stroke="#facc15" strokeWidth="2" />
          <circle cx="44" cy="42" r="2.6" fill="#fde047" />
          <circle cx="56" cy="42" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'kronos_titan': {
      const chrono = color === 'w' ? '#fde047' : '#818cf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09071a" />
          <circle cx="50" cy="46" r="36" fill="none" stroke={chrono} strokeWidth="2.2" strokeDasharray="6 3" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#1e1b4b" stroke={chrono} strokeWidth="2.4" />
          <polygon points="50,12 66,38 50,60 34,38" fill="#312e81" stroke="#fde047" strokeWidth="2.2" />
          <line x1="50" y1="36" x2="50" y2="20" stroke="#fde047" strokeWidth="2.4" />
          <line x1="50" y1="36" x2="62" y2="42" stroke="#38bdf8" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'astral_archmage': {
      const star = color === 'w' ? '#38bdf8' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070a1c" />
          <path d="M18 98 L28 60 L72 60 L82 98 Z" fill="#1e1b4b" stroke={star} strokeWidth="2.2" />
          <path d="M26 32 L50 10 L74 32 Z" fill="#312e81" stroke={star} strokeWidth="2" />
          <circle cx="50" cy="44" r="14" fill="#0f172a" stroke={star} strokeWidth="2" />
          <circle cx="44" cy="43" r="2.6" fill="#fde047" />
          <circle cx="56" cy="43" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'crimson_shogun': {
      const oni = color === 'w' ? '#ef4444' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170406" />
          <path d="M16 98 L28 58 L72 58 L84 98 Z" fill="#7f1d1d" stroke={oni} strokeWidth="2.4" />
          <path d="M26 36 L18 16 L44 26 L56 26 L82 16 L74 36 Z" fill="#facc15" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="44" r="15" fill="#991b1b" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="42" r="2.6" fill="#fef08a" />
          <circle cx="57" cy="42" r="2.6" fill="#fef08a" />
        </svg>
      );
    }

    case 'tempest_seraph': {
      const wing = color === 'w' ? '#38bdf8' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04121f" />
          <path d="M10 34 L36 48 L14 68 Z" fill="#e0f2fe" stroke={wing} strokeWidth="1.6" />
          <path d="M90 34 L64 48 L86 68 Z" fill="#e0f2fe" stroke={wing} strokeWidth="1.6" />
          <path d="M24 98 L34 60 L66 60 L76 98 Z" fill="#0284c7" stroke={wing} strokeWidth="2.2" />
          <polygon points="50,14 64,38 50,58 36,38" fill="#f8fafc" stroke={wing} strokeWidth="2.2" />
          <circle cx="50" cy="36" r="5" fill="#fde047" />
        </svg>
      );
    }

    case 'void_harbinger': {
      const rift = color === 'w' ? '#a855f7' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#080312" />
          <circle cx="50" cy="46" r="34" fill="none" stroke={rift} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M18 98 L28 58 L72 58 L82 98 Z" fill="#09090b" stroke={rift} strokeWidth="2.4" />
          <polygon points="50,12 68,40 50,62 32,40" fill="#1e1b4b" stroke={rift} strokeWidth="2.2" />
          <circle cx="50" cy="38" r="6" fill={rift} />
        </svg>
      );
    }

    case 'eternal_architect': {
      const gold = color === 'w' ? '#fde047' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090910" />
          <polygon points="50,10 82,46 50,82 18,46" fill="none" stroke={gold} strokeWidth="2.2" />
          <path d="M22 98 L32 60 L68 60 L78 98 Z" fill="#1e293b" stroke={gold} strokeWidth="2.4" />
          <circle cx="50" cy="38" r="15" fill="#f8fafc" stroke={gold} strokeWidth="2.4" />
          <polygon points="50,28 58,38 50,48 42,38" fill={gold} />
        </svg>
      );
    }

    case 'dio': {
      const aura = color === 'w' ? '#facc15' : '#ca8a04';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181204" />
          <circle cx="50" cy="50" r="36" fill="none" stroke={aura} strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M20 98 L30 62 L70 62 L80 98 Z" fill="#854d0e" stroke={aura} strokeWidth="2" />
          <polygon points="44,62 50,76 56,62" fill="#15803d" stroke="#09090b" strokeWidth="1.5" />
          <path d="M32 42 L26 24 L42 28 L50 14 L58 28 L74 24 L68 42 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 40 L38 62 Q50 70 62 62 L64 40 Z" fill="#f3d4b4" stroke="#09090b" strokeWidth="2" />
          <path d="M40 34 L50 40 L60 34 L50 31 Z" fill="#22c55e" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="43" cy="48" r="2.5" fill="#dc2626" />
          <circle cx="57" cy="48" r="2.5" fill="#dc2626" />
          <text x="50" y="92" textAnchor="middle" fill={aura} fontSize="8" fontWeight="bold">WRY</text>
        </svg>
      );
    }

    case 'gojo': {
      const inf = color === 'w' ? '#38bdf8' : '#0284c7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#060c18" />
          <circle cx="38" cy="36" r="18" fill="#ef4444" opacity="0.25" />
          <circle cx="62" cy="36" r="18" fill="#3b82f6" opacity="0.25" />
          <path d="M20 98 L28 62 L72 62 L80 98 Z" fill="#0f172a" stroke={inf} strokeWidth="2" />
          <path d="M26 38 L24 22 L38 26 L46 12 L54 24 L66 14 L76 38 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M36 38 L37 62 Q50 70 63 62 L64 38 Z" fill="#f5dcc6" stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="42" width="32" height="12" rx="3" fill="#09090b" stroke={inf} strokeWidth="1.6" />
          <circle cx="44" cy="48" r="2.2" fill="#7dd3fc" />
          <circle cx="56" cy="48" r="2.2" fill="#7dd3fc" />
        </svg>
      );
    }

    case 'sukuna': {
      const crimson = color === 'w' ? '#ef4444' : '#991b1b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160608" />
          <path d="M16 98 L28 62 L72 62 L84 98 Z" fill="#f8fafc" stroke={crimson} strokeWidth="2.4" />
          <path d="M32 36 L28 20 L44 26 L50 14 L58 26 L72 20 L68 36 Z" fill="#fda4af" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f2cbb0" stroke="#09090b" strokeWidth="2" />
          <path d="M38 40 L44 43 M62 40 L56 43 M38 56 L45 54 M62 56 L55 54" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="47" r="2.4" fill={crimson} />
          <circle cx="57" cy="47" r="2.4" fill={crimson} />
          <circle cx="41" cy="52" r="1.5" fill={crimson} />
          <circle cx="59" cy="52" r="1.5" fill={crimson} />
        </svg>
      );
    }

    case 'saitama': {
      const cape = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b1404" />
          <path d="M14 98 L24 62 L76 62 L86 98 Z" fill="#eab308" stroke="#dc2626" strokeWidth="2.5" />
          <path d="M22 64 L50 84 L78 64 L74 56 L26 56 Z" fill={cape} stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="16" ry="20" fill="#f5d0b5" stroke="#09090b" strokeWidth="2.4" />
          <path d="M40 28 Q45 24 50 26" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="43" cy="42" r="2" fill="#09090b" />
          <circle cx="57" cy="42" r="2" fill="#09090b" />
          <path d="M45 52 L55 52" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'naruto': {
      const cloak = color === 'w' ? '#f97316' : '#c2410c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180e04" />
          <circle cx="50" cy="45" r="34" fill="#fbbf24" opacity="0.18" />
          <path d="M18 98 L28 62 L72 62 L82 98 Z" fill={cloak} stroke="#09090b" strokeWidth="2.2" />
          <path d="M26 36 L22 22 L38 26 L46 12 L54 24 L66 14 L78 36 Z" fill="#fde047" stroke="#09090b" strokeWidth="2" />
          <path d="M36 36 L38 62 Q50 70 62 62 L64 36 Z" fill="#f4cfb0" stroke="#09090b" strokeWidth="2" />
          <rect x="34" y="31" width="32" height="8" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M39 51 L44 51 M39 54 L44 54 M56 51 L61 51 M56 54 L61 54" stroke="#7c2d12" strokeWidth="1.4" />
          <circle cx="43" cy="46" r="2.3" fill="#38bdf8" />
          <circle cx="57" cy="46" r="2.3" fill="#38bdf8" />
        </svg>
      );
    }

    case 'ichigo':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180d0b" />
          <path d="M12 88 Q52 22 88 12" fill="none" stroke="#ef4444" strokeWidth="4" opacity="0.55" />
          <path d="M18 98 L28 66 L72 66 L82 98 Z" fill="#09090b" stroke="#f97316" strokeWidth="1.5" />
          <path d="M40 66 L50 88 L60 66" fill="none" stroke="#f8fafc" strokeWidth="2.5" />
          <path
            d="M22 46 L16 32 L30 28 L32 14 L48 22 L62 10 L68 26 L84 28 L76 46 L66 36 L34 36 Z"
            fill="#f97316"
            stroke="#09090b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M34 40 L36 64 Q50 74 64 64 L66 40 Z" fill="#f2d2b6" stroke="#09090b" strokeWidth="2.3" />
          <path d="M50 40 L66 40 L64 64 Q57 70 50 70 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M54 46 L62 43 M54 58 L62 61" stroke="#dc2626" strokeWidth="2" />
          <path d="M37 49 L46 51" stroke="#09090b" strokeWidth="2.5" />
          <circle cx="42" cy="53" r="2.2" fill="#09090b" />
          <circle cx="57" cy="53" r="2.5" fill="#facc15" stroke="#09090b" strokeWidth="1.2" />
        </svg>
      );

    case 'kyoraku_shunsui': {
      const cloak = color === 'w' ? '#ec4899' : '#be185d';
      const hat = color === 'w' ? '#d6b482' : '#927042';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#170b18" />
          <path d="M12 96 L28 58 L72 58 L88 96 Z" fill="#09090b" stroke={cloak} strokeWidth="2" />
          <path d="M18 96 L32 62 L50 74 L68 62 L82 96 Z" fill={cloak} opacity="0.85" />
          <circle cx="32" cy="76" r="3" fill="#fbcfe8" />
          <circle cx="68" cy="80" r="2.5" fill="#fbcfe8" />
          <rect x="34" y="34" width="32" height="30" rx="8" fill="#f1cfa8" stroke="#09090b" strokeWidth="2" />
          <path d="M12 36 Q50 12 88 36 L82 41 Q50 28 18 41 Z" fill={hat} stroke="#09090b" strokeWidth="2.2" />
          <path d="M44 46 L50 49 L44 52 Z" fill="#09090b" />
          <line x1="39" y1="45" x2="49" y2="51" stroke="#1e293b" strokeWidth="2" />
          <circle cx="58" cy="48" r="2.4" fill="#1e293b" />
          <path d="M42 58 Q50 61 58 58" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }

    case 'byakuya_kuchiki': {
      const scarf = color === 'w' ? '#f8fafc' : '#cbd5e1';
      const petal = color === 'w' ? '#f472b6' : '#ec4899';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140914" />
          <circle cx="22" cy="24" r="3" fill={petal} />
          <circle cx="80" cy="28" r="3.5" fill={petal} />
          <circle cx="76" cy="64" r="2.8" fill={petal} />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#09090b" stroke="#f8fafc" strokeWidth="1.8" />
          <rect x="30" y="58" width="40" height="14" rx="4" fill={scarf} stroke="#334155" strokeWidth="1.6" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f3d5bc" stroke="#09090b" strokeWidth="2" />
          <path d="M32 42 L34 18 L50 14 L66 18 L68 42 L62 28 L38 28 Z" fill="#0f172a" stroke="#020617" strokeWidth="1.8" />
          <rect x="46" y="13" width="8" height="12" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="43" cy="43" r="2.2" fill="#334155" />
          <circle cx="57" cy="43" r="2.2" fill="#334155" />
          <line x1="44" y1="53" x2="56" y2="53" stroke="#334155" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'ulquiorra_cifer': {
      const aura = color === 'w' ? '#10b981' : '#34d399';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06120e" />
          <path d="M18 96 L28 62 L72 62 L82 96 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <circle cx="50" cy="78" r="6" fill="#020617" stroke={aura} strokeWidth="1.6" />
          <path d="M34 32 L66 32 L64 62 Q50 70 36 62 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M26 22 L42 16 L46 34 L32 34 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 L50 22 L68 34 L66 44 L34 44 Z" fill="#0f172a" />
          <line x1="42" y1="48" x2="42" y2="60" stroke={aura} strokeWidth="2.8" />
          <line x1="58" y1="48" x2="58" y2="60" stroke={aura} strokeWidth="2.8" />
          <circle cx="42" cy="46" r="2.8" fill={aura} />
          <circle cx="58" cy="46" r="2.8" fill={aura} />
        </svg>
      );
    }

    case 'yoriichi_tsugikuni': {
      const flame = color === 'w' ? '#f97316' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0905" />
          <circle cx="50" cy="42" r="34" fill="none" stroke={flame} strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
          <path d="M35 32 L65 32 L63 60 Q50 68 37 60 Z" fill="#f2cfaf" stroke="#09090b" strokeWidth="2" />
          <path d="M26 52 L32 18 L50 12 L68 18 L74 52 L64 32 L36 32 Z" fill="#3f0d12" stroke="#09090b" strokeWidth="2" />
          <path d="M36 28 Q42 36 46 39" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <rect x="29" y="50" width="4" height="11" fill="#f8fafc" stroke="#dc2626" strokeWidth="1" />
          <rect x="67" y="50" width="4" height="11" fill="#f8fafc" stroke="#dc2626" strokeWidth="1" />
          <circle cx="43" cy="45" r="2.3" fill="#7f1d1d" />
          <circle cx="57" cy="45" r="2.3" fill="#7f1d1d" />
        </svg>
      );
    }

    case 'kokushibo_kny': {
      const moon = color === 'w' ? '#a855f7' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#13061a" />
          <path d="M16 96 L28 60 L72 60 L84 96 Z" fill="#4c1d95" stroke="#09090b" strokeWidth="2" />
          <path d="M34 30 L66 30 L64 62 Q50 70 36 62 Z" fill="#e5c7b8" stroke="#09090b" strokeWidth="2" />
          <path d="M24 48 L32 16 L50 10 L68 16 L76 48 L64 28 L36 28 Z" fill="#2e1065" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="37" r="2.3" fill="#facc15" stroke="#09090b" strokeWidth="1" />
          <circle cx="57" cy="37" r="2.3" fill="#facc15" stroke="#09090b" strokeWidth="1" />
          <circle cx="42" cy="45" r="2.7" fill={moon} stroke="#09090b" strokeWidth="1" />
          <circle cx="58" cy="45" r="2.7" fill={moon} stroke="#09090b" strokeWidth="1" />
          <circle cx="43" cy="53" r="2.3" fill="#facc15" stroke="#09090b" strokeWidth="1" />
          <circle cx="57" cy="53" r="2.3" fill="#facc15" stroke="#09090b" strokeWidth="1" />
        </svg>
      );
    }

    case 'akaza_kny': {
      const compass = color === 'w' ? '#38bdf8' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091224" />
          <polygon points="50,12 58,42 88,50 58,58 50,88 42,58 12,50 42,42" fill="none" stroke={compass} strokeWidth="2" opacity="0.55" />
          <path d="M18 96 L28 62 L72 62 L82 96 Z" fill="#9d174d" stroke="#09090b" strokeWidth="2" />
          <path d="M35 32 L65 32 L63 62 Q50 70 37 62 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M28 32 L36 16 L50 22 L64 16 L72 32 L62 28 L38 28 Z" fill="#ec4899" stroke="#09090b" strokeWidth="2" />
          <path d="M36 42 L44 48 M64 42 L56 48 M36 56 L46 58 M64 56 L54 58" stroke="#1d4ed8" strokeWidth="2.4" />
          <circle cx="43" cy="45" r="2.8" fill="#fde047" stroke="#09090b" strokeWidth="1" />
          <circle cx="57" cy="45" r="2.8" fill="#fde047" stroke="#09090b" strokeWidth="1" />
        </svg>
      );
    }

    case 'giyu_tomioka': {
      const wave = color === 'w' ? '#0ea5e9' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061424" />
          <path d="M18 96 L28 60 L50 60 L50 96 Z" fill="#7f1d1d" stroke="#09090b" strokeWidth="2" />
          <path d="M50 60 L72 60 L82 96 L50 96 Z" fill="#15803d" stroke="#09090b" strokeWidth="2" />
          <path d="M54 68 L68 68 L68 82 L54 82 Z" fill="#facc15" opacity="0.8" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f3d4b8" stroke="#09090b" strokeWidth="2" />
          <path d="M26 48 L34 16 L50 12 L66 16 L74 48 L62 28 L38 28 Z" fill="#0f172a" stroke="#020617" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.4" fill={wave} />
          <circle cx="57" cy="44" r="2.4" fill={wave} />
          <line x1="44" y1="53" x2="56" y2="53" stroke="#1e293b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'sanemi_shinazugawa': {
      const wind = color === 'w' ? '#22c55e' : '#4ade80';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07180d" />
          <path d="M14 82 Q50 68 86 24" fill="none" stroke={wind} strokeWidth="3.5" opacity="0.55" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#efd0b3" stroke="#09090b" strokeWidth="2" />
          <path d="M26 36 L34 14 L50 20 L66 14 L74 36 L62 28 L38 28 Z" fill="#f1f5f9" stroke="#09090b" strokeWidth="2" />
          <line x1="38" y1="38" x2="58" y2="58" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="43" cy="45" r="2.4" fill="#a855f7" />
          <circle cx="57" cy="45" r="2.4" fill="#a855f7" />
        </svg>
      );
    }

    case 'kenjaku_jjk': {
      const brain = color === 'w' ? '#9333ea' : '#7e22ce';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12081f" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#1e1b4b" stroke={brain} strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f2d2b6" stroke="#09090b" strokeWidth="2" />
          <path d="M30 46 L34 16 L50 12 L66 16 L70 46 L62 28 L38 28 Z" fill="#09090b" />
          <line x1="34" y1="34" x2="66" y2="34" stroke="#09090b" strokeWidth="2.4" />
          <line x1="40" y1="31" x2="40" y2="37" stroke="#09090b" strokeWidth="1.6" />
          <line x1="50" y1="31" x2="50" y2="37" stroke="#09090b" strokeWidth="1.6" />
          <line x1="60" y1="31" x2="60" y2="37" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="43" cy="46" r="2.3" fill="#4c1d95" />
          <circle cx="57" cy="46" r="2.3" fill="#4c1d95" />
          <path d="M42 56 Q50 60 58 56" fill="none" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );
    }

    case 'hakari_kinji': {
      const neon = color === 'w' ? '#22c55e' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081a12" />
          <circle cx="50" cy="50" r="38" fill="none" stroke={neon} strokeWidth="2.5" strokeDasharray="8 5" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#f8fafc" stroke={neon} strokeWidth="2.2" />
          <path d="M35 32 L65 32 L63 60 Q50 68 37 60 Z" fill="#eab896" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 L38 14 L50 18 L62 14 L68 34 L60 28 L40 28 Z" fill="#a855f7" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.4" fill={neon} />
          <circle cx="57" cy="45" r="2.4" fill={neon} />
          <path d="M42 54 Q50 61 58 54" fill="none" stroke="#f8fafc" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'mahoraga_jjk': {
      const wheel = color === 'w' ? '#eab308' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171408" />
          <circle cx="50" cy="24" r="18" fill="none" stroke={wheel} strokeWidth="3.2" />
          <line x1="50" y1="6" x2="50" y2="42" stroke={wheel} strokeWidth="2.4" />
          <line x1="32" y1="24" x2="68" y2="24" stroke={wheel} strokeWidth="2.4" />
          <path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#f1f5f9" stroke="#09090b" strokeWidth="2" />
          <path d="M32 38 Q50 28 68 38 L64 64 Q50 72 36 64 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <path d="M20 34 L36 44 L34 52 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.6" />
          <path d="M80 34 L64 44 L66 52 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="1.6" />
          <path d="M38 54 L62 54 L58 62 L42 62 Z" fill="#09090b" />
        </svg>
      );
    }

    case 'kizaru_op': {
      const beam = color === 'w' ? '#facc15' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c1805" />
          <polygon points="10,90 50,48 90,10" stroke={beam} strokeWidth="3.5" opacity="0.55" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <path d="M36 30 L64 30 L62 60 Q50 68 38 60 Z" fill="#eab896" stroke="#09090b" strokeWidth="2" />
          <path d="M34 32 Q50 18 66 32 Z" fill="#09090b" />
          <rect x="37" y="40" width="11" height="7" rx="2" fill="#f59e0b" stroke="#09090b" strokeWidth="1.5" />
          <rect x="52" y="40" width="11" height="7" rx="2" fill="#f59e0b" stroke="#09090b" strokeWidth="1.5" />
          <path d="M43 55 Q50 58 57 55" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'katakuri_op': {
      const scarf = color === 'w' ? '#ec4899' : '#be185d';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0714" />
          <path d="M16 96 L26 60 L74 60 L84 96 Z" fill="#1e293b" stroke={scarf} strokeWidth="2" />
          <path d="M34 30 L66 30 L64 60 L36 60 Z" fill="#f1cfa8" stroke="#09090b" strokeWidth="2" />
          <path d="M30 34 L36 14 L50 20 L64 14 L70 34 L60 28 L40 28 Z" fill="#db2777" stroke="#09090b" strokeWidth="2" />
          <path d="M28 50 L72 50 L68 68 L32 68 Z" fill={scarf} stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="41" r="2.6" fill="#ef4444" />
          <circle cx="57" cy="41" r="2.6" fill="#ef4444" />
        </svg>
      );
    }

    case 'garp_op': {
      const coat = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d172a" />
          <path d="M14 96 L24 58 L76 58 L86 96 Z" fill={coat} stroke="#09090b" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#eab896" stroke="#09090b" strokeWidth="2" />
          <path d="M32 34 Q50 18 68 34 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M40 54 L60 54 L56 62 L44 62 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.4" />
          <line x1="39" y1="36" x2="43" y2="49" stroke="#991b1b" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.3" fill="#09090b" />
          <circle cx="57" cy="44" r="2.3" fill="#09090b" />
          <path d="M42 52 Q50 56 58 52" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'ainz_ooal_gown': {
      const orb = color === 'w' ? '#ef4444' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12061c" />
          <path d="M14 96 L26 52 L74 52 L86 96 Z" fill="#1e1b4b" stroke="#eab308" strokeWidth="2.2" />
          <circle cx="50" cy="76" r="7" fill={orb} stroke="#fde047" strokeWidth="2" />
          <path d="M34 26 Q50 14 66 26 L62 56 L56 64 L44 64 L38 56 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="41" r="4" fill="#09090b" />
          <circle cx="57" cy="41" r="4" fill="#09090b" />
          <circle cx="43" cy="41" r="1.8" fill="#ef4444" />
          <circle cx="57" cy="41" r="1.8" fill="#ef4444" />
          <path d="M44 56 L56 56" stroke="#334155" strokeWidth="2" />
        </svg>
      );
    }

    case 'lelouch_geass': {
      const geass = color === 'w' ? '#ef4444' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160718" />
          <path d="M16 96 L28 58 L72 58 L84 96 Z" fill="#09090b" stroke="#eab308" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f5dec9" stroke="#09090b" strokeWidth="2" />
          <path d="M30 40 L35 16 L50 14 L65 16 L70 40 L60 28 L40 28 Z" fill="#0f172a" />
          <circle cx="43" cy="44" r="3.2" fill={geass} stroke="#09090b" strokeWidth="1" />
          <circle cx="57" cy="44" r="2.3" fill="#6366f1" />
          <path d="M43 54 L57 52" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'simon_gurren': {
      const drill = color === 'w' ? '#22c55e' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081624" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#dc2626" stroke="#facc15" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f1cfa8" stroke="#09090b" strokeWidth="2" />
          <path d="M28 36 L34 14 L50 20 L66 14 L72 36 L60 28 L40 28 Z" fill="#1d4ed8" stroke="#09090b" strokeWidth="2" />
          <polygon points="32,40 49,44 38,50" fill="#ef4444" stroke="#f8fafc" strokeWidth="1.2" />
          <polygon points="68,40 51,44 62,50" fill="#ef4444" stroke="#f8fafc" strokeWidth="1.2" />
          <circle cx="50" cy="76" r="6" fill={drill} stroke="#fde047" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'trunks_future': {
      const ki = color === 'w' ? '#facc15' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#130b24" />
          <line x1="70" y1="14" x2="26" y2="74" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 96 L28 62 L72 62 L82 96 Z" fill="#4f46e5" stroke="#09090b" strokeWidth="2" />
          <path d="M35 32 L65 32 L63 62 Q50 70 37 62 Z" fill="#f3d4b8" stroke="#09090b" strokeWidth="2" />
          <path d="M28 38 L34 14 L50 22 L66 14 L72 38 L60 30 L40 30 Z" fill="#c084fc" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.4" fill={ki} />
          <circle cx="57" cy="45" r="2.4" fill={ki} />
        </svg>
      );
    }

    case 'hk_elder_hu': {
      const ring = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0e131f" />
          <ellipse cx="50" cy="54" rx="26" ry="30" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="50" cy="36" r="17" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="44" cy="36" r="3" fill="#09090b" />
          <circle cx="56" cy="36" r="3" fill="#09090b" />
          <ellipse cx="22" cy="40" rx="8" ry="12" fill="none" stroke={ring} strokeWidth="3" />
          <ellipse cx="78" cy="40" rx="8" ry="12" fill="none" stroke={ring} strokeWidth="3" />
        </svg>
      );
    }

    case 'hk_no_eyes': {
      const mist = color === 'w' ? '#5eead4' : '#2dd4bf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051717" />
          <path d="M22 92 Q30 56 50 56 Q70 56 78 92 Z" fill="#134e4a" stroke={mist} strokeWidth="2" />
          <ellipse cx="50" cy="38" rx="18" ry="22" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M40 32 L46 38 M46 32 L40 38 M54 32 L60 38 M60 32 L54 38" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M44 48 Q50 52 56 48" fill="none" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    }

    case 'hk_marmu': {
      const leaf = color === 'w' ? '#4ade80' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061a0e" />
          <circle cx="50" cy="54" r="30" fill={leaf} stroke="#09090b" strokeWidth="2.4" />
          <circle cx="50" cy="48" r="18" fill="#fef9c3" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.8" fill="#09090b" />
          <circle cx="57" cy="45" r="2.8" fill="#09090b" />
          <path d="M45 53 Q50 57 55 53" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'hk_gorb': {
      const glow = color === 'w' ? '#fde047' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171408" />
          <ellipse cx="50" cy="30" rx="18" ry="22" fill="#e2e8f0" stroke={glow} strokeWidth="2.2" />
          <path d="M36 48 Q50 62 64 48 L60 80 L40 80 Z" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="34" r="2.6" fill="#09090b" />
          <circle cx="56" cy="34" r="2.6" fill="#09090b" />
          <circle cx="50" cy="22" r="4" fill={glow} />
        </svg>
      );
    }

    case 'asriel_dreemurr': {
      const star = color === 'w' ? '#c084fc' : '#f472b6';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12061c" />
          <polygon points="50,8 56,22 70,22 59,30 63,44 50,35 37,44 41,30 30,22 44,22" fill={star} opacity="0.45" />
          <path d="M16 96 L28 58 L72 58 L84 96 Z" fill="#312e81" stroke="#f8fafc" strokeWidth="2" />
          <path d="M26 24 L38 36 L62 36 L74 24 L68 50 Q50 68 32 50 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" />
          <path d="M39 48 L43 56 M57 56 L61 48" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="43" r="2.8" fill="#09090b" />
          <circle cx="57" cy="43" r="2.8" fill="#09090b" />
          <circle cx="50" cy="76" r="6" fill={star} stroke="#fde047" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'mettaton_neo': {
      const visor = color === 'w' ? '#ec4899' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180616" />
          <polygon points="10,72 34,54 34,88" fill="#1e293b" stroke={visor} strokeWidth="2" />
          <polygon points="90,72 66,54 66,88" fill="#1e293b" stroke={visor} strokeWidth="2" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#0f172a" stroke={visor} strokeWidth="2.2" />
          <rect x="35" y="28" width="30" height="32" rx="6" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M30 40 L48 16 L68 24 L60 36 L34 36 Z" fill="#09090b" />
          <circle cx="57" cy="43" r="4" fill={visor} />
          <circle cx="50" cy="76" r="6" fill="#f43f5e" stroke="#f8fafc" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'kris_deltarune': {
      const blade = color === 'w' ? '#38bdf8' : '#22d3ee';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051324" />
          <path d="M16 96 L28 60 L72 60 L84 96 Z" fill="#ec4899" stroke={blade} strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill={blade} stroke="#09090b" strokeWidth="2" />
          <path d="M28 48 L34 18 L50 14 L66 18 L72 48 L56 42 L40 42 Z" fill="#1e1b4b" stroke="#09090b" strokeWidth="2" />
          <circle cx="57" cy="47" r="2.6" fill="#ef4444" />
        </svg>
      );
    }

    case 'susie_deltarune': {
      const axe = color === 'w' ? '#a855f7' : '#ec4899';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#17061e" />
          <path d="M16 96 L26 60 L74 60 L84 96 Z" fill="#09090b" stroke={axe} strokeWidth="2" />
          <path d="M34 30 L66 30 L64 62 Q50 70 36 62 Z" fill="#c084fc" stroke="#09090b" strokeWidth="2" />
          <path d="M26 48 L34 16 L50 14 L66 16 L74 48 L58 38 L42 38 Z" fill="#701a75" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.5" fill="#fde047" />
          <circle cx="57" cy="45" r="2.5" fill="#fde047" />
          <path d="M40 56 L60 56" stroke="#f8fafc" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'morgott_er': {
      const gold = color === 'w' ? '#f59e0b' : '#fbbf24';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1204" />
          <path d="M14 96 L28 58 L72 58 L86 96 Z" fill="#451a03" stroke={gold} strokeWidth="2" />
          <path d="M34 30 L66 30 L64 62 Q50 70 36 62 Z" fill="#a8a29e" stroke="#09090b" strokeWidth="2" />
          <path d="M22 24 L36 32 L34 14 Z" fill="#d6d3d1" stroke="#09090b" strokeWidth="1.8" />
          <path d="M78 24 L64 32 L66 14 Z" fill="#d6d3d1" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="43" cy="44" r="2.4" fill={gold} />
          <circle cx="57" cy="44" r="2.4" fill={gold} />
          <path d="M38 56 Q50 66 62 56" fill="#e7e5e4" stroke="#09090b" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'mohg_er': {
      const blood = color === 'w' ? '#dc2626' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0509" />
          <path d="M14 96 L26 56 L74 56 L86 96 Z" fill="#450a0a" stroke="#eab308" strokeWidth="2" />
          <path d="M34 30 L66 30 L64 62 Q50 70 36 62 Z" fill="#9ca3af" stroke="#09090b" strokeWidth="2" />
          <path d="M20 20 Q34 16 40 34" fill="none" stroke="#d6d3d1" strokeWidth="5" strokeLinecap="round" />
          <path d="M80 20 Q66 16 60 34" fill="none" stroke="#d6d3d1" strokeWidth="5" strokeLinecap="round" />
          <circle cx="57" cy="44" r="3" fill={blood} />
        </svg>
      );
    }

    case 'nameless_king_ds3': {
      const bolt = color === 'w' ? '#fde047' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141108" />
          <polygon points="32,26 40,8 50,20 60,8 68,26" fill="#eab308" stroke="#09090b" strokeWidth="1.8" />
          <path d="M14 96 L28 58 L72 58 L86 96 Z" fill="#78350f" stroke={bolt} strokeWidth="2" />
          <path d="M26 48 L34 22 L66 22 L74 48 L64 62 L36 62 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="36" width="24" height="18" rx="4" fill="#0f172a" />
          <circle cx="44" cy="44" r="2.3" fill={bolt} />
          <circle cx="56" cy="44" r="2.3" fill={bolt} />
        </svg>
      );
    }

    case 'midir_ds3': {
      const abyss = color === 'w' ? '#a855f7' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0618" />
          <path d="M14 26 L36 44 L30 58 Z" fill="#1e1b4b" stroke={abyss} strokeWidth="2" />
          <path d="M86 26 L64 44 L70 58 Z" fill="#1e1b4b" stroke={abyss} strokeWidth="2" />
          <polygon points="50,18 68,44 60,78 40,78 32,44" fill="#0f172a" stroke={abyss} strokeWidth="2.4" />
          <circle cx="42" cy="46" r="3" fill={abyss} />
          <circle cx="58" cy="46" r="3" fill={abyss} />
          <polygon points="44,64 50,72 56,64" fill="#fde047" />
        </svg>
      );
    }

    case 'zagreus_hades': {
      const laurel = color === 'w' ? '#ef4444' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0608" />
          <path d="M16 96 L28 58 L72 58 L84 96 Z" fill="#dc2626" stroke="#eab308" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f3d4b8" stroke="#09090b" strokeWidth="2" />
          <path d="M28 36 L36 12 L50 20 L64 12 L72 36 L60 28 L40 28 Z" fill="#0f172a" stroke="#020617" strokeWidth="2" />
          <path d="M30 28 Q50 18 70 28" fill="none" stroke={laurel} strokeWidth="3.2" strokeDasharray="5 3" />
          <circle cx="43" cy="44" r="2.5" fill="#ef4444" />
          <circle cx="57" cy="44" r="2.5" fill="#22c55e" />
        </svg>
      );
    }

    case 'leon_kennedy_re': {
      const badge = color === 'w' ? '#38bdf8' : '#0ea5e9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09131f" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#1e293b" stroke={badge} strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f2d2b6" stroke="#09090b" strokeWidth="2" />
          <path d="M30 38 L36 16 L54 18 L68 20 L70 38 L54 28 L38 30 Z" fill="#a16207" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="45" r="2.3" fill={badge} />
          <circle cx="57" cy="45" r="2.3" fill={badge} />
          <line x1="44" y1="54" x2="56" y2="54" stroke="#1e293b" strokeWidth="2" />
        </svg>
      );
    }

    case 'kassandra_ac': {
      const crest = color === 'w' ? '#f59e0b' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1206" />
          <path d="M18 96 L28 58 L72 58 L82 96 Z" fill="#991b1b" stroke={crest} strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#eab896" stroke="#09090b" strokeWidth="2" />
          <path d="M32 36 Q50 14 68 36 Z" fill="#d97706" stroke="#09090b" strokeWidth="2" />
          <path d="M46 10 L54 10 L56 26 L44 26 Z" fill={crest} />
          <circle cx="43" cy="45" r="2.3" fill="#0f172a" />
          <circle cx="57" cy="45" r="2.3" fill="#0f172a" />
        </svg>
      );
    }

    case 'carnage_marvel': {
      const sym = color === 'w' ? '#dc2626' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140406" />
          <path d="M18 96 L28 58 L72 58 L82 96 Z" fill={sym} stroke="#09090b" strokeWidth="2.4" />
          <ellipse cx="50" cy="42" rx="20" ry="24" fill={sym} stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 32 L46 42 L38 46 Z" fill="#f8fafc" />
          <path d="M64 32 L54 42 L62 46 Z" fill="#f8fafc" />
          <path d="M38 54 L44 60 L50 54 L56 60 L62 54" fill="none" stroke="#09090b" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'green_lantern_hal': {
      const ring = color === 'w' ? '#22c55e' : '#4ade80';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04180c" />
          <circle cx="50" cy="76" r="9" fill="none" stroke={ring} strokeWidth="2.5" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#16a34a" stroke="#09090b" strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f2d2b6" stroke="#09090b" strokeWidth="2" />
          <path d="M33 34 Q50 18 67 34 Z" fill="#451a03" />
          <rect x="36" y="40" width="28" height="9" rx="3" fill={ring} stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="44" r="2.2" fill="#ffffff" />
          <circle cx="57" cy="44" r="2.2" fill="#ffffff" />
        </svg>
      );
    }

    case 'reverse_flash_dc': {
      const bolt = color === 'w' ? '#ef4444' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181404" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#facc15" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="19" ry="23" fill="#facc15" stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="48" width="24" height="14" rx="4" fill="#eab896" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="41" r="2.8" fill="#ef4444" />
          <circle cx="57" cy="41" r="2.8" fill="#ef4444" />
          <polygon points="52,66 44,78 50,78 48,88 57,75 51,75" fill={bolt} />
        </svg>
      );
    }

    case 'mace_windu_sw': {
      const saber = color === 'w' ? '#a855f7' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#130820" />
          <line x1="78" y1="14" x2="62" y2="74" stroke={saber} strokeWidth="5" strokeLinecap="round" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#451a03" stroke="#eab308" strokeWidth="1.8" />
          <ellipse cx="50" cy="42" rx="17" ry="21" fill="#7c4a2d" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="43" cy="42" r="2.4" fill="#09090b" />
          <circle cx="57" cy="42" r="2.4" fill="#09090b" />
          <line x1="44" y1="53" x2="56" y2="53" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'raiden_shogun_gi': {
      const electro = color === 'w' ? '#a855f7' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#130624" />
          <circle cx="50" cy="42" r="34" fill="none" stroke={electro} strokeWidth="2.4" strokeDasharray="5 4" />
          <path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#581c87" stroke={electro} strokeWidth="2" />
          <path d="M35 30 L65 30 L63 60 Q50 68 37 60 Z" fill="#f5dec9" stroke="#09090b" strokeWidth="2" />
          <path d="M26 48 L34 16 L50 12 L66 16 L74 48 L62 28 L38 28 Z" fill="#4c1d95" stroke="#09090b" strokeWidth="2" />
          <circle cx="43" cy="44" r="2.6" fill={electro} />
          <circle cx="57" cy="44" r="2.6" fill={electro} />
        </svg>
      );
    }

    case 'solar_emperor': {
      const sun = color === 'w' ? '#facc15' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c1104" />
          <polygon points="50,6 58,20 74,14 68,28 84,36 70,46 82,60 66,62 50,74 34,62 18,60 30,46 16,36 32,28 26,14 42,20" fill={sun} opacity="0.28" />
          <path d="M16 96 L28 58 L72 58 L84 96 Z" fill="#b45309" stroke={sun} strokeWidth="2.4" />
          <polygon points="50,18 66,36 62,62 38,62 34,36" fill="#fef08a" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="44" cy="44" r="2.8" fill="#ea580c" />
          <circle cx="56" cy="44" r="2.8" fill="#ea580c" />
        </svg>
      );
    }

    case 'abyss_sovereign': {
      const voidGlow = color === 'w' ? '#a855f7' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#080312" />
          <circle cx="50" cy="46" r="36" fill="none" stroke={voidGlow} strokeWidth="2.4" strokeDasharray="7 4" />
          <path d="M14 96 L26 56 L74 56 L86 96 Z" fill="#1e1b4b" stroke={voidGlow} strokeWidth="2.4" />
          <polygon points="50,12 68,36 62,64 38,64 32,36" fill="#020617" stroke={voidGlow} strokeWidth="2.5" />
          <polygon points="34,28 22,12 38,22" fill={voidGlow} />
          <polygon points="66,28 78,12 62,22" fill={voidGlow} />
          <circle cx="43" cy="44" r="3.2" fill={voidGlow} />
          <circle cx="57" cy="44" r="3.2" fill={voidGlow} />
          <circle cx="50" cy="76" r="6" fill="#020617" stroke={voidGlow} strokeWidth="2" />
        </svg>
      );
    }

    // --- WAVE 12: MULTIVERSE OF DOOM, COSMIC, ANIME, SOULS & INDIE ---
    case 'god_emperor_doom': {
      const gold = color === 'w' ? '#facc15' : '#eab308';
      const cloak = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181204" />
          <circle cx="50" cy="48" r="38" fill="none" stroke={gold} strokeWidth="2.4" opacity="0.55" />
          <path d="M12 96 L24 38 L50 10 L76 38 L88 96 Z" fill={cloak} stroke={gold} strokeWidth="2.5" />
          <polygon points="34,32 66,32 62,64 50,70 38,64" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="38" y="42" width="9" height="4.5" rx="1" fill={gold} />
          <rect x="53" y="42" width="9" height="4.5" rx="1" fill={gold} />
          <line x1="42" y1="54" x2="58" y2="54" stroke="#334155" strokeWidth="2.2" />
          <circle cx="30" cy="64" r="5" fill={gold} />
          <circle cx="70" cy="64" r="5" fill={gold} />
          <polygon points="50,6 54,18 46,18" fill={gold} />
        </svg>
      );
    }

    case 'doom_supreme': {
      const emerald = color === 'w' ? '#10b981' : '#34d399';
      const crimson = color === 'w' ? '#dc2626' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061410" />
          <circle cx="50" cy="48" r="36" fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M10 96 L22 44 L50 28 L78 44 L90 96 Z" fill={crimson} stroke="#facc15" strokeWidth="2.4" />
          <path d="M26 56 L30 16 L50 10 L70 16 L74 56 Z" fill={emerald} stroke="#052e16" strokeWidth="2.2" />
          <polygon points="36,34 64,34 60,60 50,66 40,60" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <rect x="40" y="43" width="8" height="4" fill="#fde047" />
          <rect x="52" y="43" width="8" height="4" fill="#fde047" />
          <circle cx="50" cy="76" r="6" fill="#facc15" stroke={emerald} strokeWidth="2" />
        </svg>
      );
    }

    case 'infamous_iron_man': {
      const silver = color === 'w' ? '#e2e8f0' : '#94a3b8';
      const green = color === 'w' ? '#22c55e' : '#10b981';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07120e" />
          <path d="M18 96 L26 24 L50 10 L74 24 L82 96 Z" fill="#14532d" stroke={green} strokeWidth="2.4" />
          <polygon points="34,28 66,28 64,62 50,70 36,62" fill={silver} stroke="#0f172a" strokeWidth="2.2" />
          <rect x="38" y="42" width="10" height="4" fill="#38bdf8" />
          <rect x="52" y="42" width="10" height="4" fill="#38bdf8" />
          <circle cx="50" cy="80" r="8" fill="#020617" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="50" cy="80" r="3.5" fill="#e0f2fe" />
        </svg>
      );
    }

    case 'doom_2099': {
      const cyan = color === 'w' ? '#22d3ee' : '#38bdf8';
      const steel = color === 'w' ? '#64748b' : '#334155';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#050b14" />
          <path d="M14 96 L22 36 L50 14 L78 36 L86 96 Z" fill={steel} stroke={cyan} strokeWidth="2.4" />
          <polygon points="32,30 68,30 64,66 50,74 36,66" fill="#0f172a" stroke={cyan} strokeWidth="2.2" />
          <polygon points="34,42 66,42 62,50 38,50" fill={cyan} />
          <path d="M26 24 L36 32 L24 38 Z" fill={cyan} />
          <path d="M74 24 L64 32 L76 38 Z" fill={cyan} />
        </svg>
      );
    }

    case 'doom_sorcerer_earth_x': {
      const jade = color === 'w' ? '#34d399' : '#059669';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091512" />
          <polygon points="50,8 84,28 84,72 50,92 16,72 16,28" fill="none" stroke="#c084fc" strokeWidth="2" />
          <path d="M20 96 L28 32 L50 14 L72 32 L80 96 Z" fill="#1e293b" stroke={jade} strokeWidth="2.4" />
          <polygon points="36,34 64,34 58,64 42,64" fill="#065f46" stroke="#facc15" strokeWidth="1.8" />
          <circle cx="44" cy="46" r="3.5" fill="#e879f9" />
          <circle cx="56" cy="46" r="3.5" fill="#e879f9" />
          <circle cx="50" cy="36" r="2.5" fill="#fde047" />
        </svg>
      );
    }

    case 'doom_hound_soldier': {
      const fur = color === 'w' ? '#475569' : '#1e293b';
      const glow = color === 'w' ? '#4ade80' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090d10" />
          <path d="M18 96 L24 44 L36 16 L46 36 L54 36 L64 16 L76 44 L82 96 Z" fill={fur} stroke={glow} strokeWidth="2.4" />
          <polygon points="34,42 66,42 58,68 42,68" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <circle cx="42" cy="48" r="3.2" fill={glow} />
          <circle cx="58" cy="48" r="3.2" fill={glow} />
          <path d="M40 60 L44 65 L48 60 L52 65 L56 60 L60 65" fill="none" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }

    case 'doom_dino_rex': {
      const scale = color === 'w' ? '#16a34a' : '#15803d';
      const gold = color === 'w' ? '#facc15' : '#fb923c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d1408" />
          <path d="M14 96 L20 38 L44 16 L78 24 L84 52 L60 62 L76 96 Z" fill={scale} stroke={gold} strokeWidth="2.4" />
          <polygon points="34,30 68,32 64,52 34,48" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="46" cy="40" r="4" fill="#ef4444" />
          <polygon points="44,54 49,64 54,54 59,64 64,54" fill="#f8fafc" />
        </svg>
      );
    }

    case 'doom_cosmic_herald': {
      const flame = color === 'w' ? '#f97316' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120714" />
          <circle cx="50" cy="44" r="34" fill={flame} opacity="0.22" />
          <path d="M18 96 L26 42 L50 18 L74 42 L82 96 Z" fill="#1e293b" stroke={flame} strokeWidth="2.4" />
          <ellipse cx="50" cy="44" rx="18" ry="22" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
          <rect x="36" y="40" width="28" height="7" rx="3" fill={flame} />
          <circle cx="50" cy="76" r="7" fill={flame} stroke="#fef08a" strokeWidth="2" />
        </svg>
      );
    }

    case 'doom_ghost_panther': {
      const vib = color === 'w' ? '#a855f7' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0614" />
          <polygon points="28,22 38,38 22,42" fill="#1e1b4b" stroke={vib} strokeWidth="2" />
          <polygon points="72,22 62,38 78,42" fill="#1e1b4b" stroke={vib} strokeWidth="2" />
          <path d="M16 96 L26 52 L50 26 L74 52 L84 96 Z" fill="#0f172a" stroke={vib} strokeWidth="2.5" />
          <path d="M36 46 L46 50 L36 52 Z" fill="#fb923c" />
          <path d="M64 46 L54 50 L64 52 Z" fill="#fb923c" />
          <path d="M30 68 L50 78 L70 68" fill="none" stroke={vib} strokeWidth="3" />
        </svg>
      );
    }

    case 'doom_pharaoh_ramatut': {
      const gold = color === 'w' ? '#facc15' : '#eab308';
      const lapis = color === 'w' ? '#2563eb' : '#0891b2';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171104" />
          <path d="M10 96 L18 32 L50 10 L82 32 L90 96 Z" fill={lapis} stroke={gold} strokeWidth="2.6" />
          <line x1="22" y1="42" x2="78" y2="42" stroke={gold} strokeWidth="3" />
          <line x1="20" y1="54" x2="80" y2="54" stroke={gold} strokeWidth="3" />
          <polygon points="34,34 66,34 60,66 40,66" fill="#94a3b8" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="44" width="9" height="4" fill="#22d3ee" />
          <rect x="53" y="44" width="9" height="4" fill="#22d3ee" />
          <circle cx="50" cy="24" r="5" fill="#10b981" stroke={gold} strokeWidth="2" />
        </svg>
      );
    }

    case 'doombot_sentinel': {
      const visor = color === 'w' ? '#22c55e' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07110a" />
          <path d="M22 94 L28 32 L50 16 L72 32 L78 94 Z" fill="#166534" stroke="#64748b" strokeWidth="2.2" />
          <rect x="34" y="34" width="32" height="28" rx="4" fill="#94a3b8" stroke="#09090b" strokeWidth="2.2" />
          <rect x="39" y="42" width="22" height="5" fill={visor} />
          <line x1="40" y1="54" x2="60" y2="54" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="50" cy="76" r="5" fill={visor} />
        </svg>
      );
    }

    case 'galactus_devourer': {
      const purp = color === 'w' ? '#9333ea' : '#7e22ce';
      const pink = color === 'w' ? '#e879f9' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c0414" />
          <path d="M12 18 L34 40 L26 62 L8 42 Z" fill={purp} stroke={pink} strokeWidth="2" />
          <path d="M88 18 L66 40 L74 62 L92 42 Z" fill={purp} stroke={pink} strokeWidth="2" />
          <path d="M24 96 L32 32 L50 18 L68 32 L76 96 Z" fill={purp} stroke={pink} strokeWidth="2.2" />
          <rect x="38" y="38" width="24" height="24" rx="4" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <rect x="42" y="45" width="6" height="4" fill="#38bdf8" />
          <rect x="52" y="45" width="6" height="4" fill="#38bdf8" />
        </svg>
      );
    }

    case 'beyonder_secret': {
      const prism = color === 'w' ? '#38bdf8' : '#f472b6';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1024" />
          <polygon points="50,6 92,50 50,94 8,50" fill="none" stroke="#fde047" strokeWidth="2" opacity="0.7" />
          <path d="M18 96 L28 56 L72 56 L82 96 Z" fill="#f8fafc" stroke={prism} strokeWidth="2.5" />
          <circle cx="50" cy="40" r="18" fill="#fef3c7" stroke="#0f172a" strokeWidth="2" />
          <path d="M32 34 Q50 10 68 34" fill="#0f172a" />
          <circle cx="44" cy="42" r="3" fill={prism} />
          <circle cx="56" cy="42" r="3" fill={prism} />
        </svg>
      );
    }

    case 'sentry_void': {
      const gold = color === 'w' ? '#facc15' : '#09090b';
      const eye = color === 'w' ? '#fef08a' : '#ffffff';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#100e08" />
          <circle cx="50" cy="48" r="36" fill={color === 'w' ? '#facc15' : '#4c1d95'} opacity="0.28" />
          <path d="M16 96 L26 52 L74 52 L84 96 Z" fill={gold} stroke="#3b82f6" strokeWidth="2.4" />
          <circle cx="50" cy="38" r="17" fill={color === 'w' ? '#fde68a' : '#09090b'} stroke="#facc15" strokeWidth="2" />
          <circle cx="44" cy="38" r="3" fill={eye} />
          <circle cx="56" cy="38" r="3" fill={eye} />
          <text x="50" y="82" textAnchor="middle" fill="#3b82f6" fontSize="22" fontWeight="900">S</text>
        </svg>
      );
    }

    case 'dark_phoenix_jean': {
      const fire = color === 'w' ? '#f97316' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a0608" />
          <path d="M8 38 Q30 14 50 42 Q70 14 92 38 L78 72 L50 56 L22 72 Z" fill={fire} opacity="0.7" />
          <path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#991b1b" stroke="#facc15" strokeWidth="2.4" />
          <circle cx="50" cy="38" r="16" fill="#fecaca" stroke="#991b1b" strokeWidth="2" />
          <circle cx="44" cy="38" r="3" fill="#fde047" />
          <circle cx="56" cy="38" r="3" fill="#fde047" />
          <path d="M36 74 L50 62 L64 74" fill="none" stroke="#facc15" strokeWidth="2.8" />
        </svg>
      );
    }

    case 'king_killmonger_mv': {
      const gold = color === 'w' ? '#facc15' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141006" />
          <polygon points="28,22 38,38 22,42" fill="#0f172a" stroke={gold} strokeWidth="2" />
          <polygon points="72,22 62,38 78,42" fill="#0f172a" stroke={gold} strokeWidth="2" />
          <path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#111827" stroke={gold} strokeWidth="2.6" />
          <ellipse cx="50" cy="40" rx="18" ry="20" fill="#0f172a" stroke={gold} strokeWidth="2" />
          <polygon points="38,38 47,42 38,44" fill={gold} />
          <polygon points="62,38 53,42 62,44" fill={gold} />
          <path d="M32 68 L50 78 L68 68" fill="none" stroke={gold} strokeWidth="3.2" />
        </svg>
      );
    }

    case 'black_bolt_inhuman': {
      const silver = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090c14" />
          <path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#0f172a" stroke={silver} strokeWidth="2.2" />
          <ellipse cx="50" cy="42" rx="17" ry="20" fill="#111827" stroke={silver} strokeWidth="2" />
          <path d="M40 24 L40 10 L50 18 L60 10 L60 24" fill="none" stroke={silver} strokeWidth="3" />
          <rect x="39" y="40" width="8" height="4" fill="#f8fafc" />
          <rect x="53" y="40" width="8" height="4" fill="#f8fafc" />
        </svg>
      );
    }

    case 'kenpachi_zaraki': {
      const aura = color === 'w' ? '#facc15' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140908" />
          <polygon points="18,32 34,12 44,28 54,6 62,28 76,12 84,36 74,48 26,48" fill="#0f172a" stroke={aura} strokeWidth="2" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#1e293b" stroke={aura} strokeWidth="2.4" />
          <circle cx="50" cy="44" r="16" fill="#fed7aa" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="58" cy="42" rx="5" ry="6" fill="#09090b" />
          <circle cx="42" cy="42" r="2.8" fill={aura} />
          <path d="M40 54 L60 51" stroke="#dc2626" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'kaguya_otsutsuki': {
      const chak = color === 'w' ? '#f8fafc' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120c1a" />
          <polygon points="36,26 24,8 44,20" fill="#991b1b" />
          <polygon points="64,26 76,8 56,20" fill="#991b1b" />
          <path d="M14 96 L26 52 L74 52 L86 96 Z" fill={chak} stroke="#a855f7" strokeWidth="2.2" />
          <circle cx="50" cy="40" r="16" fill="#f8fafc" stroke="#1e1b4b" strokeWidth="2" />
          <circle cx="50" cy="30" r="4" fill="#ef4444" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="43" cy="42" r="2.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <circle cx="57" cy="42" r="2.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    }

    case 'isshiki_otsutsuki': {
      const gold = color === 'w' ? '#facc15' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#11090c" />
          <path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="50" cy="40" r="17" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M64 26 L82 14 L70 36 Z" fill="#0f172a" stroke={gold} strokeWidth="1.6" />
          <circle cx="43" cy="42" r="3" fill="#0f172a" />
          <circle cx="57" cy="42" r="3.8" fill={gold} />
          <rect x="44" y="64" width="12" height="12" fill="#09090b" stroke={gold} strokeWidth="1.6" />
        </svg>
      );
    }

    case 'shigaraki_tomura': {
      const decay = color === 'w' ? '#a855f7' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120914" />
          <path d="M18 96 L26 52 L74 52 L82 96 Z" fill="#18181b" stroke={decay} strokeWidth="2.2" />
          <circle cx="50" cy="38" r="18" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <path d="M32 34 Q50 18 68 34" fill="#e2e8f0" />
          <path d="M36 44 L48 54 L64 44" fill="none" stroke="#f8fafc" strokeWidth="3.5" />
          <circle cx="44" cy="39" r="3" fill="#ef4444" />
          <circle cx="56" cy="39" r="3" fill="#ef4444" />
        </svg>
      );
    }

    case 'doflamingo_op': {
      const pink = color === 'w' ? '#ec4899' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0612" />
          <path d="M8 96 Q20 42 50 48 Q80 42 92 96 Z" fill={pink} stroke="#fdf2f8" strokeWidth="2" />
          <circle cx="50" cy="36" r="16" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <polygon points="34,34 48,38 36,42" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
          <polygon points="66,34 52,38 64,42" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
          <path d="M40 46 Q50 54 60 46" fill="none" stroke="#09090b" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'mihawk_dracule': {
      const lime = color === 'w' ? '#22c55e' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c0f0a" />
          <ellipse cx="50" cy="28" rx="34" ry="8" fill="#18181b" stroke={lime} strokeWidth="2" />
          <path d="M36 28 L42 12 L58 12 L64 28 Z" fill="#18181b" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#7f1d1d" stroke={lime} strokeWidth="2.2" />
          <circle cx="50" cy="42" r="14" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="42" r="3" fill="#facc15" />
          <circle cx="56" cy="42" r="3" fill="#facc15" />
          <line x1="78" y1="88" x2="26" y2="14" stroke="#22c55e" strokeWidth="2.5" opacity="0.55" />
        </svg>
      );
    }

    case 'kars_ultimate': {
      const prism = color === 'w' ? '#a855f7' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120918" />
          <path d="M6 26 L36 46 L18 76 Z" fill="#e2e8f0" stroke={prism} strokeWidth="2" />
          <path d="M94 26 L64 46 L82 76 Z" fill="#e2e8f0" stroke={prism} strokeWidth="2" />
          <path d="M26 96 L34 52 L66 52 L74 96 Z" fill="#312e81" stroke={prism} strokeWidth="2.2" />
          <circle cx="50" cy="38" r="15" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="38" r="2.8" fill="#dc2626" />
          <circle cx="56" cy="38" r="2.8" fill="#dc2626" />
        </svg>
      );
    }

    case 'rem_oni_rezero': {
      const ice = color === 'w' ? '#38bdf8' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#07121c" />
          <polygon points="50,10 56,28 44,28" fill="#f8fafc" stroke={ice} strokeWidth="1.8" />
          <path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#0f172a" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="50" cy="42" r="17" fill={ice} stroke="#0f172a" strokeWidth="2" />
          <circle cx="50" cy="45" r="13" fill="#ffedd5" />
          <circle cx="44" cy="45" r="2.8" fill="#0ea5e9" />
          <circle cx="56" cy="45" r="2.8" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'gilgamesh_fate': {
      const gold = color === 'w' ? '#facc15' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181204" />
          <circle cx="50" cy="44" r="38" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M16 96 L24 52 L76 52 L84 96 Z" fill={gold} stroke="#7f1d1d" strokeWidth="2.4" />
          <polygon points="32,34 40,14 50,24 60,14 68,34" fill={gold} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="44" r="14" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.8" fill="#dc2626" />
          <circle cx="56" cy="44" r="2.8" fill="#dc2626" />
        </svg>
      );
    }

    case 'saber_artoria': {
      const blue = color === 'w' ? '#3b82f6' : '#0ea5e9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081020" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill={blue} stroke="#e2e8f0" strokeWidth="2.4" />
          <polygon points="34,36 42,16 50,26 58,16 66,36" fill="#facc15" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="44" r="14" fill="#fef3c7" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.6" fill="#10b981" />
          <circle cx="56" cy="44" r="2.6" fill="#10b981" />
        </svg>
      );
    }

    case 'yuno_grimoire': {
      const wind = color === 'w' ? '#10b981' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061410" />
          <polygon points="50,6 56,22 72,22 58,30 50,42 42,30 28,22 44,22" fill={wind} opacity="0.55" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#0f172a" stroke={wind} strokeWidth="2.4" />
          <circle cx="50" cy="42" r="15" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="42" r="2.8" fill="#facc15" />
          <circle cx="56" cy="42" r="2.8" fill="#facc15" />
        </svg>
      );
    }

    case 'tengen_uzui': {
      const flashy = color === 'w' ? '#f43f5e' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160a10" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#1e293b" stroke={flashy} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="16" fill="#fed7aa" stroke="#09090b" strokeWidth="2" />
          <rect x="32" y="26" width="36" height="8" fill="#f8fafc" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="50" cy="30" r="3" fill={flashy} />
          <circle cx="44" cy="42" r="2.8" fill="#ec4899" />
          <circle cx="56" cy="42" r="2.8" fill="#ec4899" />
        </svg>
      );
    }

    case 'hk_god_tamer': {
      const inf = color === 'w' ? '#f97316' : '#fbbf24';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140b05" />
          <path d="M18 96 L26 48 L74 48 L82 96 Z" fill="#475569" stroke={inf} strokeWidth="2.4" />
          <path d="M34 48 L26 16 L46 32 L54 32 L74 16 L66 48 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <circle cx="42" cy="40" r="3.5" fill={inf} />
          <circle cx="58" cy="40" r="3.5" fill={inf} />
        </svg>
      );
    }

    case 'hk_winged_nosk': {
      const glow = color === 'w' ? '#f97316' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120906" />
          <path d="M6 28 L34 48 L12 68 Z" fill="#09090b" stroke={glow} strokeWidth="2" />
          <path d="M94 28 L66 48 L88 68 Z" fill="#09090b" stroke={glow} strokeWidth="2" />
          <ellipse cx="50" cy="52" rx="18" ry="22" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="48" r="4" fill={glow} />
          <circle cx="58" cy="48" r="4" fill={glow} />
        </svg>
      );
    }

    case 'davoth_dark_lord': {
      const red = color === 'w' ? '#dc2626' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160404" />
          <path d="M10 96 L20 34 L50 12 L80 34 L90 96 Z" fill="#7f1d1d" stroke={red} strokeWidth="2.6" />
          <polygon points="34,32 66,32 62,64 50,72 38,64" fill="#1f2937" stroke={red} strokeWidth="2.2" />
          <rect x="38" y="42" width="10" height="4.5" fill="#fb923c" />
          <rect x="52" y="42" width="10" height="4.5" fill="#fb923c" />
          <circle cx="50" cy="80" r="6" fill="#ef4444" stroke="#facc15" strokeWidth="2" />
        </svg>
      );
    }

    case 'godrick_grafted': {
      const gold = color === 'w' ? '#facc15' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141006" />
          <path d="M12 96 L24 44 L76 44 L88 96 Z" fill="#334155" stroke={gold} strokeWidth="2.4" />
          <polygon points="34,32 42,14 50,24 58,14 66,32" fill={gold} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="44" r="14" fill="#d6d3d1" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.6" fill="#f97316" />
          <circle cx="56" cy="44" r="2.6" fill="#f97316" />
          <path d="M8 58 L26 68 M92 58 L74 68" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'hoarah_loux': {
      const gold = color === 'w' ? '#f59e0b' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180b06" />
          <path d="M14 96 L24 50 L76 50 L86 96 Z" fill="#9a3412" stroke={gold} strokeWidth="2.5" />
          <circle cx="50" cy="38" r="17" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <path d="M32 32 Q50 12 68 32" fill="#e2e8f0" />
          <circle cx="44" cy="38" r="3" fill="#dc2626" />
          <circle cx="56" cy="38" r="3" fill="#dc2626" />
        </svg>
      );
    }

    case 'pontiff_sulyvahn': {
      const fire = color === 'w' ? '#f97316' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0b1a" />
          <line x1="12" y1="88" x2="36" y2="12" stroke="#f97316" strokeWidth="4" />
          <line x1="88" y1="88" x2="64" y2="12" stroke="#a855f7" strokeWidth="4" />
          <path d="M24 96 L32 48 L68 48 L76 96 Z" fill="#1e1b4b" stroke={fire} strokeWidth="2.2" />
          <polygon points="38,16 62,16 58,48 42,48" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="36" r="4" fill={fire} />
        </svg>
      );
    }

    case 'soul_of_cinder': {
      const ember = color === 'w' ? '#f97316' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180804" />
          <path d="M16 96 L28 46 L72 46 L84 96 Z" fill="#1f2937" stroke={ember} strokeWidth="2.4" />
          <polygon points="34,28 42,10 50,24 58,10 66,28 60,52 40,52" fill="#374151" stroke={ember} strokeWidth="2" />
          <line x1="38" y1="40" x2="62" y2="40" stroke={ember} strokeWidth="3.5" />
          <circle cx="50" cy="70" r="6" fill={ember} />
        </svg>
      );
    }

    case 'thanatos_hades': {
      const soul = color === 'w' ? '#a855f7' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0614" />
          <path d="M18 96 L26 42 L74 42 L82 96 Z" fill="#1e1b4b" stroke={soul} strokeWidth="2.4" />
          <circle cx="50" cy="38" r="16" fill="#0f172a" stroke={soul} strokeWidth="2" />
          <circle cx="44" cy="38" r="3" fill="#fde047" />
          <circle cx="56" cy="38" r="3" fill="#fde047" />
          <path d="M72 16 Q94 34 74 56" fill="none" stroke={soul} strokeWidth="4" />
        </svg>
      );
    }

    case 'melinoe_hades2': {
      const moon = color === 'w' ? '#34d399' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071410" />
          <circle cx="50" cy="24" r="14" fill="none" stroke={moon} strokeWidth="2.6" />
          <path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#065f46" stroke="#f97316" strokeWidth="2.2" />
          <circle cx="50" cy="40" r="14" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="40" r="2.8" fill="#10b981" />
          <circle cx="56" cy="40" r="2.8" fill="#f97316" />
        </svg>
      );
    }

    case 'noelle_snowgrave': {
      const ice = color === 'w' ? '#38bdf8' : '#e0f2fe';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061220" />
          <path d="M36 28 L26 10 M64 28 L74 10" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#f8fafc" stroke={ice} strokeWidth="2.4" />
          <circle cx="50" cy="42" r="16" fill="#fef3c7" stroke={ice} strokeWidth="2" />
          <circle cx="44" cy="42" r="2.8" fill="#0284c7" />
          <circle cx="56" cy="42" r="2.8" fill="#0284c7" />
        </svg>
      );
    }

    case 'queen_deltarune': {
      const neon = color === 'w' ? '#22d3ee' : '#3b82f6';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#060e1f" />
          <path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#1e3a8a" stroke={neon} strokeWidth="2.4" />
          <path d="M32 48 L36 16 L64 16 L68 48 Z" fill="#f8fafc" stroke={neon} strokeWidth="2" />
          <rect x="34" y="28" width="32" height="10" fill="#09090b" stroke={neon} strokeWidth="1.8" />
          <text x="50" y="36" textAnchor="middle" fill={neon} fontSize="7" fontWeight="900">LMFAO</text>
        </svg>
      );
    }

    case 'roaring_titan': {
      const voidC = color === 'w' ? '#a855f7' : '#7c3aed';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06030d" />
          <path d="M22 32 L12 8 L34 22 M78 32 L88 8 L66 22" fill={voidC} />
          <path d="M14 96 L26 38 L50 22 L74 38 L86 96 Z" fill="#09090b" stroke={voidC} strokeWidth="2.8" />
          <circle cx="42" cy="48" r="4" fill="#f8fafc" />
          <circle cx="58" cy="48" r="4" fill="#f8fafc" />
          <path d="M40 68 L50 60 L60 68 L50 78 Z" fill={voidC} />
        </svg>
      );
    }

    // --- WAVE 13: APEX COSMIC, ANIME & SOULS LEGENDS ---
    case 'knull_symbiote': {
      const crim = color === 'w' ? '#dc2626' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0305" />
          <path d="M16 96 L26 44 L50 24 L74 44 L84 96 Z" fill="#09090b" stroke={crim} strokeWidth="2.6" />
          <ellipse cx="50" cy="40" rx="16" ry="20" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <path d="M36 38 L47 43 L36 45 Z" fill={crim} />
          <path d="M64 38 L53 43 L64 45 Z" fill={crim} />
          <path d="M34 72 Q50 58 66 72 L50 86 Z" fill={crim} />
          <polygon points="32,24 20,10 38,20" fill="#09090b" stroke={crim} strokeWidth="1.8" />
          <polygon points="68,24 80,10 62,20" fill="#09090b" stroke={crim} strokeWidth="1.8" />
        </svg>
      );
    }

    case 'thor_rune_king': {
      const rune = color === 'w' ? '#38bdf8' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06101c" />
          <circle cx="50" cy="44" r="38" fill="none" stroke={rune} strokeWidth="2" strokeDasharray="6 3" />
          <path d="M16 96 L26 52 L74 52 L84 96 Z" fill="#1e3a8a" stroke={rune} strokeWidth="2.4" />
          <polygon points="30,36 16,18 36,28" fill="#f8fafc" />
          <polygon points="70,36 84,18 64,28" fill="#f8fafc" />
          <circle cx="50" cy="42" r="15" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="42" r="3" fill={rune} />
          <circle cx="56" cy="42" r="3" fill={rune} />
        </svg>
      );
    }

    case 'apocalypse_xmen': {
      const cel = color === 'w' ? '#6366f1' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090a1a" />
          <path d="M14 96 L24 44 L76 44 L86 96 Z" fill="#1e3a8a" stroke={cel} strokeWidth="2.5" />
          <polygon points="32,26 68,26 66,64 50,72 34,64" fill="#64748b" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="42" r="3" fill="#ef4444" />
          <circle cx="58" cy="42" r="3" fill="#ef4444" />
          <text x="50" y="84" textAnchor="middle" fill={cel} fontSize="18" fontWeight="900">A</text>
        </svg>
      );
    }

    case 'ghost_rider_cosmic': {
      const fire = color === 'w' ? '#f97316' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120608" />
          <circle cx="50" cy="40" r="30" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="2" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#0f172a" stroke={fire} strokeWidth="2.4" />
          <ellipse cx="50" cy="40" rx="14" ry="17" fill="#f8fafc" stroke={fire} strokeWidth="2.4" />
          <circle cx="44" cy="39" r="3.4" fill={fire} />
          <circle cx="56" cy="39" r="3.4" fill={fire} />
          <path d="M36 66 L64 78 M64 66 L36 78" stroke={fire} strokeWidth="3" />
        </svg>
      );
    }

    case 'mephisto_marvel': {
      const hell = color === 'w' ? '#e11d48' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180408" />
          <path d="M12 96 L24 44 L50 18 L76 44 L88 96 Z" fill={hell} stroke="#facc15" strokeWidth="2.4" />
          <polygon points="36,34 64,34 60,64 40,64" fill="#ef4444" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="3" fill="#fde047" />
          <circle cx="56" cy="44" r="3" fill="#fde047" />
          <path d="M40 55 Q50 61 60 55" fill="none" stroke="#09090b" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'hulk_worldbreaker': {
      const gamma = color === 'w' ? '#22c55e' : '#4ade80';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06160a" />
          <circle cx="50" cy="48" r="38" fill={gamma} opacity="0.22" />
          <path d="M10 96 L18 46 L82 46 L90 96 Z" fill="#16a34a" stroke={gamma} strokeWidth="2.6" />
          <rect x="34" y="24" width="32" height="30" rx="6" fill="#22c55e" stroke="#09090b" strokeWidth="2.2" />
          <rect x="38" y="34" width="8" height="4" fill="#fef08a" />
          <rect x="54" y="34" width="8" height="4" fill="#fef08a" />
          <path d="M38 46 L62 46" stroke="#f8fafc" strokeWidth="3.5" />
        </svg>
      );
    }

    case 'luffy_gear5': {
      const cloud = color === 'w' ? '#f8fafc' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#101324" />
          <path d="M14 54 Q26 14 50 18 Q74 14 86 54" fill="none" stroke={cloud} strokeWidth="9" strokeLinecap="round" />
          <path d="M20 96 L30 56 L70 56 L80 96 Z" fill={cloud} stroke="#facc15" strokeWidth="2.4" />
          <circle cx="50" cy="42" r="16" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <path d="M30 34 Q42 12 50 22 Q60 12 70 34" fill={cloud} stroke="#09090b" strokeWidth="1.6" />
          <circle cx="44" cy="41" r="3" fill="#dc2626" />
          <circle cx="56" cy="41" r="3" fill="#dc2626" />
          <path d="M38 48 Q50 58 62 48" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
        </svg>
      );
    }

    case 'gojo_shinjuku': {
      const purp = color === 'w' ? '#a855f7' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0618" />
          <circle cx="50" cy="76" r="12" fill={purp} opacity="0.85" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#0f172a" stroke={purp} strokeWidth="2.4" />
          <polygon points="28,36 38,14 50,24 62,14 72,36" fill="#f8fafc" />
          <circle cx="50" cy="44" r="14" fill="#ffedd5" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="44" cy="44" r="3.4" fill="#38bdf8" />
          <circle cx="56" cy="44" r="3.4" fill="#38bdf8" />
        </svg>
      );
    }

    case 'ichigo_true_bankai': {
      const gold = color === 'w' ? '#f59e0b' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140a04" />
          <path d="M62 28 L82 10 L70 36 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="1.8" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#09090b" stroke={gold} strokeWidth="2.4" />
          <polygon points="30,36 40,14 50,24 60,14 70,36" fill="#f97316" />
          <circle cx="50" cy="44" r="14" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="44" r="2.8" fill="#09090b" />
          <circle cx="56" cy="44" r="3.2" fill="#facc15" />
        </svg>
      );
    }

    case 'radahn_consort': {
      const light = color === 'w' ? '#fde047' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140e04" />
          <circle cx="50" cy="30" r="26" fill="none" stroke="#fde047" strokeWidth="2.6" />
          <path d="M14 96 L24 48 L76 48 L86 96 Z" fill="#b45309" stroke={light} strokeWidth="2.5" />
          <polygon points="32,34 22,12 40,26 60,26 78,12 68,34" fill="#dc2626" stroke="#facc15" strokeWidth="1.8" />
          <rect x="38" y="38" width="24" height="22" rx="3" fill="#fde68a" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="46" r="2.8" fill={light} />
          <circle cx="56" cy="46" r="2.8" fill={light} />
        </svg>
      );
    }

    case 'bayle_dread': {
      const magma = color === 'w' ? '#ea580c' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180804" />
          <path d="M6 34 L34 48 L12 72 Z" fill="#7c2d12" stroke={magma} strokeWidth="2" />
          <path d="M94 34 L66 48 L88 72 Z" fill="#7c2d12" stroke={magma} strokeWidth="2" />
          <path d="M22 96 L32 36 L50 18 L68 36 L78 96 Z" fill="#1f2937" stroke={magma} strokeWidth="2.5" />
          <circle cx="43" cy="44" r="3.4" fill="#facc15" />
          <circle cx="57" cy="44" r="3.4" fill="#facc15" />
          <path d="M40 58 L50 66 L60 58" fill="none" stroke={magma} strokeWidth="3" />
        </svg>
      );
    }

    case 'midra_frenzied': {
      const frenz = color === 'w' ? '#f59e0b' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160c02" />
          <circle cx="50" cy="36" r="24" fill={frenz} opacity="0.88" />
          <circle cx="50" cy="36" r="14" fill="#09090b" />
          <circle cx="50" cy="36" r="8" fill="#fef08a" />
          <path d="M18 96 L32 58 L68 58 L82 96 Z" fill="#78350f" stroke={frenz} strokeWidth="2.4" />
          <path d="M36 74 L64 74" stroke={frenz} strokeWidth="3" />
        </svg>
      );
    }

    // --- Wave 14: Pack A (Marvel Kozmik & X-Men) ---
    case 'eternity_marvel': {
      const edge = color === 'w' ? '#60a5fa' : '#a78bfa';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#030712" />
          <circle cx="50" cy="46" r="36" fill="#0f172a" stroke={edge} strokeWidth="2.4" />
          <circle cx="32" cy="34" r="2.2" fill="#e0f2fe" />
          <circle cx="66" cy="28" r="1.8" fill="#f5d0fe" />
          <circle cx="70" cy="54" r="2.4" fill="#7dd3fc" />
          <circle cx="36" cy="60" r="1.6" fill="#fde047" />
          <path d="M24 94 C26 60 36 32 50 18 C64 32 74 60 76 94 Z" fill="#09090b" stroke={edge} strokeWidth="2.6" />
          <path d="M40 36 L60 36 L50 56 Z" fill={edge} opacity="0.7" />
          <circle cx="50" cy="40" r="6" fill="#e0f2fe" />
        </svg>
      );
    }

    case 'living_tribunal': {
      const gold = color === 'w' ? '#facc15' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0804" />
          <circle cx="50" cy="44" r="34" fill="#451a03" opacity="0.45" />
          <path d="M18 96 L32 56 L68 56 L82 96 Z" fill={gold} stroke="#fef08a" strokeWidth="2" />
          <ellipse cx="32" cy="40" rx="11" ry="15" fill={gold} stroke="#78350f" strokeWidth="1.8" />
          <ellipse cx="68" cy="40" rx="11" ry="15" fill={gold} stroke="#78350f" strokeWidth="1.8" />
          <ellipse cx="50" cy="34" rx="15" ry="20" fill="#fde047" stroke="#fef9c3" strokeWidth="2.2" />
          <path d="M40 32 L60 32" stroke="#451a03" strokeWidth="3" />
          <circle cx="50" cy="44" r="4" fill="#78350f" />
        </svg>
      );
    }

    case 'molecule_man': {
      const cyan = color === 'w' ? '#38bdf8' : '#2dd4bf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05131c" />
          <circle cx="24" cy="28" r="7" fill="none" stroke={cyan} strokeWidth="2" />
          <circle cx="76" cy="26" r="6" fill="none" stroke={cyan} strokeWidth="2" />
          <circle cx="50" cy="50" r="34" fill="none" stroke={cyan} strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#1e293b" stroke={cyan} strokeWidth="2.2" />
          <circle cx="50" cy="38" r="16" fill="#0ea5e9" opacity="0.28" />
          <circle cx="50" cy="40" r="13" fill="#fed7aa" stroke={cyan} strokeWidth="2" />
          <path d="M42 36 L47 41 M58 36 L53 41" stroke="#0c4a6e" strokeWidth="2.2" />
          <path d="M44 47 L50 43 L56 47" stroke="#0ea5e9" strokeWidth="2" fill="none" />
        </svg>
      );
    }

    case 'franklin_richards': {
      const aura = color === 'w' ? '#38bdf8' : '#60a5fa';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040b18" />
          <circle cx="50" cy="44" r="30" fill={aura} opacity="0.22" />
          <circle cx="74" cy="28" r="9" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <circle cx="26" cy="32" r="5" fill="#fde047" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#1d4ed8" stroke="#e0f2fe" strokeWidth="2.2" />
          <circle cx="50" cy="74" r="9" fill="#0f172a" stroke="#e0f2fe" strokeWidth="2" />
          <text x="50" y="78" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="900">4</text>
          <circle cx="50" cy="40" r="14" fill="#fde68a" stroke={aura} strokeWidth="2" />
          <path d="M36 36 C40 20 60 20 64 36 Z" fill="#facc15" />
        </svg>
      );
    }

    case 'scarlet_witch_hom': {
      const hex = color === 'w' ? '#f43f5e' : '#e11d48';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a040a" />
          <circle cx="50" cy="46" r="32" fill={hex} opacity="0.28" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#881337" stroke={hex} strokeWidth="2.4" />
          <path d="M28 60 C24 38 30 22 50 18 C70 22 76 38 72 60 Z" fill="#4c0519" />
          <circle cx="50" cy="42" r="13" fill="#fecdd3" />
          <path d="M30 34 L42 18 L50 32 L58 18 L70 34 L62 38 L50 32 L38 38 Z" fill={hex} stroke="#fda4af" strokeWidth="1.6" />
          <circle cx="45" cy="42" r="2.2" fill="#ffe4e6" />
          <circle cx="55" cy="42" r="2.2" fill="#ffe4e6" />
        </svg>
      );
    }

    case 'onslaught_xmen': {
      const psi = color === 'w' ? '#c084fc' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14061e" />
          <path d="M10 96 L22 44 L78 44 L90 96 Z" fill="#312e81" stroke={psi} strokeWidth="2.6" />
          <path d="M22 44 L50 16 L78 44 L66 56 L34 56 Z" fill="#4c1d95" stroke="#e9d5ff" strokeWidth="2" />
          <path d="M36 42 L48 48 L36 50 Z M64 42 L52 48 L64 50 Z" fill="#fef08a" />
          <circle cx="50" cy="70" r="10" fill={psi} opacity="0.85" />
          <path d="M14 48 L28 32 M86 48 L72 32" stroke="#e879f9" strokeWidth="4" />
        </svg>
      );
    }

    case 'magneto_omega': {
      const mag = color === 'w' ? '#dc2626' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140511" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#c084fc" strokeWidth="2" strokeDasharray="8 5" />
          <path d="M16 96 L30 56 L70 56 L84 96 Z" fill="#7f1d1d" stroke="#c084fc" strokeWidth="2.2" />
          <path d="M26 52 C26 24 74 24 74 52 L66 56 L58 38 L50 48 L42 38 L34 56 Z" fill={mag} stroke="#f5d0fe" strokeWidth="2" />
          <rect x="38" y="42" width="24" height="10" rx="3" fill="#09090b" />
          <circle cx="44" cy="46" r="2.6" fill="#fef9c3" />
          <circle cx="56" cy="46" r="2.6" fill="#fef9c3" />
        </svg>
      );
    }

    case 'jean_grey_white_crown': {
      const gold = color === 'w' ? '#fef9c3' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1204" />
          <path d="M10 38 Q32 22 50 46 Q68 22 90 38 Q74 62 50 56 Q26 62 10 38 Z" fill="#f59e0b" opacity="0.65" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill={gold} stroke="#eab308" strokeWidth="2.4" />
          <path d="M40 62 L50 78 L60 62" fill="none" stroke="#d97706" strokeWidth="3" />
          <circle cx="50" cy="40" r="14" fill="#fffbeb" stroke="#fde047" strokeWidth="2" />
          <path d="M32 34 L50 14 L68 34" fill="none" stroke="#fef08a" strokeWidth="2.8" />
          <circle cx="45" cy="40" r="2.4" fill="#f59e0b" />
          <circle cx="55" cy="40" r="2.4" fill="#f59e0b" />
        </svg>
      );
    }

    case 'sentry_golden_guardian': {
      const sun = color === 'w' ? '#facc15' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10121e" />
          <circle cx="50" cy="44" r="34" fill={sun} opacity="0.28" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.6" />
          <polygon points="50,58 64,74 50,86 36,74" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <circle cx="50" cy="38" r="14" fill="#fde68a" />
          <path d="M32 36 C36 16 64 16 68 36 L62 46 L50 30 L38 46 Z" fill="#f59e0b" />
          <circle cx="45" cy="39" r="2.4" fill="#fef9c3" />
          <circle cx="55" cy="39" r="2.4" fill="#fef9c3" />
        </svg>
      );
    }

    // --- Wave 14: Pack B (DC Kozmik) ---
    case 'dr_manhattan': {
      const blue = color === 'w' ? '#38bdf8' : '#0ea5e9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#02101f" />
          <circle cx="50" cy="46" r="36" fill={blue} opacity="0.28" />
          <ellipse cx="50" cy="44" rx="34" ry="11" fill="none" stroke="#bae6fd" strokeWidth="1.5" transform="rotate(-28 50 44)" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill={blue} stroke="#e0f2fe" strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="15" ry="18" fill="#7dd3fc" stroke="#e0f2fe" strokeWidth="2" />
          <circle cx="50" cy="29" r="5" fill="none" stroke="#0369a1" strokeWidth="1.8" />
          <circle cx="50" cy="29" r="1.8" fill="#0c4a6e" />
          <circle cx="44" cy="41" r="2.6" fill="#ffffff" />
          <circle cx="56" cy="41" r="2.6" fill="#ffffff" />
        </svg>
      );
    }

    case 'anti_monitor': {
      const antim = color === 'w' ? '#38bdf8' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0b18" />
          <path d="M12 96 L24 44 L76 44 L88 96 Z" fill="#1e293b" stroke={antim} strokeWidth="2.8" />
          <rect x="30" y="22" width="40" height="34" rx="6" fill="#334155" stroke={antim} strokeWidth="2.4" />
          <path d="M36 44 L64 44 M38 38 L62 38" stroke="#0f172a" strokeWidth="3" />
          <circle cx="42" cy="32" r="4" fill={antim} />
          <circle cx="58" cy="32" r="4" fill={antim} />
          <circle cx="50" cy="70" r="11" fill={antim} opacity="0.85" />
          <path d="M22 24 L34 32 M78 24 L66 32" stroke="#94a3b8" strokeWidth="3.5" />
        </svg>
      );
    }

    case 'lucifer_morningstar': {
      const wing = color === 'w' ? '#f8fafc' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140e06" />
          <path d="M6 26 Q28 18 42 54 L16 68 Z" fill={wing} stroke="#d97706" strokeWidth="1.6" opacity="0.92" />
          <path d="M94 26 Q72 18 58 54 L84 68 Z" fill={wing} stroke="#d97706" strokeWidth="1.6" opacity="0.92" />
          <path d="M28 96 L36 58 L64 58 L72 96 Z" fill="#09090b" stroke="#facc15" strokeWidth="2.2" />
          <path d="M44 58 L50 76 L56 58 Z" fill="#f8fafc" />
          <circle cx="50" cy="40" r="13" fill="#fef3c7" stroke="#eab308" strokeWidth="1.8" />
          <path d="M36 32 L50 22 L64 32 Z" fill="#f59e0b" />
          <circle cx="45" cy="40" r="2.1" fill="#dc2626" />
          <circle cx="55" cy="40" r="2.1" fill="#dc2626" />
        </svg>
      );
    }

    case 'cosmic_armor_superman': {
      const core = color === 'w' ? '#38bdf8' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#080c1c" />
          <circle cx="50" cy="46" r="36" fill={core} opacity="0.22" />
          <path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.6" />
          <polygon points="36,60 64,60 50,82" fill="#dc2626" stroke="#facc15" strokeWidth="2.2" />
          <circle cx="50" cy="36" r="15" fill="#1e293b" stroke="#e0f2fe" strokeWidth="2.4" />
          <path d="M40 36 L47 36 M53 36 L60 36" stroke="#ef4444" strokeWidth="4" />
          <path d="M36 22 L50 12 L64 22" fill="none" stroke={core} strokeWidth="2.5" />
        </svg>
      );
    }

    case 'flash_wally_west': {
      const bolt = color === 'w' ? '#facc15' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1b0708" />
          <path d="M10 34 L28 40 L18 48 L36 56" fill="none" stroke={bolt} strokeWidth="3" />
          <path d="M90 34 L72 40 L82 48 L64 56" fill="none" stroke={bolt} strokeWidth="3" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#b91c1c" stroke={bolt} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="15" fill="#dc2626" stroke={bolt} strokeWidth="2.2" />
          <path d="M40 46 Q50 54 60 46 Z" fill="#fde68a" />
          <path d="M41 36 L47 38 M59 36 L53 38" stroke="#ffffff" strokeWidth="3" />
          <path d="M53 60 L44 74 L52 74 L46 88" fill="none" stroke="#fef08a" strokeWidth="3.2" />
        </svg>
      );
    }

    case 'batman_who_laughs': {
      const grim = color === 'w' ? '#e2e8f0' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09090b" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#18181b" stroke={grim} strokeWidth="2.2" />
          <path d="M32 48 L32 16 L43 34 L57 34 L68 16 L68 48 Z" fill="#09090b" stroke={grim} strokeWidth="2" />
          <path d="M24 38 L76 38" stroke="#94a3b8" strokeWidth="3.5" />
          <path d="M34 33 L38 43 M44 33 L48 43 M52 33 L56 43 M62 33 L66 43" stroke="#e2e8f0" strokeWidth="2" />
          <path d="M36 52 Q50 66 64 52" fill="none" stroke="#ef4444" strokeWidth="3.6" />
          <path d="M38 53 L62 53" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );
    }

    case 'doomsday_hunter': {
      const bone = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c140e" />
          <path d="M12 96 L24 46 L76 46 L88 96 Z" fill="#3f3f46" stroke="#84cc16" strokeWidth="2.2" />
          <path d="M22 48 L14 34 L28 38 M78 48 L86 34 L72 38 M34 26 L30 14 L42 22 M66 26 L70 14 L58 22" fill={bone} stroke="#09090b" strokeWidth="1.5" />
          <ellipse cx="50" cy="40" rx="18" ry="18" fill="#64748b" stroke={bone} strokeWidth="2.2" />
          <circle cx="42" cy="37" r="3.4" fill="#ef4444" />
          <circle cx="58" cy="37" r="3.4" fill="#ef4444" />
          <path d="M38 48 L62 48" stroke={bone} strokeWidth="3" strokeDasharray="4 2" />
        </svg>
      );
    }

    case 'brainiac_coluan': {
      const br = color === 'w' ? '#22c55e' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04110b" />
          <circle cx="50" cy="42" r="36" fill="none" stroke={br} strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#1e293b" stroke={br} strokeWidth="2.4" />
          <ellipse cx="50" cy="40" rx="16" ry="20" fill="#16a34a" stroke="#86efac" strokeWidth="2" />
          <circle cx="50" cy="28" r="3.5" fill="#e879f9" />
          <circle cx="42" cy="34" r="3" fill="#e879f9" />
          <circle cx="58" cy="34" r="3" fill="#e879f9" />
          <path d="M40 44 L47 44 M53 44 L60 44" stroke="#f0fdf4" strokeWidth="2.6" />
        </svg>
      );
    }

    case 'spectre_dc': {
      const cloak = color === 'w' ? '#16a34a' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041009" />
          <path d="M18 96 L28 32 L50 16 L72 32 L82 96 Z" fill={cloak} stroke="#86efac" strokeWidth="2.4" />
          <path d="M32 48 C32 28 68 28 68 48 L64 62 L36 62 Z" fill="#052e16" />
          <circle cx="43" cy="45" r="3.6" fill="#fef9c3" />
          <circle cx="57" cy="45" r="3.6" fill="#fef9c3" />
          <path d="M38 72 L62 72" stroke="#86efac" strokeWidth="2.6" />
        </svg>
      );
    }

    // --- Wave 14: Pack C (Anime Tanrıları) ---
    case 'featherine_augustus': {
      const halo = color === 'w' ? '#f43f5e' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12050d" />
          <path d="M20 30 Q50 4 80 30 Q68 40 50 28 Q32 40 20 30 Z" fill="none" stroke={halo} strokeWidth="5" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#4c0519" stroke="#fde047" strokeWidth="2.2" />
          <circle cx="50" cy="42" r="14" fill="#ffe4e6" />
          <path d="M34 38 C36 22 64 22 66 38 L72 64 L62 56 L38 56 L28 64 Z" fill="#1e1b4b" />
          <circle cx="45" cy="43" r="2.2" fill="#dc2626" />
          <circle cx="55" cy="43" r="2.2" fill="#dc2626" />
          <circle cx="50" cy="68" r="5" fill="#fde047" />
        </svg>
      );
    }

    case 'anos_voldigoad': {
      const mag = color === 'w' ? '#ef4444' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0409" />
          <circle cx="50" cy="50" r="38" fill="none" stroke={mag} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#09090b" stroke={mag} strokeWidth="2.4" />
          <path d="M40 56 L50 74 L60 56" fill="none" stroke="#f8fafc" strokeWidth="2.5" />
          <circle cx="50" cy="40" r="14" fill="#fde68a" />
          <path d="M32 38 L38 18 L48 26 L56 16 L66 38 Z" fill="#18181b" />
          <circle cx="44" cy="41" r="2.8" fill={mag} />
          <circle cx="56" cy="41" r="2.8" fill={mag} />
        </svg>
      );
    }

    case 'anti_spiral': {
      const line = color === 'w' ? '#f8fafc' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#030306" />
          <circle cx="50" cy="50" r="36" fill="none" stroke={line} strokeWidth="1.6" strokeDasharray="3 5" />
          <path d="M22 96 L36 52 L64 52 L78 96 Z" fill="#000000" stroke={line} strokeWidth="2.4" />
          <path d="M34 48 C34 22 66 22 66 48 L58 56 L42 56 Z" fill="#000000" stroke={line} strokeWidth="2.4" />
          <ellipse cx="43" cy="39" rx="3" ry="5" fill={line} />
          <ellipse cx="57" cy="39" rx="3" ry="5" fill={line} />
          <path d="M36 48 L44 45 L50 49 L56 45 L64 48" fill="none" stroke={line} strokeWidth="2" />
        </svg>
      );
    }

    case 'zamasu_fused': {
      const halo = color === 'w' ? '#f8fafc' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10061a" />
          <circle cx="50" cy="44" r="36" fill="none" stroke={halo} strokeWidth="4.2" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#581c87" stroke="#facc15" strokeWidth="2.2" />
          <circle cx="50" cy="42" r="13" fill="#86efac" />
          <path d="M32 36 L44 12 L54 24 L66 14 L68 38 Z" fill="#f8fafc" />
          <circle cx="45" cy="42" r="2.2" fill="#0f172a" />
          <circle cx="55" cy="42" r="2.2" fill="#0f172a" />
        </svg>
      );
    }

    case 'jiren_full_power': {
      const fire = color === 'w' ? '#ef4444' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180505" />
          <circle cx="50" cy="48" r="36" fill={fire} opacity="0.34" />
          <path d="M12 96 L24 50 L76 50 L88 96 Z" fill="#991b1b" stroke="#fca5a5" strokeWidth="2.4" />
          <path d="M36 52 L64 52 L58 76 L42 76 Z" fill="#18181b" />
          <ellipse cx="50" cy="36" rx="16" ry="18" fill="#cbd5e1" stroke={fire} strokeWidth="2.2" />
          <ellipse cx="42" cy="35" rx="4" ry="5" fill="#09090b" />
          <ellipse cx="58" cy="35" rx="4" ry="5" fill="#09090b" />
        </svg>
      );
    }

    case 'yuji_shinjuku': {
      const black = color === 'w' ? '#ef4444' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#150408" />
          <path d="M16 42 L34 52 L24 60" fill="none" stroke={black} strokeWidth="3.5" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#1e293b" stroke={black} strokeWidth="2.4" />
          <rect x="38" y="54" width="24" height="10" rx="3" fill="#be123c" />
          <circle cx="50" cy="40" r="14" fill="#fde68a" />
          <path d="M34 36 L40 20 L50 28 L60 20 L66 36 Z" fill="#fb7185" />
          <path d="M40 44 L44 48 M60 44 L56 48" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="44" cy="40" r="2.2" fill="#09090b" />
          <circle cx="56" cy="40" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'renji_true_bankai': {
      const crim = color === 'w' ? '#dc2626' : '#f97316';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140605" />
          <path d="M14 36 Q28 18 50 28 Q72 18 86 36" fill="none" stroke="#991b1b" strokeWidth="7" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#18181b" stroke={crim} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#fed7aa" />
          <path d="M32 34 L36 16 L50 26 L64 16 L68 34 Z" fill="#dc2626" />
          <path d="M36 28 L64 28" stroke="#09090b" strokeWidth="3.5" strokeDasharray="5 3" />
          <circle cx="44" cy="41" r="2.2" fill="#09090b" />
          <circle cx="56" cy="41" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'madara_juubidara': {
      const orb = color === 'w' ? '#f8fafc' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#100a14" />
          <circle cx="24" cy="30" r="5" fill="#09090b" stroke={orb} strokeWidth="2" />
          <circle cx="76" cy="30" r="5" fill="#09090b" stroke={orb} strokeWidth="2" />
          <circle cx="50" cy="14" r="5" fill="#09090b" stroke={orb} strokeWidth="2" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="50" cy="40" r="14" fill="#f1f5f9" />
          <path d="M32 42 L40 18 L50 26 L60 18 L68 42 Z" fill="#f8fafc" />
          <circle cx="50" cy="29" r="3.2" fill="#e11d48" />
          <circle cx="44" cy="41" r="2.6" fill="#a855f7" />
          <circle cx="56" cy="41" r="2.6" fill="#a855f7" />
        </svg>
      );
    }

    case 'whitebeard_prime': {
      const quake = color === 'w' ? '#f8fafc' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c111d" />
          <path d="M12 96 L24 50 L76 50 L88 96 Z" fill="#f8fafc" stroke="#f59e0b" strokeWidth="2.6" />
          <circle cx="50" cy="40" r="14" fill="#fed7aa" />
          <path d="M24 44 C32 62 68 62 76 44 L66 44 C58 50 42 50 34 44 Z" fill={quake} stroke="#cbd5e1" strokeWidth="1.6" />
          <path d="M35 30 L65 30" stroke="#09090b" strokeWidth="5" />
          <circle cx="44" cy="39" r="2.2" fill="#09090b" />
          <circle cx="56" cy="39" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    // --- Wave 14: Pack D (Oyun, Souls & Özgün) ---
    case 'ashen_one_ds3': {
      const ember = color === 'w' ? '#f97316' : '#fbbf24';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120a06" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#334155" stroke={ember} strokeWidth="2.2" />
          <path d="M36 52 L38 22 L50 14 L62 22 L64 52 Z" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M40 36 L60 36" stroke="#09090b" strokeWidth="4" />
          <path d="M44 36 L56 36" stroke={ember} strokeWidth="2" />
          <circle cx="28" cy="28" r="3" fill={ember} />
          <circle cx="72" cy="36" r="2.5" fill={ember} />
        </svg>
      );
    }

    case 'tarnished_elden_lord': {
      const gold = color === 'w' ? '#facc15' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#101218" />
          <path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#1e293b" stroke={gold} strokeWidth="2.4" />
          <path d="M34 52 L38 22 L50 12 L62 22 L66 52 Z" fill="#64748b" stroke="#f8fafc" strokeWidth="2" />
          <path d="M34 26 L66 26" stroke={gold} strokeWidth="3" />
          <path d="M50 32 L50 48 M40 38 L60 38" stroke="#09090b" strokeWidth="3.5" />
          <path d="M36 80 L64 80" stroke={gold} strokeWidth="3" />
        </svg>
      );
    }

    case 'marika_eternal': {
      const rune = color === 'w' ? '#fef08a' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#181203" />
          <circle cx="50" cy="40" r="34" fill={rune} opacity="0.24" />
          <path d="M50 10 L50 86 M30 34 Q50 54 70 34 M34 58 A16 16 0 0 0 66 58" fill="none" stroke={rune} strokeWidth="2.4" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#18181b" stroke={rune} strokeWidth="2.2" />
          <circle cx="50" cy="40" r="12" fill="#fef3c7" />
          <path d="M36 38 C38 22 62 22 64 38 Z" fill="#facc15" />
        </svg>
      );
    }

    case 'placidusax_elden': {
      const storm = color === 'w' ? '#f59e0b' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#150d05" />
          <path d="M12 40 L34 22 L44 50 Z" fill="#78350f" stroke={storm} strokeWidth="2.2" />
          <path d="M88 40 L66 22 L56 50 Z" fill="#78350f" stroke={storm} strokeWidth="2.2" />
          <path d="M24 96 L34 52 L66 52 L76 96 Z" fill="#451a03" stroke="#facc15" strokeWidth="2.4" />
          <circle cx="32" cy="36" r="4" fill="#fde047" />
          <circle cx="68" cy="36" r="4" fill="#fde047" />
          <path d="M50 52 L50 88" stroke={storm} strokeWidth="3.2" />
        </svg>
      );
    }

    case 'doom_slayer_eternal': {
      const visor = color === 'w' ? '#f59e0b' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10180d" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#3f6212" stroke="#84cc16" strokeWidth="2.4" />
          <path d="M30 52 L34 20 L66 20 L70 52 Z" fill="#365314" stroke="#a3e635" strokeWidth="2.2" />
          <polygon points="36,34 64,34 58,46 42,46" fill={visor} stroke="#09090b" strokeWidth="2" />
          <path d="M50 16 L50 28 M44 22 L56 22" stroke="#ef4444" strokeWidth="2.5" />
        </svg>
      );
    }

    case 'kratos_ragnarok': {
      const tat = color === 'w' ? '#dc2626' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120c0c" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#78350f" stroke="#cbd5e1" strokeWidth="2.2" />
          <ellipse cx="50" cy="40" rx="15" ry="18" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <path d="M36 28 L46 42 L42 54" fill="none" stroke={tat} strokeWidth="5" />
          <path d="M36 46 C42 60 58 60 64 46 Z" fill="#3f3f46" />
          <circle cx="44" cy="39" r="2.2" fill="#09090b" />
          <circle cx="56" cy="39" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'vergil_sin_dt': {
      const ice = color === 'w' ? '#38bdf8' : '#818cf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040b18" />
          <path d="M22 44 L14 14 L38 30 Z M78 44 L86 14 L62 30 Z" fill="#1e3a8a" stroke={ice} strokeWidth="2.2" />
          <path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#0f172a" stroke={ice} strokeWidth="2.4" />
          <path d="M34 48 L50 20 L66 48 L58 56 L42 56 Z" fill="#1e293b" stroke={ice} strokeWidth="2" />
          <path d="M40 42 L48 44 M60 42 L52 44" stroke={ice} strokeWidth="3.5" />
          <path d="M50 56 L50 86" stroke={ice} strokeWidth="3" />
        </svg>
      );
    }

    case 'artorias_abyss': {
      const abyss = color === 'w' ? '#3b82f6' : '#6366f1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#050814" />
          <path d="M28 24 Q50 4 74 30 L64 38 Z" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.8" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#1e293b" stroke={abyss} strokeWidth="2.4" />
          <path d="M36 52 L40 22 L50 12 L60 22 L64 52 Z" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M42 36 L58 36 L50 50 Z" fill="#000000" />
          <circle cx="46" cy="39" r="1.8" fill="#60a5fa" />
          <circle cx="54" cy="39" r="1.8" fill="#60a5fa" />
        </svg>
      );
    }

    case 'void_emperor_omega': {
      const ring = color === 'w' ? '#e879f9' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070212" />
          <circle cx="50" cy="46" r="38" fill="none" stroke={ring} strokeWidth="2.2" />
          <circle cx="50" cy="46" r="28" fill="#1e1b4b" stroke="#facc15" strokeWidth="1.8" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#09090b" stroke={ring} strokeWidth="2.4" />
          <path d="M34 32 L44 16 L50 28 L56 16 L66 32 Z" fill="#facc15" stroke="#fef9c3" strokeWidth="1.4" />
          <circle cx="50" cy="46" r="10" fill="#000000" stroke={ring} strokeWidth="2.4" />
          <circle cx="50" cy="46" r="4" fill="#fef9c3" />
        </svg>
      );
    }

    // --- Wave 15: Pack A (Marvel Zirve & Multiverse) ---
    case 'toaa_avatar': {
      const gold = color === 'w' ? '#fde047' : '#fef9c3';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1302" />
          <circle cx="50" cy="46" r="40" fill={gold} opacity="0.3" />
          <circle cx="50" cy="46" r="28" fill="none" stroke={gold} strokeWidth="2" />
          <path d="M50 8 L54 26 L70 16 L60 32 L78 36 L60 44 L72 60 L54 52 L50 70 L46 52 L28 60 L40 44 L22 36 L40 32 L30 16 L46 26 Z" fill={gold} opacity="0.45" />
          <path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#fffbeb" stroke="#eab308" strokeWidth="2.4" />
          <circle cx="50" cy="42" r="14" fill="#ffffff" stroke="#facc15" strokeWidth="2.6" />
          <circle cx="50" cy="42" r="5" fill="#f59e0b" />
        </svg>
      );
    }

    case 'lifebringer_galactus': {
      const gold = color === 'w' ? '#facc15' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061326" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#0284c7" stroke={gold} strokeWidth="2.6" />
          <path d="M22 46 L12 18 L34 32 L50 18 L66 32 L88 18 L78 46 Z" fill={gold} stroke="#fef9c3" strokeWidth="1.8" />
          <rect x="34" y="34" width="32" height="22" rx="6" fill="#0369a1" stroke={gold} strokeWidth="2" />
          <circle cx="43" cy="43" r="3" fill="#fef08a" />
          <circle cx="57" cy="43" r="3" fill="#fef08a" />
          <circle cx="50" cy="74" r="9" fill="#fde047" opacity="0.88" />
        </svg>
      );
    }

    case 'god_of_stories_loki': {
      const em = color === 'w' ? '#22c55e' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04150a" />
          <path d="M14 96 Q32 40 50 16 Q68 40 86 96" fill="none" stroke={em} strokeWidth="2.2" opacity="0.55" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#14532d" stroke="#facc15" strokeWidth="2.4" />
          <path d="M28 38 Q22 12 42 26 M72 38 Q78 12 58 26" fill="none" stroke="#facc15" strokeWidth="5" />
          <circle cx="50" cy="40" r="13" fill="#fde68a" />
          <path d="M36 34 C40 24 60 24 64 34 Z" fill="#09090b" />
          <circle cx="45" cy="41" r="2.2" fill={em} />
          <circle cx="55" cy="41" r="2.2" fill={em} />
        </svg>
      );
    }

    case 'king_in_black_eddie': {
      const sym = color === 'w' ? '#c084fc' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090512" />
          <path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#09090b" stroke={sym} strokeWidth="2.4" />
          <path d="M34 62 L50 74 L66 62 L58 84 L50 78 L42 84 Z" fill={sym} />
          <ellipse cx="50" cy="38" rx="16" ry="18" fill="#09090b" stroke="#f8fafc" strokeWidth="2" />
          <path d="M36 34 Q44 26 48 40 Z M64 34 Q56 26 52 40 Z" fill="#ffffff" />
          <path d="M38 48 Q50 56 62 48" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeDasharray="3 2" />
        </svg>
      );
    }

    case 'immortal_hulk_toba': {
      const rad = color === 'w' ? '#84cc16' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#071204" />
          <circle cx="50" cy="48" r="36" fill={rad} opacity="0.28" />
          <path d="M10 96 L20 46 L80 46 L90 96 Z" fill="#365314" stroke={rad} strokeWidth="2.6" />
          <ellipse cx="50" cy="36" rx="18" ry="18" fill="#4d7c0f" stroke="#bef264" strokeWidth="2" />
          <path d="M34 28 L66 28 L62 18 L38 18 Z" fill="#09090b" />
          <circle cx="42" cy="36" r="3.4" fill="#fef08a" />
          <circle cx="58" cy="36" r="3.4" fill="#fef08a" />
          <path d="M38 46 L62 46" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="3 2" />
        </svg>
      );
    }

    case 'black_priest_strange': {
      const cr = color === 'w' ? '#f43f5e' : '#eab308';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180408" />
          <path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#4c0519" stroke={cr} strokeWidth="2.4" />
          <circle cx="50" cy="70" r="8" fill="#09090b" stroke="#facc15" strokeWidth="2" />
          <circle cx="50" cy="38" r="15" fill="#18181b" stroke={cr} strokeWidth="2.2" />
          <path d="M40 38 L47 36 M60 38 L53 36" stroke="#fde047" strokeWidth="3" />
          <path d="M36 22 L50 10 L64 22" fill="none" stroke={cr} strokeWidth="3" />
        </svg>
      );
    }

    case 'captain_universe_spidey': {
      const uni = color === 'w' ? '#60a5fa' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#040b1a" />
          <circle cx="50" cy="48" r="34" fill={uni} opacity="0.22" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#1d4ed8" stroke="#e0f2fe" strokeWidth="2.2" />
          <ellipse cx="50" cy="40" rx="15" ry="18" fill="#0f172a" stroke={uni} strokeWidth="2.4" />
          <path d="M37 36 Q43 30 48 42 Z M63 36 Q57 30 52 42 Z" fill="#ffffff" />
          <circle cx="42" cy="70" r="2" fill="#e0f2fe" />
          <circle cx="58" cy="76" r="2" fill="#e0f2fe" />
          <circle cx="50" cy="64" r="2.6" fill="#fde047" />
        </svg>
      );
    }

    case 'nemesis_infinity': {
      const gem = color === 'w' ? '#f472b6' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160516" />
          <circle cx="24" cy="24" r="4" fill="#ef4444" />
          <circle cx="50" cy="14" r="4" fill="#facc15" />
          <circle cx="76" cy="24" r="4" fill="#38bdf8" />
          <circle cx="18" cy="48" r="4" fill="#22c55e" />
          <circle cx="82" cy="48" r="4" fill="#a855f7" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#4a044e" stroke={gem} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#f5d0fe" stroke={gem} strokeWidth="2" />
          <circle cx="50" cy="28" r="3.4" fill="#f97316" />
        </svg>
      );
    }

    // --- Wave 15: Pack B (DC Tanrılar, Lantern & Vertigo) ---
    case 'the_presence_dc': {
      const glow = color === 'w' ? '#fef9c3' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171204" />
          <circle cx="50" cy="40" r="36" fill={glow} opacity="0.28" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#f8fafc" stroke="#eab308" strokeWidth="2.4" />
          <circle cx="50" cy="40" r="13" fill="#fef3c7" stroke="#facc15" strokeWidth="2" />
          <path d="M30 34 C34 10 66 10 70 34 L62 28 L38 28 Z" fill="#18181b" stroke="#facc15" strokeWidth="1.6" />
          <circle cx="44" cy="40" r="2.2" fill="#d97706" />
          <circle cx="56" cy="40" r="2.2" fill="#d97706" />
        </svg>
      );
    }

    case 'michael_demiurgos': {
      const gold = color === 'w' ? '#fbbf24' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140c02" />
          <path d="M6 22 Q28 16 42 54 L14 70 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
          <path d="M94 22 Q72 16 58 54 L86 70 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
          <path d="M24 96 L34 54 L66 54 L76 96 Z" fill={gold} stroke="#fef9c3" strokeWidth="2.2" />
          <circle cx="50" cy="38" r="13" fill="#fde68a" />
          <path d="M34 32 L50 18 L66 32" fill="none" stroke="#fef08a" strokeWidth="3.5" />
          <path d="M50 54 L50 86" stroke="#b45309" strokeWidth="3" />
        </svg>
      );
    }

    case 'elaine_belloc': {
      const star = color === 'w' ? '#fcd34d' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0e1a" />
          <circle cx="50" cy="36" r="30" fill={star} opacity="0.25" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="50" cy="40" r="13" fill="#fffbeb" />
          <path d="M32 38 C36 20 64 20 68 38 L74 62 L62 54 L38 54 L26 62 Z" fill="#b45309" />
          <circle cx="50" cy="18" r="5" fill="#fef08a" />
          <circle cx="45" cy="41" r="2" fill="#0ea5e9" />
          <circle cx="55" cy="41" r="2" fill="#0ea5e9" />
        </svg>
      );
    }

    case 'perpetua_dc': {
      const cy = color === 'w' ? '#06b6d4' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041016" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#0f172a" stroke={cy} strokeWidth="2.4" />
          <path d="M24 38 L36 16 L50 32 L64 16 L76 38 L66 48 L34 48 Z" fill={cy} stroke="#e0f2fe" strokeWidth="2" />
          <circle cx="50" cy="42" r="12" fill="#cffafe" />
          <circle cx="45" cy="42" r="2.2" fill="#0284c7" />
          <circle cx="55" cy="42" r="2.2" fill="#0284c7" />
          <circle cx="50" cy="70" r="8" fill={cy} opacity="0.7" />
        </svg>
      );
    }

    case 'darkest_knight': {
      const dk = color === 'w' ? '#818cf8' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#03030a" />
          <circle cx="50" cy="44" r="34" fill={dk} opacity="0.24" />
          <path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#09090b" stroke={dk} strokeWidth="2.4" />
          <path d="M32 50 L30 14 L44 34 L56 34 L70 14 L68 50 Z" fill="#0f172a" stroke="#e0e7ff" strokeWidth="2" />
          <circle cx="50" cy="26" r="4" fill="#38bdf8" />
          <path d="M38 46 Q50 62 62 46" fill="none" stroke="#818cf8" strokeWidth="3.5" />
          <path d="M40 47 L60 47" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );
    }

    case 'parallax_hal_jordan': {
      const y = color === 'w' ? '#eab308' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#171202" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#18181b" stroke={y} strokeWidth="2.4" />
          <circle cx="50" cy="70" r="10" fill={y} stroke="#09090b" strokeWidth="2" />
          <circle cx="50" cy="38" r="14" fill="#fed7aa" />
          <path d="M32 34 L68 34 L64 46 L56 42 L50 48 L44 42 L36 46 Z" fill={y} />
          <circle cx="44" cy="40" r="2.2" fill="#09090b" />
          <circle cx="56" cy="40" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'white_lantern_kyle': {
      const wl = color === 'w' ? '#f8fafc' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1320" />
          <circle cx="50" cy="46" r="34" fill={wl} opacity="0.22" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2.4" />
          <polygon points="50,60 64,74 50,86 36,74" fill="#0f172a" stroke="#e0f2fe" strokeWidth="2" />
          <circle cx="50" cy="38" r="14" fill="#fef3c7" />
          <path d="M36 36 L64 36 L60 46 L40 46 Z" fill="#e2e8f0" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="44" cy="40" r="2.2" fill="#0284c7" />
          <circle cx="56" cy="40" r="2.2" fill="#0284c7" />
        </svg>
      );
    }

    case 'superboy_prime': {
      const sp = color === 'w' ? '#3b82f6' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#091022" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.4" />
          <polygon points="36,60 64,60 50,82" fill="#ef4444" stroke="#facc15" strokeWidth="2" />
          <circle cx="50" cy="38" r="14" fill="#fde68a" />
          <path d="M34 32 C38 18 62 18 66 32 Z" fill="#09090b" />
          <circle cx="44" cy="39" r="3" fill={sp} />
          <circle cx="56" cy="39" r="3" fill={sp} />
        </svg>
      );
    }

    // --- Wave 15: Pack C (Anime & Manga Efsaneleri) ---
    case 'hajun_shinza': {
      const hj = color === 'w' ? '#f43f5e' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160309" />
          <circle cx="50" cy="44" r="36" fill="none" stroke={hj} strokeWidth="2.6" strokeDasharray="6 4" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#4c0519" stroke="#facc15" strokeWidth="2.2" />
          <circle cx="50" cy="40" r="14" fill="#ffe4e6" />
          <path d="M30 34 L42 18 L50 28 L58 18 L70 34 Z" fill="#09090b" />
          <circle cx="50" cy="28" r="3.6" fill={hj} />
          <circle cx="44" cy="41" r="2.6" fill="#dc2626" />
          <circle cx="56" cy="41" r="2.6" fill="#dc2626" />
        </svg>
      );
    }

    case 'reinhard_heydrich': {
      const rh = color === 'w' ? '#eab308' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#151003" />
          <path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#18181b" stroke={rh} strokeWidth="2.6" />
          <circle cx="50" cy="38" r="14" fill="#fde68a" />
          <path d="M28 48 L36 18 L50 26 L64 18 L72 48 L64 42 L36 42 Z" fill="#facc15" />
          <circle cx="44" cy="39" r="2.4" fill="#38bdf8" />
          <circle cx="56" cy="39" r="2.4" fill="#38bdf8" />
          <path d="M12 88 L88 12" stroke="#facc15" strokeWidth="3" />
        </svg>
      );
    }

    case 'simon_sttgl': {
      const dr = color === 'w' ? '#38bdf8' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#030b1a" />
          <polygon points="50,6 68,36 32,36" fill={dr} stroke="#ffffff" strokeWidth="2" />
          <path d="M14 96 L28 44 L72 44 L86 96 Z" fill="#0284c7" stroke="#facc15" strokeWidth="2.4" />
          <polygon points="32,52 50,64 68,52 58,72 42,72" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.6" />
          <circle cx="50" cy="82" r="8" fill="#38bdf8" />
        </svg>
      );
    }

    case 'rimuru_light_novel': {
      const rm = color === 'w' ? '#22d3ee' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041016" />
          <circle cx="50" cy="46" r="34" fill={rm} opacity="0.24" />
          <path d="M22 96 L32 56 L68 56 L78 96 Z" fill="#09090b" stroke={rm} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#fde68a" />
          <path d="M30 46 C30 16 70 16 70 46 L68 68 L58 54 L42 54 L32 68 Z" fill="#38bdf8" />
          <circle cx="44" cy="41" r="2.6" fill="#facc15" />
          <circle cx="56" cy="41" r="2.6" fill="#facc15" />
        </svg>
      );
    }

    case 'akuto_sai': {
      const ak = color === 'w' ? '#a855f7' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0514" />
          <path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#18181b" stroke={ak} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#fef3c7" />
          <path d="M32 36 L40 16 L50 28 L60 16 L68 36 Z" fill="#18181b" />
          <circle cx="44" cy="41" r="2.8" fill="#ef4444" />
          <circle cx="56" cy="41" r="2.8" fill="#ef4444" />
          <rect x="38" y="66" width="24" height="16" rx="2" fill="#4c1d95" stroke="#e9d5ff" strokeWidth="1.6" />
        </svg>
      );
    }

    case 'wang_ling': {
      const wl = color === 'w' ? '#fb7185' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#16060b" />
          <rect x="44" y="10" width="12" height="22" rx="2" fill="#facc15" stroke="#dc2626" strokeWidth="1.8" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#1e293b" stroke={wl} strokeWidth="2.2" />
          <circle cx="50" cy="42" r="13" fill="#fde68a" />
          <path d="M36 38 C38 24 62 24 64 38 Z" fill="#09090b" />
          <circle cx="44" cy="43" r="2.2" fill={wl} />
          <circle cx="56" cy="43" r="2.2" fill={wl} />
        </svg>
      );
    }

    case 'jin_mori_nirvana': {
      const jm = color === 'w' ? '#f59e0b' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140d02" />
          <circle cx="50" cy="40" r="34" fill="none" stroke={jm} strokeWidth="2.2" strokeDasharray="8 4" />
          <path d="M22 96 L32 56 L68 56 L78 96 Z" fill="#09090b" stroke={jm} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#fde68a" />
          <path d="M32 34 L38 14 L50 26 L62 14 L68 34 Z" fill="#18181b" />
          <path d="M36 28 Q50 18 64 28" fill="none" stroke="#facc15" strokeWidth="3" />
          <circle cx="44" cy="41" r="2.8" fill="#facc15" />
          <circle cx="56" cy="41" r="2.8" fill="#facc15" />
        </svg>
      );
    }

    case 'baraggan_respira': {
      const br = color === 'w' ? '#a78bfa' : '#18181b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0e0918" />
          <path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#1e1b4b" stroke={br} strokeWidth="2.4" />
          <path d="M32 32 L38 12 L50 24 L62 12 L68 32 Z" fill="#facc15" stroke="#78350f" strokeWidth="1.8" />
          <ellipse cx="50" cy="42" rx="14" ry="16" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <circle cx="44" cy="40" r="3.2" fill="#09090b" />
          <circle cx="56" cy="40" r="3.2" fill="#09090b" />
          <path d="M44 50 L56 50" stroke="#09090b" strokeWidth="2.4" strokeDasharray="2 2" />
        </svg>
      );
    }

    // --- Wave 15: Pack D (Elden Ring, Souls, Bloodborne & Indie) ---
    case 'greater_will_elden': {
      const gw = color === 'w' ? '#facc15' : '#fef08a';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#141002" />
          <circle cx="50" cy="44" r="36" fill={gw} opacity="0.24" />
          <path d="M36 90 L38 36 L44 16 L48 44 L52 44 L56 16 L62 36 L64 90 Z" fill={gw} stroke="#fffbeb" strokeWidth="2" />
          <circle cx="50" cy="60" r="14" fill="none" stroke="#ffffff" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'elden_beast': {
      const eb = color === 'w' ? '#fde047' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090f1d" />
          <circle cx="50" cy="46" r="34" fill={eb} opacity="0.24" />
          <path d="M22 92 C28 52 72 52 78 92 Z" fill="#1e293b" stroke={eb} strokeWidth="2.6" />
          <path d="M50 14 C64 26 64 56 50 70 C36 56 36 26 50 14 Z" fill={eb} opacity="0.72" stroke="#ffffff" strokeWidth="2" />
          <path d="M50 16 L50 86 M34 46 L66 46" stroke="#fef9c3" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'ranni_dark_moon': {
      const rn = color === 'w' ? '#93c5fd' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#050e1c" />
          <circle cx="50" cy="24" r="18" fill={rn} opacity="0.28" />
          <path d="M10 34 Q50 14 90 34 L68 42 L32 42 Z" fill="#e2e8f0" stroke={rn} strokeWidth="2" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#cbd5e1" stroke={rn} strokeWidth="2.2" />
          <circle cx="50" cy="46" r="12" fill="#93c5fd" />
          <circle cx="45" cy="46" r="2.2" fill="#0f172a" />
          <path d="M52 46 L59 46" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    }

    case 'manus_father_abyss': {
      const mn = color === 'w' ? '#6366f1' : '#e11d48';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070512" />
          <path d="M14 96 L26 48 L74 48 L86 96 Z" fill="#18181b" stroke={mn} strokeWidth="2.4" />
          <path d="M22 46 L14 14 L38 30 M78 46 L86 14 L62 30" fill="#312e81" stroke={mn} strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="16" ry="18" fill="#09090b" stroke={mn} strokeWidth="2" />
          <circle cx="42" cy="34" r="2.4" fill="#ef4444" />
          <circle cx="58" cy="34" r="2.4" fill="#ef4444" />
          <circle cx="50" cy="42" r="2.4" fill="#ef4444" />
          <circle cx="46" cy="48" r="1.8" fill="#ef4444" />
          <circle cx="54" cy="48" r="1.8" fill="#ef4444" />
        </svg>
      );
    }

    case 'moon_presence_bb': {
      const mp = color === 'w' ? '#e11d48' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#150308" />
          <circle cx="50" cy="34" r="28" fill={mp} opacity="0.5" />
          <path d="M22 96 L32 52 L68 52 L78 96 Z" fill="#09090b" stroke={mp} strokeWidth="2.4" />
          <path d="M50 22 L38 44 L50 56 L62 44 Z" fill="#18181b" stroke="#fda4af" strokeWidth="2.2" />
          <path d="M18 38 L38 44 M82 38 L62 44 M26 60 L40 50 M74 60 L60 50" stroke={mp} strokeWidth="3.2" />
        </svg>
      );
    }

    case 'kos_orphan_bb': {
      const ko = color === 'w' ? '#38bdf8' : '#e11d48';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06121b" />
          <path d="M20 96 L34 52 L66 52 L80 96 Z" fill="#334155" stroke={ko} strokeWidth="2.4" />
          <path d="M12 72 Q26 42 40 58" fill="none" stroke="#e11d48" strokeWidth="6" />
          <ellipse cx="50" cy="38" rx="14" ry="18" fill="#cbd5e1" stroke={ko} strokeWidth="2" />
          <circle cx="44" cy="36" r="3" fill="#09090b" />
          <circle cx="56" cy="36" r="3" fill="#09090b" />
          <path d="M42 46 Q50 54 58 46" stroke="#09090b" strokeWidth="2.4" fill="none" />
        </svg>
      );
    }

    case 'void_heart_knight': {
      const vh = color === 'w' ? '#94a3b8' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#05070c" />
          <path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#09090b" stroke={vh} strokeWidth="2.4" />
          <path d="M32 54 L26 20 L42 36 L58 36 L74 20 L68 54 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="42" cy="46" rx="5" ry="7" fill="#000000" />
          <ellipse cx="58" cy="46" rx="5" ry="7" fill="#000000" />
          <circle cx="50" cy="74" r="9" fill="#000000" stroke="#cbd5e1" strokeWidth="2.2" />
        </svg>
      );
    }

    case 'deltarune_angel': {
      const da = color === 'w' ? '#fef08a' : '#e879f9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d0a1a" />
          <path d="M8 32 Q32 14 50 48 Q68 14 92 32 L78 58 L22 58 Z" fill={da} opacity="0.7" />
          <circle cx="50" cy="36" r="14" fill="#ffffff" stroke="#facc15" strokeWidth="2.4" />
          <polygon points="50,54 68,84 32,84" fill="#1e293b" stroke={da} strokeWidth="2.4" />
          <circle cx="50" cy="36" r="5" fill="#f59e0b" />
        </svg>
      );
    }

    // --- Wave 15: Pack E (Özgün Kozmik & Mitoloji Titanları) ---
    case 'cthulhu_outer': {
      const ct = color === 'w' ? '#14b8a6' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#031211" />
          <path d="M10 38 L32 22 L42 54 Z M90 38 L68 22 L58 54 Z" fill="#0f766e" stroke={ct} strokeWidth="2" />
          <ellipse cx="50" cy="40" rx="18" ry="20" fill="#115e59" stroke={ct} strokeWidth="2.4" />
          <circle cx="42" cy="34" r="3.4" fill="#ef4444" />
          <circle cx="58" cy="34" r="3.4" fill="#ef4444" />
          <path d="M36 52 Q32 76 26 90 M46 54 Q44 78 42 94 M54 54 Q56 78 58 94 M64 52 Q68 76 74 90" fill="none" stroke={ct} strokeWidth="4.5" />
        </svg>
      );
    }

    case 'azathoth_dreamer': {
      const az = color === 'w' ? '#d946ef' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c0212" />
          <circle cx="50" cy="50" r="38" fill="none" stroke={az} strokeWidth="2.4" strokeDasharray="5 4" />
          <circle cx="50" cy="50" r="24" fill="#4a044e" stroke="#f0abfc" strokeWidth="2.2" />
          <circle cx="50" cy="50" r="12" fill="#09090b" stroke={az} strokeWidth="2.4" />
          <circle cx="32" cy="30" r="4" fill="#fde047" />
          <circle cx="68" cy="30" r="4" fill="#38bdf8" />
          <circle cx="72" cy="68" r="4" fill="#f43f5e" />
          <circle cx="28" cy="68" r="4" fill="#22c55e" />
        </svg>
      );
    }

    case 'zeus_olympus_prime': {
      const z = color === 'w' ? '#38bdf8' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#081224" />
          <path d="M18 96 L30 54 L70 54 L82 96 Z" fill="#f8fafc" stroke={z} strokeWidth="2.4" />
          <circle cx="50" cy="38" r="14" fill="#fde68a" />
          <path d="M30 46 Q50 70 70 46 L62 46 Q50 54 38 46 Z" fill="#e2e8f0" />
          <path d="M34 26 L44 16 L50 24 L56 16 L66 26" fill="none" stroke="#facc15" strokeWidth="2.8" />
          <path d="M84 12 L68 38 L78 38 L66 64" fill="none" stroke="#facc15" strokeWidth="3.5" />
        </svg>
      );
    }

    case 'odin_allfather_prime': {
      const od = color === 'w' ? '#60a5fa' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09101d" />
          <path d="M18 96 L30 54 L70 54 L82 96 Z" fill="#1e3a8a" stroke={od} strokeWidth="2.4" />
          <path d="M26 38 L50 10 L74 38 L66 44 L34 44 Z" fill="#475569" stroke="#facc15" strokeWidth="2" />
          <circle cx="50" cy="42" r="13" fill="#fde68a" />
          <rect x="38" y="38" width="10" height="6" rx="1" fill="#09090b" />
          <circle cx="56" cy="41" r="2.4" fill="#38bdf8" />
          <path d="M32 48 Q50 72 68 48 Z" fill="#cbd5e1" />
        </svg>
      );
    }

    case 'ra_sun_sovereign': {
      const sun = color === 'w' ? '#f59e0b' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#191003" />
          <circle cx="50" cy="22" r="16" fill={sun} stroke="#fffbeb" strokeWidth="2" />
          <path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#78350f" stroke={sun} strokeWidth="2.4" />
          <path d="M36 42 L50 28 L64 42 L58 58 L42 58 Z" fill="#facc15" stroke="#09090b" strokeWidth="1.8" />
          <path d="M50 42 L68 46 L50 50 Z" fill="#92400e" />
          <circle cx="46" cy="42" r="2.6" fill="#09090b" />
        </svg>
      );
    }

    case 'shiva_destroyer': {
      const sh = color === 'w' ? '#c084fc' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#11061c" />
          <circle cx="50" cy="44" r="36" fill="none" stroke={sh} strokeWidth="2.2" />
          <path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#312e81" stroke={sh} strokeWidth="2.4" />
          <circle cx="50" cy="40" r="14" fill="#60a5fa" stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M40 30 Q50 10 60 30 Z" fill="#09090b" />
          <path d="M50 26 L50 36" stroke="#f43f5e" strokeWidth="3" />
          <circle cx="44" cy="42" r="2.2" fill="#09090b" />
          <circle cx="56" cy="42" r="2.2" fill="#09090b" />
        </svg>
      );
    }

    case 'chronos_infinity_lord': {
      const ch = color === 'w' ? '#2dd4bf' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041515" />
          <circle cx="50" cy="46" r="36" fill="none" stroke={ch} strokeWidth="2.6" />
          <path d="M50 16 L50 46 L70 54" fill="none" stroke="#facc15" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#0f766e" stroke="#99f6e4" strokeWidth="2.2" />
          <circle cx="50" cy="46" r="8" fill="#09090b" stroke={ch} strokeWidth="2.4" />
        </svg>
      );
    }

    case 'omega_architect_500': {
      const om = color === 'w' ? '#f43f5e' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14040a" />
          <circle cx="50" cy="46" r="38" fill="none" stroke={om} strokeWidth="2.6" />
          <circle cx="50" cy="46" r="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#09090b" stroke={om} strokeWidth="2.4" />
          <text x="50" y="54" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900">Ω</text>
          <path d="M32 24 L42 12 L50 22 L58 12 L68 24 Z" fill="#facc15" />
        </svg>
      );
    }

    // ── Wave 16 — 560+ Multiverse & Efsaneler Mega Expansion (48 bespoke portraits) ──
    case 'isshiki_baryon_apex': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#120709" />
          <rect x="14" y="14" width="20" height="20" fill="#09090b" stroke={a} strokeWidth="2" />
          <rect x="66" y="16" width="18" height="18" fill="#09090b" stroke={a} strokeWidth="2" />
          <path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#1f2937" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="50" cy="44" r="21" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" />
          <path d="M36 28 L50 14 L64 28" fill="#f1f5f9" stroke="#09090b" strokeWidth="2" />
          <circle cx="42" cy="44" r="4.5" fill="#fbbf24" />
          <circle cx="58" cy="44" r="4.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <path d="M40 53 L60 53" stroke="#09090b" strokeWidth="2" />
        </svg>
      );
    }
    case 'shibai_otsutsuki': {
      const g = color === 'w' ? '#a855f7' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#10061e" />
          <circle cx="50" cy="44" r="38" fill="none" stroke={g} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#f8fafc" stroke={g} strokeWidth="2.2" />
          <path d="M30 28 L42 10 L50 22 L58 10 L70 28" fill="#e2e8f0" stroke={g} strokeWidth="2" />
          <circle cx="50" cy="44" r="20" fill="#f8fafc" stroke={g} strokeWidth="2" />
          <circle cx="50" cy="34" r="4" fill="#fbbf24" />
          <circle cx="42" cy="45" r="3.5" fill={g} />
          <circle cx="58" cy="45" r="3.5" fill={g} />
        </svg>
      );
    }
    case 'kaido_drum_dragon': {
      const f = color === 'w' ? '#f97316' : '#dc2626';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0804" />
          <circle cx="50" cy="48" r="38" fill={f} fillOpacity="0.22" />
          <path d="M18 96 L28 56 L72 56 L82 96 Z" fill="#7c2d12" stroke={f} strokeWidth="2.5" />
          <path d="M28 36 L14 14 L38 26 Z M72 36 L86 14 L62 26 Z" fill="#fde047" stroke="#09090b" strokeWidth="1.5" />
          <circle cx="50" cy="46" r="21" fill="#ea580c" stroke="#fef08a" strokeWidth="2" />
          <circle cx="42" cy="44" r="3.5" fill="#fef08a" />
          <circle cx="58" cy="44" r="3.5" fill="#fef08a" />
          <path d="M36 55 L46 52 L54 52 L64 55" stroke="#fff7ed" strokeWidth="2.4" fill="none" />
        </svg>
      );
    }
    case 'imu_sama': {
      const r = color === 'w' ? '#e11d48' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04040a" />
          <path d="M26 96 L38 30 L50 10 L62 30 L74 96 Z" fill="#0f172a" stroke={r} strokeWidth="2" />
          <path d="M38 28 L42 10 L50 20 L58 10 L62 28 Z" fill="#09090b" stroke={r} strokeWidth="1.5" />
          <circle cx="44" cy="44" r="4.5" fill={r} />
          <circle cx="56" cy="44" r="4.5" fill={r} />
          <circle cx="44" cy="44" r="1.8" fill="#09090b" />
          <circle cx="56" cy="44" r="1.8" fill="#09090b" />
        </svg>
      );
    }
    case 'joy_boy_ancient': {
      const s = color === 'w' ? '#fef08a' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a1628" />
          <circle cx="50" cy="46" r="36" fill="none" stroke={s} strokeWidth="3" strokeDasharray="10 6" />
          <path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#f8fafc" stroke={s} strokeWidth="2.2" />
          <circle cx="50" cy="44" r="21" fill="#fef9c3" stroke="#09090b" strokeWidth="2" />
          <ellipse cx="50" cy="24" rx="22" ry="7" fill="#eab308" stroke="#713f12" strokeWidth="2" />
          <circle cx="42" cy="44" r="3.5" fill="#dc2626" />
          <circle cx="58" cy="44" r="3.5" fill="#dc2626" />
          <path d="M38 52 Q50 62 62 52" fill="none" stroke="#09090b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    }
    case 'sung_jinwoo_ragnarok': {
      const v = color === 'w' ? '#4f46e5' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#050414" />
          <circle cx="50" cy="46" r="37" fill={v} fillOpacity="0.22" stroke="#38bdf8" strokeWidth="2" />
          <path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#09090b" stroke={v} strokeWidth="2.4" />
          <path d="M30 42 Q50 14 70 42 L68 54 Q50 40 32 54 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="50" cy="46" r="17" fill="#cbd5e1" />
          <circle cx="43" cy="46" r="3.2" fill="#38bdf8" />
          <circle cx="57" cy="46" r="3.2" fill="#38bdf8" />
          <path d="M74 20 L84 62" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    }
    case 'yogiri_takato': {
      const w = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#070a12" />
          <path d="M10 10 L90 90 M90 10 L10 90" stroke="#334155" strokeWidth="2" />
          <path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#1e293b" stroke={w} strokeWidth="2" />
          <circle cx="50" cy="44" r="19" fill="#f1f5f9" />
          <path d="M31 40 Q50 16 69 40 Z" fill="#0f172a" />
          <path d="M40 46 L46 46 M54 46 L60 46" stroke="#09090b" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="72" cy="24" r="6" fill="none" stroke={w} strokeWidth="2" />
        </svg>
      );
    }
    case 'sinbad_sacred_palace': {
      const g = color === 'w' ? '#eab308' : '#8b5cf6';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#110b24" />
          <polygon points="50,8 60,26 80,26 64,38 70,58 50,46 30,58 36,38 20,26 40,26" fill={g} fillOpacity="0.24" stroke={g} strokeWidth="2" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#312e81" stroke="#eab308" strokeWidth="2.4" />
          <circle cx="50" cy="46" r="18" fill="#fde68a" />
          <path d="M32 40 Q50 18 68 40 L72 52 L64 46 L36 46 L28 52 Z" fill="#6b21a8" />
          <circle cx="43" cy="47" r="3" fill="#eab308" />
          <circle cx="57" cy="47" r="3" fill="#eab308" />
        </svg>
      );
    }

    case 'darth_vader_apex': {
      const r = color === 'w' ? '#dc2626' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090404" />
          <line x1="78" y1="12" x2="78" y2="88" stroke={r} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M18 96 L28 56 L50 16 L72 56 L82 96 Z" fill="#09090b" stroke="#475569" strokeWidth="2.2" />
          <ellipse cx="42" cy="46" rx="5.5" ry="4" fill={r} />
          <ellipse cx="58" cy="46" rx="5.5" ry="4" fill={r} />
          <polygon points="50,56 42,72 58,72" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        </svg>
      );
    }
    case 'abeloth_force': {
      const p = color === 'w' ? '#f43f5e' : '#818cf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b061a" />
          <path d="M14 34 Q50 8 86 34 Q68 62 50 94 Q32 62 14 34 Z" fill="#312e81" stroke={p} strokeWidth="2.2" />
          <circle cx="42" cy="44" r="4" fill="#fef08a" />
          <circle cx="58" cy="44" r="4" fill="#fef08a" />
          <path d="M32 58 Q50 72 68 58 Q50 64 32 58 Z" fill="#09090b" stroke={p} strokeWidth="2" />
        </svg>
      );
    }
    case 'grandmaster_luke_eu': {
      const e = color === 'w' ? '#10b981' : '#fde047';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041512" />
          <line x1="80" y1="10" x2="80" y2="86" stroke={e} strokeWidth="4" strokeLinecap="round" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#1e293b" stroke={e} strokeWidth="2.2" />
          <circle cx="50" cy="44" r="19" fill="#fde68a" />
          <path d="M32 36 Q50 18 68 36 Z" fill="#92400e" />
          <circle cx="43" cy="44" r="3" fill="#0f766e" />
          <circle cx="57" cy="44" r="3" fill="#0f766e" />
        </svg>
      );
    }
    case 'doom_beyond_god': {
      const g = color === 'w' ? '#facc15' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04120b" />
          <circle cx="50" cy="46" r="38" fill="none" stroke={g} strokeWidth="2.8" />
          <path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#065f46" stroke="#facc15" strokeWidth="2.5" />
          <path d="M32 24 L42 10 L50 22 L58 10 L68 24 Z" fill="#facc15" />
          <rect x="34" y="30" width="32" height="32" rx="8" fill="#cbd5e1" stroke="#09090b" strokeWidth="2" />
          <rect x="38" y="42" width="10" height="5" fill="#22c55e" />
          <rect x="52" y="42" width="10" height="5" fill="#22c55e" />
        </svg>
      );
    }
    case 'scarlet_witch_house_of_m': {
      const c = color === 'w' ? '#fb7185' : '#be123c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#18050b" />
          <circle cx="24" cy="42" r="10" fill={c} fillOpacity="0.45" />
          <circle cx="76" cy="42" r="10" fill={c} fillOpacity="0.45" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#881337" stroke={c} strokeWidth="2.2" />
          <circle cx="50" cy="45" r="19" fill="#ffe4e6" />
          <path d="M30 40 L38 14 L50 32 L62 14 L70 40 Z" fill="#be123c" stroke="#fda4af" strokeWidth="1.8" />
          <circle cx="43" cy="46" r="3" fill={c} />
          <circle cx="57" cy="46" r="3" fill={c} />
        </svg>
      );
    }
    case 'franklin_richards_adult': {
      const b = color === 'w' ? '#fef08a' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#061229" />
          <circle cx="50" cy="46" r="36" fill="#2563eb" fillOpacity="0.28" stroke={b} strokeWidth="2" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#1d4ed8" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="50" cy="45" r="19" fill="#fde68a" />
          <path d="M30 38 Q50 16 70 38 Z" fill="#facc15" />
          <circle cx="43" cy="45" r="3.5" fill="#ffffff" />
          <circle cx="57" cy="45" r="3.5" fill="#ffffff" />
          <circle cx="76" cy="24" r="6" fill={b} />
        </svg>
      );
    }
    case 'spectre_unbound': {
      const g = color === 'w' ? '#22c55e' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#031109" />
          <path d="M20 96 L32 28 L50 12 L68 28 L80 96 Z" fill="#14532d" stroke={g} strokeWidth="2.4" />
          <path d="M36 44 Q50 28 64 44 L60 62 L40 62 Z" fill="#f8fafc" />
          <circle cx="44" cy="46" r="3.5" fill="#22c55e" />
          <circle cx="56" cy="46" r="3.5" fill="#22c55e" />
        </svg>
      );
    }
    case 'mandrakk_dark_monitor': {
      const r = color === 'w' ? '#ef4444' : '#f8fafc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#140305" />
          <path d="M12 24 L40 44 L12 64 Z M88 24 L60 44 L88 64 Z" fill="#450a0a" stroke={r} strokeWidth="2" />
          <path d="M26 96 L36 56 L64 56 L74 96 Z" fill="#09090b" stroke={r} strokeWidth="2.4" />
          <circle cx="50" cy="42" r="20" fill="#18181b" stroke={r} strokeWidth="2.2" />
          <circle cx="43" cy="42" r="4" fill="#ef4444" />
          <circle cx="57" cy="42" r="4" fill="#ef4444" />
          <path d="M40 53 L46 58 L50 53 L54 58 L60 53" stroke="#f8fafc" strokeWidth="2" fill="none" />
        </svg>
      );
    }

    case 'bayle_the_dread': {
      const o = color === 'w' ? '#fb923c' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180504" />
          <path d="M14 20 L38 42 L20 56 Z M86 20 L62 42 L80 56 Z" fill="#7f1d1d" stroke={o} strokeWidth="2" />
          <polygon points="50,16 74,56 64,94 36,94 26,56" fill="#450a0a" stroke={o} strokeWidth="2.4" />
          <circle cx="42" cy="48" r="4" fill="#fef08a" />
          <circle cx="58" cy="48" r="4" fill="#fef08a" />
          <path d="M36 62 L50 70 L64 62" stroke="#fb923c" strokeWidth="3" fill="none" />
        </svg>
      );
    }
    case 'messmer_abyssal_serpent': {
      const o = color === 'w' ? '#f97316' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09040b" />
          <path d="M16 78 Q30 30 76 24" fill="none" stroke={o} strokeWidth="5" strokeLinecap="round" />
          <path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#18181b" stroke={o} strokeWidth="2.2" />
          <circle cx="50" cy="44" r="18" fill="#cbd5e1" />
          <path d="M34 32 L50 12 L66 32 Z" fill="#b91c1c" />
          <circle cx="43" cy="45" r="3.5" fill="#f97316" />
          <circle cx="57" cy="45" r="3" fill="#09090b" />
        </svg>
      );
    }
    case 'slave_knight_gael_apex': {
      const b = color === 'w' ? '#60a5fa' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#14070a" />
          <path d="M14 96 L30 50 L70 50 L86 96 Z" fill="#991b1b" stroke={b} strokeWidth="2.2" />
          <path d="M30 48 Q50 12 70 48 Z" fill="#7f1d1d" stroke="#cbd5e1" strokeWidth="1.8" />
          <circle cx="50" cy="48" r="16" fill="#475569" />
          <circle cx="44" cy="46" r="3" fill={b} />
          <circle cx="56" cy="46" r="3" fill={b} />
          <path d="M38 56 Q50 74 62 56 Z" fill="#e2e8f0" />
        </svg>
      );
    }
    case 'sister_friede_blackflame': {
      const c = color === 'w' ? '#38bdf8' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1020" />
          <path d="M18 22 Q68 8 82 54" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
          <path d="M24 96 L34 26 L50 16 L66 26 L76 96 Z" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="50" cy="44" r="15" fill="#e2e8f0" />
          <circle cx="44" cy="44" r="2.8" fill={c} />
          <circle cx="56" cy="44" r="2.8" fill={c} />
        </svg>
      );
    }
    case 'alduin_world_eater': {
      const r = color === 'w' ? '#ef4444' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0c080a" />
          <path d="M10 30 L34 46 L14 68 Z M90 30 L66 46 L86 68 Z" fill="#18181b" stroke={r} strokeWidth="2.2" />
          <polygon points="50,14 68,52 56,92 44,92 32,52" fill="#27272a" stroke={r} strokeWidth="2" />
          <circle cx="43" cy="42" r="3.5" fill={r} />
          <circle cx="57" cy="42" r="3.5" fill={r} />
        </svg>
      );
    }
    case 'dante_sin_devil': {
      const g = color === 'w' ? '#fbbf24' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180506" />
          <path d="M14 28 L38 48 L22 72 Z M86 28 L62 48 L78 72 Z" fill="#991b1b" stroke={g} strokeWidth="2" />
          <path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#18181b" stroke="#ef4444" strokeWidth="2.2" />
          <polygon points="50,16 68,42 60,60 40,60 32,42" fill="#7f1d1d" stroke={g} strokeWidth="2" />
          <circle cx="43" cy="44" r="3.5" fill="#fef08a" />
          <circle cx="57" cy="44" r="3.5" fill="#fef08a" />
        </svg>
      );
    }
    case 'asura_destructor': {
      const y = color === 'w' ? '#fef08a' : '#ea580c';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0904" />
          <circle cx="50" cy="46" r="38" fill={y} fillOpacity="0.2" stroke={y} strokeWidth="2.4" />
          <path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#7c2d12" stroke={y} strokeWidth="2.2" />
          <path d="M28 40 L18 16 L40 28 Z M72 40 L82 16 L60 28 Z" fill="#f8fafc" />
          <circle cx="50" cy="46" r="19" fill="#9a3412" />
          <circle cx="43" cy="45" r="3.5" fill="#ffffff" />
          <circle cx="57" cy="45" r="3.5" fill="#ffffff" />
        </svg>
      );
    }
    case 'safer_sephiroth_god': {
      const p = color === 'w' ? '#a855f7' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0d091a" />
          <path d="M50 42 Q84 6 92 48 Q72 52 50 42 Z" fill="#e2e8f0" stroke={p} strokeWidth="2" />
          <path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#f8fafc" stroke={p} strokeWidth="2.2" />
          <circle cx="50" cy="44" r="18" fill="#f1f5f9" />
          <path d="M32 36 Q50 16 68 36 Z" fill="#cbd5e1" />
          <circle cx="43" cy="44" r="3.2" fill="#22c55e" />
          <circle cx="57" cy="44" r="3.2" fill="#22c55e" />
        </svg>
      );
    }

    case 'scarlet_king_scp': {
      const r = color === 'w' ? '#dc2626' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#160204" />
          <path d="M22 28 L32 8 L40 24 L50 4 L60 24 L68 8 L78 28 Z" fill={r} />
          <path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#450a0a" stroke={r} strokeWidth="2.6" />
          <circle cx="50" cy="44" r="20" fill="#09090b" stroke={r} strokeWidth="2.4" />
          <circle cx="42" cy="42" r="3.5" fill="#fef08a" />
          <circle cx="58" cy="42" r="3.5" fill="#fef08a" />
          <circle cx="50" cy="34" r="2.8" fill={r} />
        </svg>
      );
    }
    case 'scp_682_unstoppable': {
      const g = color === 'w' ? '#a3e635' : '#22c55e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1406" />
          <path d="M18 96 L26 52 L74 52 L82 96 Z" fill="#365314" stroke={g} strokeWidth="2.2" />
          <ellipse cx="50" cy="42" rx="26" ry="18" fill="#d9f99d" stroke="#1a2e05" strokeWidth="2" />
          <circle cx="40" cy="38" r="4" fill="#ef4444" />
          <circle cx="60" cy="38" r="4" fill="#ef4444" />
          <path d="M32 48 L38 56 L44 48 L50 56 L56 48 L62 56 L68 48" stroke="#09090b" strokeWidth="2.2" fill="none" />
        </svg>
      );
    }
    case 'scp_3812_transcendent': {
      const p = color === 'w' ? '#f8fafc' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12061e" />
          <circle cx="50" cy="46" r="40" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="50" cy="46" r="30" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="50" cy="46" r="20" fill="#09090b" stroke={p} strokeWidth="2.6" />
          <circle cx="43" cy="46" r="3" fill="#ffffff" />
          <circle cx="57" cy="46" r="3" fill="#ffffff" />
          <path d="M24 96 L36 66 L64 66 L76 96 Z" fill="#3b0764" stroke={p} strokeWidth="2" />
        </svg>
      );
    }
    case 'nyarlathotep_outer': {
      const t = color === 'w' ? '#14b8a6' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#09061a" />
          <path d="M20 96 L34 52 L66 52 L80 96 Z" fill="#1e1b4b" stroke={t} strokeWidth="2.2" />
          <path d="M36 52 Q50 10 64 52 Z" fill="#09090b" stroke={t} strokeWidth="2.2" />
          <circle cx="50" cy="36" r="7" fill={t} />
          <circle cx="50" cy="36" r="2.8" fill="#09090b" />
        </svg>
      );
    }
    case 'yog_sothoth_gate': {
      const g = color === 'w' ? '#f59e0b' : '#c084fc';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0f051e" />
          <circle cx="50" cy="50" r="22" fill={g} fillOpacity="0.82" />
          <circle cx="28" cy="32" r="10" fill="#a855f7" />
          <circle cx="72" cy="32" r="10" fill="#a855f7" />
          <circle cx="28" cy="70" r="11" fill="#38bdf8" />
          <circle cx="72" cy="70" r="11" fill="#38bdf8" />
          <circle cx="50" cy="50" r="9" fill="#09090b" />
          <circle cx="50" cy="50" r="4" fill="#fef08a" />
        </svg>
      );
    }
    case 'shub_niggurath': {
      const e = color === 'w' ? '#10b981' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#04120c" />
          <circle cx="50" cy="50" r="34" fill="#064e3b" stroke={e} strokeWidth="2.4" />
          <circle cx="38" cy="40" r="5" fill="#e879f9" />
          <circle cx="62" cy="40" r="5" fill="#e879f9" />
          <circle cx="50" cy="56" r="6" fill="#facc15" />
          <path d="M22 86 Q36 60 50 86 Q64 60 78 86" fill="none" stroke={e} strokeWidth="3.5" />
        </svg>
      );
    }
    case 'slenderman_apex': {
      const s = color === 'w' ? '#cbd5e1' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06080f" />
          <path d="M16 96 L32 58 L68 58 L84 96 Z" fill="#0f172a" stroke={s} strokeWidth="2" />
          <path d="M46 58 L50 86 L54 58 Z" fill="#dc2626" />
          <ellipse cx="50" cy="36" rx="16" ry="21" fill="#f8fafc" />
          <path d="M20 34 Q36 46 28 62 M80 34 Q64 46 72 62" stroke="#09090b" strokeWidth="4" fill="none" />
        </svg>
      );
    }
    case 'pinhead_cenobite': {
      const b = color === 'w' ? '#38bdf8' : '#cbd5e1';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0e18" />
          <path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#0f172a" stroke={b} strokeWidth="2" />
          <circle cx="50" cy="44" r="20" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <path d="M32 44 L68 44 M50 24 L50 64 M37 31 L63 57 M63 31 L37 57" stroke="#334155" strokeWidth="1.2" />
          <circle cx="43" cy="44" r="2.8" fill="#09090b" />
          <circle cx="57" cy="44" r="2.8" fill="#09090b" />
        </svg>
      );
    }

    case 'sun_wukong_buddha': {
      const g = color === 'w' ? '#f59e0b' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180d04" />
          <circle cx="50" cy="44" r="36" fill="none" stroke="#facc15" strokeWidth="3" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#b45309" stroke={g} strokeWidth="2.4" />
          <circle cx="50" cy="46" r="19" fill="#fde68a" />
          <path d="M32 32 Q50 24 68 32" fill="none" stroke="#facc15" strokeWidth="4" />
          <path d="M40 28 Q26 8 18 18 M60 28 Q74 8 82 18" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <circle cx="43" cy="46" r="3.2" fill="#dc2626" />
          <circle cx="57" cy="46" r="3.2" fill="#dc2626" />
        </svg>
      );
    }
    case 'hades_underworld': {
      const i = color === 'w' ? '#6366f1' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#08081a" />
          <path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#0f172a" stroke={i} strokeWidth="2.4" />
          <path d="M34 26 L44 12 L50 24 L56 12 L66 26 Z" fill="#312e81" stroke={i} strokeWidth="2" />
          <circle cx="50" cy="44" r="18" fill="#cbd5e1" />
          <circle cx="43" cy="44" r="3.2" fill={i} />
          <circle cx="57" cy="44" r="3.2" fill={i} />
        </svg>
      );
    }
    case 'poseidon_leviathan': {
      const w = color === 'w' ? '#38bdf8' : '#0ea5e9';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041524" />
          <path d="M80 18 L80 86 M72 18 L72 34 L88 34 L88 18" fill="none" stroke="#facc15" strokeWidth="3" />
          <path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#0369a1" stroke={w} strokeWidth="2.4" />
          <circle cx="50" cy="44" r="18" fill="#fde68a" />
          <path d="M32 34 L42 20 L50 30 L58 20 L68 34 Z" fill="#facc15" />
          <path d="M36 52 Q50 72 64 52 Z" fill="#e0f2fe" />
        </svg>
      );
    }
    case 'anubis_judgment': {
      const g = color === 'w' ? '#facc15' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0a0905" />
          <path d="M34 38 L28 10 L42 28 Z M66 38 L72 10 L58 28 Z" fill="#09090b" stroke={g} strokeWidth="2" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#1e293b" stroke={g} strokeWidth="2.4" />
          <circle cx="50" cy="46" r="18" fill="#09090b" stroke={g} strokeWidth="2" />
          <circle cx="43" cy="45" r="3.4" fill={g} />
          <circle cx="57" cy="45" r="3.4" fill={g} />
        </svg>
      );
    }
    case 'amaterasu_sun': {
      const o = color === 'w' ? '#f97316' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1c0d04" />
          <circle cx="50" cy="46" r="34" fill="#fef08a" fillOpacity="0.28" stroke={o} strokeWidth="3" />
          <path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#fef3c7" stroke={o} strokeWidth="2.4" />
          <circle cx="50" cy="46" r="18" fill="#fffbeb" stroke={o} strokeWidth="2" />
          <circle cx="50" cy="34" r="3.5" fill="#dc2626" />
          <circle cx="43" cy="47" r="3" fill={o} />
          <circle cx="57" cy="47" r="3" fill={o} />
        </svg>
      );
    }
    case 'susanoo_storm': {
      const p = color === 'w' ? '#a78bfa' : '#38bdf8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#090b24" />
          <path d="M18 16 L34 38 L24 44 L40 62" fill="none" stroke={p} strokeWidth="3.5" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#1d4ed8" stroke={p} strokeWidth="2.4" />
          <circle cx="50" cy="44" r="18" fill="#e2e8f0" />
          <path d="M32 32 L50 14 L68 32 Z" fill="#1e3a8a" />
          <circle cx="43" cy="44" r="3.2" fill="#38bdf8" />
          <circle cx="57" cy="44" r="3.2" fill="#38bdf8" />
        </svg>
      );
    }
    case 'quetzalcoatl_serpent': {
      const e = color === 'w' ? '#10b981' : '#facc15';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041911" />
          <path d="M20 44 L10 22 L32 32 Z M80 44 L90 22 L68 32 Z M34 26 L50 8 L66 26 Z" fill={e} />
          <circle cx="50" cy="48" r="22" fill="#059669" stroke="#facc15" strokeWidth="2.4" />
          <circle cx="42" cy="46" r="3.5" fill="#fef08a" />
          <circle cx="58" cy="46" r="3.5" fill="#fef08a" />
          <path d="M34 58 L50 66 L66 58" stroke="#f8fafc" strokeWidth="2.4" fill="none" />
        </svg>
      );
    }
    case 'gilgamesh_enuma_elish': {
      const g = color === 'w' ? '#facc15' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#180e03" />
          <circle cx="24" cy="24" r="8" fill={g} fillOpacity="0.6" />
          <circle cx="76" cy="24" r="8" fill={g} fillOpacity="0.6" />
          <path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#ca8a04" stroke="#ef4444" strokeWidth="2.4" />
          <circle cx="50" cy="44" r="18" fill="#fde68a" />
          <path d="M32 34 L40 16 L50 28 L60 16 L68 34 Z" fill="#facc15" />
          <circle cx="43" cy="44" r="3.2" fill="#dc2626" />
          <circle cx="57" cy="44" r="3.2" fill="#dc2626" />
        </svg>
      );
    }

    case 'gaster_void_doctor': {
      const c = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#020617" />
          <path d="M20 96 L34 58 L66 58 L80 96 Z" fill="#09090b" stroke={c} strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="19" ry="22" fill="#f8fafc" />
          <path d="M42 26 L42 38 M58 46 L58 58" stroke="#09090b" strokeWidth="2.4" />
          <circle cx="42" cy="40" r="4.5" fill="#09090b" />
          <circle cx="58" cy="40" r="4.5" fill="#09090b" />
          <path d="M40 52 Q50 58 60 52" stroke="#09090b" strokeWidth="2" fill="none" />
        </svg>
      );
    }
    case 'sans_last_breath': {
      const b = color === 'w' ? '#38bdf8' : '#ef4444';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#060c1f" />
          <path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#1e3a8a" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="50" cy="44" r="20" fill="#f8fafc" />
          <path d="M36 28 L46 42" stroke="#09090b" strokeWidth="2.2" />
          <circle cx="42" cy="42" r="5" fill="#09090b" />
          <circle cx="58" cy="42" r="5" fill={b} />
          <path d="M36 53 L64 53" stroke="#09090b" strokeWidth="3" />
        </svg>
      );
    }
    case 'error_404_sans': {
      const c = color === 'w' ? '#22d3ee' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#041524" />
          <rect x="8" y="20" width="22" height="4" fill={c} />
          <rect x="70" y="64" width="22" height="4" fill="#38bdf8" />
          <path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#0c4a6e" stroke={c} strokeWidth="2.4" />
          <circle cx="50" cy="44" r="20" fill="#f1f5f9" stroke={c} strokeWidth="2" />
          <circle cx="42" cy="42" r="5" fill="#22d3ee" />
          <circle cx="58" cy="42" r="5" fill="#22d3ee" />
          <path d="M36 54 L64 54" stroke="#09090b" strokeWidth="2.6" />
        </svg>
      );
    }
    case 'absolute_radiance_apex': {
      const g = color === 'w' ? '#fef08a' : '#f59e0b';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1a1204" />
          <path d="M50 8 L58 28 L80 18 L66 38 L88 46 L66 54 L80 74 L58 64 L50 86 L42 64 L20 74 L34 54 L12 46 L34 38 L20 18 L42 28 Z" fill={g} fillOpacity="0.34" stroke={g} strokeWidth="2" />
          <circle cx="50" cy="46" r="18" fill="#fffbeb" />
          <circle cx="43" cy="46" r="3.5" fill="#f59e0b" />
          <circle cx="57" cy="46" r="3.5" fill="#f59e0b" />
        </svg>
      );
    }
    case 'pale_wyrm_ancient': {
      const w = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1120" />
          <path d="M24 96 L36 56 L64 56 L76 96 Z" fill="#e2e8f0" stroke={w} strokeWidth="2" />
          <path d="M30 44 L22 14 L38 30 L50 8 L62 30 L78 14 L70 44 Z" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
          <ellipse cx="42" cy="46" rx="4" ry="5" fill="#09090b" />
          <ellipse cx="58" cy="46" rx="4" ry="5" fill="#09090b" />
        </svg>
      );
    }
    case 'prism_archon_560': {
      const p = color === 'w' ? '#ec4899' : '#22d3ee';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b0618" />
          <polygon points="50,12 84,78 16,78" fill="#1e1b4b" stroke={p} strokeWidth="2.8" />
          <polygon points="50,24 70,66 30,66" fill="#22d3ee" fillOpacity="0.4" />
          <circle cx="50" cy="50" r="8" fill="#ffffff" />
        </svg>
      );
    }
    case 'chrono_emperor_560': {
      const g = color === 'w' ? '#fde047' : '#2dd4bf';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#051817" />
          <circle cx="50" cy="48" r="34" fill="#0f766e" fillOpacity="0.35" stroke={g} strokeWidth="2.8" />
          <circle cx="50" cy="48" r="22" fill="none" stroke="#f8fafc" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M50 28 L50 48 L64 56" fill="none" stroke={g} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="50" cy="48" r="4" fill="#f8fafc" />
        </svg>
      );
    }
    case 'omega_sovereign_560': {
      const om = color === 'w' ? '#f59e0b' : '#a855f7';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#12041a" />
          <circle cx="50" cy="46" r="40" fill="none" stroke={om} strokeWidth="2.8" />
          <circle cx="50" cy="46" r="30" fill="#0f172a" stroke="#facc15" strokeWidth="2.2" />
          <path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#1e1b4b" stroke={om} strokeWidth="2.6" />
          <text x="50" y="55" textAnchor="middle" fill="#fef08a" fontSize="24" fontWeight="900">Ω</text>
          <path d="M28 24 L38 10 L50 20 L62 10 L72 24 Z" fill="#facc15" />
        </svg>
      );
    }
    case 'saber_avalon_artoria': {
      const a = color === 'w' ? '#3b82f6' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1530" /><path d="M50 8 L56 46 L50 86 L44 46 Z" fill="#fde047" opacity="0.55" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.5" /><circle cx="50" cy="40" r="18" fill="#fef3c7" stroke="#facc15" strokeWidth="2" /><path d="M30 38 Q50 14 70 38 L66 28 Q50 18 34 28 Z" fill="#fde047" /><path d="M36 24 L42 14 L50 22 L58 14 L64 24 Z" fill="#facc15" /><circle cx="44" cy="42" r="2.2" fill="#065f46" /><circle cx="56" cy="42" r="2.2" fill="#065f46" /></svg>);
    }
    case 'wang_ling_daily': {
      const a = color === 'w' ? '#22d3ee' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0b24" /><circle cx="50" cy="44" r="36" fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 4" /><path d="M24 96 L34 60 L66 60 L76 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="42" r="17" fill="#fde6d2" stroke="#1e293b" strokeWidth="2" /><path d="M32 36 Q50 14 68 36 Z" fill="#0f172a" /><rect x="44" y="18" width="12" height="14" rx="2" fill="#facc15" stroke="#dc2626" strokeWidth="1.5" /><rect x="40" y="40" width="8" height="2" fill={a} /><rect x="52" y="40" width="8" height="2" fill={a} /></svg>);
    }
    case 'ruphas_mafahl': {
      const a = color === 'w' ? '#f59e0b' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0a14" /><path d="M6 48 L36 36 L22 68 Z" fill="#18181b" stroke={a} strokeWidth="2" /><path d="M94 48 L64 36 L78 68 Z" fill="#18181b" stroke={a} strokeWidth="2" /><path d="M26 96 L36 60 L64 60 L74 96 Z" fill="#111827" stroke="#f59e0b" strokeWidth="2.4" /><circle cx="50" cy="40" r="17" fill="#fef3c7" stroke={a} strokeWidth="2" /><path d="M32 34 L50 12 L68 34 Z" fill="#facc15" /><circle cx="44" cy="42" r="2.2" fill="#dc2626" /><circle cx="56" cy="42" r="2.2" fill="#dc2626" /></svg>);
    }
    case 'medaka_kurokami_end': {
      const a = color === 'w' ? '#ec4899' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#15102b" /><path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><path d="M28 52 Q24 22 50 16 Q76 22 72 52 Z" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" /><circle cx="50" cy="42" r="16" fill="#fde6d2" stroke="#1e293b" strokeWidth="1.8" /><path d="M38 62 L50 74 L62 62 Z" fill="#f43f5e" /><circle cx="44" cy="42" r="2.4" fill="#be123c" /><circle cx="56" cy="42" r="2.4" fill="#be123c" /></svg>);
    }
    case 'kumagawa_misogi': {
      const a = color === 'w' ? '#ef4444' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#111115" /><line x1="16" y1="20" x2="84" y2="80" stroke={a} strokeWidth="4" /><line x1="84" y1="20" x2="16" y2="80" stroke="#71717a" strokeWidth="3" /><path d="M24 96 L34 60 L66 60 L76 96 Z" fill="#18181b" stroke="#e4e4e7" strokeWidth="2" /><circle cx="50" cy="42" r="17" fill="#f4f4f5" stroke="#18181b" strokeWidth="2" /><path d="M38 48 Q50 56 62 48" fill="none" stroke="#18181b" strokeWidth="2.6" /><circle cx="44" cy="40" r="2" fill="#ef4444" /><circle cx="56" cy="40" r="2" fill="#ef4444" /></svg>);
    }
    case 'giorno_gold_over': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#231a04" /><circle cx="50" cy="44" r="38" fill="none" stroke={a} strokeWidth="3" /><circle cx="38" cy="24" r="7" fill="#fde047" stroke="#92400e" strokeWidth="2" /><circle cx="50" cy="20" r="7" fill="#fde047" stroke="#92400e" strokeWidth="2" /><circle cx="62" cy="24" r="7" fill="#fde047" stroke="#92400e" strokeWidth="2" /><path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#ca8a04" stroke="#fef08a" strokeWidth="2.4" /><circle cx="50" cy="44" r="16" fill="#fef3c7" stroke="#a16207" strokeWidth="2" /><path d="M44 64 L50 74 L56 64 Z" fill="#ec4899" /></svg>);
    }
    case 'dio_over_heaven': {
      const a = color === 'w' ? '#ffffff' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1b08" /><polygon points="50,6 58,28 82,28 62,40 70,62 50,48 30,62 38,40 18,28 42,28" fill="#fef08a" opacity="0.28" /><path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#eab308" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="42" r="17" fill="#f8fafc" stroke="#ca8a04" strokeWidth="2.2" /><polygon points="50,24 58,34 50,40 42,34" fill="#fde047" /><circle cx="44" cy="42" r="2.4" fill="#dc2626" /><circle cx="56" cy="42" r="2.4" fill="#dc2626" /></svg>);
    }
    case 'pucci_made_in_heaven': {
      const a = color === 'w' ? '#38bdf8' : '#e0f2fe';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#091529" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="4 4" /><path d="M50 10 L50 46 L72 56" fill="none" stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" /><path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="42" r="16" fill="#92400e" stroke="#f8fafc" strokeWidth="2" /><line x1="50" y1="26" x2="50" y2="58" stroke="#fde047" strokeWidth="2.5" /></svg>);
    }
    case 'griffith_femto': {
      const a = color === 'w' ? '#c084fc' : '#6366f1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#070312" /><path d="M10 38 Q30 14 48 44 L18 68 Z" fill="#1e1b4b" stroke={a} strokeWidth="2" /><path d="M90 38 Q70 14 52 44 L82 68 Z" fill="#1e1b4b" stroke={a} strokeWidth="2" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#09090b" stroke={a} strokeWidth="2.5" /><path d="M34 40 Q50 10 66 40 L60 58 L40 58 Z" fill="#18181b" stroke={a} strokeWidth="2.2" /><path d="M40 42 L48 44 M60 42 L52 44" stroke="#e879f9" strokeWidth="2.6" /></svg>);
    }
    case 'void_god_hand': {
      const a = color === 'w' ? '#818cf8' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b081c" /><ellipse cx="50" cy="30" rx="22" ry="18" fill="#cbd5e1" stroke={a} strokeWidth="2.2" /><path d="M30 28 Q50 38 70 28" fill="none" stroke="#475569" strokeWidth="2" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><rect x="38" y="42" width="24" height="18" rx="4" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" /><line x1="40" y1="50" x2="60" y2="50" stroke="#0f172a" strokeWidth="2.6" /></svg>);
    }
    case 'god_emperor_mankind': {
      const a = color === 'w' ? '#fde047' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f1303" /><circle cx="50" cy="40" r="38" fill="none" stroke={a} strokeWidth="3.2" strokeDasharray="8 3" /><path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#b45309" stroke="#fef08a" strokeWidth="2.6" /><path d="M34 52 L50 64 L66 52 L60 40 L40 40 Z" fill="#facc15" /><circle cx="50" cy="38" r="15" fill="#fef3c7" stroke="#92400e" strokeWidth="2" /><path d="M34 26 L42 12 L50 22 L58 12 L66 26 Z" fill="#fde047" stroke="#b45309" strokeWidth="1.6" /><circle cx="44" cy="38" r="2.2" fill="#f8fafc" /><circle cx="56" cy="38" r="2.2" fill="#f8fafc" /></svg>);
    }
    case 'horus_ascended_40k': {
      const a = color === 'w' ? '#ef4444' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0404" /><path d="M16 96 L28 50 L72 50 L84 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="68" r="9" fill="#facc15" stroke="#ef4444" strokeWidth="2" /><ellipse cx="50" cy="68" rx="3" ry="6" fill="#09090b" /><circle cx="50" cy="36" r="16" fill="#d6d3d1" stroke="#dc2626" strokeWidth="2.4" /><path d="M32 34 L38 20 L62 20 L68 34" fill="none" stroke="#ef4444" strokeWidth="3" /><circle cx="44" cy="36" r="2.5" fill="#ef4444" /><circle cx="56" cy="36" r="2.5" fill="#ef4444" /></svg>);
    }
    case 'magnus_crimson_king': {
      const a = color === 'w' ? '#38bdf8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210818" /><path d="M22 30 L8 10 L34 24 Z" fill="#facc15" stroke="#7f1d1d" strokeWidth="2" /><path d="M78 30 L92 10 L66 24 Z" fill="#facc15" stroke="#7f1d1d" strokeWidth="2" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="40" r="17" fill="#dc2626" stroke="#facc15" strokeWidth="2" /><circle cx="50" cy="38" r="4.5" fill={a} /><path d="M34 26 L50 14 L66 26 Z" fill="#7f1d1d" /></svg>);
    }
    case 'ctan_void_dragon': {
      const a = color === 'w' ? '#34d399' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031712" /><polygon points="50,6 76,34 50,94 24,34" fill="#064e3b" stroke={a} strokeWidth="2.6" /><polygon points="50,18 64,38 50,76 36,38" fill="#10b981" opacity="0.55" /><circle cx="50" cy="38" r="8" fill="#a7f3d0" /><path d="M18 28 L34 38 M82 28 L66 38 M20 68 L38 56 M80 68 L62 56" stroke={a} strokeWidth="2.5" /></svg>);
    }
    case 'mr_mxyzptlk_5d': {
      const a = color === 'w' ? '#fb923c' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f102e" /><rect x="28" y="14" width="44" height="16" rx="3" fill="#1e1b4b" stroke={a} strokeWidth="2" /><path d="M20 30 L80 30 L74 36 L26 36 Z" fill="#ea580c" /><path d="M26 96 L34 62 L66 62 L74 96 Z" fill="#7e22ce" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="15" fill="#fde6d2" stroke="#18181b" strokeWidth="2" /><path d="M40 53 Q50 61 60 53" fill="none" stroke="#18181b" strokeWidth="2.4" /><circle cx="44" cy="46" r="2.2" fill="#09090b" /><circle cx="56" cy="46" r="2.2" fill="#09090b" /></svg>);
    }
    case 'bat_mite_5d': {
      const a = color === 'w' ? '#facc15' : '#60a5fa';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f172a" /><path d="M24 96 L36 62 L64 62 L76 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.2" /><path d="M32 36 L38 14 L46 30 L54 30 L62 14 L68 36 L64 56 L36 56 Z" fill="#334155" stroke="#09090b" strokeWidth="2" /><ellipse cx="50" cy="74" rx="11" ry="6" fill="#facc15" /><path d="M40 42 L48 44 M60 42 L52 44" stroke="#ffffff" strokeWidth="3" /></svg>);
    }
    case 'pre_retcon_beyonder': {
      const a = color === 'w' ? '#ffffff' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><circle cx="50" cy="46" r="40" fill="none" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="46" r="26" fill="#f8fafc" opacity="0.22" /><path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#e2e8f0" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="42" r="16" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" /><circle cx="44" cy="42" r="2.2" fill="#020617" /><circle cx="56" cy="42" r="2.2" fill="#020617" /></svg>);
    }
    case 'chaos_king_mikaboshi': {
      const a = color === 'w' ? '#a855f7' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#05010a" /><path d="M12 18 L50 42 L88 18 L72 60 L50 92 L28 60 Z" fill="#180828" stroke={a} strokeWidth="2.4" /><path d="M28 42 Q50 18 72 42 Q50 58 28 42 Z" fill="#09090b" stroke={a} strokeWidth="2" /><path d="M38 42 Q50 48 62 42" stroke="#f8fafc" strokeWidth="2.8" fill="none" /></svg>);
    }
    case 'doctor_who_time_lord': {
      const a = color === 'w' ? '#60a5fa' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a1936" /><rect x="26" y="12" width="48" height="74" rx="2" fill="#1d4ed8" stroke={a} strokeWidth="2.5" /><rect x="34" y="24" width="12" height="14" fill="#fef08a" /><rect x="54" y="24" width="12" height="14" fill="#fef08a" /><rect x="46" y="6" width="8" height="6" fill="#fef9c3" /><line x1="50" y1="38" x2="50" y2="86" stroke="#0f172a" strokeWidth="2" /></svg>);
    }
    case 'forerunner_didact': {
      const a = color === 'w' ? '#f97316' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f172a" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#334155" stroke={a} strokeWidth="2.6" /><polygon points="50,14 70,38 62,56 38,56 30,38" fill="#475569" stroke={a} strokeWidth="2.2" /><line x1="36" y1="38" x2="64" y2="38" stroke="#f97316" strokeWidth="4" /><circle cx="50" cy="70" r="6" fill={a} /></svg>);
    }
    case 'demi_fiend_smt': {
      const a = color === 'w' ? '#22d3ee' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><path d="M36 62 L50 86 L64 62" fill="none" stroke={a} strokeWidth="3.5" /><circle cx="50" cy="40" r="17" fill="#fde6d2" stroke={a} strokeWidth="2" /><path d="M32 34 L48 16 L68 34 Z" fill="#09090b" /><path d="M46 18 L54 10 L54 22 Z" fill={a} /><circle cx="44" cy="41" r="2.2" fill="#020617" /><circle cx="56" cy="41" r="2.2" fill="#020617" /></svg>);
    }
    case 'nahobino_smt': {
      const a = color === 'w' ? '#60a5fa' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a0d26" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.6" /><path d="M26 52 Q20 18 50 12 Q80 18 74 52 Z" fill="#2563eb" opacity="0.9" /><circle cx="50" cy="42" r="15" fill="#fde6d2" stroke={a} strokeWidth="2" /><circle cx="44" cy="42" r="2.2" fill="#facc15" /><circle cx="56" cy="42" r="2.2" fill="#facc15" /><line x1="50" y1="60" x2="50" y2="92" stroke="#93c5fd" strokeWidth="3" /></svg>);
    }
    case 'ren_amamiya_satanael': {
      const a = color === 'w' ? '#ef4444' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0505" /><path d="M8 32 L38 42 L20 74 Z" fill="#09090b" stroke={a} strokeWidth="2.2" /><path d="M92 32 L62 42 L80 74 Z" fill="#09090b" stroke={a} strokeWidth="2.2" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2.4" /><path d="M36 42 Q50 16 64 42 L60 56 L40 56 Z" fill="#18181b" stroke="#f8fafc" strokeWidth="2" /><circle cx="44" cy="42" r="2.6" fill="#ef4444" /><circle cx="56" cy="42" r="2.6" fill="#ef4444" /></svg>);
    }
    case 'ludwig_holy_blade': {
      const a = color === 'w' ? '#5eead4' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041c1a" /><path d="M18 82 L82 14" stroke={a} strokeWidth="10" strokeLinecap="round" opacity="0.85" /><path d="M18 82 L82 14" stroke="#ecfeff" strokeWidth="3.5" strokeLinecap="round" /><path d="M24 96 L36 56 L64 56 L76 96 Z" fill="#134e4a" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="40" r="15" fill="#1e293b" stroke={a} strokeWidth="2" /><circle cx="44" cy="38" r="2.4" fill="#ccfbf1" /><circle cx="56" cy="38" r="2.4" fill="#ccfbf1" /></svg>);
    }
    case 'laurence_first_vicar': {
      const a = color === 'w' ? '#f97316' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0803" /><circle cx="50" cy="48" r="36" fill="none" stroke={a} strokeWidth="3" opacity="0.6" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#7c2d12" stroke="#fde047" strokeWidth="2.4" /><path d="M36 48 Q26 20 50 14 Q74 20 64 48 Z" fill="#f97316" /><circle cx="44" cy="42" r="3" fill="#fef08a" /><circle cx="56" cy="42" r="3" fill="#fef08a" /></svg>);
    }
    case 'lady_maria_astral': {
      const a = color === 'w' ? '#fb7185' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0710" /><circle cx="50" cy="42" r="36" fill="none" stroke="#fda4af" strokeWidth="2" strokeDasharray="4 4" /><path d="M20 30 L80 30 L64 16 L36 16 Z" fill="#18181b" stroke={a} strokeWidth="2" /><path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#881337" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="14" fill="#f1f5f9" stroke="#18181b" strokeWidth="2" /><line x1="18" y1="84" x2="82" y2="52" stroke="#fb7185" strokeWidth="4" /></svg>);
    }
    case 'gehrman_first_hunter': {
      const a = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f172a" /><path d="M18 88 L66 20 Q88 22 86 44" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.2" /><rect x="30" y="18" width="40" height="16" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="14" fill="#cbd5e1" /></svg>);
    }
    case 'gwyn_lord_of_cinder': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210d04" /><path d="M30 24 L38 10 L50 20 L62 10 L70 24 Z" fill={a} /><path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#9a3412" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="38" r="15" fill="#e2e8f0" /><path d="M38 42 Q50 68 62 42 Z" fill="#f8fafc" /><circle cx="44" cy="36" r="2.2" fill="#f97316" /><circle cx="56" cy="36" r="2.2" fill="#f97316" /></svg>);
    }
    case 'maliketh_black_blade_apex': {
      const a = color === 'w' ? '#ef4444' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><line x1="16" y1="86" x2="84" y2="16" stroke={a} strokeWidth="8" strokeLinecap="round" /><path d="M22 96 L34 54 L66 54 L78 96 Z" fill="#18181b" stroke="#facc15" strokeWidth="2.2" /><polygon points="50,18 68,42 56,58 44,58 32,42" fill="#27272a" stroke={a} strokeWidth="2" /><circle cx="44" cy="40" r="2.5" fill={a} /><circle cx="56" cy="40" r="2.5" fill={a} /></svg>);
    }
    case 'vergil_sin_devil': {
      const a = color === 'w' ? '#38bdf8' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041029" /><path d="M10 26 L42 42 L18 68 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><path d="M90 26 L58 42 L82 68 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><path d="M24 96 L36 56 L64 56 L76 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.6" /><polygon points="50,16 66,42 58,56 42,56 34,42" fill="#1e293b" stroke={a} strokeWidth="2" /><path d="M40 40 L48 42 M60 40 L52 42" stroke="#7dd3fc" strokeWidth="3" /></svg>);
    }
    case 'scp_001_gate_guardian': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#291202" /><path d="M8 22 L46 46 L14 66 Z" fill={a} opacity="0.85" /><path d="M92 22 L54 46 L86 66 Z" fill={a} opacity="0.85" /><path d="M46 10 L54 10 L54 90 L46 90 Z" fill="#fef08a" stroke="#ef4444" strokeWidth="2" /><circle cx="50" cy="40" r="14" fill="#fffbeb" /></svg>);
    }
    case 'scp_001_when_day_breaks': {
      const a = color === 'w' ? '#ef4444' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2b0404" /><circle cx="50" cy="44" r="32" fill="#dc2626" stroke={a} strokeWidth="3" /><path d="M26 56 Q34 86 42 62 Q50 92 58 62 Q66 86 74 56 Z" fill="#b91c1c" /><circle cx="50" cy="40" r="18" fill="#fbbf24" opacity="0.8" /></svg>);
    }
    case 'scp_173_koitern': {
      const a = color === 'w' ? '#ef4444' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1917" /><path d="M30 96 L36 52 L64 52 L70 96 Z" fill="#a8a29e" stroke="#44403c" strokeWidth="2.4" /><ellipse cx="50" cy="36" rx="22" ry="24" fill="#d6d3d1" stroke="#44403c" strokeWidth="2.4" /><circle cx="40" cy="30" r="4.5" fill={a} /><circle cx="60" cy="30" r="4.5" fill={a} /><path d="M40 44 L50 52 L60 44" fill="none" stroke="#16a34a" strokeWidth="3.5" /></svg>);
    }
    case 'scp_096_shy_guy': {
      const a = color === 'w' ? '#dc2626' : '#f87171';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0f12" /><path d="M28 96 L36 56 L64 56 L72 96 Z" fill="#cbd5e1" /><ellipse cx="50" cy="40" rx="18" ry="24" fill="#f1f5f9" stroke="#334155" strokeWidth="2" /><ellipse cx="50" cy="48" rx="9" ry="14" fill="#09090b" stroke={a} strokeWidth="2.5" /><circle cx="43" cy="30" r="2.2" fill="#09090b" /><circle cx="57" cy="30" r="2.2" fill="#09090b" /></svg>);
    }
    case 'scp_2747_anafabula': {
      const a = color === 'w' ? '#f43f5e' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050108" /><polygon points="50,6 58,34 86,20 66,46 92,62 60,60 58,92 44,64 16,74 36,50 14,28 42,36" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="48" r="10" fill={a} /></svg>);
    }
    case 'scp_343_god': {
      const a = color === 'w' ? '#fbbf24' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#172033" /><circle cx="50" cy="44" r="36" fill="none" stroke={a} strokeWidth="2.8" /><path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="40" r="15" fill="#fde6d2" /><path d="M38 42 Q50 64 62 42 Z" fill="#f8fafc" /><circle cx="44" cy="38" r="2" fill="#0f172a" /><circle cx="56" cy="38" r="2" fill="#0f172a" /></svg>);
    }
    case 'hastur_yellow_king': {
      const a = color === 'w' ? '#facc15' : '#eab308';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1402" /><path d="M18 96 L34 22 Q50 8 66 22 L82 96 Z" fill="#ca8a04" stroke={a} strokeWidth="2.6" /><path d="M36 42 Q50 28 64 42 Q50 58 36 42 Z" fill="#09090b" /><path d="M50 62 L58 76 L42 76 Z" fill="#09090b" stroke="#fef08a" strokeWidth="1.8" /></svg>);
    }
    case 'dagon_deep_one': {
      const a = color === 'w' ? '#2dd4bf' : '#0ea5e9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031a24" /><path d="M20 96 Q32 48 50 18 Q68 48 80 96 Z" fill="#0f766e" stroke={a} strokeWidth="2.6" /><circle cx="40" cy="46" r="5" fill="#ccfbf1" /><circle cx="60" cy="46" r="5" fill="#ccfbf1" /><path d="M34 62 Q50 74 66 62" fill="none" stroke="#a7f3d0" strokeWidth="3" /></svg>);
    }
    case 'backrooms_entity_0': {
      const a = color === 'w' ? '#fde047' : '#a16207';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#3a2f08" /><rect x="12" y="14" width="76" height="72" fill="#713f12" opacity="0.55" /><path d="M50 12 L46 54 L28 92 M50 38 L78 24 M50 42 L20 26 M50 54 L72 92" stroke="#09090b" strokeWidth="6" strokeLinecap="round" /><rect x="26" y="14" width="48" height="4" fill={a} /></svg>);
    }
    case 'zalgo_he_comes': {
      const a = color === 'w' ? '#dc2626' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#170202" /><circle cx="50" cy="46" r="34" fill="#09090b" stroke={a} strokeWidth="3" /><circle cx="38" cy="36" r="5" fill={a} /><circle cx="62" cy="36" r="5" fill={a} /><path d="M26 60 Q50 78 74 60" fill="none" stroke={a} strokeWidth="5" /><line x1="38" y1="42" x2="38" y2="74" stroke={a} strokeWidth="3" /><line x1="62" y1="42" x2="62" y2="74" stroke={a} strokeWidth="3" /></svg>);
    }
    case 'brahma_creator': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#240f04" /><ellipse cx="50" cy="82" rx="34" ry="10" fill="#ec4899" stroke={a} strokeWidth="2" /><circle cx="32" cy="44" r="10" fill="#fde6d2" stroke={a} strokeWidth="1.8" /><circle cx="68" cy="44" r="10" fill="#fde6d2" stroke={a} strokeWidth="1.8" /><circle cx="50" cy="40" r="15" fill="#fef3c7" stroke={a} strokeWidth="2.2" /><path d="M36 26 L50 10 L64 26 Z" fill={a} /></svg>);
    }
    case 'vishnu_preserver': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071936" /><circle cx="76" cy="24" r="12" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="4 2" /><path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#f59e0b" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="42" r="16" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" /><path d="M38 26 L50 10 L62 26 Z" fill="#fde047" /></svg>);
    }
    case 'kali_destroyer': {
      const a = color === 'w' ? '#f43f5e' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140414" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.5" /><path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="42" r="16" fill="#1e1b4b" stroke={a} strokeWidth="2" /><circle cx="50" cy="34" r="3" fill="#facc15" /><path d="M44 50 Q50 62 56 50 Z" fill="#f43f5e" /></svg>);
    }
    case 'loki_ragnarok_god': {
      const a = color === 'w' ? '#10b981' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041f15" /><path d="M34 30 Q18 14 26 4 M66 30 Q82 14 74 4" fill="none" stroke="#fde047" strokeWidth="5" strokeLinecap="round" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#065f46" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="42" r="15" fill="#fde6d2" stroke="#064e3b" strokeWidth="2" /><circle cx="44" cy="41" r="2.2" fill="#10b981" /><circle cx="56" cy="41" r="2.2" fill="#10b981" /></svg>);
    }
    case 'jormungandr_serpent': {
      const a = color === 'w' ? '#a3e635' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041e18" /><circle cx="50" cy="50" r="34" fill="none" stroke="#0f766e" strokeWidth="14" /><circle cx="50" cy="50" r="34" fill="none" stroke={a} strokeWidth="3" strokeDasharray="8 6" /><polygon points="50,10 66,30 34,30" fill="#14b8a6" stroke={a} strokeWidth="2" /><circle cx="44" cy="22" r="2.4" fill="#fef08a" /><circle cx="56" cy="22" r="2.4" fill="#fef08a" /></svg>);
    }
    case 'chronos_primordial': {
      const a = color === 'w' ? '#2dd4bf' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050b14" /><circle cx="50" cy="50" r="36" fill="#0f172a" stroke={a} strokeWidth="3" /><polygon points="34,26 66,26 50,50 66,74 34,74 50,50" fill="none" stroke="#fde047" strokeWidth="3" /><circle cx="50" cy="50" r="6" fill={a} /></svg>);
    }
    case 'nyx_primordial_night': {
      const a = color === 'w' ? '#818cf8' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04040a" /><path d="M58 14 A28 28 0 1 0 58 70 A20 20 0 1 1 58 14 Z" fill={a} /><circle cx="72" cy="26" r="2.5" fill="#fef08a" /><circle cx="78" cy="44" r="2" fill="#f8fafc" /><path d="M22 96 L36 62 L64 62 L78 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'horus_sky_falcon': {
      const a = color === 'w' ? '#f59e0b' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1736" /><circle cx="50" cy="24" r="14" fill="#f59e0b" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.5" /><path d="M36 42 Q50 24 64 42 L58 58 L42 58 Z" fill="#f8fafc" stroke="#f59e0b" strokeWidth="2" /><polygon points="50,42 58,48 50,56 42,48" fill="#f59e0b" /><circle cx="44" cy="40" r="2.2" fill="#0f172a" /><circle cx="56" cy="40" r="2.2" fill="#0f172a" /></svg>);
    }
    case 'set_desert_chaos': {
      const a = color === 'w' ? '#ef4444' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210803" /><rect x="34" y="10" width="8" height="24" fill="#7c2d12" stroke={a} strokeWidth="1.8" /><rect x="58" y="10" width="8" height="24" fill="#7c2d12" stroke={a} strokeWidth="1.8" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="16" fill="#7c2d12" stroke={a} strokeWidth="2" /><circle cx="44" cy="42" r="2.6" fill="#fef08a" /><circle cx="56" cy="42" r="2.6" fill="#fef08a" /></svg>);
    }
    case 'morrigan_celtic_war': {
      const a = color === 'w' ? '#c084fc' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0a21" /><path d="M10 38 Q30 16 50 42 Q70 16 90 38 L78 60 L22 60 Z" fill="#18181b" stroke={a} strokeWidth="2.4" /><path d="M26 96 L36 60 L64 60 L74 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="42" r="14" fill="#e2e8f0" /><circle cx="44" cy="42" r="2.4" fill="#9333ea" /><circle cx="56" cy="42" r="2.4" fill="#9333ea" /></svg>);
    }
    case 'yukari_yakumo_touhou': {
      const a = color === 'w' ? '#facc15' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0836" /><ellipse cx="50" cy="50" rx="40" ry="20" fill="#09090b" stroke="#f43f5e" strokeWidth="2.5" /><circle cx="32" cy="50" r="3" fill="#fde047" /><circle cx="50" cy="44" r="3.5" fill="#facc15" /><circle cx="68" cy="50" r="3" fill="#fde047" /><circle cx="50" cy="30" r="14" fill="#fef08a" stroke={a} strokeWidth="2" /><path d="M36 22 L64 22 L50 10 Z" fill="#f8fafc" stroke="#dc2626" strokeWidth="2" /></svg>);
    }
    case 'reimu_hakurei_touhou': {
      const a = color === 'w' ? '#ef4444' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#290808" /><path d="M22 22 L50 32 L78 22 L70 36 L50 30 L30 36 Z" fill="#dc2626" stroke="#fef08a" strokeWidth="1.6" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#f8fafc" stroke="#dc2626" strokeWidth="3" /><circle cx="50" cy="42" r="15" fill="#fde6d2" stroke="#18181b" strokeWidth="2" /><circle cx="50" cy="76" r="10" fill={a} stroke="#dc2626" strokeWidth="2" /></svg>);
    }
    case 'sakuya_izayoi_touhou': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09152e" /><line x1="16" y1="22" x2="36" y2="34" stroke={a} strokeWidth="3" /><line x1="84" y1="22" x2="64" y2="34" stroke={a} strokeWidth="3" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#1e3a8a" stroke="#f8fafc" strokeWidth="2.4" /><circle cx="50" cy="42" r="15" fill="#fde6d2" /><path d="M32 36 Q50 14 68 36 Z" fill="#cbd5e1" /><path d="M34 24 Q50 16 66 24" fill="none" stroke="#f8fafc" strokeWidth="4" /></svg>);
    }
    case 'calamitas_supreme': {
      const a = color === 'w' ? '#fb923c' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210505" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="3" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="40" r="16" fill="#450a0a" stroke="#fde047" strokeWidth="2" /><circle cx="44" cy="40" r="3" fill="#fef08a" /><circle cx="56" cy="40" r="3" fill="#fef08a" /><path d="M30 22 L42 12 L50 22 L58 12 L70 22 Z" fill="#ef4444" /></svg>);
    }
    case 'yharim_godseeker': {
      const a = color === 'w' ? '#facc15' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1102" /><path d="M20 96 L30 52 L70 52 L80 96 Z" fill="#b45309" stroke={a} strokeWidth="2.8" /><polygon points="50,12 68,36 60,54 40,54 32,36" fill="#facc15" stroke="#78350f" strokeWidth="2" /><line x1="38" y1="36" x2="62" y2="36" stroke="#dc2626" strokeWidth="4" /></svg>);
    }
    case 'ink_sans_creator': {
      const a = color === 'w' ? '#38bdf8' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#121424" /><line x1="16" y1="84" x2="84" y2="16" stroke="#92400e" strokeWidth="8" /><circle cx="80" cy="20" r="8" fill={a} /><circle cx="50" cy="44" r="22" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.4" /><circle cx="42" cy="42" r="4" fill="#38bdf8" /><polygon points="60,37 64,45 56,45" fill="#facc15" /><path d="M32 62 L68 62 L62 76 L38 76 Z" fill="#92400e" /></svg>);
    }
    case 'dream_sans_positivity': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#211803" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.5" /><path d="M34 22 L42 10 L50 20 L58 10 L66 22 Z" fill="#facc15" /><circle cx="50" cy="44" r="20" fill="#f8fafc" stroke="#ca8a04" strokeWidth="2.4" /><circle cx="42" cy="42" r="4" fill="#facc15" /><circle cx="58" cy="42" r="4" fill="#facc15" /><path d="M40 52 Q50 60 60 52" fill="none" stroke="#92400e" strokeWidth="2.6" /></svg>);
    }
    case 'pure_vessel_apex': {
      const a = color === 'w' ? '#e2e8f0' : '#60a5fa';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d1321" /><path d="M32 34 L26 8 L44 26 Z" fill="#f8fafc" stroke={a} strokeWidth="2" /><path d="M68 34 L74 8 L56 26 Z" fill="#f8fafc" stroke={a} strokeWidth="2" /><path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#cbd5e1" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="18" ry="20" fill="#f8fafc" stroke="#334155" strokeWidth="2" /><ellipse cx="42" cy="44" rx="4" ry="7" fill="#09090b" /><ellipse cx="58" cy="44" rx="4" ry="7" fill="#09090b" /></svg>);
    }
    case 'starlight_emperor_620': {
      const a = color === 'w' ? '#fde047' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0824" /><polygon points="50,4 58,28 84,28 62,42 70,66 50,52 30,66 38,42 16,28 42,28" fill={a} opacity="0.7" /><path d="M24 96 L34 60 L66 60 L76 96 Z" fill="#312e81" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="44" r="14" fill="#fef9c3" stroke="#818cf8" strokeWidth="2" /></svg>);
    }
    case 'apex_monarch_620': {
      const a = color === 'w' ? '#fde047' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0317" /><circle cx="50" cy="46" r="42" fill="none" stroke={a} strokeWidth="3" strokeDasharray="7 3" /><polygon points="50,6 58,26 80,26 62,38 70,58 50,46 30,58 38,38 20,26 42,26" fill="#f59e0b" opacity="0.38" /><path d="M20 96 L32 58 L68 58 L80 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="46" r="22" fill="#09090b" stroke="#fde047" strokeWidth="2.4" /><text x="50" y="54" textAnchor="middle" fill="#fef08a" fontSize="18" fontWeight="900">★Ω</text></svg>);
    }

    case 'saitama_serious_galaxy': {
      const a = color === 'w' ? '#fef08a' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1403" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2" strokeDasharray="5 3" /><path d="M18 96 L30 58 L70 58 L82 96 Z" fill="#eab308" stroke="#fef08a" strokeWidth="2.2" /><path d="M22 60 L50 70 L78 60 L72 96 L28 96 Z" fill="#f8fafc" opacity="0.9" /><ellipse cx="50" cy="39" rx="18" ry="21" fill="#fde68a" stroke="#78350f" strokeWidth="2" /><line x1="38" y1="36" x2="46" y2="38" stroke="#09090b" strokeWidth="2.6" /><line x1="62" y1="36" x2="54" y2="38" stroke="#09090b" strokeWidth="2.6" /><circle cx="72" cy="72" r="11" fill="#dc2626" stroke="#fef08a" strokeWidth="2" /></svg>);
    }
    case 'boros_meteoric_burst': {
      const a = color === 'w' ? '#f472b6' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08122b" /><polygon points="16,42 36,12 50,24 64,12 84,42 50,58" fill={a} opacity="0.55" /><path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="19" ry="18" fill="#1d4ed8" stroke="#f472b6" strokeWidth="2.2" /><ellipse cx="50" cy="40" rx="9" ry="7" fill="#fef08a" /><circle cx="50" cy="40" r="3.5" fill="#09090b" /></svg>);
    }
    case 'garou_cosmic_fear': {
      const a = color === 'w' ? '#38bdf8' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><circle cx="50" cy="46" r="42" fill="none" stroke={a} strokeWidth="1.8" strokeDasharray="4 4" /><polygon points="22,42 34,12 50,26 66,12 78,42 64,54 36,54" fill="#0f172a" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="42" rx="16" ry="19" fill="#020617" stroke={a} strokeWidth="2.5" /><circle cx="43" cy="36" r="1.8" fill="#fef08a" /><circle cx="57" cy="42" r="2.2" fill="#38bdf8" /><circle cx="48" cy="50" r="1.6" fill="#e879f9" /><path d="M26 96 L36 62 L64 62 L74 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'tatsumaki_tornado': {
      const a = color === 'w' ? '#34d399' : '#10b981';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#021f18" /><ellipse cx="50" cy="52" rx="38" ry="12" fill="none" stroke={a} strokeWidth="2.5" opacity="0.6" /><ellipse cx="50" cy="70" rx="28" ry="8" fill="none" stroke={a} strokeWidth="2" opacity="0.5" /><path d="M28 96 L38 56 L62 56 L72 96 Z" fill="#09090b" stroke={a} strokeWidth="2" /><path d="M26 42 Q32 16 50 18 Q68 16 74 42 Q64 34 50 38 Q36 34 26 42 Z" fill={a} /><circle cx="50" cy="40" r="14" fill="#fde68a" /><circle cx="44" cy="40" r="2.5" fill="#065f46" /><circle cx="56" cy="40" r="2.5" fill="#065f46" /></svg>);
    }
    case 'mob_100_unknown': {
      const a = color === 'w' ? '#e879f9' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><circle cx="50" cy="46" r="40" fill="none" stroke={a} strokeWidth="2.4" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#18181b" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="42" rx="18" ry="19" fill="#09090b" stroke={a} strokeWidth="2" /><path d="M28 38 Q50 14 72 38 Z" fill="#09090b" /><circle cx="43" cy="44" r="3" fill={a} /><circle cx="57" cy="44" r="3" fill={a} /><text x="50" y="83" textAnchor="middle" fill={a} fontSize="14" fontWeight="900">???%</text></svg>);
    }
    case 'ichigo_horn_salvation': {
      const a = color === 'w' ? '#f97316' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#111113" /><path d="M36 28 L18 8 L46 22 Z" fill="#f8fafc" stroke={a} strokeWidth="2" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#18181b" stroke="#f8fafc" strokeWidth="2.2" /><ellipse cx="50" cy="42" rx="17" ry="19" fill="#fde68a" /><path d="M28 34 L48 16 L72 34 L50 28 Z" fill={a} /><path d="M34 38 L46 42 L34 46" fill="none" stroke="#09090b" strokeWidth="2.5" /><circle cx="43" cy="43" r="2.6" fill="#facc15" /><circle cx="57" cy="43" r="2.6" fill="#09090b" /></svg>);
    }
    case 'naruto_baryon_apex': {
      const a = color === 'w' ? '#fef08a' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2b0f02" /><polygon points="18,46 32,12 46,28 54,12 68,28 82,46" fill={a} opacity="0.6" /><path d="M18 96 L32 58 L68 58 L82 96 Z" fill="#ea580c" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="42" rx="17" ry="18" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" /><line x1="36" y1="45" x2="43" y2="46" stroke="#9a3412" strokeWidth="2" /><line x1="64" y1="45" x2="57" y2="46" stroke="#9a3412" strokeWidth="2" /><circle cx="43" cy="40" r="3" fill="#dc2626" /><circle cx="57" cy="40" r="3" fill="#dc2626" /></svg>);
    }
    case 'sasuke_indra_arrow': {
      const a = color === 'w' ? '#818cf8' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#170b33" /><line x1="12" y1="20" x2="88" y2="76" stroke={a} strokeWidth="5" /><polygon points="88,76 74,78 82,64" fill="#fef08a" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#312e81" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="17" ry="18" fill="#fde68a" /><path d="M28 38 L46 18 L72 34 L50 28 Z" fill="#0f172a" /><circle cx="43" cy="42" r="3.4" fill="#dc2626" /><circle cx="57" cy="42" r="3.4" fill="#a855f7" /></svg>);
    }
    case 'luffy_sun_god_apex': {
      const a = color === 'w' ? '#f59e0b' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1b2e" /><path d="M18 58 Q50 18 82 58" fill="none" stroke="#f8fafc" strokeWidth="9" opacity="0.85" /><circle cx="50" cy="42" r="22" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="43" r="14" fill="#fde68a" /><circle cx="44" cy="41" r="2.6" fill="#f59e0b" /><circle cx="56" cy="41" r="2.6" fill="#f59e0b" /><path d="M40 50 Q50 58 60 50" fill="none" stroke="#09090b" strokeWidth="2.5" /><path d="M26 96 L34 62 L66 62 L74 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'kaido_flaming_drum': {
      const a = color === 'w' ? '#fb923c' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2a0707" /><path d="M30 28 Q22 10 38 14" fill="none" stroke="#fef3c7" strokeWidth="5" /><path d="M70 28 Q78 10 62 14" fill="none" stroke="#fef3c7" strokeWidth="5" /><path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.8" /><ellipse cx="50" cy="42" rx="20" ry="18" fill="#dc2626" stroke={a} strokeWidth="2.2" /><line x1="36" y1="38" x2="46" y2="41" stroke="#fef08a" strokeWidth="3" /><line x1="64" y1="38" x2="54" y2="41" stroke="#fef08a" strokeWidth="3" /></svg>);
    }
    case 'sentinel_prime_idw': {
      const a = color === 'w' ? '#ef4444' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1b3a" /><path d="M18 96 L28 56 L72 56 L82 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.6" /><polygon points="34,20 66,20 68,54 32,54" fill="#1e40af" stroke="#f8fafc" strokeWidth="2" /><rect x="38" y="34" width="24" height="6" fill="#38bdf8" /><polygon points="38,44 62,44 58,56 42,56" fill="#cbd5e1" /><polygon points="50,62 60,72 50,82 40,72" fill="#38bdf8" stroke="#fef08a" strokeWidth="1.6" /></svg>);
    }
    case 'unicron_chaos_bringer': {
      const a = color === 'w' ? '#f59e0b' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210b03" /><circle cx="50" cy="48" r="34" fill="#7c2d12" stroke={a} strokeWidth="3" /><path d="M16 28 Q26 6 42 22" fill="none" stroke={a} strokeWidth="6" /><path d="M84 28 Q74 6 58 22" fill="none" stroke={a} strokeWidth="6" /><ellipse cx="50" cy="48" rx="44" ry="12" fill="none" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="48" r="9" fill="#fef08a" stroke="#dc2626" strokeWidth="2" /></svg>);
    }
    case 'primus_cybertron': {
      const a = color === 'w' ? '#38bdf8' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041928" /><circle cx="50" cy="48" r="34" fill="#0c4a6e" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="48" r="20" fill="none" stroke={a} strokeWidth="2" strokeDasharray="5 3" /><polygon points="50,24 64,48 50,72 36,48" fill={a} opacity="0.85" /><circle cx="50" cy="48" r="6" fill="#020617" /></svg>);
    }
    case 'alien_x_celestialsapien': {
      const a = color === 'w' ? '#22c55e' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><polygon points="32,28 24,10 42,20" fill="#020617" stroke={a} strokeWidth="2" /><polygon points="50,22 50,6 56,22" fill="#020617" stroke={a} strokeWidth="2" /><polygon points="68,28 76,10 58,20" fill="#020617" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="42" rx="17" ry="20" fill="#020617" stroke={a} strokeWidth="2.4" /><ellipse cx="42" cy="40" rx="5" ry="2.6" fill="#f8fafc" /><ellipse cx="58" cy="40" rx="5" ry="2.6" fill="#f8fafc" /><circle cx="48" cy="52" r="1.6" fill="#f8fafc" /><circle cx="56" cy="28" r="1.6" fill={a} /><path d="M24 96 L34 62 L66 62 L76 96 Z" fill="#020617" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'clockwork_chronosapien': {
      const a = color === 'w' ? '#22c55e' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#211803" /><path d="M46 20 L46 6 L54 6 L54 20" fill="#ca8a04" stroke="#fef08a" strokeWidth="1.8" /><circle cx="50" cy="48" r="28" fill="#ca8a04" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="48" r="19" fill="#052e16" stroke="#fef08a" strokeWidth="2" /><line x1="50" y1="48" x2="50" y2="34" stroke={a} strokeWidth="3" /><line x1="50" y1="48" x2="62" y2="52" stroke={a} strokeWidth="3" /></svg>);
    }
    case 'doom_god_emperor_apex': {
      const a = color === 'w' ? '#f8fafc' : '#10b981';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041c15" /><path d="M16 96 L28 48 L72 48 L84 96 Z" fill="#f8fafc" stroke="#10b981" strokeWidth="2.6" /><path d="M26 48 Q50 8 74 48 Z" fill="#e2e8f0" stroke="#064e3b" strokeWidth="2" /><polygon points="36,30 64,30 62,56 50,62 38,56" fill="#94a3b8" stroke="#09090b" strokeWidth="2" /><rect x="39" y="38" width="9" height="4" fill={a} /><rect x="52" y="38" width="9" height="4" fill={a} /><circle cx="50" cy="18" r="6" fill="none" stroke="#fde047" strokeWidth="2" /></svg>);
    }
    case 'sentry_void_merged': {
      const a = color === 'w' ? '#facc15' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0b2e" /><path d="M14 96 L28 52 L72 52 L86 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><path d="M50 18 A24 24 0 0 0 50 66 Z" fill="#facc15" /><path d="M50 18 A24 24 0 0 1 50 66 Z" fill="#09090b" stroke="#a855f7" strokeWidth="2" /><circle cx="42" cy="40" r="3" fill="#fef08a" /><circle cx="58" cy="40" r="3" fill="#a855f7" /></svg>);
    }
    case 'thor_old_king_phoenix': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210d04" /><polygon points="10,24 50,48 16,66" fill="#f97316" opacity="0.7" /><polygon points="90,24 50,48 84,66" fill="#fde047" opacity="0.7" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#7c2d12" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#fed7aa" /><path d="M36 46 Q50 70 64 46 Z" fill="#f8fafc" /><rect x="38" y="34" width="24" height="5" fill="#fde047" /></svg>);
    }
    case 'superman_milkman_man': {
      const a = color === 'w' ? '#fef08a' : '#ca8a04';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#241902" /><circle cx="50" cy="44" r="36" fill={a} opacity="0.22" /><path d="M18 96 L30 54 L70 54 L82 96 Z" fill="#facc15" stroke={a} strokeWidth="2.6" /><polygon points="50,62 64,70 50,86 36,70" fill="#fef08a" stroke="#78350f" strokeWidth="2" /><ellipse cx="50" cy="38" rx="16" ry="18" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" /><circle cx="44" cy="36" r="2.8" fill="#f8fafc" /><circle cx="56" cy="36" r="2.8" fill="#f8fafc" /></svg>);
    }
    case 'flash_wally_mobius': {
      const a = color === 'w' ? '#38bdf8' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#051a2e" /><polygon points="18,84 44,50 32,48 56,16 48,44 62,46" fill={a} opacity="0.55" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#0284c7" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="42" rx="17" ry="19" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2.2" /><rect x="38" y="38" width="9" height="4" fill="#f8fafc" /><rect x="53" y="38" width="9" height="4" fill="#f8fafc" /></svg>);
    }
    case 'radahn_promised_consort': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0505" /><path d="M22 26 Q34 6 50 18 Q66 6 78 26" fill="none" stroke={a} strokeWidth="5" /><path d="M14 96 L28 50 L72 50 L86 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.8" /><polygon points="32,32 68,32 62,56 38,56" fill="#ca8a04" stroke="#fef08a" strokeWidth="2" /><line x1="38" y1="42" x2="62" y2="42" stroke="#09090b" strokeWidth="5" /><line x1="16" y1="88" x2="36" y2="54" stroke="#fde047" strokeWidth="4" /><line x1="84" y1="88" x2="64" y2="54" stroke="#fde047" strokeWidth="4" /></svg>);
    }
    case 'miquella_kind_emperor': {
      const a = color === 'w' ? '#fde047' : '#fef3c7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#241c05" /><circle cx="50" cy="40" r="34" fill="none" stroke={a} strokeWidth="2.4" /><path d="M26 96 L34 56 L66 56 L74 96 Z" fill="#fef3c7" stroke="#ca8a04" strokeWidth="2.2" /><path d="M28 42 Q32 14 50 14 Q68 14 72 42 L68 72 L32 72 Z" fill="#fde047" /><ellipse cx="50" cy="40" rx="14" ry="15" fill="#fffbeb" /><circle cx="44" cy="39" r="2.2" fill="#ca8a04" /><circle cx="56" cy="39" r="2.2" fill="#ca8a04" /></svg>);
    }
    case 'messmer_impaler_apex': {
      const a = color === 'w' ? '#f97316' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0606" /><path d="M22 24 Q30 58 22 86" fill="none" stroke={a} strokeWidth="5" /><path d="M78 24 Q70 58 78 86" fill="none" stroke={a} strokeWidth="5" /><path d="M26 96 L36 56 L64 56 L74 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#fef3c7" /><path d="M32 30 Q50 12 68 30 Z" fill="#b91c1c" /><circle cx="44" cy="40" r="3" fill={a} /><circle cx="56" cy="40" r="3" fill="#09090b" /></svg>);
    }
    case 'bayle_dread_dragon': {
      const a = color === 'w' ? '#f59e0b' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0404" /><polygon points="10,20 40,42 18,74" fill="#7f1d1d" stroke={a} strokeWidth="2" /><polygon points="90,20 60,42 82,74" fill="#7f1d1d" stroke={a} strokeWidth="2" /><polygon points="50,18 68,46 58,76 42,76 32,46" fill="#450a0a" stroke={a} strokeWidth="2.6" /><circle cx="43" cy="42" r="3.2" fill="#fde047" /><circle cx="57" cy="42" r="3.2" fill="#fde047" /><polygon points="44,58 50,68 56,58" fill="#f97316" /></svg>);
    }
    case 'midra_frenzied_lord': {
      const a = color === 'w' ? '#facc15' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1202" /><circle cx="50" cy="40" r="24" fill="#facc15" stroke="#f97316" strokeWidth="4" /><circle cx="50" cy="40" r="14" fill="#fef08a" /><circle cx="50" cy="40" r="6" fill="#09090b" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#854d0e" stroke={a} strokeWidth="2.4" /><path d="M36 22 Q50 4 64 22" fill="none" stroke="#f97316" strokeWidth="4" /></svg>);
    }
    case 'sephiroth_one_winged_apex': {
      const a = color === 'w' ? '#c084fc' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090d1a" /><path d="M50 46 Q82 14 96 42 Q76 58 52 54 Z" fill="#09090b" stroke={a} strokeWidth="2.2" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.2" /><path d="M30 44 Q32 16 50 18 Q68 16 70 44 L66 74 L34 74 Z" fill="#e2e8f0" /><ellipse cx="50" cy="42" rx="14" ry="15" fill="#fef3c7" /><circle cx="44" cy="41" r="2.6" fill="#10b981" /><circle cx="56" cy="41" r="2.6" fill="#10b981" /></svg>);
    }
    case 'kratos_hope_olympus': {
      const a = color === 'w' ? '#f8fafc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0707" /><path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="17" ry="19" fill="#e2e8f0" stroke="#7f1d1d" strokeWidth="2" /><path d="M38 22 L48 44 L44 58" fill="none" stroke="#dc2626" strokeWidth="4" /><path d="M36 46 Q50 68 64 46 Z" fill="#1f2937" /><circle cx="44" cy="37" r="2.5" fill="#fde047" /><circle cx="56" cy="37" r="2.5" fill="#fde047" /></svg>);
    }
    case 'dante_sparda_apex': {
      const a = color === 'w' ? '#38bdf8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0608" /><polygon points="18,96 28,54 72,54 82,96" fill="#991b1b" stroke="#f8fafc" strokeWidth="2" /><path d="M28 40 L48 16 L72 38 L50 32 Z" fill="#f8fafc" /><ellipse cx="50" cy="42" rx="15" ry="16" fill="#fde68a" /><circle cx="44" cy="41" r="2.6" fill={a} /><circle cx="56" cy="41" r="2.6" fill={a} /><line x1="20" y1="84" x2="82" y2="20" stroke={a} strokeWidth="3.5" /></svg>);
    }
    case 'asura_destructor_apex': {
      const a = color === 'w' ? '#f59e0b' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#211002" /><circle cx="50" cy="48" r="38" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="6 4" /><line x1="12" y1="68" x2="36" y2="56" stroke={a} strokeWidth="6" /><line x1="88" y1="68" x2="64" y2="56" stroke={a} strokeWidth="6" /><path d="M26 96 L36 52 L64 52 L74 96 Z" fill="#b45309" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="16" ry="18" fill="#d97706" /><rect x="38" y="34" width="24" height="5" fill="#fef08a" /></svg>);
    }
    case 'kirby_star_rod_apex': {
      const a = color === 'w' ? '#fde047' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2b0820" /><polygon points="50,6 56,22 72,22 59,31 64,46 50,37 36,46 41,31 28,22 44,22" fill={a} opacity="0.85" /><circle cx="50" cy="58" r="24" fill="#ec4899" stroke="#fbcfe8" strokeWidth="2.2" /><ellipse cx="42" cy="53" rx="3" ry="6" fill="#09090b" /><ellipse cx="58" cy="53" rx="3" ry="6" fill="#09090b" /><ellipse cx="36" cy="62" rx="4" ry="2.2" fill="#be185d" /><ellipse cx="64" cy="62" rx="4" ry="2.2" fill="#be185d" /></svg>);
    }
    case 'scp_3812_sam_howell': {
      const a = color === 'w' ? '#f8fafc' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><rect x="14" y="14" width="72" height="72" fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 3" /><rect x="26" y="26" width="48" height="48" fill="none" stroke={a} strokeWidth="1.8" opacity="0.7" /><circle cx="50" cy="50" r="14" fill="#09090b" stroke="#f8fafc" strokeWidth="2.8" /><circle cx="50" cy="50" r="5" fill={a} /></svg>);
    }
    case 'scp_6820_termination': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0f12" /><polygon points="50,12 86,50 50,88 14,50" fill="#18181b" stroke={a} strokeWidth="3" /><circle cx="50" cy="50" r="16" fill="#dc2626" stroke="#f8fafc" strokeWidth="2" /><line x1="20" y1="20" x2="80" y2="80" stroke={a} strokeWidth="2.4" opacity="0.75" /></svg>);
    }
    case 'scp_3999_talloran': {
      const a = color === 'w' ? '#f43f5e' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#161438" /><polygon points="20,24 78,18 68,84 18,74" fill="none" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="50" r="18" fill="#09090b" stroke={a} strokeWidth="3" /><path d="M32 50 Q50 30 68 50 Q50 70 32 50 Z" fill={a} opacity="0.6" /></svg>);
    }
    case 'scp_055_antimeme': {
      const a = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1120" /><rect x="20" y="20" width="60" height="60" fill="#1e293b" stroke={a} strokeWidth="2.6" strokeDasharray="8 4" /><text x="50" y="60" textAnchor="middle" fill={a} fontSize="32" fontWeight="900">?</text><line x1="20" y1="80" x2="80" y2="20" stroke="#f43f5e" strokeWidth="2.2" opacity="0.7" /></svg>);
    }
    case 'scp_2317_devourer': {
      const a = color === 'w' ? '#dc2626' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0505" /><path d="M26 24 Q20 8 36 16" fill="none" stroke={a} strokeWidth="5" /><path d="M74 24 Q80 8 64 16" fill="none" stroke={a} strokeWidth="5" /><path d="M18 96 L28 50 L72 50 L82 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="40" r="18" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="43" cy="38" r="3" fill="#ef4444" /><circle cx="57" cy="38" r="3" fill="#ef4444" /></svg>);
    }
    case 'shub_niggurath_outer': {
      const a = color === 'w' ? '#a3e635' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031a0c" /><path d="M18 76 Q14 42 36 32 Q50 12 64 32 Q86 42 82 76 Z" fill="#052e16" stroke={a} strokeWidth="2.6" /><circle cx="38" cy="46" r="4" fill={a} /><circle cx="62" cy="46" r="4" fill={a} /><circle cx="50" cy="32" r="5" fill="#fef08a" /><circle cx="50" cy="60" r="4.5" fill={a} /></svg>);
    }
    case 'yog_sothoth_apex': {
      const a = color === 'w' ? '#fde047' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#17042e" /><circle cx="50" cy="50" r="32" fill="none" stroke={a} strokeWidth="2.4" /><circle cx="34" cy="38" r="10" fill={a} opacity="0.85" /><circle cx="66" cy="38" r="10" fill="#c084fc" opacity="0.85" /><circle cx="50" cy="64" r="12" fill="#fde047" /><circle cx="50" cy="34" r="7" fill="#f8fafc" /></svg>);
    }
    case 'cthulhu_star_spawn_apex': {
      const a = color === 'w' ? '#2dd4bf' : '#10b981';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031e18" /><polygon points="10,24 38,44 16,74" fill="#064e3b" stroke={a} strokeWidth="2" /><polygon points="90,24 62,44 84,74" fill="#064e3b" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="42" rx="18" ry="20" fill="#065f46" stroke={a} strokeWidth="2.4" /><path d="M40 56 L36 78 M50 58 L50 82 M60 56 L64 78" stroke={a} strokeWidth="3.5" fill="none" /><circle cx="43" cy="38" r="3" fill="#fef08a" /><circle cx="57" cy="38" r="3" fill="#fef08a" /></svg>);
    }
    case 'slender_operator_myth': {
      const a = color === 'w' ? '#e2e8f0' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><path d="M24 96 L34 54 L66 54 L76 96 Z" fill="#18181b" stroke={a} strokeWidth="2" /><polygon points="46,56 54,56 52,86 48,86" fill="#dc2626" /><ellipse cx="50" cy="34" rx="15" ry="18" fill="#f8fafc" stroke="#334155" strokeWidth="2" /><circle cx="50" cy="34" r="22" fill="none" stroke={a} strokeWidth="1.4" strokeDasharray="3 5" /></svg>);
    }
    case 'alternates_gabriel_mandela': {
      const a = color === 'w' ? '#fde047' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><polygon points="8,36 42,50 18,76" fill="#f8fafc" opacity="0.28" /><polygon points="92,36 58,50 82,76" fill="#f8fafc" opacity="0.28" /><circle cx="50" cy="24" r="14" fill="none" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="44" rx="15" ry="18" fill="#020617" stroke={a} strokeWidth="2.2" /><circle cx="44" cy="42" r="2.8" fill={a} /><circle cx="56" cy="42" r="2.8" fill={a} /><path d="M26 96 L36 62 L64 62 L74 96 Z" fill="#09090b" stroke="#f8fafc" strokeWidth="2" /></svg>);
    }
    case 'amaterasu_sun_goddess': {
      const a = color === 'w' ? '#fde047' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2b0707" /><circle cx="50" cy="44" r="34" fill="none" stroke={a} strokeWidth="3" strokeDasharray="8 4" /><circle cx="50" cy="44" r="22" fill="#dc2626" stroke="#fde047" strokeWidth="3" /><circle cx="50" cy="44" r="11" fill="#fef08a" /><path d="M24 96 L36 66 L64 66 L76 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'susanoo_storm_god': {
      const a = color === 'w' ? '#38bdf8' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08142e" /><polygon points="18,16 40,42 28,44 48,74" fill={a} opacity="0.7" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="17" ry="18" fill="#dbeafe" /><path d="M28 32 Q50 12 72 32 Z" fill="#0c4a6e" /><circle cx="44" cy="40" r="2.8" fill="#38bdf8" /><circle cx="56" cy="40" r="2.8" fill="#38bdf8" /></svg>);
    }
    case 'tsukuyomi_moon_god': {
      const a = color === 'w' ? '#e2e8f0' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#121033" /><path d="M62 18 A28 28 0 1 0 62 72 A22 22 0 1 1 62 18 Z" fill={a} /><path d="M26 96 L36 62 L64 62 L74 96 Z" fill="#312e81" stroke={a} strokeWidth="2.2" /><circle cx="38" cy="36" r="2.2" fill="#fde047" /></svg>);
    }
    case 'ra_heliopolis_apex': {
      const a = color === 'w' ? '#fde047' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#291202" /><circle cx="50" cy="24" r="14" fill="#f59e0b" stroke={a} strokeWidth="2.6" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#b45309" stroke={a} strokeWidth="2.4" /><polygon points="34,42 50,30 66,42 58,58 42,58" fill="#fef08a" stroke="#78350f" strokeWidth="2" /><circle cx="44" cy="44" r="2.4" fill="#09090b" /><circle cx="56" cy="44" r="2.4" fill="#09090b" /></svg>);
    }
    case 'anubis_soul_judge': {
      const a = color === 'w' ? '#f59e0b' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><polygon points="34,36 30,8 44,28" fill="#09090b" stroke={a} strokeWidth="2.4" /><polygon points="66,36 70,8 56,28" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M24 96 L34 54 L66 54 L76 96 Z" fill="#18181b" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="42" rx="16" ry="18" fill="#09090b" stroke={a} strokeWidth="2.2" /><circle cx="43" cy="40" r="3" fill={a} /><circle cx="57" cy="40" r="3" fill={a} /></svg>);
    }
    case 'odin_allfather_ragnarok': {
      const a = color === 'w' ? '#38bdf8' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1322" /><path d="M20 96 L32 54 L68 54 L80 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="17" ry="18" fill="#cbd5e1" /><path d="M34 48 Q50 74 66 48 Z" fill="#f8fafc" /><rect x="36" y="34" width="12" height="6" fill="#09090b" /><circle cx="57" cy="37" r="3" fill={a} /><line x1="18" y1="90" x2="26" y2="14" stroke={a} strokeWidth="3.5" /></svg>);
    }
    case 'thor_ragnarok_thunder': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#091636" /><rect x="64" y="16" width="20" height="14" rx="2" fill="#94a3b8" stroke={a} strokeWidth="2.2" /><line x1="74" y1="30" x2="74" y2="54" stroke="#78350f" strokeWidth="4" /><path d="M22 96 L32 56 L68 56 L78 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="16" ry="17" fill="#fde68a" /><path d="M34 46 Q50 66 66 46 Z" fill="#d97706" /></svg>);
    }
    case 'tyr_war_god': {
      const a = color === 'w' ? '#f8fafc' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#042420" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#0f766e" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#cbd5e1" stroke={a} strokeWidth="2" /><line x1="50" y1="14" x2="50" y2="86" stroke={a} strokeWidth="3.5" opacity="0.7" /><polygon points="50,10 58,24 42,24" fill={a} /></svg>);
    }
    case 'quetzalcoatl_feathered': {
      const a = color === 'w' ? '#facc15' : '#34d399';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#022419" /><circle cx="50" cy="46" r="34" fill="none" stroke={a} strokeWidth="3" strokeDasharray="6 3" /><path d="M20 74 Q30 30 50 30 Q70 30 80 74" fill="none" stroke={a} strokeWidth="8" /><circle cx="50" cy="42" r="16" fill="#047857" stroke={a} strokeWidth="2.4" /><circle cx="44" cy="40" r="3" fill="#fef08a" /><circle cx="56" cy="40" r="3" fill="#fef08a" /></svg>);
    }
    case 'tezcatlipoca_mirror': {
      const a = color === 'w' ? '#a855f7' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><circle cx="50" cy="48" r="30" fill="#1e1b4b" stroke={a} strokeWidth="3" /><circle cx="50" cy="48" r="16" fill="#09090b" stroke="#e2e8f0" strokeWidth="2" /><path d="M36 32 Q50 14 64 32" fill="none" stroke={a} strokeWidth="3" /><circle cx="50" cy="48" r="5" fill={a} /></svg>);
    }
    case 'radiance_absolute_apex': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#211502" /><polygon points="50,6 56,28 84,18 64,38 92,48 64,56 80,82 54,62 50,92 44,62 20,82 36,56 8,48 36,38 16,18 44,28" fill={a} opacity="0.5" /><ellipse cx="50" cy="46" rx="14" ry="20" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" /><ellipse cx="44" cy="44" rx="2.8" ry="5" fill="#78350f" /><ellipse cx="56" cy="44" rx="2.8" ry="5" fill="#78350f" /></svg>);
    }
    case 'nightmare_heart_grimm': {
      const a = color === 'w' ? '#f43f5e' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0408" /><path d="M50 82 C20 62 18 28 38 22 C46 20 50 30 50 30 C50 30 54 20 62 22 C82 28 80 62 50 82 Z" fill="#9f1239" stroke={a} strokeWidth="2.6" /><ellipse cx="42" cy="46" rx="4" ry="7" fill="#fef08a" /><ellipse cx="58" cy="46" rx="4" ry="7" fill="#fef08a" /></svg>);
    }
    case 'knight_shade_emperor': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><path d="M32 34 L22 8 L44 26 Z" fill="#09090b" stroke={a} strokeWidth="2.2" /><path d="M68 34 L78 8 L56 26 Z" fill="#09090b" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="44" rx="18" ry="20" fill="#020617" stroke={a} strokeWidth="2.6" /><ellipse cx="42" cy="44" rx="4" ry="7" fill="#f8fafc" /><ellipse cx="58" cy="44" rx="4" ry="7" fill="#f8fafc" /><path d="M22 96 L36 62 L64 62 L78 96 Z" fill="#020617" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'asriel_hyper_god': {
      const a = color === 'w' ? '#f472b6' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0836" /><polygon points="10,24 44,48 16,74" fill={a} opacity="0.45" /><polygon points="90,24 56,48 84,74" fill="#38bdf8" opacity="0.45" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#4c1d95" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#f8fafc" stroke="#1e1b4b" strokeWidth="2" /><path d="M32 28 L26 10 L42 24" fill="#f8fafc" /><path d="M68 28 L74 10 L58 24" fill="#f8fafc" /><circle cx="44" cy="40" r="3" fill="#09090b" /><circle cx="56" cy="40" r="3" fill="#09090b" /></svg>);
    }
    case 'chara_true_reset': {
      const a = color === 'w' ? '#ef4444' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0606" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#15803d" stroke={a} strokeWidth="2.4" /><rect x="30" y="68" width="40" height="10" fill="#fde047" /><ellipse cx="50" cy="40" rx="16" ry="17" fill="#fde68a" /><circle cx="43" cy="39" r="3" fill="#dc2626" /><circle cx="57" cy="39" r="3" fill="#dc2626" /><path d="M40 48 Q50 56 60 48" fill="none" stroke="#dc2626" strokeWidth="2.6" /></svg>);
    }
    case 'gaster_mystery_man': {
      const a = color === 'w' ? '#818cf8' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#020617" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="40" rx="17" ry="20" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" /><path d="M42 22 L42 36 M58 46 L58 58" stroke="#09090b" strokeWidth="2.6" /><ellipse cx="42" cy="40" rx="3.4" ry="5" fill="#09090b" /><ellipse cx="58" cy="40" rx="3.4" ry="5" fill="#09090b" /></svg>);
    }
    case 'frisk_determination_apex': {
      const a = color === 'w' ? '#ef4444' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c193b" /><path d="M50 86 C30 72 28 52 40 48 C46 46 50 54 50 54 C50 54 54 46 60 48 C72 52 70 72 50 86 Z" fill={a} stroke="#fef08a" strokeWidth="2" /><ellipse cx="50" cy="34" rx="16" ry="16" fill="#fde68a" /><path d="M32 34 Q34 14 50 14 Q66 14 68 34 Z" fill="#78350f" /><line x1="40" y1="36" x2="46" y2="36" stroke="#09090b" strokeWidth="2.6" /><line x1="54" y1="36" x2="60" y2="36" stroke="#09090b" strokeWidth="2.6" /></svg>);
    }
    case 'v1_gabriel_supreme': {
      const a = color === 'w' ? '#f59e0b' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b1407" /><polygon points="10,20 42,46 16,74" fill={a} opacity="0.6" /><polygon points="90,20 58,46 84,74" fill={a} opacity="0.6" /><path d="M24 96 L34 54 L66 54 L76 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><polygon points="36,24 64,24 58,54 42,54" fill="#e2e8f0" stroke={a} strokeWidth="2" /><line x1="50" y1="28" x2="50" y2="50" stroke={a} strokeWidth="3.5" /><line x1="40" y1="38" x2="60" y2="38" stroke={a} strokeWidth="3.5" /></svg>);
    }
    case 'astral_sovereign_680': {
      const a = color === 'w' ? '#22d3ee' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0d2e" /><circle cx="50" cy="46" r="40" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="6 3" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#312e81" stroke={a} strokeWidth="2.6" /><polygon points="50,12 68,42 50,64 32,42" fill="#0f172a" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="40" r="8" fill={a} /></svg>);
    }
    case 'eternal_architect_680': {
      const a = color === 'w' ? '#fde047' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><circle cx="50" cy="46" r="43" fill="none" stroke={a} strokeWidth="3" strokeDasharray="8 3" /><polygon points="50,4 58,24 80,24 62,36 70,56 50,44 30,56 38,36 20,24 42,24" fill="#fde047" opacity="0.45" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="48" r="23" fill="#020617" stroke="#fde047" strokeWidth="2.6" /><text x="50" y="56" textAnchor="middle" fill="#fef08a" fontSize="15" fontWeight="900">680+</text></svg>);
    }
    case 'gojo_hollow_infinite': {
      const a = color === 'w' ? '#38bdf8' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071525" /><circle cx="50" cy="48" r="40" fill="none" stroke="#c084fc" strokeWidth="2.6" strokeDasharray="7 3" /><circle cx="24" cy="30" r="12" fill="#38bdf8" opacity="0.7" /><circle cx="76" cy="30" r="12" fill="#f43f5e" opacity="0.7" /><path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#fef3c7" /><path d="M30 34 Q36 12 50 10 Q64 12 70 34 L62 28 L50 22 L38 28 Z" fill="#f8fafc" /><rect x="34" y="36" width="32" height="9" rx="2" fill="#09090b" /><circle cx="43" cy="40" r="3" fill="#7dd3fc" /><circle cx="57" cy="40" r="3" fill="#7dd3fc" /></svg>);
    }
    case 'sukuna_heian_apex': {
      const a = color === 'w' ? '#ef4444' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0709" /><path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="17" ry="19" fill="#fed7aa" /><path d="M32 34 L38 14 L46 26 L54 12 L62 26 L68 18 L68 34 Z" fill="#fb7185" /><line x1="36" y1="32" x2="64" y2="32" stroke="#09090b" strokeWidth="2" /><circle cx="42" cy="40" r="2.8" fill={a} /><circle cx="58" cy="40" r="2.8" fill={a} /><circle cx="42" cy="48" r="2.2" fill={a} /><circle cx="58" cy="48" r="2.2" fill={a} /></svg>);
    }
    case 'madara_rinne_sharingan_apex': {
      const a = color === 'w' ? '#ef4444' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#18060c" /><circle cx="50" cy="24" r="14" fill="#dc2626" opacity="0.35" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><path d="M24 22 L40 36 L26 60 L44 52 L50 14 L56 52 L74 60 L60 36 L76 22 Z" fill="#09090b" /><ellipse cx="50" cy="42" rx="14" ry="16" fill="#fde68a" /><circle cx="50" cy="30" r="4" fill="#dc2626" stroke="#09090b" strokeWidth="1" /><circle cx="44" cy="42" r="3" fill="#dc2626" /><circle cx="56" cy="42" r="3" fill="#c084fc" /></svg>);
    }
    case 'hashirama_shinsu_senju': {
      const a = color === 'w' ? '#22c55e' : '#eab308';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071e12" /><circle cx="50" cy="44" r="38" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="4 4" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#7f1d1d" stroke="#16a34a" strokeWidth="2.5" /><path d="M30 22 L26 70 L74 70 L70 22 Z" fill="#18181b" /><ellipse cx="50" cy="42" rx="15" ry="17" fill="#fde68a" /><rect x="34" y="28" width="32" height="6" rx="2" fill="#94a3b8" /><circle cx="50" cy="37" r="2.2" fill="#15803d" /></svg>);
    }
    case 'minato_kurama_flash': {
      const a = color === 'w' ? '#facc15' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#231904" /><polygon points="10,48 44,24 34,54 90,26 56,56 68,26" fill={a} opacity="0.28" /><path d="M18 96 L32 56 L68 56 L82 96 Z" fill="#facc15" stroke="#fef08a" strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="15" ry="17" fill="#fef3c7" /><path d="M28 36 L34 12 L44 26 L50 8 L56 26 L66 12 L72 36 Z" fill="#facc15" /><rect x="35" y="29" width="30" height="6" fill="#1e293b" /><circle cx="43" cy="42" r="2.8" fill="#ea580c" /><circle cx="57" cy="42" r="2.8" fill="#ea580c" /></svg>);
    }
    case 'itachi_totsuka_apex': {
      const a = color === 'w' ? '#dc2626' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180507" /><polygon points="16,18 32,26 24,38" fill="#09090b" stroke={a} strokeWidth="1" /><polygon points="84,18 68,26 76,38" fill="#09090b" stroke={a} strokeWidth="1" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="14" ry="17" fill="#fde68a" /><path d="M32 38 L36 18 L64 18 L68 38 L62 60 L58 38 L42 38 L38 60 Z" fill="#09090b" /><circle cx="44" cy="42" r="3" fill="#dc2626" /><circle cx="56" cy="42" r="3" fill="#dc2626" /></svg>);
    }
    case 'aizen_hogyoku_final': {
      const a = color === 'w' ? '#a78bfa' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#12092a" /><polygon points="6,16 38,52 14,76" fill="#f8fafc" opacity="0.22" /><polygon points="94,16 62,52 86,76" fill="#f8fafc" opacity="0.22" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="68" r="7" fill={a} stroke="#fef08a" strokeWidth="1.6" /><ellipse cx="50" cy="38" rx="14" ry="16" fill="#fef3c7" /><path d="M36 32 Q50 12 64 32 L58 24 L42 24 Z" fill="#3b0764" /><circle cx="44" cy="38" r="2.4" fill="#a855f7" /><circle cx="56" cy="38" r="2.4" fill="#a855f7" /></svg>);
    }
    case 'yhwach_almighty_soul_king': {
      const a = color === 'w' ? '#f8fafc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050507" /><path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#09090b" stroke={a} strokeWidth="2.5" /><ellipse cx="50" cy="40" rx="15" ry="17" fill="#fde68a" /><path d="M32 34 L36 16 L64 16 L68 34 L72 56 L58 46 L42 46 L28 56 Z" fill="#09090b" /><circle cx="43" cy="38" r="3" fill={a} /><circle cx="57" cy="38" r="3" fill={a} /><circle cx="43" cy="38" r="1.1" fill="#09090b" /><circle cx="57" cy="38" r="1.1" fill="#09090b" /><circle cx="50" cy="24" r="3.4" fill="#ef4444" /></svg>);
    }
    case 'vegito_blue_kaioken': {
      const a = color === 'w' ? '#38bdf8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061932" /><circle cx="50" cy="48" r="42" fill="none" stroke="#ef4444" strokeWidth="2.8" opacity="0.7" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#0284c7" stroke="#f97316" strokeWidth="2.6" /><ellipse cx="50" cy="42" rx="15" ry="16" fill="#fde68a" /><path d="M26 36 L34 10 L44 26 L50 6 L56 26 L66 10 L74 36 Z" fill={a} stroke="#e0f2fe" strokeWidth="1.2" /><circle cx="44" cy="42" r="2.6" fill="#0284c7" /><circle cx="56" cy="42" r="2.6" fill="#0284c7" /></svg>);
    }
    case 'gogeta_ultra_instinct': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1224" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="6 3" /><path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#1e293b" stroke="#facc15" strokeWidth="2.6" /><ellipse cx="50" cy="42" rx="15" ry="16" fill="#fef3c7" /><path d="M26 36 L34 12 L44 26 L50 8 L56 26 L66 12 L74 36 Z" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.4" /><circle cx="44" cy="42" r="2.6" fill="#cbd5e1" /><circle cx="56" cy="42" r="2.6" fill="#cbd5e1" /></svg>);
    }
    case 'thanos_heart_universe': {
      const a = color === 'w' ? '#c084fc' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0930" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.6" /><polygon points="50,16 66,46 50,74 34,46" fill="#facc15" opacity="0.28" /><path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#4c1d95" stroke="#facc15" strokeWidth="2.6" /><rect x="34" y="24" width="32" height="32" rx="10" fill="#9333ea" stroke="#facc15" strokeWidth="2" /><circle cx="43" cy="38" r="3" fill="#fef08a" /><circle cx="57" cy="38" r="3" fill="#fef08a" /></svg>);
    }
    case 'doom_sorcerer_apex': {
      const a = color === 'w' ? '#22c55e' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#052116" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="7 3" /><path d="M18 96 L28 52 L72 52 L82 96 Z" fill="#065f46" stroke={a} strokeWidth="2.5" /><path d="M30 56 L36 18 L64 18 L70 56 Z" fill="#047857" /><rect x="38" y="28" width="24" height="26" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2" /><circle cx="44" cy="39" r="3" fill="#4ade80" /><circle cx="56" cy="39" r="3" fill="#4ade80" /></svg>);
    }
    case 'silver_surfer_black': {
      const a = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#070d19" /><ellipse cx="50" cy="82" rx="38" ry="8" fill="#1e293b" stroke={a} strokeWidth="2" /><path d="M24 80 L36 52 L64 52 L76 80 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="34" rx="14" ry="17" fill="#1e293b" stroke={a} strokeWidth="2" /><circle cx="44" cy="34" r="3" fill="#e2e8f0" /><circle cx="56" cy="34" r="3" fill="#e2e8f0" /></svg>);
    }
    case 'ghost_rider_cosmic_king': {
      const a = color === 'w' ? '#fb923c' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0904" /><path d="M30 46 Q24 14 50 8 Q76 14 70 46 Z" fill={a} opacity="0.88" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#18181b" stroke="#fb923c" strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="15" ry="16" fill="#fef3c7" stroke="#f97316" strokeWidth="2" /><circle cx="43" cy="38" r="4" fill="#ea580c" /><circle cx="57" cy="38" r="4" fill="#ea580c" /></svg>);
    }
    case 'darkseid_true_form_apex': {
      const a = color === 'w' ? '#ef4444' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090d16" /><polyline points="12,38 42,38 30,22" stroke={a} strokeWidth="3" fill="none" /><polyline points="88,38 58,38 70,22" stroke={a} strokeWidth="3" fill="none" /><path d="M16 96 L28 54 L72 54 L84 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.5" /><rect x="34" y="24" width="32" height="30" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="2" /><rect x="39" y="34" width="7" height="5" fill={a} /><rect x="54" y="34" width="7" height="5" fill={a} /></svg>);
    }
    case 'brainiac_god_machine': {
      const a = color === 'w' ? '#10b981' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041913" /><polygon points="50,10 84,30 84,66 50,88 16,66 16,30" fill="none" stroke={a} strokeWidth="2.2" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#064e3b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="15" ry="17" fill="#4ade80" /><circle cx="50" cy="27" r="3" fill="#ec4899" /><circle cx="42" cy="30" r="2.4" fill="#ec4899" /><circle cx="58" cy="30" r="2.4" fill="#ec4899" /><circle cx="44" cy="42" r="3" fill="#052e16" /><circle cx="56" cy="42" r="3" fill="#052e16" /></svg>);
    }
    case 'parallax_zero_hour': {
      const a = color === 'w' ? '#facc15' : '#eab308';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1502" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="3" strokeDasharray="5 4" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#713f12" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="15" ry="17" fill="#fde68a" /><path d="M32 34 Q50 10 68 34 L62 28 L50 20 L38 28 Z" fill="#ca8a04" /><circle cx="44" cy="40" r="3.4" fill="#fef08a" /><circle cx="56" cy="40" r="3.4" fill="#fef08a" /></svg>);
    }
    case 'ben10_ultimate_alien_x': {
      const a = color === 'w' ? '#22c55e' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><circle cx="20" cy="22" r="2" fill="#f8fafc" /><circle cx="80" cy="28" r="2" fill="#f8fafc" /><circle cx="70" cy="14" r="1.5" fill={a} /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /><polygon points="44,62 56,62 50,70 56,78 44,78 50,70" fill={a} /><ellipse cx="50" cy="36" rx="14" ry="18" fill="#09090b" stroke="#f8fafc" strokeWidth="1.6" /><polygon points="44,18 50,6 56,18" fill="#09090b" stroke={a} strokeWidth="1.4" /><circle cx="44" cy="36" r="2.6" fill={a} /><circle cx="56" cy="36" r="2.6" fill={a} /></svg>);
    }
    case 'megatron_galvatron_apex': {
      const a = color === 'w' ? '#a78bfa' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#130829" /><path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#4c1d95" stroke={a} strokeWidth="2.6" /><polygon points="32,20 40,32 50,14 60,32 68,20 66,52 34,52" fill="#6d28d9" stroke={a} strokeWidth="2" /><rect x="38" y="34" width="24" height="14" fill="#cbd5e1" /><rect x="41" y="38" width="6" height="4" fill="#ef4444" /><rect x="53" y="38" width="6" height="4" fill="#ef4444" /></svg>);
    }
    case 'tardis_moment_entity': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1d1404" /><polygon points="50,8 62,36 92,36 68,54 78,84 50,66 22,84 32,54 8,36 38,36" fill={a} opacity="0.28" /><rect x="28" y="28" width="44" height="44" rx="6" fill="#ca8a04" stroke="#fef08a" strokeWidth="2.6" /><circle cx="50" cy="50" r="11" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="50" r="4" fill="#fef08a" /></svg>);
    }
    case 'malenia_goddess_rot_apex': {
      const a = color === 'w' ? '#fb7185' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#22050d" /><path d="M12 24 Q34 10 46 52 L16 64 Z" fill={a} opacity="0.6" /><path d="M88 24 Q66 10 54 52 L84 64 Z" fill={a} opacity="0.6" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#881337" stroke="#fbbf24" strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="14" ry="17" fill="#fef08a" /><path d="M28 32 L36 16 L64 16 L72 32" fill="none" stroke="#f59e0b" strokeWidth="3" /><line x1="38" y1="38" x2="62" y2="38" stroke="#9f1239" strokeWidth="3" /></svg>);
    }
    case 'mohg_blood_emperor_apex': {
      const a = color === 'w' ? '#ef4444' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0405" /><path d="M28 40 Q18 10 38 14" stroke="#e2e8f0" strokeWidth="4" fill="none" /><path d="M72 40 Q82 10 62 14" stroke="#e2e8f0" strokeWidth="4" fill="none" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="15" ry="17" fill="#3f3f46" stroke={a} strokeWidth="2" /><circle cx="44" cy="40" r="3" fill={a} /><circle cx="56" cy="40" r="3" fill={a} /></svg>);
    }
    case 'orphan_of_kos_apex': {
      const a = color === 'w' ? '#38bdf8' : '#cbd5e1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1523" /><path d="M14 34 Q30 14 48 54" stroke={a} strokeWidth="4" fill="none" opacity="0.65" /><path d="M86 34 Q70 14 52 54" stroke={a} strokeWidth="4" fill="none" opacity="0.65" /><path d="M24 96 L36 58 L64 58 L76 96 Z" fill="#334155" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="40" rx="14" ry="18" fill="#cbd5e1" /><circle cx="44" cy="38" r="3.2" fill="#0f172a" /><circle cx="56" cy="38" r="3.2" fill="#0f172a" /></svg>);
    }
    case 'gael_dark_soul_apex': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#170406" /><path d="M16 96 L28 52 L72 52 L84 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /><path d="M30 42 L50 10 L70 42 Z" fill="#b91c1c" /><ellipse cx="50" cy="46" rx="14" ry="13" fill="#e2e8f0" /><circle cx="44" cy="43" r="2.6" fill="#ef4444" /><circle cx="56" cy="43" r="2.6" fill="#ef4444" /></svg>);
    }
    case 'soul_of_cinder_apex': {
      const a = color === 'w' ? '#fb923c' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0d04" /><polygon points="34,26 42,10 50,24 58,8 66,26" fill={a} /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#451a03" stroke={a} strokeWidth="2.4" /><rect x="37" y="26" width="26" height="30" rx="5" fill="#27272a" stroke={a} strokeWidth="2" /><line x1="41" y1="40" x2="59" y2="40" stroke={a} strokeWidth="3.5" /></svg>);
    }
    case 'sekiro_shura_apex': {
      const a = color === 'w' ? '#ef4444' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0506" /><line x1="14" y1="84" x2="86" y2="16" stroke={a} strokeWidth="4" /><path d="M22 96 L32 56 L68 56 L78 96 Z" fill="#1c1917" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="14" ry="16" fill="#fde68a" /><path d="M32 34 L38 16 L62 16 L68 34 Z" fill="#18181b" /><circle cx="44" cy="40" r="3" fill={a} /><circle cx="56" cy="40" r="3" fill={a} /></svg>);
    }
    case 'vergil_yamato_apex': {
      const a = color === 'w' ? '#38bdf8' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061229" /><line x1="10" y1="20" x2="90" y2="80" stroke={a} strokeWidth="2.6" /><line x1="88" y1="16" x2="12" y2="78" stroke="#e0f2fe" strokeWidth="1.6" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="14" ry="16" fill="#fde68a" /><path d="M32 32 L38 14 L50 22 L62 14 L68 32 Z" fill="#f1f5f9" /><circle cx="44" cy="40" r="2.8" fill={a} /><circle cx="56" cy="40" r="2.8" fill={a} /></svg>);
    }
    case 'kefka_god_magic': {
      const a = color === 'w' ? '#e879f9' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210626" /><polygon points="8,24 44,48 16,74" fill={a} opacity="0.55" /><polygon points="92,24 56,48 84,74" fill="#38bdf8" opacity="0.55" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#a21caf" stroke="#fde047" strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="14" ry="17" fill="#fef08a" /><polygon points="34,26 42,10 50,24 58,10 66,26" fill={a} /><circle cx="44" cy="38" r="2.6" fill="#dc2626" /><circle cx="56" cy="38" r="2.6" fill="#dc2626" /></svg>);
    }
    case 'lavos_dream_devourer': {
      const a = color === 'w' ? '#a78bfa' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#100626" /><polygon points="50,6 68,28 92,42 74,64 78,90 50,76 22,90 26,64 8,42 32,28" fill="#4c1d95" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="14" fill="#09090b" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="5" fill="#ef4444" /></svg>);
    }
    case 'steve_creative_mode': {
      const a = color === 'w' ? '#38bdf8' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071e30" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="6 4" /><rect x="26" y="56" width="48" height="40" fill="#0284c7" stroke={a} strokeWidth="2.2" /><rect x="30" y="22" width="40" height="36" fill="#d97706" stroke="#78350f" strokeWidth="2" /><rect x="30" y="22" width="40" height="12" fill="#451a03" /><rect x="36" y="38" width="9" height="6" fill="#f8fafc" /><rect x="40" y="38" width="5" height="6" fill="#1d4ed8" /><rect x="55" y="38" width="9" height="6" fill="#f8fafc" /><rect x="55" y="38" width="5" height="6" fill="#1d4ed8" /></svg>);
    }
    case 'scp_001_swann_entity': {
      const a = color === 'w' ? '#f8fafc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><rect x="18" y="16" width="64" height="68" fill="#0f172a" stroke={a} strokeWidth="2.6" /><line x1="28" y1="30" x2="72" y2="30" stroke={a} strokeWidth="2.4" /><line x1="28" y1="42" x2="64" y2="42" stroke="#94a3b8" strokeWidth="2" /><line x1="28" y1="54" x2="70" y2="54" stroke="#94a3b8" strokeWidth="2" /><circle cx="50" cy="68" r="7" fill="#ef4444" /></svg>);
    }
    case 'scp_001_factory_god': {
      const a = color === 'w' ? '#94a3b8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#111114" /><rect x="16" y="42" width="18" height="48" fill="#27272a" stroke={a} strokeWidth="2" /><rect x="41" y="28" width="18" height="62" fill="#3f3f46" stroke={a} strokeWidth="2" /><rect x="66" y="48" width="18" height="42" fill="#27272a" stroke={a} strokeWidth="2" /><circle cx="50" cy="22" r="8" fill="#ef4444" opacity="0.8" /></svg>);
    }
    case 'scp_343_creator_apex': {
      const a = color === 'w' ? '#fef08a' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e293b" /><circle cx="50" cy="44" r="38" fill="none" stroke={a} strokeWidth="2.6" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#f8fafc" stroke="#eab308" strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="15" ry="17" fill="#fde68a" /><path d="M35 44 Q50 66 65 44 Z" fill="#f8fafc" /><circle cx="44" cy="36" r="2.6" fill="#facc15" /><circle cx="56" cy="36" r="2.6" fill="#facc15" /></svg>);
    }
    case 'scp_096_shy_guy_apex': {
      const a = color === 'w' ? '#e2e8f0' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f172a" /><path d="M28 96 L36 52 L64 52 L72 96 Z" fill="#cbd5e1" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="34" rx="14" ry="20" fill="#f1f5f9" /><circle cx="44" cy="28" r="2.4" fill="#09090b" /><circle cx="56" cy="28" r="2.4" fill="#09090b" /><ellipse cx="50" cy="44" rx="6" ry="11" fill="#09090b" stroke="#ef4444" strokeWidth="1.4" /></svg>);
    }
    case 'scp_106_old_man_apex': {
      const a = color === 'w' ? '#52525b' : '#dc2626';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#040405" /><circle cx="50" cy="52" r="38" fill="none" stroke="#3f3f46" strokeWidth="3" strokeDasharray="8 4" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#18181b" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="38" rx="15" ry="18" fill="#27272a" stroke="#52525b" strokeWidth="1.8" /><circle cx="44" cy="36" r="2.8" fill="#fef08a" /><circle cx="56" cy="36" r="2.8" fill="#fef08a" /></svg>);
    }
    case 'nyarlathotep_thousand': {
      const a = color === 'w' ? '#c084fc' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#130324" /><polygon points="50,6 64,28 50,52 36,28" fill={a} opacity="0.55" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#2e1065" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="16" ry="18" fill="#09090b" stroke={a} strokeWidth="2.2" /><circle cx="43" cy="36" r="3" fill={a} /><circle cx="57" cy="36" r="3" fill={a} /><circle cx="50" cy="46" r="3.4" fill="#ef4444" /></svg>);
    }
    case 'azathoth_idiot_god_apex': {
      const a = color === 'w' ? '#e879f9' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020308" /><circle cx="50" cy="50" r="38" fill="#0f172a" stroke={a} strokeWidth="2.8" strokeDasharray="5 3" /><circle cx="50" cy="50" r="24" fill="#312e81" stroke="#f472b6" strokeWidth="2.4" /><circle cx="50" cy="50" r="10" fill="#020617" /><circle cx="50" cy="50" r="3.5" fill="#fef08a" /></svg>);
    }
    case 'hastur_yellow_sign_apex': {
      const a = color === 'w' ? '#facc15' : '#ca8a04';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1202" /><path d="M18 96 L30 50 L70 50 L82 96 Z" fill="#ca8a04" stroke="#fef08a" strokeWidth="2.4" /><path d="M32 48 L44 16 L56 16 L68 48 Z" fill="#eab308" /><circle cx="50" cy="36" r="10" fill="#09090b" /><path d="M50 28 C56 32 56 42 50 44 C44 42 44 32 50 28 Z" fill={a} /></svg>);
    }
    case 'monument_horned_serpent': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><path d="M14 86 Q28 24 50 50 Q72 76 86 16" stroke={a} strokeWidth="7" fill="none" strokeLinecap="round" /><polygon points="78,10 92,16 84,26" fill={a} /><circle cx="84" cy="17" r="2.2" fill="#020617" /></svg>);
    }
    case 'gemini_iris_home_invader': {
      const a = color === 'w' ? '#ef4444' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0204" /><circle cx="50" cy="50" r="36" fill="#7f1d1d" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="50" rx="26" ry="16" fill="#f8fafc" /><circle cx="50" cy="50" r="11" fill={a} /><circle cx="50" cy="50" r="5" fill="#09090b" /></svg>);
    }
    case 'zeus_olympus_apex': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1a40" /><polyline points="18,12 28,34 20,34 32,60" stroke={a} strokeWidth="3.5" fill="none" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="38" rx="15" ry="17" fill="#fde68a" /><path d="M35 44 Q50 66 65 44 Z" fill="#e2e8f0" /><circle cx="44" cy="36" r="2.8" fill={a} /><circle cx="56" cy="36" r="2.8" fill={a} /></svg>);
    }
    case 'hades_underworld_apex': {
      const a = color === 'w' ? '#818cf8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090910" /><path d="M18 96 L30 56 L70 56 L82 96 Z" fill="#18181b" stroke={a} strokeWidth="2.5" /><path d="M30 40 L38 14 L50 26 L62 14 L70 40 Z" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="44" cy="40" r="3" fill={a} /><circle cx="56" cy="40" r="3" fill={a} /></svg>);
    }
    case 'poseidon_earthshaker': {
      const a = color === 'w' ? '#22d3ee' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#052136" /><line x1="78" y1="88" x2="78" y2="20" stroke="#facc15" strokeWidth="3.5" /><path d="M68 30 L68 18 M88 30 L88 18 M68 30 L88 30" stroke="#facc15" strokeWidth="3" fill="none" /><path d="M18 96 L30 56 L68 56 L78 96 Z" fill="#0369a1" stroke={a} strokeWidth="2.4" /><ellipse cx="48" cy="38" rx="15" ry="17" fill="#fde68a" /><path d="M34 44 Q48 64 62 44 Z" fill="#bae6fd" /><circle cx="42" cy="36" r="2.6" fill="#22d3ee" /><circle cx="54" cy="36" r="2.6" fill="#22d3ee" /></svg>);
    }
    case 'athena_aegis_apex': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#172033" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="14" ry="16" fill="#fef3c7" /><path d="M32 32 L50 10 L68 32 Z" fill="#eab308" stroke="#fef08a" strokeWidth="2" /><circle cx="44" cy="40" r="2.5" fill="#0284c7" /><circle cx="56" cy="40" r="2.5" fill="#0284c7" /></svg>);
    }
    case 'shiva_nataraja_apex': {
      const a = color === 'w' ? '#38bdf8' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0b2b" /><circle cx="50" cy="48" r="42" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="7 3" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="15" ry="17" fill="#60a5fa" /><path d="M36 22 Q50 4 64 22" stroke="#facc15" strokeWidth="2.8" fill="none" /><circle cx="50" cy="28" r="3" fill="#ef4444" /><circle cx="44" cy="39" r="2.5" fill="#f8fafc" /><circle cx="56" cy="39" r="2.5" fill="#f8fafc" /></svg>);
    }
    case 'vishnu_kalki_apex': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#072238" /><circle cx="50" cy="46" r="38" fill="none" stroke={a} strokeWidth="2.5" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#eab308" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="14" ry="16" fill="#38bdf8" /><polygon points="36,28 50,8 64,28" fill="#facc15" /><circle cx="44" cy="40" r="2.6" fill="#09090b" /><circle cx="56" cy="40" r="2.6" fill="#09090b" /></svg>);
    }
    case 'durga_mahishasura_apex': {
      const a = color === 'w' ? '#facc15' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#290707" /><polygon points="10,28 44,50 16,74" fill={a} opacity="0.45" /><polygon points="90,28 56,50 84,74" fill={a} opacity="0.45" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#b91c1c" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="14" ry="16" fill="#fde68a" /><polygon points="34,28 42,10 50,24 58,10 66,28" fill="#facc15" /><circle cx="50" cy="30" r="2.6" fill="#dc2626" /><circle cx="44" cy="40" r="2.4" fill="#09090b" /><circle cx="56" cy="40" r="2.4" fill="#09090b" /></svg>);
    }
    case 'horus_sky_eye_apex': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#241404" /><circle cx="50" cy="24" r="14" fill="#f59e0b" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#eab308" stroke={a} strokeWidth="2.4" /><polygon points="36,30 64,30 58,56 42,56" fill="#fef3c7" stroke="#92400e" strokeWidth="2" /><polygon points="44,44 56,44 50,54" fill="#f59e0b" /><circle cx="44" cy="38" r="2.8" fill="#0284c7" /><circle cx="56" cy="38" r="2.8" fill="#0284c7" /></svg>);
    }
    case 'set_chaos_storm_apex': {
      const a = color === 'w' ? '#ef4444' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0508" /><polygon points="34,32 30,8 44,24" fill="#7f1d1d" stroke={a} strokeWidth="1.8" /><polygon points="66,32 70,8 56,24" fill="#7f1d1d" stroke={a} strokeWidth="1.8" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="15" ry="17" fill="#991b1b" /><circle cx="44" cy="38" r="3" fill="#fef08a" /><circle cx="56" cy="38" r="3" fill="#fef08a" /></svg>);
    }
    case 'loki_ragnarok_apex': {
      const a = color === 'w' ? '#22c55e' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#052116" /><path d="M36 28 Q16 8 28 4" stroke="#facc15" strokeWidth="4" fill="none" /><path d="M64 28 Q84 8 72 4" stroke="#facc15" strokeWidth="4" fill="none" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#065f46" stroke={a} strokeWidth="2.5" /><ellipse cx="50" cy="42" rx="14" ry="16" fill="#fde68a" /><rect x="34" y="26" width="32" height="8" fill="#eab308" /><circle cx="44" cy="42" r="2.6" fill="#22c55e" /><circle cx="56" cy="42" r="2.6" fill="#22c55e" /></svg>);
    }
    case 'grimm_troupe_master_apex': {
      const a = color === 'w' ? '#ef4444' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1d0407" /><path d="M16 96 L30 50 L70 50 L84 96 Z" fill="#991b1b" stroke="#09090b" strokeWidth="2.4" /><path d="M32 48 L28 10 L46 32 L54 32 L72 10 L68 48 Z" fill="#09090b" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="44" rx="12" ry="14" fill="#fef2f2" /><ellipse cx="44" cy="42" rx="3" ry="5" fill={a} /><ellipse cx="56" cy="42" rx="3" ry="5" fill={a} /></svg>);
    }
    case 'hornet_silksong_apex': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0608" /><path d="M20 96 L34 52 L66 52 L80 96 Z" fill="#dc2626" stroke="#f8fafc" strokeWidth="2" /><path d="M36 52 Q26 18 38 6 Q46 24 50 32 Q54 24 62 6 Q74 18 64 52 Z" fill="#f8fafc" /><ellipse cx="44" cy="44" rx="3.4" ry="5.5" fill="#09090b" /><ellipse cx="56" cy="44" rx="3.4" ry="5.5" fill="#09090b" /></svg>);
    }
    case 'hollow_knight_pure_apex': {
      const a = color === 'w' ? '#f8fafc' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f172a" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#334155" stroke={a} strokeWidth="2.4" /><path d="M34 52 L22 10 L42 28 L58 28 L78 10 L66 52 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" /><ellipse cx="44" cy="42" rx="3.5" ry="6" fill="#09090b" /><ellipse cx="56" cy="42" rx="3.5" ry="6" fill="#09090b" /></svg>);
    }
    case 'sans_last_breath_apex': {
      const a = color === 'w' ? '#38bdf8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#060913" /><path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#1d4ed8" stroke="#f8fafc" strokeWidth="2" /><ellipse cx="50" cy="38" rx="18" ry="17" fill="#f8fafc" /><line x1="36" y1="24" x2="64" y2="50" stroke="#ef4444" strokeWidth="2.4" /><circle cx="42" cy="36" r="4.6" fill="#09090b" /><circle cx="58" cy="36" r="4.6" fill={a} /><path d="M38 46 Q50 54 62 46" stroke="#09090b" strokeWidth="2.5" fill="none" /></svg>);
    }
    case 'papyrus_disbelief_apex': {
      const a = color === 'w' ? '#fb923c' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210d04" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#ea580c" stroke="#fef08a" strokeWidth="2.4" /><rect x="34" y="20" width="32" height="36" rx="12" fill="#f8fafc" /><ellipse cx="43" cy="36" rx="4" ry="5" fill="#09090b" /><ellipse cx="57" cy="36" rx="4" ry="5" fill={a} /><path d="M38 46 L62 46" stroke="#09090b" strokeWidth="2.4" /></svg>);
    }
    case 'omega_flowey_apex': {
      const a = color === 'w' ? '#4ade80' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061f0e" /><rect x="26" y="12" width="48" height="24" rx="4" fill="#1e293b" stroke={a} strokeWidth="2" /><circle cx="50" cy="24" r="6" fill="#ef4444" /><circle cx="50" cy="60" r="24" fill="#15803d" stroke="#facc15" strokeWidth="2.6" /><circle cx="42" cy="54" r="4" fill="#fef08a" /><circle cx="58" cy="54" r="4" fill="#fef08a" /><path d="M38 66 Q50 78 62 66" stroke="#09090b" strokeWidth="3" fill="none" /></svg>);
    }
    case 'v1_ultrakill_apex': {
      const a = color === 'w' ? '#38bdf8' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071229" /><polygon points="10,20 42,46 16,74" fill={a} opacity="0.6" /><polygon points="90,20 58,46 84,74" fill={a} opacity="0.6" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="2.4" /><rect x="34" y="24" width="32" height="28" rx="4" fill="#1e3a8a" stroke={a} strokeWidth="2" /><circle cx="50" cy="38" r="8" fill="#fef08a" stroke="#09090b" strokeWidth="2" /></svg>);
    }
    case 'steve_cmd_block_apex': {
      const a = color === 'w' ? '#fb923c' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210d04" /><rect x="20" y="20" width="60" height="60" rx="4" fill="#ea580c" stroke="#fef08a" strokeWidth="2.6" /><rect x="32" y="32" width="36" height="36" fill="#9a3412" stroke={a} strokeWidth="2" /><circle cx="50" cy="50" r="8" fill={a} /></svg>);
    }
    case 'nebula_emperor_740': {
      const a = color === 'w' ? '#818cf8' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#100d2e" /><circle cx="50" cy="48" r="42" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="6 3" /><path d="M20 96 L32 56 L68 56 L80 96 Z" fill="#312e81" stroke={a} strokeWidth="2.6" /><polygon points="50,10 68,40 50,62 32,40" fill="#1e1b4b" stroke="#f472b6" strokeWidth="2.4" /><circle cx="50" cy="38" r="8" fill={a} /></svg>);
    }
    case 'imperial_singularity_740': {
      const a = color === 'w' ? '#fbbf24' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020617" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3" strokeDasharray="8 3" /><polygon points="50,2 59,24 82,24 64,38 72,60 50,46 28,60 36,38 18,24 41,24" fill="#fbbf24" opacity="0.5" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#020617" stroke="#fbbf24" strokeWidth="2.8" /><text x="50" y="55" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="900">740+</text></svg>);
    }

    // ================= WAVE 20: 800+ MUTLAK EBEDİYET (60) =================
    case 'beerus_destroyer_apex': {
      const a = color === 'w' ? '#c084fc' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b072e" /><polygon points="34,42 26,8 44,32" fill="#7e22ce" stroke={a} strokeWidth="2" /><polygon points="66,42 74,8 56,32" fill="#7e22ce" stroke={a} strokeWidth="2" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="44" rx="18" ry="20" fill="#7e22ce" stroke="#facc15" strokeWidth="2" /><ellipse cx="42" cy="42" rx="4" ry="2.5" fill="#fde047" /><ellipse cx="58" cy="42" rx="4" ry="2.5" fill="#fde047" /><circle cx="50" cy="20" r="8" fill={a} opacity="0.6" /></svg>);
    }
    case 'whis_angel_ui': {
      const a = color === 'w' ? '#38bdf8' : '#e0f2fe';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071929" /><ellipse cx="50" cy="56" rx="34" ry="10" fill="none" stroke={a} strokeWidth="3" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.2" /><polygon points="50,8 62,32 38,32" fill="#f8fafc" stroke={a} strokeWidth="2" /><circle cx="50" cy="42" r="15" fill="#7dd3fc" stroke="#f8fafc" strokeWidth="2" /><circle cx="44" cy="42" r="2.2" fill="#09090b" /><circle cx="56" cy="42" r="2.2" fill="#09090b" /></svg>);
    }
    case 'zeno_grand_omni': {
      const a = color === 'w' ? '#f472b6' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c1330" /><circle cx="50" cy="46" r="40" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="6 4" /><path d="M30 96 L38 62 L62 62 L70 96 Z" fill="#1d4ed8" stroke="#fde047" strokeWidth="2.4" /><rect x="26" y="28" width="48" height="30" rx="15" fill="#60a5fa" stroke="#f472b6" strokeWidth="2.2" /><circle cx="38" cy="42" r="5" fill="#09090b" /><circle cx="62" cy="42" r="5" fill="#09090b" /><path d="M44 50 Q50 56 56 50" stroke="#09090b" strokeWidth="2.2" fill="none" /></svg>);
    }
    case 'broly_legendary_apex': {
      const a = color === 'w' ? '#bef264' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#07200d" /><circle cx="50" cy="50" r="42" fill={a} opacity="0.18" /><polygon points="18,44 36,10 50,24 64,8 82,42 50,36" fill="#4ade80" stroke={a} strokeWidth="2" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#15803d" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="44" r="16" fill="#fde68a" stroke="#166534" strokeWidth="2" /><rect x="40" y="40" width="6" height="4" fill="#ecfccb" /><rect x="54" y="40" width="6" height="4" fill="#ecfccb" /></svg>);
    }
    case 'jiren_full_power_apex': {
      const a = color === 'w' ? '#ef4444' : '#fdba74';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#230709" /><circle cx="50" cy="50" r="42" fill="none" stroke={a} strokeWidth="3" opacity="0.65" /><path d="M14 96 L26 54 L74 54 L86 96 Z" fill="#dc2626" stroke="#18181b" strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="18" ry="20" fill="#d4d4d8" stroke="#18181b" strokeWidth="2" /><ellipse cx="42" cy="40" rx="5" ry="3.5" fill="#09090b" /><ellipse cx="58" cy="40" rx="5" ry="3.5" fill="#09090b" /><circle cx="42" cy="40" r="1.6" fill={a} /><circle cx="58" cy="40" r="1.6" fill={a} /></svg>);
    }
    case 'frieza_black_apex': {
      const a = color === 'w' ? '#a855f7' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.4" /><path d="M22 96 L32 58 L68 58 L78 96 Z" fill="#18181b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="18" ry="21" fill="#27272a" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="29" rx="10" ry="7" fill="#581c87" stroke={a} strokeWidth="1.5" /><rect x="38" y="42" width="8" height="3" fill="#ef4444" /><rect x="54" y="42" width="8" height="3" fill="#ef4444" /></svg>);
    }
    case 'cell_max_apex': {
      const a = color === 'w' ? '#84cc16' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0808" /><polygon points="26,38 14,10 38,28" fill="#7f1d1d" stroke={a} strokeWidth="2" /><polygon points="74,38 86,10 62,28" fill="#7f1d1d" stroke={a} strokeWidth="2" /><path d="M20 96 L30 56 L70 56 L80 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /><rect x="34" y="28" width="32" height="28" rx="8" fill="#7f1d1d" stroke="#84cc16" strokeWidth="2" /><circle cx="43" cy="42" r="4" fill="#fde047" /><circle cx="57" cy="42" r="4" fill="#fde047" /></svg>);
    }
    case 'gohan_beast_apex': {
      const a = color === 'w' ? '#e11d48' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181024" /><polygon points="24,44 38,4 50,24 62,2 78,42 50,36" fill="#e2e8f0" stroke={a} strokeWidth="2" /><path d="M22 96 L34 58 L66 58 L78 96 Z" fill="#4c1d95" stroke="#e2e8f0" strokeWidth="2.2" /><circle cx="50" cy="46" r="15" fill="#fde68a" stroke="#1e293b" strokeWidth="2" /><rect x="40" y="43" width="6" height="3.5" fill="#e11d48" /><rect x="54" y="43" width="6" height="3.5" fill="#e11d48" /></svg>);
    }
    case 'piccolo_orange_apex': {
      const a = color === 'w' ? '#fb923c' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#231105" /><path d="M18 96 L28 54 L72 54 L82 96 Z" fill="#ea580c" stroke={a} strokeWidth="2.4" /><line x1="38" y1="24" x2="26" y2="10" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" /><line x1="62" y1="24" x2="74" y2="10" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" /><rect x="33" y="24" width="34" height="32" rx="12" fill="#f97316" stroke={a} strokeWidth="2" /><rect x="40" y="38" width="7" height="3" fill="#09090b" /><rect x="53" y="38" width="7" height="3" fill="#09090b" /></svg>);
    }
    case 'hit_timeskip_apex': {
      const a = color === 'w' ? '#c084fc' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0c29" /><circle cx="50" cy="48" r="38" fill="none" stroke={a} strokeWidth="2" strokeDasharray="4 4" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#312e81" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="38" rx="16" ry="19" fill="#818cf8" stroke="#1e1b4b" strokeWidth="2" /><rect x="38" y="36" width="9" height="3" fill="#f43f5e" /><rect x="53" y="36" width="9" height="3" fill="#f43f5e" /></svg>);
    }
    case 'toaa_celestial_800': {
      const a = color === 'w' ? '#fef08a' : '#ffffff';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1904" /><circle cx="50" cy="50" r="44" fill={a} opacity="0.28" /><circle cx="50" cy="50" r="32" fill="none" stroke="#fef08a" strokeWidth="2.6" /><path d="M24 96 L36 56 L64 56 L76 96 Z" fill="#facc15" stroke="#ffffff" strokeWidth="2.4" /><circle cx="50" cy="38" r="16" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.2" /><text x="50" y="79" textAnchor="middle" fill="#1e1904" fontSize="11" fontWeight="900">TOAA</text></svg>);
    }
    case 'beyonder_pre_retcon_apex': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081421" /><polygon points="50,6 90,50 50,94 10,50" fill="none" stroke={a} strokeWidth="2.4" /><path d="M24 96 L36 54 L64 54 L76 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="38" r="14" fill="#e2e8f0" stroke={a} strokeWidth="2" /><circle cx="50" cy="38" r="6" fill={a} /></svg>);
    }
    case 'living_tribunal_apex': {
      const a = color === 'w' ? '#fde047' : '#d97706';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1204" /><path d="M22 96 L34 56 L66 56 L78 96 Z" fill="#b45309" stroke={a} strokeWidth="2.4" /><circle cx="34" cy="40" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" /><circle cx="66" cy="40" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" /><circle cx="50" cy="36" r="15" fill="#fde047" stroke="#92400e" strokeWidth="2.2" /><line x1="50" y1="24" x2="50" y2="48" stroke="#78350f" strokeWidth="2" /></svg>);
    }
    case 'eternity_multi_apex': {
      const a = color === 'w' ? '#818cf8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090724" /><path d="M20 96 L30 50 Q50 18 70 50 L80 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.5" /><circle cx="42" cy="40" r="2.5" fill="#fef08a" /><circle cx="58" cy="48" r="2" fill="#ffffff" /><circle cx="48" cy="64" r="3" fill="#38bdf8" /><circle cx="60" cy="72" r="2" fill="#e879f9" /><circle cx="50" cy="34" r="16" fill="none" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'infinity_multi_apex': {
      const a = color === 'w' ? '#22d3ee' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04101d" /><path d="M18 50 C18 32 42 32 50 50 C58 68 82 68 82 50 C82 32 58 32 50 50 C42 68 18 68 18 50 Z" fill="none" stroke={a} strokeWidth="5" /><circle cx="34" cy="50" r="5" fill="#e0f2fe" /><circle cx="66" cy="50" r="5" fill="#e0f2fe" /><path d="M36 96 L42 68 L58 68 L64 96 Z" fill="#0e7490" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'oblivion_void_apex': {
      const a = color === 'w' ? '#c084fc' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#030306" /><circle cx="50" cy="46" r="38" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="10 4" /><circle cx="50" cy="46" r="22" fill="#09090b" stroke={a} strokeWidth="3" /><path d="M22 96 Q50 56 78 96 Z" fill="#18181b" stroke={a} strokeWidth="2" /><circle cx="43" cy="44" r="3" fill={a} /><circle cx="57" cy="44" r="3" fill={a} /></svg>);
    }
    case 'death_cosmic_apex': {
      const a = color === 'w' ? '#e879f9' : '#9ca3af';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0a14" /><path d="M22 96 L32 34 Q50 10 68 34 L78 96 Z" fill="#1f2937" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="44" rx="13" ry="16" fill="#f8fafc" stroke="#18181b" strokeWidth="1.8" /><circle cx="45" cy="42" r="3.2" fill="#09090b" /><circle cx="55" cy="42" r="3.2" fill="#09090b" /><polygon points="48,48 52,48 50,52" fill="#09090b" /></svg>);
    }
    case 'chaos_order_lord': {
      const a = color === 'w' ? '#fb7185' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="50" height="100" fill="#310b18" /><rect x="50" width="50" height="100" fill="#082036" /><circle cx="50" cy="44" r="24" fill="none" stroke={a} strokeWidth="3" /><path d="M50 20 A24 24 0 0 0 50 68 Z" fill="#be123c" /><path d="M50 20 A24 24 0 0 1 50 68 Z" fill="#0284c7" /><path d="M26 96 L36 66 L64 66 L74 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'phoenix_crown_apex': {
      const a = color === 'w' ? '#fb923c' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f1106" /><polygon points="8,56 32,26 50,48 68,26 92,56 72,72 50,58 28,72" fill="#f8fafc" stroke={a} strokeWidth="2.5" /><path d="M30 96 L40 54 L60 54 L70 96 Z" fill="#f97316" stroke="#fef08a" strokeWidth="2" /><circle cx="50" cy="36" r="12" fill="#fef08a" stroke="#ea580c" strokeWidth="2" /></svg>);
    }
    case 'franklin_richards_apex': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06192c" /><circle cx="50" cy="24" r="12" fill={a} opacity="0.8" /><circle cx="50" cy="24" r="18" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" /><path d="M26 96 L36 58 L64 58 L74 96 Z" fill="#0284c7" stroke="#f8fafc" strokeWidth="2.2" /><circle cx="50" cy="48" r="13" fill="#fde68a" stroke="#0c4a6e" strokeWidth="2" /><text x="50" y="84" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">4</text></svg>);
    }
    case 'radagon_golden_order': {
      const a = color === 'w' ? '#facc15' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b1104" /><polygon points="18,16 82,84" stroke={a} strokeWidth="2.2" /><polygon points="82,16 18,84" stroke={a} strokeWidth="2.2" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#18181b" stroke={a} strokeWidth="2.4" /><rect x="34" y="24" width="32" height="28" rx="8" fill="#b45309" stroke={a} strokeWidth="2" /><circle cx="50" cy="38" r="8" fill="#fde047" opacity="0.85" /></svg>);
    }
    case 'marika_shattered_god': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1505" /><circle cx="50" cy="44" r="36" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="8 4" /><path d="M28 96 L38 52 L62 52 L72 96 Z" fill="#27272a" stroke={a} strokeWidth="2.4" /><path d="M50 18 Q64 26 62 48 L38 48 Q36 26 50 18 Z" fill="#f59e0b" stroke="#fef9c3" strokeWidth="2" /><line x1="50" y1="22" x2="50" y2="54" stroke="#fef08a" strokeWidth="2.6" /></svg>);
    }
    case 'godfrey_first_lord_apex': {
      const a = color === 'w' ? '#fb923c' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1d0d05" /><path d="M16 96 L28 50 L72 50 L84 96 Z" fill="#78350f" stroke={a} strokeWidth="2.6" /><polygon points="32,28 40,14 50,24 60,14 68,28" fill="#fbbf24" stroke="#78350f" strokeWidth="2" /><circle cx="50" cy="42" r="15" fill="#d6d3d1" stroke={a} strokeWidth="2" /><rect x="38" y="38" width="24" height="8" rx="4" fill="#94a3b8" /></svg>);
    }
    case 'maliketh_destined_death_800': {
      const a = color === 'w' ? '#dc2626' : '#f87171';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><line x1="12" y1="88" x2="88" y2="12" stroke={a} strokeWidth="5" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#111827" stroke="#eab308" strokeWidth="2.2" /><polygon points="32,38 50,14 68,38 62,56 38,56" fill="#1f2937" stroke={a} strokeWidth="2.4" /><rect x="38" y="42" width="24" height="4" fill={a} /></svg>);
    }
    case 'placidusax_lord_apex': {
      const a = color === 'w' ? '#f43f5e' : '#eab308';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1204" /><polygon points="18,48 36,16 44,44" fill="#ca8a04" stroke={a} strokeWidth="2" /><polygon points="82,48 64,16 56,44" fill="#ca8a04" stroke={a} strokeWidth="2" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#713f12" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="14" fill="#fde047" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'bayle_dread_apex': {
      const a = color === 'w' ? '#f97316' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0606" /><polygon points="8,36 36,14 48,46" fill="#7f1d1d" stroke={a} strokeWidth="2.2" /><polygon points="92,36 64,14 52,46" fill="#7f1d1d" stroke={a} strokeWidth="2.2" /><path d="M22 96 L34 52 L66 52 L78 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.6" /><circle cx="43" cy="48" r="4" fill="#fde047" /><circle cx="57" cy="48" r="4" fill="#fde047" /></svg>);
    }
    case 'midra_frenzied_apex': {
      const a = color === 'w' ? '#facc15' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#211402" /><circle cx="50" cy="34" r="24" fill="#f59e0b" opacity="0.45" /><circle cx="50" cy="34" r="16" fill="#fef08a" stroke="#ea580c" strokeWidth="2.6" /><path d="M28 96 L40 52 L60 52 L72 96 Z" fill="#292524" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="34" r="6" fill="#18181b" /></svg>);
    }
    case 'messmer_abyss_apex': {
      const a = color === 'w' ? '#fb7185' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0608" /><line x1="78" y1="8" x2="22" y2="92" stroke={a} strokeWidth="4" /><path d="M26 96 L36 52 L64 52 L74 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.2" /><polygon points="34,26 42,10 50,22 58,10 66,26" fill="#991b1b" stroke="#fb7185" strokeWidth="2" /><circle cx="50" cy="42" r="13" fill="#fde68a" stroke="#991b1b" strokeWidth="2" /></svg>);
    }
    case 'rellana_twin_moon': {
      const a = color === 'w' ? '#60a5fa' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09132e" /><circle cx="32" cy="24" r="12" fill="#60a5fa" /><circle cx="68" cy="24" r="12" fill="#f97316" /><path d="M24 96 L34 52 L66 52 L76 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><polygon points="50,28 62,48 50,62 38,48" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="2" /></svg>);
    }
    case 'bayle_igons_bane': {
      const a = color === 'w' ? '#f59e0b' : '#d6d3d1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1917" /><path d="M18 18 Q64 50 18 82" fill="none" stroke={a} strokeWidth="4" /><line x1="20" y1="50" x2="86" y2="50" stroke="#fde047" strokeWidth="3" /><path d="M32 96 L40 58 L64 58 L72 96 Z" fill="#44403c" stroke={a} strokeWidth="2.2" /><circle cx="52" cy="40" r="13" fill="#a8a29e" stroke="#f59e0b" strokeWidth="2" /></svg>);
    }
    case 'scp_001_ouroboros': {
      const a = color === 'w' ? '#34d399' : '#10b981';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041c15" /><circle cx="50" cy="50" r="34" fill="none" stroke={a} strokeWidth="8" strokeDasharray="160 20" /><polygon points="78,34 90,46 72,52" fill="#fde047" stroke="#064e3b" strokeWidth="2" /><circle cx="50" cy="50" r="14" fill="#064e3b" stroke={a} strokeWidth="2.4" /><text x="50" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="900">001</text></svg>);
    }
    case 'scp_001_kate_mctiriss': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1220" /><rect x="20" y="14" width="60" height="72" rx="4" fill="#1e293b" stroke={a} strokeWidth="2.6" /><line x1="30" y1="30" x2="70" y2="30" stroke={a} strokeWidth="3" /><line x1="30" y1="44" x2="62" y2="44" stroke="#94a3b8" strokeWidth="2.5" /><line x1="30" y1="58" x2="66" y2="58" stroke="#94a3b8" strokeWidth="2.5" /><rect x="30" y="70" width="28" height="6" fill="#f43f5e" /></svg>);
    }
    case 'scp_001_lily_proposal': {
      const a = color === 'w' ? '#f9a8d4' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#240814" /><circle cx="50" cy="36" r="12" fill={a} /><circle cx="34" cy="48" r="12" fill="#f472b6" /><circle cx="66" cy="48" r="12" fill="#f472b6" /><circle cx="40" cy="64" r="12" fill="#ec4899" /><circle cx="60" cy="64" r="12" fill="#ec4899" /><circle cx="50" cy="52" r="10" fill="#fef08a" /></svg>);
    }
    case 'scp_001_tufto_apex': {
      const a = color === 'w' ? '#ef4444' : '#f87171';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0404" /><polygon points="50,6 64,28 84,22 70,44 82,92 18,92 30,44 16,22 36,28" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="10" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="4" fill="#fef08a" /></svg>);
    }
    case 'scp_3125_fifthist': {
      const a = color === 'w' ? '#e879f9' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#150424" /><polygon points="50,8 61,38 92,38 66,56 76,86 50,68 24,86 34,56 8,38 39,38" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="50" cy="48" r="14" fill="#3b0764" stroke={a} strokeWidth="2.4" /><text x="50" y="53" textAnchor="middle" fill="#f5d0fe" fontSize="13" fontWeight="900">5</text></svg>);
    }
    case 'scp_2317_worlds_apex': {
      const a = color === 'w' ? '#fb923c' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0303" /><line x1="10" y1="20" x2="90" y2="80" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 6" /><line x1="90" y1="20" x2="10" y2="80" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 6" /><circle cx="50" cy="50" r="24" fill="#450a0a" stroke={a} strokeWidth="3" /><circle cx="42" cy="46" r="3.5" fill="#fde047" /><circle cx="58" cy="46" r="3.5" fill="#fde047" /></svg>);
    }
    case 'scp_3999_reality_apex': {
      const a = color === 'w' ? '#f43f5e' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090d16" /><rect x="14" y="24" width="38" height="22" fill="#f43f5e" opacity="0.6" /><rect x="46" y="48" width="40" height="26" fill="#38bdf8" opacity="0.6" /><polygon points="50,12 72,50 50,88 28,50" fill="none" stroke="#f8fafc" strokeWidth="2.6" /><text x="50" y="54" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">3999</text></svg>);
    }
    case 'scp_2747_anafabula_apex': {
      const a = color === 'w' ? '#fbbf24' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><polygon points="50,6 58,34 86,20 68,48 92,68 62,64 50,94 38,64 8,68 32,48 14,20 42,34" fill="#18181b" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="50" r="10" fill={a} /></svg>);
    }
    case 'cthulhu_rlyeh_apex': {
      const a = color === 'w' ? '#34d399' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041c1a" /><path d="M12 42 L34 24 L42 52 Z" fill="#0f766e" stroke={a} strokeWidth="2" /><path d="M88 42 L66 24 L58 52 Z" fill="#0f766e" stroke={a} strokeWidth="2" /><ellipse cx="50" cy="46" rx="18" ry="20" fill="#115e59" stroke={a} strokeWidth="2.2" /><path d="M38 62 Q34 82 28 92 M46 64 Q44 84 42 94 M54 64 Q56 84 58 94 M62 62 Q66 82 72 92" stroke={a} strokeWidth="3.5" fill="none" strokeLinecap="round" /><circle cx="42" cy="44" r="3" fill="#fde047" /><circle cx="58" cy="44" r="3" fill="#fde047" /></svg>);
    }
    case 'shub_niggurath_apex': {
      const a = color === 'w' ? '#a3e635' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071a0d" /><path d="M26 32 Q12 8 36 16" stroke={a} strokeWidth="4" fill="none" /><path d="M74 32 Q88 8 64 16" stroke={a} strokeWidth="4" fill="none" /><circle cx="50" cy="52" r="24" fill="#14532d" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="46" r="3" fill="#fde047" /><circle cx="58" cy="46" r="3" fill="#fde047" /><circle cx="50" cy="58" r="4" fill="#ef4444" /></svg>);
    }
    case 'ra_solar_apex': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1504" /><circle cx="50" cy="24" r="14" fill="#fde047" stroke="#b45309" strokeWidth="2.4" /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#ca8a04" stroke={a} strokeWidth="2.2" /><polygon points="36,42 50,28 64,42 58,56 42,56" fill="#fef08a" stroke="#92400e" strokeWidth="2" /><circle cx="50" cy="44" r="4" fill="#09090b" /></svg>);
    }
    case 'anubis_underworld_apex': {
      const a = color === 'w' ? '#fbbf24' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0a24" /><polygon points="34,42 30,8 44,36" fill="#09090b" stroke={a} strokeWidth="2" /><polygon points="66,42 70,8 56,36" fill="#09090b" stroke={a} strokeWidth="2" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><polygon points="38,38 62,38 56,58 44,58" fill="#18181b" stroke={a} strokeWidth="2" /><circle cx="44" cy="44" r="2.8" fill={a} /><circle cx="56" cy="44" r="2.8" fill={a} /></svg>);
    }
    case 'osiris_resurrection_apex': {
      const a = color === 'w' ? '#4ade80' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061d10" /><polygon points="40,34 50,8 60,34" fill="#f8fafc" stroke="#fde047" strokeWidth="2.2" /><path d="M24 96 L34 54 L66 54 L76 96 Z" fill="#15803d" stroke={a} strokeWidth="2.4" /><rect x="38" y="34" width="24" height="22" rx="6" fill="#22c55e" stroke="#fde047" strokeWidth="2" /><circle cx="44" cy="44" r="2.5" fill="#09090b" /><circle cx="56" cy="44" r="2.5" fill="#09090b" /></svg>);
    }
    case 'thoth_emerald_apex': {
      const a = color === 'w' ? '#6ee7b7' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#051c22" /><rect x="24" y="54" width="52" height="36" rx="4" fill="#0e7490" stroke={a} strokeWidth="2.4" /><polygon points="50,18 68,42 50,52 32,42" fill="#34d399" stroke="#e0f2fe" strokeWidth="2" /><circle cx="50" cy="36" r="6" fill="#09090b" /><circle cx="50" cy="36" r="2.5" fill={a} /></svg>);
    }
    case 'odin_allfather_apex': {
      const a = color === 'w' ? '#fde047' : '#60a5fa';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08142e" /><line x1="16" y1="88" x2="84" y2="12" stroke={a} strokeWidth="4" /><path d="M22 96 L34 52 L66 52 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="38" r="15" fill="#e2e8f0" stroke="#1e3a8a" strokeWidth="2" /><circle cx="44" cy="38" r="3" fill="#38bdf8" /><rect x="52" y="34" width="8" height="6" fill="#09090b" /></svg>);
    }
    case 'thor_rune_king_apex': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06192c" /><polygon points="50,6 42,26 56,26 44,48" fill={a} /><path d="M22 96 L32 54 L68 54 L78 96 Z" fill="#0284c7" stroke={a} strokeWidth="2.4" /><rect x="34" y="32" width="32" height="22" rx="6" fill="#1e293b" stroke={a} strokeWidth="2" /><circle cx="43" cy="43" r="3.5" fill={a} /><circle cx="57" cy="43" r="3.5" fill={a} /></svg>);
    }
    case 'fenrir_ragnarok_apex': {
      const a = color === 'w' ? '#ef4444' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f1218" /><polygon points="24,42 28,12 44,32" fill="#374151" stroke={a} strokeWidth="2" /><polygon points="76,42 72,12 56,32" fill="#374151" stroke={a} strokeWidth="2" /><polygon points="24,42 50,24 76,42 66,80 34,80" fill="#1f2937" stroke={a} strokeWidth="2.4" /><circle cx="41" cy="48" r="3.5" fill={a} /><circle cx="59" cy="48" r="3.5" fill={a} /><path d="M38 66 L44 58 L50 66 L56 58 L62 66" stroke="#f8fafc" strokeWidth="2" fill="none" /></svg>);
    }
    case 'jormungandr_world_apex': {
      const a = color === 'w' ? '#22d3ee' : '#10b981';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031a16" /><circle cx="50" cy="50" r="34" fill="none" stroke="#065f46" strokeWidth="10" /><circle cx="50" cy="50" r="34" fill="none" stroke={a} strokeWidth="3" strokeDasharray="12 6" /><polygon points="48,10 66,22 48,30" fill="#10b981" stroke="#fde047" strokeWidth="2" /><circle cx="54" cy="20" r="2.5" fill="#fde047" /></svg>);
    }
    case 'amaterasu_shinto_apex': {
      const a = color === 'w' ? '#fef08a' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#210606" /><circle cx="50" cy="46" r="34" fill={a} opacity="0.28" /><circle cx="50" cy="46" r="22" fill="#dc2626" stroke="#fef08a" strokeWidth="3" /><circle cx="50" cy="46" r="10" fill="#fef9c3" /><path d="M26 96 L38 68 L62 68 L74 96 Z" fill="#f8fafc" stroke="#dc2626" strokeWidth="2.4" /></svg>);
    }
    case 'susanoo_storm_apex': {
      const a = color === 'w' ? '#38bdf8' : '#93c5fd';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08132e" /><path d="M16 74 Q50 56 84 74" fill="none" stroke={a} strokeWidth="4" /><line x1="20" y1="84" x2="80" y2="16" stroke="#e0f2fe" strokeWidth="4" /><path d="M24 96 L34 52 L66 52 L76 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="38" r="14" fill="#3b82f6" stroke="#e0f2fe" strokeWidth="2" /></svg>);
    }
    case 'pure_vessel_800': {
      const a = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b0f17" /><path d="M32 36 Q24 8 42 28" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" /><path d="M68 36 Q76 8 58 28" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" /><path d="M26 96 L34 54 L66 54 L74 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="15" ry="18" fill="#f8fafc" stroke="#334155" strokeWidth="2" /><ellipse cx="44" cy="42" rx="3.2" ry="6" fill="#09090b" /><ellipse cx="56" cy="42" rx="3.2" ry="6" fill="#09090b" /></svg>);
    }
    case 'radiance_absolute_800': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1303" /><polygon points="50,4 58,28 84,18 68,42 94,54 68,62 78,88 50,70 22,88 32,62 6,54 32,42 16,18 42,28" fill="#f59e0b" opacity="0.5" /><ellipse cx="50" cy="48" rx="22" ry="18" fill="#fef9c3" stroke={a} strokeWidth="2.6" /><ellipse cx="43" cy="46" rx="3" ry="5" fill="#d97706" /><ellipse cx="57" cy="46" rx="3" ry="5" fill="#d97706" /></svg>);
    }
    case 'shade_lord_800': {
      const a = color === 'w' ? '#e2e8f0' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020305" /><path d="M22 36 Q12 6 38 28" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M78 36 Q88 6 62 28" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M18 96 L30 48 L70 48 L82 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /><circle cx="42" cy="44" r="4" fill="#f8fafc" /><circle cx="58" cy="44" r="4" fill="#f8fafc" /><circle cx="46" cy="56" r="2.5" fill="#e2e8f0" /><circle cx="54" cy="56" r="2.5" fill="#e2e8f0" /></svg>);
    }
    case 'asriel_god_hyperdeath_apex': {
      const a = color === 'w' ? '#e879f9' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#170a2b" /><polygon points="10,48 34,24 50,46 66,24 90,48 70,74 50,62 30,74" fill="#a855f7" opacity="0.55" /><path d="M26 96 L36 56 L64 56 L74 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="42" rx="16" ry="18" fill="#f8fafc" stroke="#18181b" strokeWidth="2" /><circle cx="43" cy="40" r="3" fill="#09090b" /><circle cx="57" cy="40" r="3" fill="#09090b" /></svg>);
    }
    case 'chara_determination_apex': {
      const a = color === 'w' ? '#ef4444' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0606" /><line x1="14" y1="86" x2="86" y2="14" stroke="#ef4444" strokeWidth="5" /><path d="M28 96 L36 58 L64 58 L72 96 Z" fill="#16a34a" stroke="#facc15" strokeWidth="3" /><circle cx="50" cy="40" r="16" fill="#fde68a" stroke="#451a03" strokeWidth="2" /><circle cx="43" cy="40" r="3.5" fill={a} /><circle cx="57" cy="40" r="3.5" fill={a} /><path d="M40 50 Q50 56 60 50" stroke="#09090b" strokeWidth="2.2" fill="none" /></svg>);
    }
    case 'gaster_void_800': {
      const a = color === 'w' ? '#c084fc' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04050a" /><path d="M24 96 L32 54 L68 54 L76 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="42" rx="16" ry="20" fill="#f8fafc" stroke="#18181b" strokeWidth="2" /><line x1="43" y1="18" x2="43" y2="40" stroke="#09090b" strokeWidth="2.2" /><line x1="57" y1="44" x2="57" y2="62" stroke="#09090b" strokeWidth="2.2" /><circle cx="43" cy="40" r="3.5" fill="#09090b" /><circle cx="57" cy="40" r="3.5" fill="#09090b" /></svg>);
    }
    case 'error404_sans_apex': {
      const a = color === 'w' ? '#38bdf8' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><path d="M10 18 L90 82 M90 18 L10 82" stroke={a} strokeWidth="2" opacity="0.6" /><path d="M24 96 L34 56 L66 56 L76 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="16" ry="15" fill="#f8fafc" stroke="#0284c7" strokeWidth="2.2" /><circle cx="43" cy="39" r="3.5" fill={a} /><circle cx="57" cy="39" r="3.5" fill="#09090b" /><text x="50" y="84" textAnchor="middle" fill={a} fontSize="12" fontWeight="900">404</text></svg>);
    }
    case 'moon_lord_apex': {
      const a = color === 'w' ? '#5eead4' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041920" /><ellipse cx="50" cy="44" rx="22" ry="26" fill="#0e7490" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="28" r="5" fill="#fef08a" stroke="#0f766e" strokeWidth="1.8" /><circle cx="40" cy="46" r="4.5" fill={a} /><circle cx="60" cy="46" r="4.5" fill={a} /><path d="M24 96 L34 66 L66 66 L76 96 Z" fill="#115e59" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'calamitas_supreme_apex': {
      const a = color === 'w' ? '#fb7185' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f060a" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="6 4" /><polygon points="34,26 50,8 66,26" fill="#7f1d1d" stroke={a} strokeWidth="2" /><path d="M24 96 L34 52 L66 52 L76 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="40" r="14" fill="#18181b" stroke={a} strokeWidth="2" /><circle cx="44" cy="40" r="3" fill={a} /><circle cx="56" cy="40" r="3" fill={a} /></svg>);
    }
    case 'eternal_omega_800': {
      const a = color === 'w' ? '#fef08a' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#060412" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3" strokeDasharray="10 3" /><polygon points="50,2 60,24 84,22 66,40 76,64 50,50 24,64 34,40 16,22 40,24" fill="#a855f7" opacity="0.5" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke="#fef08a" strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#09090b" stroke="#c084fc" strokeWidth="2.8" /><text x="50" y="55" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="900">800+</text></svg>);
    }
    case 'goku_mui_true_860': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081221" /><circle cx="50" cy="48" r="42" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="8 4" /><polygon points="50,8 34,30 16,26 28,44 22,56 78,56 72,44 84,26 66,30" fill={a} stroke="#94a3b8" strokeWidth="1.8" /><circle cx="50" cy="48" r="16" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" /><path d="M40 46 H47 M53 46 H60" stroke="#38bdf8" strokeWidth="2.8" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#ea580c" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'vegeta_ultra_ego_860': {
      const a = color === 'w' ? '#c084fc' : '#9333ea';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#160726" /><path d="M24 44 L36 10 L50 28 L64 10 L76 44 Z" fill={a} stroke="#f0abfc" strokeWidth="2" /><circle cx="50" cy="48" r="17" fill="#f1f5f9" stroke="#581c87" strokeWidth="2" /><circle cx="43" cy="46" r="2.8" fill={a} /><circle cx="57" cy="46" r="2.8" fill={a} /><path d="M20 96 L32 64 L68 64 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><path d="M36 68 L50 86 L64 68" fill="#fef08a" opacity="0.7" /></svg>);
    }
    case 'ichigo_true_bankai_860': {
      const a = color === 'w' ? '#f8fafc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09090b" /><polygon points="16,14 34,14 26,88 12,88" fill="#18181b" stroke={a} strokeWidth="2.2" /><polygon points="36,24 50,8 64,24 68,46 32,46" fill="#ea580c" stroke="#18181b" strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#f8fafc" stroke="#09090b" strokeWidth="2" /><path d="M50 32 C62 32 66 48 56 62" fill="none" stroke="#ef4444" strokeWidth="3" /><path d="M26 96 L36 64 L64 64 L74 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'naruto_six_paths_860': {
      const a = color === 'w' ? '#fde047' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1405" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="4 4" /><circle cx="20" cy="30" r="5" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="80" cy="30" r="5" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="17" fill="#fef08a" stroke="#ea580c" strokeWidth="2" /><polygon points="30,30 42,12 50,24 58,12 70,30" fill={a} /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#f97316" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'sasuke_rinnegan_860': {
      const a = color === 'w' ? '#a855f7' : '#6366f1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0820" /><polygon points="26,18 74,18 68,54 32,54" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="16" fill="#e2e8f0" stroke={a} strokeWidth="2" /><circle cx="43" cy="46" r="4.5" fill={a} /><circle cx="43" cy="46" r="1.8" fill="#09090b" /><circle cx="57" cy="46" r="3.5" fill="#ef4444" /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'luffy_joyboy_860': {
      const a = color === 'w' ? '#f8fafc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b122b" /><circle cx="50" cy="42" r="36" fill="none" stroke={a} strokeWidth="3" strokeDasharray="10 5" /><path d="M24 38 C28 16 72 16 76 38" fill="#f8fafc" stroke="#c084fc" strokeWidth="2.2" /><circle cx="50" cy="48" r="16" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" /><path d="M40 54 Q50 62 60 54" fill="none" stroke="#0f172a" strokeWidth="2.4" /><path d="M24 96 L34 66 L66 66 L76 96 Z" fill="#f8fafc" stroke="#ef4444" strokeWidth="2.6" /></svg>);
    }
    case 'zoro_king_hell_860': {
      const a = color === 'w' ? '#34d399' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041710" /><line x1="12" y1="12" x2="88" y2="88" stroke={a} strokeWidth="4" /><line x1="88" y1="12" x2="12" y2="88" stroke="#c084fc" strokeWidth="3.5" /><circle cx="50" cy="48" r="16" fill="#dcfce7" stroke="#065f46" strokeWidth="2" /><path d="M36 32 L50 18 L64 32 Z" fill={a} /><path d="M24 96 L34 64 L66 64 L76 96 Z" fill="#064e3b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'jinwoo_shadow_monarch_860': {
      const a = color === 'w' ? '#60a5fa' : '#8b5cf6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050714" /><polygon points="50,6 28,28 38,52 62,52 72,28" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="46" r="15" fill="#020617" stroke={a} strokeWidth="2" /><circle cx="43" cy="46" r="3.2" fill={a} /><circle cx="57" cy="46" r="3.2" fill={a} /><path d="M18 96 L32 60 L68 60 L82 96 Z" fill="#090d1f" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'rimuru_void_god_860': {
      const a = color === 'w' ? '#38bdf8' : '#06b6d4';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041322" /><circle cx="50" cy="46" r="34" fill="#0c4a6e" fillOpacity="0.4" stroke={a} strokeWidth="2.4" /><path d="M28 54 C28 24 72 24 72 54 Z" fill={a} stroke="#e0f2fe" strokeWidth="2" /><circle cx="42" cy="48" r="3.2" fill="#fde047" /><circle cx="58" cy="48" r="3.2" fill="#fde047" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#0f172a" stroke="#fde047" strokeWidth="2.2" /></svg>);
    }
    case 'anos_venuzdonoa_860': {
      const a = color === 'w' ? '#f43f5e' : '#dc2626';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#18050b" /><polygon points="18,86 82,12 88,18 24,92" fill="#09090b" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="46" r="17" fill="#e2e8f0" stroke={a} strokeWidth="2.2" /><circle cx="44" cy="46" r="3.5" fill={a} /><circle cx="56" cy="46" r="3.5" fill={a} /><path d="M22 96 L32 62 L68 62 L78 96 Z" fill="#18181b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'presence_celestial_860': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1404" /><circle cx="50" cy="46" r="40" fill="#fef08a" fillOpacity="0.18" stroke={a} strokeWidth="3" /><polygon points="50,6 58,28 80,28 62,42 70,64 50,50 30,64 38,42 20,28 42,28" fill={a} opacity="0.55" /><circle cx="50" cy="46" r="14" fill="#fefce8" stroke="#d97706" strokeWidth="2.2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'lucifer_lightbringer_860': {
      const a = color === 'w' ? '#fde047' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#161006" /><path d="M6 48 Q26 10 46 44 M94 48 Q74 10 54 44" fill="none" stroke={a} strokeWidth="5" /><circle cx="50" cy="44" r="16" fill="#fef3c7" stroke="#b45309" strokeWidth="2" /><circle cx="44" cy="44" r="2.8" fill="#dc2626" /><circle cx="56" cy="44" r="2.8" fill="#dc2626" /><path d="M24 96 L34 62 L66 62 L76 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'michael_demiurgos_860': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1526" /><path d="M8 44 Q28 8 48 42 M92 44 Q72 8 52 42" fill="none" stroke={a} strokeWidth="4.5" /><rect x="47" y="6" width="6" height="32" fill="#fef08a" /><circle cx="50" cy="46" r="16" fill="#e0f2fe" stroke={a} strokeWidth="2.2" /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'manhattan_watchmen_860': {
      const a = color === 'w' ? '#67e8f9' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04101f" /><circle cx="50" cy="46" r="38" fill="none" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="46" r="20" fill={a} stroke="#e0f2fe" strokeWidth="2" /><circle cx="50" cy="24" r="4.5" fill="#e0f2fe" /><circle cx="43" cy="45" r="3" fill="#ffffff" /><circle cx="57" cy="45" r="3" fill="#ffffff" /><path d="M22 96 L34 66 L66 66 L78 96 Z" fill="#0284c7" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'cas_thought_robot_860': {
      const a = color === 'w' ? '#ef4444' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081226" /><polygon points="30,22 70,22 74,56 50,68 26,56" fill="#cbd5e1" stroke={a} strokeWidth="2.6" /><rect x="38" y="38" width="24" height="6" fill="#ef4444" /><polygon points="36,70 64,70 50,88" fill="#fde047" stroke="#ef4444" strokeWidth="2" /><path d="M16 96 L28 62 L72 62 L84 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'mandrakk_dax_nov_860': {
      const a = color === 'w' ? '#f43f5e' : '#991b1b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0408" /><polygon points="22,22 44,36 56,36 78,22 68,62 32,62" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="46" r="4" fill="#ef4444" /><circle cx="58" cy="46" r="4" fill="#ef4444" /><path d="M18 96 L32 62 L68 62 L82 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'darkest_knight_860': {
      const a = color === 'w' ? '#38bdf8' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#070512" /><polygon points="26,10 38,32 62,32 74,10 72,60 28,60" fill="#020617" stroke={a} strokeWidth="2.6" /><rect x="34" y="42" width="32" height="5" fill={a} /><path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'perpetua_multiverse_860': {
      const a = color === 'w' ? '#38bdf8' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0720" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.5" strokeDasharray="6 4" /><polygon points="30,14 50,28 70,14 66,44 34,44" fill={a} /><circle cx="50" cy="48" r="15" fill="#e2e8f0" stroke="#7c3aed" strokeWidth="2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#4c1d95" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'galactus_lifebringer_860': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a1228" /><polygon points="18,16 34,46 66,46 82,16 74,56 26,56" fill="#0284c7" stroke={a} strokeWidth="2.6" /><rect x="34" y="40" width="32" height="12" fill="#f8fafc" stroke={a} strokeWidth="1.8" /><path d="M18 96 L28 60 L72 60 L82 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'knull_void_god_860': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090306" /><polygon points="50,6 70,28 84,18 68,52 32,52 16,18 30,28" fill="#09090b" stroke="#ef4444" strokeWidth="2.2" /><circle cx="50" cy="46" r="16" fill="#e2e8f0" stroke="#991b1b" strokeWidth="2" /><circle cx="43" cy="45" r="3.4" fill="#ef4444" /><circle cx="57" cy="45" r="3.4" fill="#ef4444" /><path d="M18 96 L32 62 L68 62 L82 96 Z" fill="#111111" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'kratos_hope_860': {
      const a = color === 'w' ? '#ef4444' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0906" /><circle cx="50" cy="44" r="18" fill="#e2e8f0" stroke="#3f3f46" strokeWidth="2" /><path d="M36 28 L56 64" stroke="#dc2626" strokeWidth="4.5" /><path d="M34 52 L50 74 L66 52 Z" fill="#27272a" /><path d="M22 96 L32 66 L68 66 L78 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'doom_slayer_860': {
      const a = color === 'w' ? '#22c55e' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d140a" /><polygon points="28,24 72,24 78,56 50,66 22,56" fill="#3f6212" stroke={a} strokeWidth="2.6" /><rect x="34" y="38" width="32" height="10" rx="2" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" /><path d="M18 96 L28 62 L72 62 L82 96 Z" fill="#1a2e05" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'dante_sdt_860': {
      const a = color === 'w' ? '#ef4444' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e0608" /><polygon points="18,14 34,36 66,36 82,14 70,56 30,56" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="42" cy="46" r="3.4" fill="#fb923c" /><circle cx="58" cy="46" r="3.4" fill="#fb923c" /><path d="M18 96 L30 60 L70 60 L82 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'vergil_alpha_omega_860': {
      const a = color === 'w' ? '#38bdf8' : '#60a5fa';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#051024" /><line x1="12" y1="84" x2="88" y2="12" stroke={a} strokeWidth="3.2" /><polygon points="24,18 40,36 60,36 76,18 68,54 32,54" fill="#0f172a" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="46" r="3.2" fill={a} /><circle cx="57" cy="46" r="3.2" fill={a} /><path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'sephiroth_safer_860': {
      const a = color === 'w' ? '#f8fafc' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b0816" /><path d="M50 44 Q76 10 96 42" fill="none" stroke="#18181b" strokeWidth="8" /><path d="M50 44 Q76 10 96 42" fill="none" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="16" fill="#f1f5f9" stroke="#334155" strokeWidth="2" /><path d="M28 46 Q50 18 72 46" fill="none" stroke="#e2e8f0" strokeWidth="5" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'alduin_world_eater_860': {
      const a = color === 'w' ? '#f97316' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140906" /><polygon points="50,8 28,26 16,14 26,48 50,62 74,48 84,14 72,26" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="40" cy="40" r="3.4" fill="#ef4444" /><circle cx="60" cy="40" r="3.4" fill="#ef4444" /><path d="M20 96 L34 60 L66 60 L80 96 Z" fill="#27272a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'nameless_king_860': {
      const a = color === 'w' ? '#fbbf24' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d1320" /><polygon points="24,36 32,12 44,30 50,6 56,30 68,12 76,36" fill={a} stroke="#18181b" strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#334155" stroke={a} strokeWidth="2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'artorias_prime_860': {
      const a = color === 'w' ? '#60a5fa' : '#3b82f6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050b1c" /><polygon points="34,26 50,6 66,26 62,56 38,56" fill="#334155" stroke={a} strokeWidth="2.4" /><rect x="40" y="38" width="20" height="5" fill="#020617" /><path d="M18 96 L30 58 L70 58 L82 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'isshin_sword_saint_860': {
      const a = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#12141a" /><polygon points="10,36 50,12 90,36" fill="#334155" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="15" fill="#e2e8f0" stroke="#475569" strokeWidth="2" /><path d="M22 96 L32 62 L68 62 L78 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'radahn_starscourge_860': {
      const a = color === 'w' ? '#fbbf24' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180a16" /><path d="M14 40 C24 8 76 8 86 40" fill="none" stroke="#dc2626" strokeWidth="6" /><polygon points="30,30 70,30 66,58 34,58" fill="#78350f" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="6" fill={a} /><path d="M16 96 L28 60 L72 60 L84 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'scp_3812_transcend_860': {
      const a = color === 'w' ? '#c084fc' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0e0618" /><rect x="18" y="18" width="64" height="64" fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 4" /><circle cx="50" cy="48" r="22" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="10" fill="#f8fafc" opacity="0.85" /><line x1="8" y1="50" x2="92" y2="50" stroke={a} strokeWidth="1.5" opacity="0.6" /></svg>);
    }
    case 'scp_682_leviathan_860': {
      const a = color === 'w' ? '#4ade80' : '#22c55e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06160b" /><polygon points="20,34 50,14 80,34 72,62 28,62" fill="#14532d" stroke={a} strokeWidth="2.4" /><circle cx="38" cy="38" r="4" fill="#ef4444" /><circle cx="62" cy="38" r="4" fill="#ef4444" /><path d="M32 52 L40 60 L50 50 L60 60 L68 52" fill="none" stroke="#f8fafc" strokeWidth="2.4" /><path d="M22 96 L32 66 L68 66 L78 96 Z" fill="#052e16" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'scarlet_king_860': {
      const a = color === 'w' ? '#ef4444' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0305" /><polygon points="20,36 28,8 40,28 50,4 60,28 72,8 80,36" fill="#7f1d1d" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="16" fill="#09090b" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="46" r="3" fill={a} /><circle cx="57" cy="46" r="3" fill={a} /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'scp_001_gate_860': {
      const a = color === 'w' ? '#fef08a' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1406" /><path d="M8 44 Q28 6 48 42 M92 44 Q72 6 52 42" fill="none" stroke={a} strokeWidth="5.5" /><rect x="47" y="18" width="6" height="58" fill="#ef4444" stroke="#fef08a" strokeWidth="1.5" /><circle cx="50" cy="36" r="12" fill="#fefce8" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'scp_001_when_day_860': {
      const a = color === 'w' ? '#fb7185' : '#dc2626';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2a0608" /><circle cx="50" cy="48" r="32" fill="#dc2626" stroke="#fef08a" strokeWidth="3" /><circle cx="50" cy="48" r="18" fill={a} opacity="0.85" /><path d="M14 82 Q50 58 86 82 L100 100 L0 100 Z" fill="#450a0a" /></svg>);
    }
    case 'yog_sothoth_gate_860': {
      const a = color === 'w' ? '#22d3ee' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#07051a" /><circle cx="32" cy="34" r="14" fill="none" stroke={a} strokeWidth="2.4" /><circle cx="68" cy="34" r="14" fill="none" stroke="#fde047" strokeWidth="2.4" /><circle cx="50" cy="54" r="20" fill="#1e1b4b" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="54" r="7" fill="#fef08a" /></svg>);
    }
    case 'azathoth_dreamer_860': {
      const a = color === 'w' ? '#a855f7' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04020a" /><circle cx="50" cy="50" r="36" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="5 5" /><circle cx="50" cy="50" r="20" fill="#09090b" stroke="#f472b6" strokeWidth="2.8" /><circle cx="50" cy="50" r="6" fill={a} /><circle cx="24" cy="24" r="3" fill="#fef08a" /><circle cx="76" cy="76" r="3" fill="#38bdf8" /></svg>);
    }
    case 'backrooms_king_860': {
      const a = color === 'w' ? '#fde047' : '#eab308';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#2e2708" /><rect x="18" y="14" width="64" height="72" fill="#42360c" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="14" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="44" cy="42" r="2.8" fill={a} /><circle cx="56" cy="42" r="2.8" fill={a} /></svg>);
    }
    case 'entity_096_860': {
      const a = color === 'w' ? '#e2e8f0' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b0b12" /><ellipse cx="50" cy="46" rx="14" ry="26" fill="#f1f5f9" stroke="#334155" strokeWidth="2" /><rect x="42" y="50" width="16" height="14" rx="4" fill="#09090b" /><circle cx="44" cy="36" r="3" fill={a} /><circle cx="56" cy="36" r="3" fill={a} /></svg>);
    }
    case 'alt_gabriel_860': {
      const a = color === 'w' ? '#f8fafc' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050812" /><circle cx="50" cy="46" r="18" fill="#e2e8f0" stroke="#09090b" strokeWidth="2" /><path d="M12 44 Q30 12 48 44 M88 44 Q70 12 52 44" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="42" cy="44" r="4" fill="#09090b" /><circle cx="58" cy="44" r="4" fill="#09090b" /><path d="M40 58 Q50 52 60 58" fill="none" stroke="#09090b" strokeWidth="2.4" /></svg>);
    }
    case 'zeus_thunder_860': {
      const a = color === 'w' ? '#fef08a' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c192c" /><polygon points="54,6 34,42 52,42 44,82 72,38 52,38" fill={a} stroke="#1e293b" strokeWidth="1.8" /><circle cx="50" cy="46" r="15" fill="#f8fafc" stroke={a} strokeWidth="2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'poseidon_abyss_860': {
      const a = color === 'w' ? '#22d3ee' : '#0ea5e9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041926" /><path d="M36 14 V38 M50 10 V38 M64 14 V38 M36 30 H64" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="50" cy="48" r="16" fill="#0c4a6e" stroke={a} strokeWidth="2.2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#083344" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'hades_helm_860': {
      const a = color === 'w' ? '#a855f7' : '#64748b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0814" /><polygon points="28,22 50,8 72,22 70,58 30,58" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="42" r="3.4" fill="#c084fc" /><circle cx="57" cy="42" r="3.4" fill="#c084fc" /><path d="M18 96 L30 60 L70 60 L82 96 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'shiva_cosmic_860': {
      const a = color === 'w' ? '#38bdf8' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081226" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="44" r="16" fill="#0ea5e9" stroke="#f8fafc" strokeWidth="2" /><circle cx="50" cy="36" r="3" fill="#ef4444" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'kali_time_860': {
      const a = color === 'w' ? '#f43f5e' : '#3b82f6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0612" /><circle cx="50" cy="46" r="34" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="6 3" /><circle cx="50" cy="44" r="16" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="2.2" /><circle cx="50" cy="34" r="3" fill="#fde047" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#4c0519" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'sun_wukong_buddha_860': {
      const a = color === 'w' ? '#fde047' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1204" /><circle cx="50" cy="46" r="38" fill="none" stroke={a} strokeWidth="2.8" /><path d="M26 30 Q50 18 74 30" fill="none" stroke={a} strokeWidth="4" /><circle cx="50" cy="48" r="16" fill="#f59e0b" stroke="#78350f" strokeWidth="2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#dc2626" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'nezha_lotus_860': {
      const a = color === 'w' ? '#fb7185' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f0912" /><circle cx="50" cy="64" r="24" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="50" cy="44" r="15" fill="#fce7f3" stroke="#be123c" strokeWidth="2" /><circle cx="32" cy="30" r="6" fill="#09090b" /><circle cx="68" cy="30" r="6" fill="#09090b" /><path d="M24 96 L36 62 L64 62 L76 96 Z" fill="#e11d48" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'quetzalcoatl_860': {
      const a = color === 'w' ? '#34d399' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061e18" /><polygon points="14,34 32,12 50,24 68,12 86,34 66,54 34,54" fill={a} stroke="#065f46" strokeWidth="2" /><circle cx="50" cy="46" r="13" fill="#047857" stroke="#fef08a" strokeWidth="2" /><path d="M24 96 L36 60 L64 60 L76 96 Z" fill="#065f46" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'kronos_scythe_860': {
      const a = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b101b" /><path d="M22 14 Q74 8 82 48" fill="none" stroke={a} strokeWidth="4.5" /><circle cx="50" cy="48" r="18" fill="#1e293b" stroke={a} strokeWidth="2.4" /><path d="M50 34 V48 L60 54" fill="none" stroke="#fde047" strokeWidth="2.4" /><path d="M24 96 L34 66 L66 66 L76 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'nyx_night_860': {
      const a = color === 'w' ? '#c084fc' : '#818cf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#060416" /><path d="M46 16 A24 24 0 1 0 74 52 A18 18 0 1 1 46 16 Z" fill={a} /><circle cx="24" cy="24" r="3" fill="#fef08a" /><circle cx="76" cy="22" r="2.5" fill="#fef08a" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'knight_shade_lord_860': {
      const a = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#040409" /><path d="M28 16 Q32 42 50 42 Q68 42 72 16 L66 56 L34 56 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /><ellipse cx="42" cy="44" rx="4" ry="7" fill="#f8fafc" /><ellipse cx="58" cy="44" rx="4" ry="7" fill="#f8fafc" /><path d="M24 96 L34 58 L66 58 L76 96 Z" fill="#18181b" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'hornet_weaver_860': {
      const a = color === 'w' ? '#f43f5e' : '#fb7185';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a060e" /><path d="M36 52 L28 12 L46 38 L54 38 L72 12 L64 52 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2" /><ellipse cx="44" cy="44" rx="3.2" ry="5" fill="#09090b" /><ellipse cx="56" cy="44" rx="3.2" ry="5" fill="#09090b" /><path d="M22 96 L34 54 L66 54 L78 96 Z" fill="#be123c" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'grimm_nightmare_860': {
      const a = color === 'w' ? '#ef4444' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0306" /><polygon points="28,12 42,40 58,40 72,12 66,58 34,58" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="44" r="3.6" fill="#ef4444" /><circle cx="57" cy="44" r="3.6" fill="#ef4444" /><path d="M18 96 L30 58 L70 58 L82 96 Z" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'sans_infinity_860': {
      const a = color === 'w' ? '#38bdf8' : '#22d3ee';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><circle cx="50" cy="46" r="22" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" /><circle cx="42" cy="44" r="5" fill="#09090b" /><circle cx="58" cy="44" r="5" fill={a} /><path d="M36 58 H64" stroke="#09090b" strokeWidth="3" /><path d="M24 96 L34 68 L66 68 L76 96 Z" fill="#0284c7" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'frisk_pacifist_860': {
      const a = color === 'w' ? '#f43f5e' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#121426" /><path d="M50 30 C44 18 28 24 34 38 L50 52 L66 38 C72 24 56 18 50 30 Z" fill="#ef4444" stroke="#fef08a" strokeWidth="2" /><circle cx="50" cy="60" r="14" fill="#fde68a" stroke="#78350f" strokeWidth="2" /><path d="M24 96 L34 74 L66 74 L76 96 Z" fill="#2563eb" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'steve_operator_860': {
      const a = color === 'w' ? '#22d3ee' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061e26" /><rect x="30" y="24" width="40" height="40" fill="#f5c6a5" stroke="#0f172a" strokeWidth="2.4" /><rect x="30" y="24" width="40" height="12" fill="#451a03" /><rect x="38" y="42" width="8" height="6" fill={a} /><rect x="54" y="42" width="8" height="6" fill={a} /><rect x="24" y="64" width="52" height="32" fill="#0284c7" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'terraguy_zenith_860': {
      const a = color === 'w' ? '#34d399' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#051c16" /><line x1="16" y1="84" x2="84" y2="16" stroke={a} strokeWidth="6" /><line x1="16" y1="16" x2="84" y2="84" stroke="#fde047" strokeWidth="4" /><circle cx="50" cy="50" r="18" fill="#0f172a" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="50" r="6" fill="#fef08a" /></svg>);
    }
    case 'yukari_boundary_860': {
      const a = color === 'w' ? '#c084fc' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180620" /><ellipse cx="50" cy="48" rx="34" ry="20" fill="#09090b" stroke={a} strokeWidth="2.8" /><circle cx="38" cy="48" r="4" fill="#ef4444" /><circle cx="62" cy="48" r="4" fill="#ef4444" /><path d="M24 28 H76 L62 12 H38 Z" fill="#fef08a" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'reimu_fantasy_860': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1f080c" /><polygon points="18,16 50,30 82,16 74,38 50,30 26,38" fill="#dc2626" stroke="#f8fafc" strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#fee2e2" stroke="#7f1d1d" strokeWidth="2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#dc2626" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'infinity_paragon_860': {
      const a = color === 'w' ? '#38bdf8' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#040818" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3" strokeDasharray="10 3" /><polygon points="50,2 60,24 84,22 66,40 76,64 50,50 24,64 34,40 16,22 40,24" fill="#38bdf8" opacity="0.45" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke="#fef08a" strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#09090b" stroke="#38bdf8" strokeWidth="2.8" /><text x="50" y="54" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="900">860+</text></svg>);
    }
    case 'saitama_limitless_920': {
      const a = color === 'w' ? '#fde047' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1204" /><circle cx="50" cy="48" r="42" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="9 3" /><circle cx="50" cy="44" r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" /><path d="M40 42 H46 M54 42 H60" stroke="#09090b" strokeWidth="2.6" /><path d="M22 96 L34 66 L66 66 L78 96 Z" fill="#fde047" stroke="#dc2626" strokeWidth="2.8" /></svg>);
    }
    case 'garou_zero_920': {
      const a = color === 'w' ? '#c084fc' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#070516" /><circle cx="50" cy="48" r="38" fill="none" stroke={a} strokeWidth="2.4" /><polygon points="26,34 38,10 50,24 62,10 74,34" fill="#18181b" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#09090b" stroke="#38bdf8" strokeWidth="2.2" /><circle cx="44" cy="46" r="2.8" fill="#fef08a" /><circle cx="56" cy="46" r="2.8" fill="#38bdf8" /><path d="M22 96 L32 64 L68 64 L78 96 Z" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'mob_psycho_920': {
      const a = color === 'w' ? '#38bdf8' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050d1e" /><circle cx="50" cy="46" r="36" fill="none" stroke={a} strokeWidth="2.2" strokeDasharray="5 4" /><circle cx="50" cy="46" r="18" fill="#09090b" stroke={a} strokeWidth="2.2" /><circle cx="43" cy="46" r="3.4" fill="#f8fafc" /><circle cx="57" cy="46" r="3.4" fill="#f8fafc" /><path d="M24 96 L34 66 L66 66 L76 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'gilgamesh_ea_920': {
      const a = color === 'w' ? '#fbbf24' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1004" /><polygon points="14,82 86,14 90,22 22,88" fill="#dc2626" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="46" r="16" fill="#fef3c7" stroke="#92400e" strokeWidth="2" /><polygon points="32,26 42,10 50,22 58,10 68,26" fill={a} /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#d97706" stroke="#fef08a" strokeWidth="2.4" /></svg>);
    }
    case 'saber_excalibur_920': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a1628" /><rect x="47" y="6" width="6" height="44" fill={a} /><circle cx="50" cy="48" r="16" fill="#fef08a" stroke="#1e3a8a" strokeWidth="2" /><path d="M22 96 L32 64 L68 64 L78 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'aizen_transcend_920': {
      const a = color === 'w' ? '#a855f7' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#10061e" /><circle cx="50" cy="48" r="36" fill="none" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="46" r="16" fill="#f8fafc" stroke="#581c87" strokeWidth="2" /><circle cx="50" cy="68" r="5" fill="#38bdf8" stroke="#f8fafc" strokeWidth="1.5" /><path d="M22 96 L32 64 L68 64 L78 96 Z" fill="#e2e8f0" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'yhwach_almighty_920': {
      const a = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08080e" /><circle cx="38" cy="34" r="5" fill={a} /><circle cx="62" cy="34" r="5" fill={a} /><circle cx="50" cy="24" r="5" fill={a} /><circle cx="50" cy="48" r="17" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#f8fafc" stroke="#09090b" strokeWidth="2.4" /></svg>);
    }
    case 'madara_infinite_920': {
      const a = color === 'w' ? '#ef4444' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#18050b" /><circle cx="50" cy="24" r="14" fill="#ef4444" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#e2e8f0" stroke="#7f1d1d" strokeWidth="2" /><circle cx="50" cy="40" r="3" fill={a} /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'kaguya_rabbit_920': {
      const a = color === 'w' ? '#f8fafc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#100818" /><polygon points="34,36 28,8 44,28 56,28 72,8 66,36" fill={a} stroke="#1e293b" strokeWidth="1.8" /><circle cx="50" cy="48" r="16" fill="#f1f5f9" stroke="#475569" strokeWidth="2" /><circle cx="50" cy="38" r="3.4" fill="#ef4444" /><path d="M22 96 L32 64 L68 64 L78 96 Z" fill="#e2e8f0" stroke="#a855f7" strokeWidth="2.2" /></svg>);
    }
    case 'hashirama_sage_920': {
      const a = color === 'w' ? '#22c55e' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06160c" /><circle cx="50" cy="46" r="38" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="6 4" /><circle cx="50" cy="46" r="16" fill="#fde68a" stroke="#78350f" strokeWidth="2" /><circle cx="50" cy="38" r="2.8" fill="#166534" /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'beyonder_supreme_920': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061020" /><polygon points="50,4 64,28 92,32 70,50 76,78 50,64 24,78 30,50 8,32 36,28" fill={a} opacity="0.28" /><circle cx="50" cy="46" r="17" fill="#f8fafc" stroke={a} strokeWidth="2.6" /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#0f172a" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'toaa_radiant_920': {
      const a = color === 'w' ? '#fef08a' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1204" /><circle cx="50" cy="46" r="40" fill="#fef08a" fillOpacity="0.22" stroke={a} strokeWidth="3" /><circle cx="50" cy="46" r="16" fill="#ffffff" stroke="#d97706" strokeWidth="2.4" /><path d="M20 96 L34 62 L66 62 L80 96 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="2.6" /></svg>);
    }
    case 'living_tribunal_920': {
      const a = color === 'w' ? '#fbbf24' : '#60a5fa';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#100e1c" /><circle cx="32" cy="46" r="12" fill="#d97706" stroke={a} strokeWidth="2" /><circle cx="68" cy="46" r="12" fill="#d97706" stroke={a} strokeWidth="2" /><circle cx="50" cy="42" r="16" fill="#fef08a" stroke="#92400e" strokeWidth="2.2" /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'eternity_cosmic_920': {
      const a = color === 'w' ? '#38bdf8' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050718" /><circle cx="50" cy="48" r="38" fill="#1e1b4b" stroke={a} strokeWidth="2.8" /><circle cx="36" cy="36" r="3" fill="#fef08a" /><circle cx="64" cy="40" r="2.5" fill="#38bdf8" /><circle cx="50" cy="54" r="16" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'infinity_cosmic_920': {
      const a = color === 'w' ? '#22d3ee' : '#f472b6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#08061a" /><path d="M22 48 C22 30 42 30 50 48 C58 66 78 66 78 48 C78 30 58 30 50 48 C42 66 22 66 22 48 Z" fill="none" stroke={a} strokeWidth="4.2" /><circle cx="50" cy="48" r="6" fill="#fef08a" /></svg>);
    }
    case 'molecule_man_920': {
      const a = color === 'w' ? '#c084fc' : '#34d399';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#091018" /><ellipse cx="50" cy="46" rx="36" ry="12" fill="none" stroke={a} strokeWidth="2.2" transform="rotate(30 50 46)" /><ellipse cx="50" cy="46" rx="36" ry="12" fill="none" stroke="#34d399" strokeWidth="2.2" transform="rotate(-30 50 46)" /><circle cx="50" cy="46" r="12" fill="#e2e8f0" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'white_phoenix_920': {
      const a = color === 'w' ? '#f8fafc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181408" /><path d="M8 46 Q28 8 48 44 M92 46 Q72 8 52 44" fill="none" stroke={a} strokeWidth="5.5" /><circle cx="50" cy="46" r="16" fill="#ffffff" stroke="#fde047" strokeWidth="2.4" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#fef08a" stroke="#f8fafc" strokeWidth="2.6" /></svg>);
    }
    case 'anti_monitor_920': {
      const a = color === 'w' ? '#ef4444' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#14060c" /><rect x="28" y="22" width="44" height="40" rx="8" fill="#334155" stroke={a} strokeWidth="2.6" /><rect x="34" y="38" width="32" height="8" fill="#38bdf8" /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'superboy_prime_920': {
      const a = color === 'w' ? '#3b82f6' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081226" /><circle cx="50" cy="44" r="16" fill="#fde68a" stroke="#1e293b" strokeWidth="2" /><circle cx="43" cy="42" r="3" fill="#ef4444" /><circle cx="57" cy="42" r="3" fill="#ef4444" /><polygon points="34,64 66,64 50,86" fill="#fde047" stroke="#ef4444" strokeWidth="2.2" /><path d="M18 96 L30 62 L70 62 L82 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'spectre_wrath_920': {
      const a = color === 'w' ? '#22c55e' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#05160a" /><polygon points="28,16 72,16 66,56 34,56" fill="#14532d" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="14" fill="#f8fafc" stroke="#166534" strokeWidth="2" /><path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#15803d" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'malenia_goddess_920': {
      const a = color === 'w' ? '#f43f5e' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e060e" /><path d="M10 46 Q28 12 46 44 M90 46 Q72 12 54 44" fill="none" stroke={a} strokeWidth="4.5" /><polygon points="32,20 50,8 68,20 62,54 38,54" fill="#fbbf24" stroke="#9f1239" strokeWidth="2" /><path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#be123c" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'radagon_golden_920': {
      const a = color === 'w' ? '#fbbf24' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#160c04" /><line x1="20" y1="20" x2="80" y2="80" stroke={a} strokeWidth="3" /><line x1="80" y1="20" x2="20" y2="80" stroke={a} strokeWidth="3" /><circle cx="50" cy="46" r="16" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M24 96 L34 64 L66 64 L76 96 Z" fill="#78350f" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'elden_beast_920': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#080e20" /><ellipse cx="50" cy="48" rx="34" ry="20" fill="none" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="48" r="14" fill="#fef08a" opacity="0.7" /><path d="M22 96 Q50 56 78 96 Z" fill="#0c4a6e" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'bayle_dread_920': {
      const a = color === 'w' ? '#f97316' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0804" /><polygon points="18,18 42,38 58,38 82,18 70,62 30,62" fill="#431407" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="44" r="3.8" fill="#fef08a" /><circle cx="58" cy="44" r="3.8" fill="#fef08a" /></svg>);
    }
    case 'messmer_abyss_920': {
      const a = color === 'w' ? '#dc2626' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140406" /><polygon points="36,28 50,6 64,28 60,56 40,56" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#09090b" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'gael_darksoul_920': {
      const a = color === 'w' ? '#ef4444' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180608" /><polygon points="24,18 76,18 68,56 32,56" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="44" r="14" fill="#cbd5e1" stroke="#334155" strokeWidth="2" /><path d="M18 96 L30 60 L70 60 L82 96 Z" fill="#991b1b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'midir_darkeater_920': {
      const a = color === 'w' ? '#a855f7' : '#ec4899';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d051a" /><polygon points="16,20 44,40 56,40 84,20 72,64 28,64" fill="#1e1b4b" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="44" r="4" fill={a} /><circle cx="58" cy="44" r="4" fill={a} /></svg>);
    }
    case 'ludwig_moonlight_920': {
      const a = color === 'w' ? '#22d3ee' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041820" /><line x1="16" y1="84" x2="84" y2="16" stroke={a} strokeWidth="5.5" /><circle cx="50" cy="48" r="18" fill="#083344" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="6" fill="#fef08a" /></svg>);
    }
    case 'kos_orphan_920': {
      const a = color === 'w' ? '#f472b6' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c1020" /><circle cx="50" cy="48" r="22" fill="#334155" stroke={a} strokeWidth="2.4" /><path d="M26 24 Q50 8 74 24" fill="none" stroke={a} strokeWidth="3.5" /><circle cx="43" cy="46" r="3" fill="#fef08a" /><circle cx="57" cy="46" r="3" fill="#fef08a" /></svg>);
    }
    case 'gehr_hunter_920': {
      const a = color === 'w' ? '#cbd5e1' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b101a" /><path d="M20 14 Q76 8 84 48" fill="none" stroke={a} strokeWidth="4.2" /><rect x="34" y="20" width="32" height="18" fill="#18181b" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="14" fill="#e2e8f0" stroke="#334155" strokeWidth="2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'azathoth_waking_920': {
      const a = color === 'w' ? '#a855f7' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06020c" /><circle cx="50" cy="50" r="38" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="6 4" /><circle cx="50" cy="50" r="22" fill="#09090b" stroke="#f43f5e" strokeWidth="3" /><circle cx="50" cy="50" r="7" fill="#fef08a" /></svg>);
    }
    case 'nyarlathotep_crawl_920': {
      const a = color === 'w' ? '#ef4444' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#160408" /><polygon points="34,12 66,12 72,56 28,56" fill="#09090b" stroke={a} strokeWidth="2.4" /><path d="M40 36 H60 M44 46 H56" stroke={a} strokeWidth="3" /><path d="M20 96 L32 60 L68 60 L80 96 Z" fill="#450a0a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'cthulhu_rlyeh_920': {
      const a = color === 'w' ? '#10b981' : '#06b6d4';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041814" /><circle cx="50" cy="40" r="22" fill="#065f46" stroke={a} strokeWidth="2.4" /><path d="M36 58 Q34 80 28 92 M46 60 Q46 82 44 92 M54 60 Q54 82 56 92 M64 58 Q66 80 72 92" fill="none" stroke={a} strokeWidth="4" /><circle cx="42" cy="38" r="3.4" fill="#ef4444" /><circle cx="58" cy="38" r="3.4" fill="#ef4444" /></svg>);
    }
    case 'hastur_yellow_920': {
      const a = color === 'w' ? '#fde047' : '#d97706';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1604" /><polygon points="28,16 72,16 64,58 36,58" fill="#eab308" stroke="#78350f" strokeWidth="2.4" /><circle cx="50" cy="40" r="10" fill="#09090b" /><path d="M18 96 L30 58 L70 58 L82 96 Z" fill="#ca8a04" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'shub_niggurath_920': {
      const a = color === 'w' ? '#4ade80' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061208" /><polygon points="20,26 42,40 58,40 80,26 68,62 32,62" fill="#09090b" stroke={a} strokeWidth="2.4" /><circle cx="40" cy="44" r="3.5" fill="#4ade80" /><circle cx="60" cy="44" r="3.5" fill="#4ade80" /></svg>);
    }
    case 'scp_3125_fifth_920': {
      const a = color === 'w' ? '#ec4899' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#14061a" /><polygon points="50,8 90,38 74,84 26,84 10,38" fill="none" stroke={a} strokeWidth="3" /><circle cx="50" cy="48" r="12" fill={a} opacity="0.7" /></svg>);
    }
    case 'scp_2747_anafabula_920': {
      const a = color === 'w' ? '#f43f5e' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#16040a" /><rect x="22" y="18" width="56" height="64" fill="#09090b" stroke={a} strokeWidth="2.6" /><line x1="22" y1="18" x2="78" y2="82" stroke={a} strokeWidth="3" /><line x1="78" y1="18" x2="22" y2="82" stroke={a} strokeWidth="3" /></svg>);
    }
    case 'scp_173_koitern_920': {
      const a = color === 'w' ? '#fbbf24' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1917" /><ellipse cx="50" cy="44" rx="22" ry="28" fill="#d6d3d1" stroke="#44403c" strokeWidth="2.4" /><circle cx="42" cy="36" r="4" fill="#09090b" /><circle cx="58" cy="36" r="4" fill="#09090b" /><circle cx="50" cy="52" r="5" fill={a} /></svg>);
    }
    case 'scp_343_creator_920': {
      const a = color === 'w' ? '#fef08a' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#16140c" /><circle cx="50" cy="46" r="34" fill="none" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="46" r="16" fill="#fef3c7" stroke="#b45309" strokeWidth="2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'zalgo_corrupt_920': {
      const a = color === 'w' ? '#dc2626' : '#09090b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180204" /><rect x="18" y="20" width="64" height="12" fill="#dc2626" opacity="0.6" /><circle cx="50" cy="48" r="18" fill={a} stroke="#dc2626" strokeWidth="2.8" /><circle cx="42" cy="44" r="3.5" fill="#ef4444" /><circle cx="58" cy="44" r="3.5" fill="#ef4444" /><rect x="40" y="54" width="20" height="6" fill="#ef4444" /></svg>);
    }
    case 'odin_rune_920': {
      const a = color === 'w' ? '#38bdf8' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081424" /><polygon points="26,28 50,8 74,28 70,56 30,56" fill="#1e293b" stroke={a} strokeWidth="2.4" /><circle cx="42" cy="44" r="3.6" fill="#38bdf8" /><line x1="54" y1="40" x2="62" y2="48" stroke="#fbbf24" strokeWidth="3" /><path d="M18 96 L30 60 L70 60 L82 96 Z" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'thor_runeking_920': {
      const a = color === 'w' ? '#60a5fa' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a162c" /><rect x="34" y="10" width="32" height="18" rx="3" fill="#94a3b8" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="16" fill="#fde68a" stroke="#1e293b" strokeWidth="2" /><path d="M20 96 L32 62 L68 62 L80 96 Z" fill="#1d4ed8" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'ra_eternal_920': {
      const a = color === 'w' ? '#f59e0b' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e1204" /><circle cx="50" cy="24" r="16" fill={a} stroke="#b45309" strokeWidth="2.4" /><circle cx="50" cy="52" r="15" fill="#fef3c7" stroke="#92400e" strokeWidth="2" /><path d="M22 96 L34 66 L66 66 L78 96 Z" fill="#d97706" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'anubis_scales_920': {
      const a = color === 'w' ? '#fbbf24' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f0c14" /><polygon points="34,54 26,10 42,32 58,32 74,10 66,54" fill="#09090b" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="42" r="3" fill={a} /><circle cx="57" cy="42" r="3" fill={a} /><path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'amaterasu_dawn_920': {
      const a = color === 'w' ? '#fde047' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#200b04" /><circle cx="50" cy="46" r="34" fill="#fde047" fillOpacity="0.24" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="46" r="16" fill="#fefce8" stroke="#dc2626" strokeWidth="2.2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#dc2626" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'susanoo_storm_920': {
      const a = color === 'w' ? '#38bdf8' : '#0ea5e9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041020" /><polygon points="18,86 82,14 86,22 24,90" fill={a} /><circle cx="50" cy="48" r="16" fill="#0f172a" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="46" r="3" fill={a} /><circle cx="57" cy="46" r="3" fill={a} /></svg>);
    }
    case 'vishnu_preserve_920': {
      const a = color === 'w' ? '#3b82f6' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06122c" /><circle cx="50" cy="24" r="12" fill="none" stroke="#fde047" strokeWidth="3" /><circle cx="50" cy="48" r="16" fill="#2563eb" stroke={a} strokeWidth="2.2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#1e3a8a" stroke="#fde047" strokeWidth="2.4" /></svg>);
    }
    case 'brahma_create_920': {
      const a = color === 'w' ? '#fb7185' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0814" /><circle cx="32" cy="46" r="11" fill="#fde68a" stroke={a} strokeWidth="2" /><circle cx="68" cy="46" r="11" fill="#fde68a" stroke={a} strokeWidth="2" /><circle cx="50" cy="44" r="15" fill="#fef3c7" stroke={a} strokeWidth="2.2" /></svg>);
    }
    case 'fenrir_unbound_920': {
      const a = color === 'w' ? '#94a3b8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#101218" /><polygon points="24,44 30,12 46,34 54,34 70,12 76,44 64,66 36,66" fill="#334155" stroke={a} strokeWidth="2.4" /><circle cx="42" cy="44" r="3.4" fill="#ef4444" /><circle cx="58" cy="44" r="3.4" fill="#ef4444" /></svg>);
    }
    case 'loki_ragnarok_920': {
      const a = color === 'w' ? '#22c55e' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06160c" /><path d="M24 38 C16 6 38 10 42 36 M76 38 C84 6 62 10 58 36" fill="none" stroke={a} strokeWidth="4.5" /><circle cx="50" cy="48" r="15" fill="#14532d" stroke={a} strokeWidth="2.2" /><path d="M22 96 L34 62 L66 62 L78 96 Z" fill="#166534" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'pale_king_wyrm_920': {
      const a = color === 'w' ? '#f8fafc' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c1018" /><polygon points="24,42 30,10 42,30 50,6 58,30 70,10 76,42 64,62 36,62" fill="#f8fafc" stroke="#334155" strokeWidth="2" /><ellipse cx="44" cy="48" rx="3" ry="5" fill="#09090b" /><ellipse cx="56" cy="48" rx="3" ry="5" fill="#09090b" /></svg>);
    }
    case 'radiance_empress_920': {
      const a = color === 'w' ? '#fef08a' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1004" /><polygon points="50,4 58,28 84,22 66,42 84,62 58,56 50,82 42,56 16,62 34,42 16,22 42,28" fill={a} opacity="0.65" /><circle cx="50" cy="44" r="14" fill="#ffffff" stroke="#ea580c" strokeWidth="2" /></svg>);
    }
    case 'pure_vessel_920': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#080e1a" /><path d="M26 12 Q34 40 50 40 Q66 40 74 12 L68 58 L32 58 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.2" /><ellipse cx="43" cy="46" rx="3.4" ry="6" fill="#09090b" /><ellipse cx="57" cy="46" rx="3.4" ry="6" fill="#09090b" /><path d="M22 96 L34 60 L66 60 L78 96 Z" fill="#475569" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'asriel_dreamer_920': {
      const a = color === 'w' ? '#f472b6' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#120820" /><polygon points="50,6 60,26 84,26 66,40 72,62 50,48 28,62 34,40 16,26 40,26" fill={a} opacity="0.45" /><circle cx="50" cy="48" r="16" fill="#f8fafc" stroke="#7c3aed" strokeWidth="2.2" /><path d="M22 96 L34 64 L66 64 L78 96 Z" fill="#4c1d95" stroke="#fde047" strokeWidth="2.4" /></svg>);
    }
    case 'chara_erase_920': {
      const a = color === 'w' ? '#ef4444' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180408" /><circle cx="50" cy="46" r="18" fill="#fef3c7" stroke="#09090b" strokeWidth="2" /><circle cx="43" cy="44" r="3.4" fill="#ef4444" /><circle cx="57" cy="44" r="3.4" fill="#ef4444" /><path d="M24 96 L34 66 L66 66 L76 96 Z" fill="#15803d" stroke={a} strokeWidth="2.6" /></svg>);
    }
    case 'gaster_shatter_920': {
      const a = color === 'w' ? '#cbd5e1' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06040e" /><ellipse cx="50" cy="46" rx="20" ry="24" fill="#f8fafc" stroke="#09090b" strokeWidth="2.2" /><line x1="42" y1="22" x2="42" y2="54" stroke="#09090b" strokeWidth="2.4" /><line x1="58" y1="40" x2="58" y2="70" stroke="#09090b" strokeWidth="2.4" /><circle cx="42" cy="42" r="4" fill="#09090b" /><circle cx="58" cy="42" r="4" fill={a} /></svg>);
    }
    case 'error404_god_920': {
      const a = color === 'w' ? '#38bdf8' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050b18" /><circle cx="50" cy="46" r="22" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="44" r="4.5" fill="#38bdf8" /><circle cx="58" cy="44" r="4.5" fill="#ef4444" /><line x1="16" y1="22" x2="84" y2="76" stroke={a} strokeWidth="1.8" opacity="0.65" /></svg>);
    }
    case 'moon_lord_celestial_920': {
      const a = color === 'w' ? '#2dd4bf' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04191e" /><ellipse cx="50" cy="44" rx="22" ry="26" fill="#0e7490" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="28" r="5" fill="#fef08a" /><circle cx="40" cy="46" r="4.5" fill={a} /><circle cx="60" cy="46" r="4.5" fill={a} /></svg>);
    }
    case 'calamitas_brimstone_920': {
      const a = color === 'w' ? '#fb7185' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1e060a" /><polygon points="34,26 50,8 66,26" fill="#7f1d1d" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="16" fill="#18181b" stroke={a} strokeWidth="2.4" /><circle cx="44" cy="44" r="3.4" fill={a} /><circle cx="56" cy="44" r="3.4" fill={a} /></svg>);
    }
    case 'singularity_sovereign_920': {
      const a = color === 'w' ? '#c084fc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#070316" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3.2" strokeDasharray="10 3" /><polygon points="50,2 60,24 84,22 66,40 76,64 50,50 24,64 34,40 16,22 40,24" fill="#a855f7" opacity="0.52" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke="#fde047" strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#09090b" stroke="#c084fc" strokeWidth="2.8" /><text x="50" y="54" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="900">920+</text></svg>);
    }
    case 'goku_true_omni_980': {
      const a = color === 'w' ? '#e0f2fe' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071324" /><polygon points="50,4 62,24 86,18 70,38 88,52 64,54 50,76 36,54 12,52 30,38 14,18 38,24" fill="#38bdf8" opacity="0.45" /><circle cx="50" cy="46" r="18" fill="#0f172a" stroke={a} strokeWidth="2.6" /><path d="M36 44 L46 46 M64 44 L54 46" stroke="#f8fafc" strokeWidth="3" /><circle cx="50" cy="84" r="16" fill="#1e293b" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'vegeta_omni_ego_980': {
      const a = color === 'w' ? '#c084fc' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#170826" /><polygon points="22,40 34,6 50,24 66,6 78,40 62,50 38,50" fill="#581c87" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="16" fill="#1e1b4b" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="46" r="3" fill="#f43f5e" /><circle cx="57" cy="46" r="3" fill="#f43f5e" /></svg>);
    }
    case 'luffy_sun_god_980': {
      const a = color === 'w' ? '#fef08a' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1104" /><circle cx="50" cy="48" r="38" fill="none" stroke={a} strokeWidth="2.4" strokeDasharray="6 4" /><ellipse cx="50" cy="36" rx="28" ry="8" fill="#fef08a" stroke="#f97316" strokeWidth="2" /><circle cx="50" cy="52" r="15" fill="#fff7ed" stroke={a} strokeWidth="2.2" /><path d="M40 58 Q50 66 60 58" stroke="#ea580c" strokeWidth="2.6" fill="none" /></svg>);
    }
    case 'ichigo_mugetsu_980': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#05080f" /><rect x="46" y="4" width="8" height="92" fill={a} opacity="0.28" transform="rotate(-18 50 50)" /><path d="M22 86 L40 22 L62 22 L78 86 Z" fill="#09090b" stroke={a} strokeWidth="2.4" /><circle cx="44" cy="44" r="3.4" fill="#38bdf8" /><circle cx="56" cy="44" r="3.4" fill="#38bdf8" /></svg>);
    }
    case 'naruto_rikudo_980': {
      const a = color === 'w' ? '#fb923c' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0e03" /><circle cx="24" cy="26" r="6" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="76" cy="26" r="6" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="14" r="6" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="18" fill="#7c2d12" stroke={a} strokeWidth="2.6" /><circle cx="43" cy="46" r="3.2" fill="#fde047" /><circle cx="57" cy="46" r="3.2" fill="#fde047" /></svg>);
    }
    case 'sasuke_indra_980': {
      const a = color === 'w' ? '#a855f7' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d081f" /><path d="M12 52 L88 22 L52 88 Z" fill="#3b0764" opacity="0.55" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="16" fill="#0f172a" stroke={a} strokeWidth="2.6" /><circle cx="43" cy="46" r="3.6" fill="#c084fc" /><circle cx="57" cy="46" r="3.6" fill="#ef4444" /></svg>);
    }
    case 'tanjiro_sun_king_980': {
      const a = color === 'w' ? '#ef4444' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0606" /><circle cx="50" cy="48" r="34" fill="none" stroke={a} strokeWidth="4" strokeDasharray="8 4" /><polygon points="34,30 50,12 66,30" fill="#7f1d1d" stroke="#fde047" strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#18181b" stroke={a} strokeWidth="2.4" /><path d="M36 62 L64 62" stroke="#22c55e" strokeWidth="3" /></svg>);
    }
    case 'gojo_beyond_980': {
      const a = color === 'w' ? '#67e8f9' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050b1c" /><circle cx="38" cy="42" r="24" fill="#38bdf8" opacity="0.32" /><circle cx="62" cy="42" r="24" fill="#c084fc" opacity="0.32" /><circle cx="50" cy="48" r="17" fill="#0f172a" stroke={a} strokeWidth="2.6" /><rect x="34" y="42" width="32" height="8" rx="4" fill="#020617" stroke={a} strokeWidth="1.6" /><circle cx="43" cy="46" r="2.6" fill="#67e8f9" /><circle cx="57" cy="46" r="2.6" fill="#67e8f9" /></svg>);
    }
    case 'sukuna_heian_980': {
      const a = color === 'w' ? '#fb7185' : '#991b1b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0509" /><path d="M18 32 L82 68 M82 32 L18 68" stroke={a} strokeWidth="3.2" opacity="0.6" /><circle cx="50" cy="48" r="17" fill="#2b0a10" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="44" r="2.8" fill="#fde047" /><circle cx="58" cy="44" r="2.8" fill="#fde047" /><circle cx="44" cy="52" r="2" fill="#fb7185" /><circle cx="56" cy="52" r="2" fill="#fb7185" /></svg>);
    }
    case 'rimuru_akashic_980': {
      const a = color === 'w' ? '#38bdf8' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041524" /><ellipse cx="50" cy="54" rx="28" ry="20" fill="#0284c7" stroke={a} strokeWidth="2.6" /><circle cx="42" cy="50" r="3.4" fill="#fde047" /><circle cx="58" cy="50" r="3.4" fill="#fde047" /><circle cx="50" cy="22" r="10" fill="none" stroke="#2dd4bf" strokeWidth="2.2" /></svg>);
    }
    case 'lucifer_morningstar_980': {
      const a = color === 'w' ? '#fde047' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0912" /><path d="M50 48 L8 22 L18 64 Z M50 48 L92 22 L82 64 Z" fill="#fef08a" opacity="0.35" stroke={a} strokeWidth="2" /><polygon points="50,12 58,28 50,24 42,28" fill={a} /><circle cx="50" cy="48" r="16" fill="#0f172a" stroke={a} strokeWidth="2.6" /><circle cx="44" cy="46" r="3" fill={a} /><circle cx="56" cy="46" r="3" fill={a} /></svg>);
    }
    case 'michael_demiurgos_980': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d1424" /><circle cx="50" cy="48" r="32" fill="none" stroke={a} strokeWidth="3" /><polygon points="50,8 60,36 50,46 40,36" fill={a} opacity="0.7" /><circle cx="50" cy="50" r="15" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'presence_source_980': {
      const a = color === 'w' ? '#fef08a' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181204" /><circle cx="50" cy="50" r="38" fill="#fef08a" opacity="0.22" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="50" r="22" fill="#fde047" opacity="0.45" /><circle cx="50" cy="50" r="10" fill="#ffffff" /></svg>);
    }
    case 'cas_thought_980': {
      const a = color === 'w' ? '#3b82f6' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#091326" /><polygon points="50,16 74,36 64,66 36,66 26,36" fill="#1d4ed8" stroke="#ef4444" strokeWidth="2.8" /><circle cx="42" cy="44" r="3.6" fill="#ef4444" /><circle cx="58" cy="44" r="3.6" fill="#ef4444" /><polygon points="50,56 62,74 38,74" fill={a} /></svg>);
    }
    case 'dr_manhattan_980': {
      const a = color === 'w' ? '#22d3ee' : '#e0f2fe';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041522" /><circle cx="50" cy="48" r="20" fill="#06b6d4" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="36" r="5" fill="none" stroke="#e0f2fe" strokeWidth="2" /><circle cx="50" cy="31" r="1.8" fill="#e0f2fe" /><circle cx="43" cy="50" r="3" fill="#ffffff" /><circle cx="57" cy="50" r="3" fill="#ffffff" /></svg>);
    }
    case 'darkest_knight_980': {
      const a = color === 'w' ? '#a855f7' : '#14b8a6';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a0414" /><polygon points="28,36 32,10 46,32 54,32 68,10 72,36" fill="#020617" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="50" r="18" fill="#18181b" stroke="#a855f7" strokeWidth="2.6" /><circle cx="43" cy="48" r="2.8" fill="#14b8a6" /><circle cx="57" cy="48" r="2.8" fill="#14b8a6" /></svg>);
    }
    case 'mandrakk_monitor_980': {
      const a = color === 'w' ? '#ef4444' : '#7f1d1d';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#190404" /><path d="M50 48 L12 18 L24 68 Z M50 48 L88 18 L76 68 Z" fill="#450a0a" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="16" fill="#09090b" stroke={a} strokeWidth="2.8" /><circle cx="44" cy="46" r="3" fill="#ef4444" /><circle cx="56" cy="46" r="3" fill="#ef4444" /></svg>);
    }
    case 'knull_abyss_980': {
      const a = color === 'w' ? '#f43f5e' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090308" /><polygon points="50,8 58,40 88,48 58,56 50,88 42,56 12,48 42,40" fill="#881337" opacity="0.5" stroke={a} strokeWidth="2" /><circle cx="50" cy="48" r="16" fill="#09090b" stroke={a} strokeWidth="2.6" /><path d="M38 46 L46 48 M62 46 L54 48" stroke="#f43f5e" strokeWidth="3" /></svg>);
    }
    case 'god_doom_980': {
      const a = color === 'w' ? '#22c55e' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06140c" /><path d="M24 88 L30 30 L70 30 L76 88 Z" fill="#14532d" stroke={a} strokeWidth="2.4" /><rect x="34" y="34" width="32" height="30" rx="6" fill="#e2e8f0" stroke="#fde047" strokeWidth="2.2" /><rect x="39" y="44" width="8" height="4" fill="#09090b" /><rect x="53" y="44" width="8" height="4" fill="#09090b" /></svg>);
    }
    case 'galactus_lifebringer_980': {
      const a = color === 'w' ? '#eab308' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#111005" /><path d="M18 46 L26 14 L42 36 L58 36 L74 14 L82 46" fill="#a16207" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="52" r="16" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.4" /><circle cx="44" cy="50" r="2.8" fill="#fef08a" /><circle cx="56" cy="50" r="2.8" fill="#fef08a" /></svg>);
    }
    case 'kratos_hope_980': {
      const a = color === 'w' ? '#ef4444' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0707" /><circle cx="50" cy="48" r="19" fill="#f1f5f9" stroke={a} strokeWidth="2.6" /><path d="M38 28 L46 66" stroke="#ef4444" strokeWidth="5" /><circle cx="44" cy="46" r="2.8" fill="#09090b" /><circle cx="58" cy="46" r="2.8" fill="#09090b" /></svg>);
    }
    case 'doom_slayer_980': {
      const a = color === 'w' ? '#22c55e' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#07160b" /><path d="M26 74 L30 28 L50 18 L70 28 L74 74 Z" fill="#166534" stroke={a} strokeWidth="2.6" /><polygon points="34,42 66,42 62,56 38,56" fill="#f97316" stroke="#fde047" strokeWidth="1.8" /></svg>);
    }
    case 'dante_sdt_980': {
      const a = color === 'w' ? '#dc2626' : '#fb923c';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0606" /><polygon points="20,44 36,16 50,36 64,16 80,44" fill="#7f1d1d" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="50" r="16" fill="#18181b" stroke="#fb923c" strokeWidth="2.4" /><circle cx="43" cy="48" r="3" fill="#fde047" /><circle cx="57" cy="48" r="3" fill="#fde047" /></svg>);
    }
    case 'vergil_sdt_980': {
      const a = color === 'w' ? '#38bdf8' : '#6366f1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#060c1f" /><polygon points="20,44 34,14 50,36 66,14 80,44" fill="#1e3a8a" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="50" r="16" fill="#0f172a" stroke="#6366f1" strokeWidth="2.4" /><circle cx="43" cy="48" r="3" fill="#38bdf8" /><circle cx="57" cy="48" r="3" fill="#38bdf8" /></svg>);
    }
    case 'sephiroth_safer_980': {
      const a = color === 'w' ? '#a855f7' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#11071f" /><path d="M50 48 L92 14 L82 64 Z" fill="#0f172a" stroke={a} strokeWidth="2.4" /><path d="M50 48 L8 24 L18 68 Z" fill="#f8fafc" opacity="0.5" stroke="#fde047" strokeWidth="2" /><circle cx="50" cy="48" r="15" fill="#1e293b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'radahn_consort_980': {
      const a = color === 'w' ? '#fde047' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181205" /><path d="M22 44 L16 14 L40 34 M78 44 L84 14 L60 34" stroke={a} strokeWidth="4" fill="none" /><circle cx="50" cy="48" r="17" fill="#7c2d12" stroke="#c084fc" strokeWidth="2.6" /><circle cx="44" cy="46" r="3" fill="#fde047" /><circle cx="56" cy="46" r="3" fill="#fde047" /></svg>);
    }
    case 'miquella_god_980': {
      const a = color === 'w' ? '#fef08a' : '#fde68a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1808" /><circle cx="50" cy="36" r="24" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="50" cy="50" r="15" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.2" /><circle cx="45" cy="48" r="2.2" fill="#78350f" /><circle cx="55" cy="48" r="2.2" fill="#78350f" /></svg>);
    }
    case 'marika_eternal_980': {
      const a = color === 'w' ? '#facc15' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#121006" /><circle cx="50" cy="38" r="20" fill="none" stroke={a} strokeWidth="3" /><circle cx="50" cy="52" r="20" fill="none" stroke={a} strokeWidth="3" /><path d="M50 18 L50 76" stroke="#38bdf8" strokeWidth="3" /></svg>);
    }
    case 'maliketh_death_980': {
      const a = color === 'w' ? '#dc2626' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140404" /><polygon points="30,34 40,12 50,28 60,12 70,34" fill="#18181b" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="50" r="16" fill="#09090b" stroke="#dc2626" strokeWidth="2.6" /><rect x="20" y="68" width="60" height="6" fill="#dc2626" transform="rotate(-14 50 70)" /></svg>);
    }
    case 'isshin_saint_980': {
      const a = color === 'w' ? '#e2e8f0' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a121f" /><path d="M18 76 L82 20" stroke={a} strokeWidth="3.5" /><circle cx="50" cy="48" r="16" fill="#1e293b" stroke={a} strokeWidth="2.4" /><path d="M36 32 L64 32" stroke="#38bdf8" strokeWidth="3" /></svg>);
    }
    case 'scarlet_king_980': {
      const a = color === 'w' ? '#ef4444' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0202" /><polygon points="22,36 30,8 42,28 50,6 58,28 70,8 78,36" fill="#7f1d1d" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="52" r="17" fill="#09090b" stroke="#ef4444" strokeWidth="2.8" /><circle cx="43" cy="50" r="3" fill="#facc15" /><circle cx="57" cy="50" r="3" fill="#facc15" /></svg>);
    }
    case 'scp_3812_ascend_980': {
      const a = color === 'w' ? '#c084fc' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0f071f" /><rect x="18" y="64" width="64" height="10" fill="#4c1d95" stroke={a} strokeWidth="1.8" /><rect x="26" y="46" width="48" height="10" fill="#6d28d9" stroke={a} strokeWidth="1.8" /><rect x="34" y="28" width="32" height="10" fill="#a855f7" stroke={a} strokeWidth="1.8" /><polygon points="50,8 60,22 40,22" fill={a} /></svg>);
    }
    case 'scp_6820_adapt_980': {
      const a = color === 'w' ? '#4ade80' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071a10" /><circle cx="50" cy="48" r="26" fill="none" stroke={a} strokeWidth="2.8" strokeDasharray="8 4" /><polygon points="50,22 72,48 50,74 28,48" fill="#14532d" stroke="#a855f7" strokeWidth="2.4" /><circle cx="50" cy="48" r="7" fill="#4ade80" /></svg>);
    }
    case 'yog_sothoth_980': {
      const a = color === 'w' ? '#a855f7' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c0417" /><circle cx="34" cy="36" r="14" fill="#6b21a8" stroke={a} strokeWidth="2" /><circle cx="66" cy="38" r="16" fill="#7e22ce" stroke={a} strokeWidth="2" /><circle cx="50" cy="60" r="18" fill="#581c87" stroke="#fde047" strokeWidth="2.4" /><circle cx="50" cy="48" r="9" fill="#fde047" /></svg>);
    }
    case 'shub_niggurath_980': {
      const a = color === 'w' ? '#10b981' : '#a3e635';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041811" /><path d="M24 84 C20 40 36 22 50 18 C64 22 80 40 76 84 Z" fill="#064e3b" stroke={a} strokeWidth="2.4" /><circle cx="42" cy="44" r="3.6" fill="#a3e635" /><circle cx="58" cy="44" r="3.6" fill="#a3e635" /></svg>);
    }
    case 'scp_001_swann_980': {
      const a = color === 'w' ? '#f8fafc' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b1220" /><rect x="24" y="18" width="52" height="64" rx="4" fill="#f8fafc" stroke={a} strokeWidth="2.6" /><path d="M34 34 H66 M34 48 H66 M34 62 H54" stroke="#0f172a" strokeWidth="3" /></svg>);
    }
    case 'scp_001_gate_980': {
      const a = color === 'w' ? '#fbbf24' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0d04" /><path d="M50 46 L10 22 L20 68 Z M50 46 L90 22 L80 68 Z" fill="#fef08a" opacity="0.4" stroke={a} strokeWidth="2" /><rect x="46" y="16" width="8" height="68" fill="#ef4444" stroke="#fef08a" strokeWidth="1.8" /></svg>);
    }
    case 'gabriel_mandela_980': {
      const a = color === 'w' ? '#e2e8f0' : '#6366f1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090914" /><circle cx="50" cy="48" r="24" fill="#1e293b" stroke={a} strokeWidth="2.6" /><ellipse cx="42" cy="46" rx="4" ry="7" fill="#020617" /><ellipse cx="58" cy="46" rx="4" ry="7" fill="#020617" /><path d="M38 62 Q50 56 62 62" stroke="#f8fafc" strokeWidth="2.4" fill="none" /></svg>);
    }
    case 'backrooms_entity_980': {
      const a = color === 'w' ? '#facc15' : '#ca8a04';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#3a2f08" /><rect x="20" y="20" width="60" height="60" fill="#713f12" stroke={a} strokeWidth="2.6" /><rect x="34" y="34" width="32" height="32" fill="#09090b" stroke={a} strokeWidth="2" /><circle cx="50" cy="50" r="4" fill="#facc15" /></svg>);
    }
    case 'slenderman_void_980': {
      const a = color === 'w' ? '#94a3b8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#090b10" /><path d="M26 92 L34 54 L66 54 L74 92 Z" fill="#020617" stroke={a} strokeWidth="2.2" /><ellipse cx="50" cy="34" rx="14" ry="18" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" /><polygon points="46,54 54,54 50,74" fill="#ef4444" /></svg>);
    }
    case 'zeus_olympus_980': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0a1628" /><polygon points="56,10 34,48 52,48 42,90 70,42 52,42" fill={a} stroke="#38bdf8" strokeWidth="2" /><circle cx="50" cy="48" r="34" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" /></svg>);
    }
    case 'poseidon_tide_980': {
      const a = color === 'w' ? '#0ea5e9' : '#2dd4bf';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#031522" /><path d="M30 22 V48 H70 V22 M50 14 V88" stroke={a} strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="50" cy="48" r="34" fill="none" stroke="#2dd4bf" strokeWidth="2" opacity="0.5" /></svg>);
    }
    case 'hades_underworld_980': {
      const a = color === 'w' ? '#a855f7' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d0618" /><path d="M34 18 V50 H66 V18 M50 50 V88" stroke={a} strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="50" cy="36" r="10" fill="#581c87" stroke={a} strokeWidth="2" /></svg>);
    }
    case 'shiva_tandava_980': {
      const a = color === 'w' ? '#38bdf8' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#081426" /><circle cx="50" cy="50" r="36" fill="none" stroke={a} strokeWidth="3.2" strokeDasharray="8 4" /><circle cx="50" cy="48" r="16" fill="#0284c7" stroke="#f97316" strokeWidth="2.4" /><ellipse cx="50" cy="40" rx="3" ry="6" fill="#fde047" /></svg>);
    }
    case 'kali_mahakali_980': {
      const a = color === 'w' ? '#ec4899' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0615" /><polygon points="32,26 50,8 68,26" fill="#831843" stroke={a} strokeWidth="2.2" /><circle cx="50" cy="48" r="17" fill="#18181b" stroke={a} strokeWidth="2.6" /><ellipse cx="50" cy="40" rx="3" ry="5" fill="#fbbf24" /></svg>);
    }
    case 'sun_wukong_buddha_980': {
      const a = color === 'w' ? '#fbbf24' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0c04" /><circle cx="50" cy="48" r="32" fill="none" stroke={a} strokeWidth="3" /><rect x="16" y="70" width="68" height="8" rx="4" fill="#ef4444" stroke={a} strokeWidth="2" /><circle cx="50" cy="46" r="16" fill="#92400e" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'chronos_titan_980': {
      const a = color === 'w' ? '#2dd4bf' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041817" /><circle cx="50" cy="50" r="34" fill="#0f172a" stroke={a} strokeWidth="3.2" /><path d="M50 50 L50 24 M50 50 L68 58" stroke="#fde047" strokeWidth="4" strokeLinecap="round" /></svg>);
    }
    case 'nyx_primordial_980': {
      const a = color === 'w' ? '#6366f1' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050412" /><path d="M56 18 A30 30 0 1 0 56 82 A22 22 0 1 1 56 18 Z" fill={a} /><circle cx="64" cy="36" r="3" fill="#fef08a" /><circle cx="72" cy="58" r="2.2" fill="#f8fafc" /></svg>);
    }
    case 'horus_solar_980': {
      const a = color === 'w' ? '#f59e0b' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181004" /><path d="M16 48 Q50 20 84 48 Q50 74 16 48 Z" fill="#0f172a" stroke={a} strokeWidth="3" /><circle cx="50" cy="48" r="10" fill="#38bdf8" stroke="#f59e0b" strokeWidth="2.4" /></svg>);
    }
    case 'izanagi_creation_980': {
      const a = color === 'w' ? '#67e8f9' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061822" /><rect x="46" y="10" width="8" height="80" rx="4" fill={a} stroke="#fde047" strokeWidth="2" /><circle cx="50" cy="48" r="26" fill="none" stroke="#67e8f9" strokeWidth="2.4" /></svg>);
    }
    case 'alien_x_omni_980': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#020309" /><circle cx="50" cy="48" r="22" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="38" cy="36" r="1.8" fill="#ffffff" /><circle cx="60" cy="32" r="2.2" fill="#38bdf8" /><circle cx="46" cy="60" r="1.8" fill="#c084fc" /><path d="M40 48 L48 48 M52 48 L60 48" stroke="#f8fafc" strokeWidth="2.6" /></svg>);
    }
    case 'unicron_chaos_980': {
      const a = color === 'w' ? '#f97316' : '#94a3b8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#180b04" /><circle cx="50" cy="50" r="24" fill="#334155" stroke={a} strokeWidth="3.2" /><path d="M18 38 L24 14 L38 30 M82 38 L76 14 L62 30" stroke={a} strokeWidth="4" fill="none" /><circle cx="50" cy="50" r="9" fill="#f97316" /></svg>);
    }
    case 'emperor_mankind_980': {
      const a = color === 'w' ? '#facc15' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#181203" /><circle cx="50" cy="44" r="34" fill="none" stroke={a} strokeWidth="3" strokeDasharray="8 3" /><path d="M22 86 L34 32 L66 32 L78 86 Z" fill="#a16207" stroke={a} strokeWidth="2.6" /><polygon points="50,14 58,32 42,32" fill="#fef08a" /></svg>);
    }
    case 'the_doctor_980': {
      const a = color === 'w' ? '#60a5fa' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><rect x="30" y="18" width="40" height="68" fill="#1d4ed8" stroke={a} strokeWidth="2.6" /><rect x="36" y="28" width="12" height="12" fill="#fde047" /><rect x="52" y="28" width="12" height="12" fill="#fde047" /><circle cx="50" cy="14" r="4" fill="#fef08a" /></svg>);
    }
    case 'shade_lord_980': {
      const a = color === 'w' ? '#94a3b8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#040609" /><path d="M26 36 C18 14 34 6 42 26 M74 36 C82 14 66 6 58 26" stroke={a} strokeWidth="4" fill="none" /><circle cx="50" cy="48" r="18" fill="#020617" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="46" r="3.4" fill="#f8fafc" /><circle cx="57" cy="46" r="3.4" fill="#f8fafc" /></svg>);
    }
    case 'nkg_nightmare_980': {
      const a = color === 'w' ? '#f43f5e' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0308" /><path d="M26 42 L18 12 L42 32 M74 42 L82 12 L58 32" stroke={a} strokeWidth="4" fill="none" /><circle cx="50" cy="48" r="17" fill="#09090b" stroke={a} strokeWidth="2.6" /><ellipse cx="42" cy="46" rx="4" ry="7" fill="#f43f5e" /><ellipse cx="58" cy="46" rx="4" ry="7" fill="#f43f5e" /></svg>);
    }
    case 'yukari_boundary_980': {
      const a = color === 'w' ? '#c084fc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#110620" /><ellipse cx="50" cy="48" rx="34" ry="14" fill="#09090b" stroke="#f43f5e" strokeWidth="3" /><circle cx="40" cy="48" r="3.6" fill={a} /><circle cx="50" cy="48" r="4.2" fill="#fde047" /><circle cx="60" cy="48" r="3.6" fill={a} /></svg>);
    }
    case 'reimu_fantasy_980': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0606" /><circle cx="50" cy="50" r="28" fill="#f8fafc" stroke={a} strokeWidth="3" /><path d="M50 22 A14 14 0 0 1 50 50 A14 14 0 0 0 50 78 A28 28 0 0 1 50 22 Z" fill="#ef4444" /></svg>);
    }
    case 'steve_creative_980': {
      const a = color === 'w' ? '#22d3ee' : '#4ade80';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#07191a" /><rect x="26" y="24" width="48" height="48" fill="#15803d" stroke={a} strokeWidth="3" /><rect x="34" y="40" width="10" height="6" fill="#22d3ee" /><rect x="56" y="40" width="10" height="6" fill="#22d3ee" /><rect x="40" y="56" width="20" height="6" fill="#14532d" /></svg>);
    }
    case 'infinity_sovereign_980': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#040818" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3.4" strokeDasharray="10 3" /><polygon points="50,2 60,24 84,22 66,40 76,64 50,50 24,64 34,40 16,22 40,24" fill="#38bdf8" opacity="0.52" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke="#fde047" strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#09090b" stroke="#38bdf8" strokeWidth="2.8" /><text x="50" y="54" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="900">980+</text></svg>);
    }
    case 'goku_cosmic_milat_1040': {
      const a = color === 'w' ? '#7dd3fc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050b1c" /><circle cx="50" cy="48" r="40" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="7 3" /><polygon points="50,10 62,32 82,28 68,46 80,64 56,58 50,82 44,58 20,64 32,46 18,28 38,32" fill="#e2e8f0" stroke={a} strokeWidth="2" /><circle cx="50" cy="52" r="14" fill="#0f172a" stroke="#fde047" strokeWidth="2.2" /><circle cx="44" cy="50" r="2.6" fill="#7dd3fc" /><circle cx="56" cy="50" r="2.6" fill="#7dd3fc" /></svg>);
    }
    case 'vegeta_milat_ego_1040': {
      const a = color === 'w' ? '#c084fc' : '#fb7185';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140620" /><polygon points="50,8 74,34 64,46 72,72 50,62 28,72 36,46 26,34" fill="#4c1d95" stroke={a} strokeWidth="2.8" /><path d="M36 44 L48 50 M64 44 L52 50" stroke="#fde047" strokeWidth="3" /><circle cx="50" cy="78" r="10" fill={a} opacity="0.7" /></svg>);
    }
    case 'gohan_beast_milat_1040': {
      const a = color === 'w' ? '#e2e8f0' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#120718" /><polygon points="50,4 66,30 88,24 68,52 74,82 50,68 26,82 32,52 12,24 34,30" fill="#e2e8f0" stroke={a} strokeWidth="2.4" /><circle cx="43" cy="52" r="3.4" fill="#ef4444" /><circle cx="57" cy="52" r="3.4" fill="#ef4444" /></svg>);
    }
    case 'broly_omega_milat_1040': {
      const a = color === 'w' ? '#4ade80' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04190c" /><circle cx="50" cy="50" r="36" fill="#14532d" stroke={a} strokeWidth="3" /><polygon points="24,80 50,18 76,80" fill={a} opacity="0.75" /><circle cx="50" cy="52" r="12" fill="#052e16" stroke="#fde047" strokeWidth="2" /></svg>);
    }
    case 'luffy_dawn_milat_1040': {
      const a = color === 'w' ? '#f8fafc' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1104" /><path d="M18 52 C24 22 76 22 82 52" fill="none" stroke="#f8fafc" strokeWidth="8" strokeLinecap="round" /><circle cx="50" cy="54" r="20" fill="#fde047" stroke={a} strokeWidth="2.8" /><path d="M38 58 Q50 70 62 58" stroke="#09090b" strokeWidth="3" fill="none" /></svg>);
    }
    case 'zoro_enma_milat_1040': {
      const a = color === 'w' ? '#22c55e' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#07190e" /><line x1="16" y1="84" x2="84" y2="16" stroke={a} strokeWidth="6" strokeLinecap="round" /><line x1="16" y1="16" x2="84" y2="84" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" /><line x1="50" y1="12" x2="50" y2="88" stroke="#a855f7" strokeWidth="3.5" /><circle cx="50" cy="50" r="14" fill="#09090b" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'ichigo_bankai_milat_1040': {
      const a = color === 'w' ? '#fb923c' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#190806" /><polygon points="50,10 68,46 50,88 32,46" fill="#09090b" stroke={a} strokeWidth="3" /><path d="M24 38 L76 38 M34 24 L66 64" stroke="#f8fafc" strokeWidth="3.2" /><circle cx="50" cy="48" r="8" fill={a} /></svg>);
    }
    case 'aizen_hogyoku_milat_1040': {
      const a = color === 'w' ? '#a855f7' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#100622" /><circle cx="50" cy="50" r="30" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="6 4" /><polygon points="50,18 76,50 50,82 24,50" fill="#1e1b4b" stroke="#f8fafc" strokeWidth="2.4" /><circle cx="50" cy="50" r="10" fill="#38bdf8" stroke="#e879f9" strokeWidth="2.6" /></svg>);
    }
    case 'saitama_milat_zero_1040': {
      const a = color === 'w' ? '#fde047' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c1504" /><ellipse cx="50" cy="46" rx="22" ry="26" fill="#fde68a" stroke={a} strokeWidth="3" /><path d="M22 86 L34 64 L66 64 L78 86 Z" fill="#ef4444" /><path d="M38 44 L46 44 M54 44 L62 44" stroke="#09090b" strokeWidth="3" /></svg>);
    }
    case 'jinwoo_monarch_milat_1040': {
      const a = color === 'w' ? '#818cf8' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06071a" /><path d="M22 76 L34 22 L50 38 L66 22 L78 76 Z" fill="#0f172a" stroke={a} strokeWidth="2.8" /><circle cx="42" cy="48" r="3.5" fill="#38bdf8" /><circle cx="58" cy="48" r="3.5" fill="#818cf8" /><polygon points="50,10 56,22 44,22" fill={a} /></svg>);
    }
    case 'toaa_milat_source_1040': {
      const a = color === 'w' ? '#fef08a' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#161204" /><circle cx="50" cy="50" r="38" fill="#f59e0b" opacity="0.22" stroke={a} strokeWidth="2.6" /><polygon points="50,12 58,40 88,50 58,60 50,88 42,60 12,50 42,40" fill={a} /><circle cx="50" cy="50" r="10" fill="#ffffff" /></svg>);
    }
    case 'presence_milat_crown_1040': {
      const a = color === 'w' ? '#fde047' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#141106" /><path d="M22 42 L34 18 L50 32 L66 18 L78 42 Z" fill={a} /><circle cx="50" cy="60" r="22" fill="#1e293b" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="60" r="7" fill="#fef08a" /></svg>);
    }
    case 'lucifer_milat_dawn_1040': {
      const a = color === 'w' ? '#fb7185' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a060e" /><path d="M14 34 Q36 16 46 56 M86 34 Q64 16 54 56" stroke="#f8fafc" strokeWidth="4.5" fill="none" /><polygon points="50,14 64,46 50,82 36,46" fill={a} stroke="#fde047" strokeWidth="2" /></svg>);
    }
    case 'beyonder_milat_omega_1040': {
      const a = color === 'w' ? '#38bdf8' : '#e879f9';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061124" /><polygon points="50,12 84,32 84,68 50,88 16,68 16,32" fill="#0f172a" stroke={a} strokeWidth="3" /><circle cx="50" cy="50" r="18" fill="none" stroke="#e879f9" strokeWidth="2.6" /><circle cx="50" cy="50" r="6" fill="#f8fafc" /></svg>);
    }
    case 'living_tribunal_milat_1040': {
      const a = color === 'w' ? '#f59e0b' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#161105" /><circle cx="34" cy="48" r="14" fill="#92400e" stroke={a} strokeWidth="2.4" /><circle cx="66" cy="48" r="14" fill="#92400e" stroke={a} strokeWidth="2.4" /><circle cx="50" cy="48" r="18" fill="#fbbf24" stroke="#f8fafc" strokeWidth="2.6" /></svg>);
    }
    case 'molecule_man_milat_1040': {
      const a = color === 'w' ? '#22d3ee' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#05161e" /><circle cx="50" cy="50" r="12" fill={a} /><circle cx="24" cy="30" r="8" fill="#c084fc" /><circle cx="76" cy="30" r="8" fill="#22d3ee" /><circle cx="50" cy="80" r="8" fill="#fde047" /><path d="M50 50 L24 30 M50 50 L76 30 M50 50 L50 80" stroke="#f8fafc" strokeWidth="2.4" /></svg>);
    }
    case 'sentry_golden_milat_1040': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#191303" /><circle cx="50" cy="48" r="34" fill="#f59e0b" opacity="0.28" stroke={a} strokeWidth="3" /><polygon points="50,18 68,52 50,82 32,52" fill={a} stroke="#09090b" strokeWidth="2" /><circle cx="50" cy="48" r="7" fill="#09090b" /></svg>);
    }
    case 'spectre_wrath_milat_1040': {
      const a = color === 'w' ? '#4ade80' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#04190c" /><path d="M22 86 L38 22 L50 14 L62 22 L78 86 Z" fill="#14532d" stroke={a} strokeWidth="2.8" /><circle cx="43" cy="44" r="3.4" fill="#f8fafc" /><circle cx="57" cy="44" r="3.4" fill="#f8fafc" /></svg>);
    }
    case 'perpetua_multiverse_1040': {
      const a = color === 'w' ? '#c084fc' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#13051e" /><circle cx="50" cy="50" r="30" fill="none" stroke={a} strokeWidth="3" /><circle cx="50" cy="50" r="14" fill="#581c87" stroke="#fde047" strokeWidth="2.4" /><circle cx="24" cy="50" r="6" fill="#38bdf8" /><circle cx="76" cy="50" r="6" fill="#fde047" /></svg>);
    }
    case 'thanos_astral_milat_1040': {
      const a = color === 'w' ? '#a855f7' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#12051f" /><rect x="30" y="24" width="40" height="52" rx="14" fill="#6b21a8" stroke={a} strokeWidth="3" /><circle cx="38" cy="70" r="4" fill="#ef4444" /><circle cx="50" cy="70" r="4" fill="#fde047" /><circle cx="62" cy="70" r="4" fill="#38bdf8" /><circle cx="50" cy="36" r="5" fill="#4ade80" /></svg>);
    }
    case 'kratos_milat_sparta_1040': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0606" /><circle cx="50" cy="50" r="30" fill="#e2e8f0" stroke={a} strokeWidth="3" /><path d="M26 24 L56 76" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" /><path d="M40 42 L62 42" stroke="#09090b" strokeWidth="3" /></svg>);
    }
    case 'doom_slayer_milat_1040': {
      const a = color === 'w' ? '#4ade80' : '#f97316';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#06170b" /><polygon points="30,22 70,22 80,60 50,84 20,60" fill="#166534" stroke={a} strokeWidth="3" /><polygon points="32,42 68,42 60,56 40,56" fill="#09090b" stroke="#f97316" strokeWidth="2.2" /></svg>);
    }
    case 'dante_milat_rebellion_1040': {
      const a = color === 'w' ? '#ef4444' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0606" /><rect x="46" y="14" width="8" height="72" fill={a} /><path d="M28 66 L72 66" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" /><circle cx="50" cy="66" r="7" fill="#dc2626" /></svg>);
    }
    case 'vergil_yamato_milat_1040': {
      const a = color === 'w' ? '#38bdf8' : '#c084fc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><line x1="16" y1="84" x2="84" y2="16" stroke={a} strokeWidth="5.5" strokeLinecap="round" /><path d="M26 26 Q50 50 74 74" stroke="#c084fc" strokeWidth="2.8" fill="none" strokeDasharray="5 3" /><circle cx="50" cy="50" r="10" fill="#0f172a" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'malenia_bloom_milat_1040': {
      const a = color === 'w' ? '#fb7185' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c050c" /><path d="M18 32 Q42 18 50 48 Q58 18 82 32" stroke="#fbbf24" strokeWidth="4.5" fill="none" /><circle cx="50" cy="56" r="22" fill="#881337" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="56" r="8" fill="#fbbf24" /></svg>);
    }
    case 'messmer_impaler_1040': {
      const a = color === 'w' ? '#f97316' : '#dc2626';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0704" /><polygon points="50,8 62,48 50,90 38,48" fill={a} stroke="#fde047" strokeWidth="2" /><path d="M26 66 C26 36 74 36 74 66" stroke="#dc2626" strokeWidth="4.5" fill="none" /></svg>);
    }
    case 'bayle_tyrant_milat_1040': {
      const a = color === 'w' ? '#fb923c' : '#facc15';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b0a04" /><path d="M16 42 L34 18 L50 38 L66 18 L84 42 L72 78 L28 78 Z" fill="#7c2d12" stroke={a} strokeWidth="2.8" /><circle cx="40" cy="52" r="4" fill="#facc15" /><circle cx="60" cy="52" r="4" fill="#facc15" /></svg>);
    }
    case 'knight_void_milat_1040': {
      const a = color === 'w' ? '#94a3b8' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#05070b" /><path d="M28 38 C18 16 32 8 42 26 M72 38 C82 16 68 8 58 26" stroke={a} strokeWidth="4" fill="none" /><ellipse cx="50" cy="54" rx="22" ry="20" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><ellipse cx="42" cy="54" rx="4.5" ry="6.5" fill="#09090b" /><ellipse cx="58" cy="54" rx="4.5" ry="6.5" fill="#09090b" /></svg>);
    }
    case 'hornet_silksong_milat_1040': {
      const a = color === 'w' ? '#f43f5e' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b050b" /><path d="M36 52 L28 14 L50 38 L72 14 L64 52 Z" fill="#f8fafc" stroke={a} strokeWidth="2.4" /><path d="M24 84 L50 50 L76 84 Z" fill="#be123c" stroke={a} strokeWidth="2.4" /></svg>);
    }
    case 'v1_ultrakill_milat_1040': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><path d="M12 36 L34 48 M16 58 L34 54 M88 36 L66 48 M84 58 L66 54" stroke={a} strokeWidth="4.5" strokeLinecap="round" /><polygon points="34,26 66,26 60,72 40,72" fill="#1d4ed8" stroke="#f8fafc" strokeWidth="2.4" /><circle cx="50" cy="44" r="9" fill="#fde047" /></svg>);
    }
    case 'scarlet_king_milat_1040': {
      const a = color === 'w' ? '#ef4444' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0305" /><path d="M20 44 L28 14 L42 32 L50 10 L58 32 L72 14 L80 44 Z" fill={a} /><circle cx="50" cy="64" r="20" fill="#450a0a" stroke="#fbbf24" strokeWidth="2.8" /><circle cx="42" cy="60" r="3" fill="#fde047" /><circle cx="58" cy="60" r="3" fill="#fde047" /></svg>);
    }
    case 'scp_3812_milat_1040': {
      const a = color === 'w' ? '#c084fc' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0d061c" /><rect x="18" y="18" width="64" height="64" fill="none" stroke={a} strokeWidth="2.4" /><rect x="28" y="28" width="44" height="44" fill="none" stroke="#38bdf8" strokeWidth="2.4" transform="rotate(15 50 50)" /><circle cx="50" cy="50" r="12" fill="#f8fafc" stroke={a} strokeWidth="2.8" /></svg>);
    }
    case 'scp_2747_anafabula_1040': {
      const a = color === 'w' ? '#1e293b' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#130408" /><polygon points="50,10 60,36 86,28 66,50 82,76 50,62 18,76 34,50 14,28 40,36" fill="#09090b" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="50" r="10" fill="#f43f5e" /></svg>);
    }
    case 'scp_3125_fifth_1040': {
      const a = color === 'w' ? '#f43f5e' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#15041a" /><polygon points="50,12 62,38 90,38 68,56 76,84 50,68 24,84 32,56 10,38 38,38" fill="none" stroke={a} strokeWidth="3.2" /><circle cx="50" cy="52" r="10" fill="#f43f5e" /></svg>);
    }
    case 'azathoth_milat_dream_1040': {
      const a = color === 'w' ? '#a855f7' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0e041c" /><circle cx="50" cy="50" r="32" fill="#3b0764" stroke={a} strokeWidth="3" strokeDasharray="5 4" /><circle cx="38" cy="44" r="5" fill="#fde047" /><circle cx="62" cy="44" r="5" fill="#fde047" /><circle cx="50" cy="60" r="6" fill="#f43f5e" /></svg>);
    }
    case 'nyarlathotep_milat_1040': {
      const a = color === 'w' ? '#dc2626' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#14040a" /><polygon points="50,12 78,44 64,86 36,86 22,44" fill="#0f172a" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="46" r="12" fill="#dc2626" /><circle cx="50" cy="46" r="5" fill="#38bdf8" /></svg>);
    }
    case 'hastur_yellow_milat_1040': {
      const a = color === 'w' ? '#eab308' : '#1e293b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1403" /><circle cx="50" cy="48" r="28" fill="none" stroke={a} strokeWidth="3.6" /><path d="M50 18 L50 78 M24 44 L76 44 M32 66 L68 30" stroke="#fde047" strokeWidth="3" /><circle cx="50" cy="48" r="7" fill={a} /></svg>);
    }
    case 'cthulhu_milat_abyss_1040': {
      const a = color === 'w' ? '#10b981' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041914" /><circle cx="50" cy="42" r="22" fill="#065f46" stroke={a} strokeWidth="2.8" /><path d="M36 58 L30 86 M46 62 L44 88 M54 62 L56 88 M64 58 L70 86" stroke={a} strokeWidth="4.2" strokeLinecap="round" /><circle cx="42" cy="40" r="3.4" fill="#f43f5e" /><circle cx="58" cy="40" r="3.4" fill="#f43f5e" /></svg>);
    }
    case 'zalgo_hivemind_milat_1040': {
      const a = color === 'w' ? '#f43f5e' : '#0f172a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#140307" /><circle cx="50" cy="50" r="30" fill="#09090b" stroke={a} strokeWidth="3.2" /><circle cx="38" cy="42" r="4" fill="#f43f5e" /><circle cx="62" cy="42" r="4" fill="#f43f5e" /><path d="M30 62 L40 56 L50 64 L60 56 L70 62" stroke="#f43f5e" strokeWidth="3.2" fill="none" /></svg>);
    }
    case 'boiled_one_milat_1040': {
      const a = color === 'w' ? '#fb7185' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#190407" /><ellipse cx="50" cy="52" rx="22" ry="30" fill="#881337" stroke={a} strokeWidth="2.8" /><circle cx="42" cy="42" r="5" fill="#f8fafc" /><circle cx="58" cy="42" r="5" fill="#f8fafc" /><ellipse cx="50" cy="64" rx="8" ry="11" fill="#09090b" /></svg>);
    }
    case 'zeus_milat_thunder_1040': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0c1324" /><circle cx="50" cy="50" r="36" fill="none" stroke={a} strokeWidth="2.6" strokeDasharray="8 3" /><polygon points="56,12 34,52 50,52 40,88 70,44 52,44" fill={a} stroke="#f8fafc" strokeWidth="2" /></svg>);
    }
    case 'odin_milat_yggdrasil_1040': {
      const a = color === 'w' ? '#38bdf8' : '#f59e0b';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#071222" /><polygon points="50,14 64,46 50,86 36,46" fill="#0f172a" stroke={a} strokeWidth="2.8" /><circle cx="42" cy="44" r="4" fill="#38bdf8" /><rect x="55" y="40" width="8" height="7" fill="#f59e0b" /></svg>);
    }
    case 'thor_milat_mjolnir_1040': {
      const a = color === 'w' ? '#60a5fa' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><rect x="24" y="22" width="52" height="30" rx="6" fill="#475569" stroke={a} strokeWidth="3" /><rect x="45" y="52" width="10" height="34" rx="3" fill="#92400e" stroke="#fde047" strokeWidth="2" /></svg>);
    }
    case 'ra_amun_milat_1040': {
      const a = color === 'w' ? '#f59e0b' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1b1204" /><circle cx="50" cy="34" r="18" fill={a} stroke="#fef08a" strokeWidth="2.4" /><path d="M18 68 Q50 86 82 68 L74 56 L26 56 Z" fill="#b45309" stroke="#fef08a" strokeWidth="2.4" /></svg>);
    }
    case 'anubis_scales_milat_1040': {
      const a = color === 'w' ? '#fbbf24' : '#6366f1';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#0b081b" /><path d="M36 46 L32 14 L46 34 L54 34 L68 14 L64 46 Z" fill="#09090b" stroke={a} strokeWidth="2.6" /><circle cx="50" cy="60" r="18" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="2.4" /><path d="M28 74 L72 74" stroke="#fbbf24" strokeWidth="3" /></svg>);
    }
    case 'brahma_cosmos_milat_1040': {
      const a = color === 'w' ? '#fb923c' : '#fef08a';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0d04" /><circle cx="50" cy="48" r="24" fill="none" stroke={a} strokeWidth="2.8" /><ellipse cx="50" cy="68" rx="28" ry="12" fill="#f97316" opacity="0.65" stroke="#fef08a" strokeWidth="2" /><circle cx="50" cy="44" r="10" fill={a} /></svg>);
    }
    case 'vishnu_preserver_1040': {
      const a = color === 'w' ? '#38bdf8' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#051322" /><circle cx="50" cy="50" r="30" fill="none" stroke="#fde047" strokeWidth="4" strokeDasharray="8 4" /><circle cx="50" cy="50" r="16" fill={a} stroke="#f8fafc" strokeWidth="2.4" /><circle cx="50" cy="50" r="5" fill="#09090b" /></svg>);
    }
    case 'wukong_victorious_milat_1040': {
      const a = color === 'w' ? '#fde047' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1104" /><rect x="14" y="46" width="72" height="8" rx="4" fill={a} stroke="#ef4444" strokeWidth="2" /><circle cx="50" cy="48" r="18" fill="#7c2d12" stroke="#fde047" strokeWidth="2.6" /><path d="M34 32 Q50 24 66 32" stroke="#fde047" strokeWidth="4" fill="none" /></svg>);
    }
    case 'quetzalcoatl_solar_milat_1040': {
      const a = color === 'w' ? '#2dd4bf' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#041917" /><circle cx="50" cy="50" r="28" fill="none" stroke={a} strokeWidth="6" strokeDasharray="10 4" /><circle cx="50" cy="50" r="14" fill="#fbbf24" stroke="#0f766e" strokeWidth="2.6" /></svg>);
    }
    case 'emperor_gold_milat_1040': {
      const a = color === 'w' ? '#fbbf24' : '#f43f5e';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a1203" /><circle cx="50" cy="42" r="34" fill="none" stroke={a} strokeWidth="3.2" strokeDasharray="7 3" /><path d="M20 88 L34 34 L66 34 L80 88 Z" fill="#b45309" stroke={a} strokeWidth="2.6" /><polygon points="50,14 58,34 42,34" fill="#fef08a" /></svg>);
    }
    case 'alien_x_milat_forge_1040': {
      const a = color === 'w' ? '#38bdf8' : '#e2e8f0';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#02040d" /><circle cx="50" cy="48" r="26" fill="#09090b" stroke={a} strokeWidth="2.8" /><circle cx="38" cy="36" r="2" fill="#ffffff" /><circle cx="62" cy="34" r="2.2" fill="#38bdf8" /><circle cx="48" cy="60" r="2" fill="#c084fc" /><path d="M38 48 L47 48 M53 48 L62 48" stroke="#f8fafc" strokeWidth="2.6" /></svg>);
    }
    case 'primus_cybertron_1040': {
      const a = color === 'w' ? '#38bdf8' : '#fbbf24';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><polygon points="50,14 82,36 70,80 30,80 18,36" fill="#1e293b" stroke={a} strokeWidth="3" /><circle cx="50" cy="48" r="14" fill={a} stroke="#fbbf24" strokeWidth="2.6" /></svg>);
    }
    case 'simon_sttgl_milat_1040': {
      const a = color === 'w' ? '#ef4444' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#09061a" /><polygon points="50,8 78,76 50,64 22,76" fill={a} stroke="#fde047" strokeWidth="2.4" /><path d="M22 46 L46 52 L50 46 L54 52 L78 46" stroke="#ef4444" strokeWidth="4" fill="none" /></svg>);
    }
    case 'anos_venuzdonoa_milat_1040': {
      const a = color === 'w' ? '#c084fc' : '#ef4444';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#13051c" /><line x1="20" y1="82" x2="80" y2="18" stroke={a} strokeWidth="6" strokeLinecap="round" /><circle cx="50" cy="50" r="22" fill="none" stroke="#ef4444" strokeWidth="2.8" /><circle cx="50" cy="50" r="8" fill="#f8fafc" /></svg>);
    }
    case 'featherine_script_1040': {
      const a = color === 'w' ? '#fb7185' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1a0612" /><path d="M24 38 A28 28 0 0 1 76 38" stroke="#fde047" strokeWidth="4" fill="none" /><rect x="30" y="34" width="40" height="44" rx="6" fill="#3b0764" stroke={a} strokeWidth="2.6" /><line x1="38" y1="48" x2="62" y2="48" stroke="#fde047" strokeWidth="3" /></svg>);
    }
    case 'reimu_milat_border_1040': {
      const a = color === 'w' ? '#ef4444' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#1c0606" /><circle cx="50" cy="50" r="28" fill="#f8fafc" stroke={a} strokeWidth="3" /><path d="M50 22 A14 14 0 0 1 50 50 A14 14 0 0 0 50 78 A28 28 0 0 1 50 22 Z" fill="#ef4444" /></svg>);
    }
    case 'marisa_master_milat_1040': {
      const a = color === 'w' ? '#fde047' : '#a855f7';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#14071e" /><polygon points="50,12 60,38 88,38 66,54 74,82 50,64 26,82 34,54 12,38 40,38" fill={a} stroke="#f8fafc" strokeWidth="2.2" /><circle cx="50" cy="50" r="9" fill="#09090b" /></svg>);
    }
    case 'sans_milat_judgment_1040': {
      const a = color === 'w' ? '#38bdf8' : '#f8fafc';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#061224" /><circle cx="50" cy="48" r="26" fill="#f8fafc" stroke={a} strokeWidth="3" /><circle cx="40" cy="46" r="5" fill="#09090b" /><circle cx="60" cy="46" r="5" fill="#38bdf8" /><path d="M36 62 L64 62" stroke="#09090b" strokeWidth="3" /></svg>);
    }
    case 'asriel_hyperdeath_milat_1040': {
      const a = color === 'w' ? '#e879f9' : '#fde047';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#160620" /><polygon points="20,24 44,50 20,76" fill="#38bdf8" opacity="0.7" /><polygon points="80,24 56,50 80,76" fill="#e879f9" opacity="0.7" /><circle cx="50" cy="50" r="18" fill="#f8fafc" stroke={a} strokeWidth="2.8" /><circle cx="50" cy="50" r="6" fill="#fde047" /></svg>);
    }
    case 'transcendent_emperor_1040': {
      const a = color === 'w' ? '#fde047' : '#38bdf8';
      return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true"><rect width="100" height="100" fill="#050816" /><circle cx="50" cy="48" r="44" fill="none" stroke={a} strokeWidth="3.4" strokeDasharray="10 3" /><polygon points="50,2 60,24 84,22 66,40 76,64 50,50 24,64 34,40 16,22 40,24" fill="#fde047" opacity="0.5" /><path d="M16 96 L28 56 L72 56 L84 96 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.8" /><circle cx="50" cy="48" r="24" fill="#09090b" stroke={a} strokeWidth="2.8" /><text x="50" y="54" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="900">1040+</text></svg>);
    }

    default: {
      const crest = color === 'w' ? '#38bdf8' : '#f43f5e';
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0b1120" />
          <polygon points="50,14 82,32 82,68 50,86 18,68 18,32" fill="#1e293b" stroke={crest} strokeWidth="2.5" />
          <path d="M32 62 L36 36 L50 46 L64 36 L68 62 Z" fill={crest} opacity="0.85" stroke="#09090b" strokeWidth="1.8" />
          <circle cx="50" cy="30" r="4" fill="#fde047" />
        </svg>
      );
    }
  }
}

export function CharacterAvatar({
  characterId,
  color,
  size = 'md',
  isStunned = false,
  isSelected = false,
  awakened = false,
  viraControlled = false,
  infectedTurns,
  soulMarkTurns,
  counterShields,
  minionMoves,
  headsRemaining,
  ammoRemaining,
  sniperAimAngle,
  soulsHarvested,
  pestilenceMarked = false,
}: {
  characterId: CharacterId;
  color?: Color;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  isStunned?: boolean;
  isSelected?: boolean;
  awakened?: boolean;
  viraControlled?: boolean;
  infectedTurns?: number;
  soulMarkTurns?: number;
  counterShields?: number;
  minionMoves?: number;
  headsRemaining?: number;
  ammoRemaining?: number;
  sniperAimAngle?: number;
  soulsHarvested?: number;
  pestilenceMarked?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const char = CHARACTERS[characterId];
  const resolvedImageUrl = CHARACTER_IMAGES[characterId] ?? char?.imageUrl;
  const themeColor = char?.themeColor ?? '#38bdf8';
  const glowColor = char?.glowColor ?? 'rgba(56,189,248,0.45)';
  const displayName = char?.name ?? String(characterId);

  const sizeClass =
    size === 'xs'
      ? 'w-7 h-7'
      : size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-14 h-14'
      : 'w-full h-full';

  const sideFrame =
    viraControlled
      ? 'border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.6)]'
      : color === 'w'
      ? awakened
        ? 'border-2 border-amber-300 shadow-[0_2px_12px_rgba(250,204,21,0.45)]'
        : 'border-2 border-[#f8fafc] shadow-[0_2px_10px_rgba(248,250,252,0.22)]'
      : color === 'b'
      ? 'border-2 border-rose-500/80 shadow-[0_2px_10px_rgba(244,63,94,0.28)]'
      : 'border border-white/25';

  return (
    <div
      className={`relative select-none rounded-xl overflow-hidden ${sizeClass} ${sideFrame} ${
        isSelected ? 'scale-105' : ''
      } transition-transform duration-150`}
      style={{
        boxShadow: isSelected
          ? `0 0 0 2px ${awakened ? '#facc15' : themeColor}, 0 6px 14px ${glowColor}`
          : `0 0 8px ${glowColor}`,
      }}
      data-character-id={characterId}
      data-awakened={awakened ? 'true' : 'false'}
    >
      {resolvedImageUrl && !imgError ? (
        <img
          src={resolvedImageUrl}
          alt={displayName}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover object-top ${
            color === 'b' ? 'brightness-90 contrast-110' : 'brightness-105'
          } ${isStunned ? 'grayscale opacity-55' : ''}`}
          draggable={false}
        />
      ) : (
        <div className={`w-full h-full ${isStunned ? 'grayscale opacity-55' : ''}`}>
          <CustomCharacterSvgModel
            id={characterId}
            color={color}
            awakened={awakened}
            sniperAimAngle={sniperAimAngle}
          />
        </div>
      )}

      {viraControlled && (
        <div className="pointer-events-none absolute inset-0 bg-red-600/25 mix-blend-screen" />
      )}

      {/* Side tag corner indicator (White vs Black piece) */}
      {color && size === 'md' && (
        <span
          className={`pointer-events-none absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full border ${
            viraControlled
              ? 'bg-red-500 border-black'
              : color === 'w'
              ? awakened
                ? 'bg-amber-300 border-slate-950'
                : 'bg-white border-slate-900'
              : 'bg-rose-500 border-black'
          }`}
          aria-hidden="true"
        />
      )}

      {typeof counterShields === 'number' && counterShields > 0 && size === 'md' && (
        <span className="pointer-events-none absolute top-0.5 left-0.5 rounded bg-amber-500/95 px-1 text-[8px] font-mono-num font-black text-slate-950 leading-tight">
          {counterShields}K
        </span>
      )}

      {characterId === 'three_headed_knight' && size === 'md' && (
        <span className="pointer-events-none absolute top-0.5 left-0.5 rounded bg-sky-400/95 px-1 text-[8px] font-mono-num font-black text-slate-950 leading-tight">
          {headsRemaining ?? 3}B
        </span>
      )}

      {characterId === 'sniper_king' && size === 'md' && (
        <span className="pointer-events-none absolute top-0.5 left-0.5 rounded bg-amber-400/95 px-1 text-[8px] font-mono-num font-black text-slate-950 leading-tight">
          {ammoRemaining ?? 6}M
        </span>
      )}

      {characterId === 'grim_reaper' && size === 'md' && (
        <span className="pointer-events-none absolute top-0.5 left-0.5 rounded bg-rose-600/95 px-1 text-[8px] font-mono-num font-black text-white leading-tight">
          {soulsHarvested ?? 0}R
        </span>
      )}

      {typeof infectedTurns === 'number' && infectedTurns > 0 && size === 'md' && (
        <span className="pointer-events-none absolute bottom-0.5 right-0.5 rounded bg-red-600/95 px-1 text-[8px] font-mono-num font-black text-white leading-tight">
          V{infectedTurns}
        </span>
      )}

      {typeof soulMarkTurns === 'number' && soulMarkTurns > 0 && size === 'md' && (
        <span className="pointer-events-none absolute bottom-0.5 left-0.5 rounded bg-rose-600/95 px-1 text-[8px] font-mono-num font-black text-white leading-tight">
          S{soulMarkTurns}
        </span>
      )}

      {characterId === 'hazard_minion' && size === 'md' && (
        <span className="pointer-events-none absolute bottom-0.5 left-0.5 rounded bg-lime-400/95 px-1 text-[8px] font-mono-num font-black text-slate-950 leading-tight">
          {5 - (minionMoves ?? 0)}
        </span>
      )}

      {pestilenceMarked && size === 'md' && (
        <span className="pointer-events-none absolute bottom-0.5 right-0.5 rounded bg-emerald-500/95 px-1 text-[7px] font-mono-num font-black text-slate-950 leading-tight">
          VEBA
        </span>
      )}

      {isStunned && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-sky-950/60">
          <span className="text-[9px] font-bold tracking-tight text-sky-200">DONDU</span>
        </div>
      )}
    </div>
  );
}

const NORMAL_BOT_PALETTES: Record<
  NormalBotId,
  {
    bg: string;
    skin: string;
    hair: string;
    outfit: string;
    accent: string;
    glasses?: boolean;
    hat?: 'cap' | 'beret' | 'none';
    beard?: boolean;
  }
> = {
  acemi_can: {
    bg: '#16281c',
    skin: '#f2c9a8',
    hair: '#3f2a1d',
    outfit: '#22c55e',
    accent: '#bbf7d0',
    hat: 'cap',
  },
  okul_elif: {
    bg: '#0c2330',
    skin: '#f6d2b8',
    hair: '#271a14',
    outfit: '#0ea5e9',
    accent: '#e0f2fe',
    glasses: true,
    hat: 'none',
  },
  kafe_mert: {
    bg: '#2c1d10',
    skin: '#e5b892',
    hair: '#1f1713',
    outfit: '#d97706',
    accent: '#fef3c7',
    hat: 'none',
  },
  ustad_demir: {
    bg: '#1a202e',
    skin: '#e7be9a',
    hair: '#64748b',
    outfit: '#334155',
    accent: '#cbd5e1',
    glasses: true,
    beard: true,
    hat: 'none',
  },
  stratejist_selin: {
    bg: '#221735',
    skin: '#f3d0b6',
    hair: '#451a03',
    outfit: '#7e22ce',
    accent: '#f3e8ff',
    hat: 'none',
  },
  im_kerem: {
    bg: '#0e2824',
    skin: '#e8bc96',
    hair: '#0f172a',
    outfit: '#0f766e',
    accent: '#ccfbf1',
    glasses: true,
    hat: 'none',
  },
  gm_viktor: {
    bg: '#2c1518',
    skin: '#f0ccb0',
    hair: '#cbd5e1',
    outfit: '#1e293b',
    accent: '#f87171',
    beard: true,
    hat: 'beret',
  },
  sampiyon_arya: {
    bg: '#2b2009',
    skin: '#f4d3b8',
    hair: '#1e1b4b',
    outfit: '#b45309',
    accent: '#fde047',
    hat: 'none',
  },
};

export function NormalBotAvatar({
  variant,
  size = 'sm',
}: {
  variant: NormalBotId;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}) {
  const pal = NORMAL_BOT_PALETTES[variant] || NORMAL_BOT_PALETTES.ustad_demir;
  const sizeClass =
    size === 'xs'
      ? 'w-7 h-7'
      : size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-14 h-14'
      : 'w-full h-full';

  return (
    <div
      className={`relative select-none rounded-xl overflow-hidden border border-white/25 ${sizeClass}`}
      style={{ backgroundColor: pal.bg }}
      data-normal-bot-id={variant}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
        <rect width="100" height="100" fill={pal.bg} />
        {/* Chessboard Corner Motif */}
        <rect x="6" y="6" width="10" height="10" fill="#ffffff" opacity="0.1" />
        <rect x="16" y="6" width="10" height="10" fill="#000000" opacity="0.2" />
        <rect x="6" y="16" width="10" height="10" fill="#000000" opacity="0.2" />
        {/* Jacket / Sweater */}
        <path
          d="M16 98 L24 68 Q38 60 50 62 Q62 60 76 68 L84 98 Z"
          fill={pal.outfit}
          stroke="#09090b"
          strokeWidth="2.2"
        />
        <polygon points="43,62 50,80 57,62" fill={pal.accent} />
        {/* Neck & Face */}
        <rect x="44" y="54" width="12" height="11" fill={pal.skin} />
        <path
          d="M34 33 Q50 25 66 33 L64 54 Q50 64 36 54 Z"
          fill={pal.skin}
          stroke="#09090b"
          strokeWidth="2.2"
        />
        {/* Hair */}
        <path
          d="M32 39 Q32 18 50 18 Q68 18 68 39 Q60 28 50 30 Q40 28 32 39 Z"
          fill={pal.hair}
          stroke="#09090b"
          strokeWidth="1.8"
        />
        {pal.hat === 'cap' && (
          <path d="M31 32 Q50 16 70 30 L78 34 L31 34 Z" fill={pal.outfit} stroke="#09090b" strokeWidth="1.8" />
        )}
        {pal.hat === 'beret' && (
          <ellipse cx="48" cy="22" rx="22" ry="8" fill="#7f1d1d" stroke="#09090b" strokeWidth="1.8" />
        )}
        {/* Eyes */}
        <circle cx="43" cy="43" r="2.2" fill="#09090b" />
        <circle cx="57" cy="43" r="2.2" fill="#09090b" />
        {/* Glasses */}
        {pal.glasses && (
          <g fill="none" stroke="#cbd5e1" strokeWidth="1.8">
            <rect x="37" y="39" width="11" height="8" rx="2" />
            <rect x="52" y="39" width="11" height="8" rx="2" />
            <line x1="48" y1="43" x2="52" y2="43" />
          </g>
        )}
        {/* Beard / Smile */}
        {pal.beard ? (
          <path d="M37 51 Q50 63 63 51 L60 58 Q50 65 40 58 Z" fill={pal.hair} />
        ) : (
          <path d="M44 53 Q50 57 56 53" fill="none" stroke="#09090b" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

