import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStudy } from '../context/StudyContext';
import { simulations } from '../data/simulations';
import StarField from '../components/StarField';

// ─── Shared warm bedroom background ──────────────────────────────────────────
// Consistent across all 5 simulations — only the companion changes

function BedroomBg() {
  return (
    <>
      <defs>
        {/* Warm lamp glow from top-right */}
        <radialGradient id="bgLamp" cx="88%" cy="34%" r="58%">
          <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0.48" />
          <stop offset="28%"  stopColor="#d97706" stopOpacity="0.22" />
          <stop offset="60%"  stopColor="#92400e" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bgCeil" cx="85%" cy="0%" r="55%">
          <stop offset="0%"   stopColor="#fbbf24" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
        </radialGradient>
        {/* Warm terracotta-night wall */}
        <linearGradient id="bgWall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#1c1008" />
          <stop offset="100%" stopColor="#281808" />
        </linearGradient>
        {/* Night sky */}
        <linearGradient id="bgSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#010208" />
          <stop offset="100%" stopColor="#030412" />
        </linearGradient>
        {/* Lamp shade glow */}
        <radialGradient id="bgShade" cx="50%" cy="65%" r="52%">
          <stop offset="0%"   stopColor="#fde68a" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.12" />
        </radialGradient>
        {/* Headboard — warm honey wood */}
        <linearGradient id="bgHBoard" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#a06838" />
          <stop offset="100%" stopColor="#7a4c22" />
        </linearGradient>
        {/* Duvet — warm cream/sand */}
        <linearGradient id="bgDuvet" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#ddd0b8" />
          <stop offset="100%" stopColor="#c8bca0" />
        </linearGradient>
        {/* Nightstand honey wood */}
        <linearGradient id="bgNS" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#b07838" />
          <stop offset="100%" stopColor="#885820" />
        </linearGradient>
        {/* Curtains — warm linen/terracotta */}
        <linearGradient id="bgCurtain" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#2e1e10" />
          <stop offset="100%" stopColor="#3a2818" />
        </linearGradient>
      </defs>

      {/* ── Wall ── */}
      <rect x="0" y="0" width="400" height="280" fill="url(#bgWall)" />
      <rect x="0" y="0" width="400" height="280" fill="url(#bgLamp)" />
      <rect x="0" y="0" width="400" height="110" fill="url(#bgCeil)" />

      {/* ── Window (top-left) ── */}
      <rect x="8"  y="8"  width="110" height="98" rx="3" fill="#06060a" />
      <rect x="13" y="13" width="100" height="88" rx="2" fill="url(#bgSky)" stroke="#281e10" strokeWidth="2.5" />
      {/* Moon */}
      <circle cx="98"  cy="48" r="17" fill="#fffbe8" fillOpacity="0.93" />
      <circle cx="109" cy="41" r="13" fill="#02020a" />
      <circle cx="98"  cy="48" r="26" fill="#fef3c7" fillOpacity="0.06" />
      {/* Stars */}
      <circle cx="22"  cy="22" r="1.3" fill="white" fillOpacity="0.92" />
      <circle cx="36"  cy="38" r="0.9" fill="white" fillOpacity="0.76" />
      <circle cx="54"  cy="18" r="1.5" fill="white" fillOpacity="0.88" />
      <circle cx="18"  cy="70" r="0.9" fill="white" fillOpacity="0.70" />
      <circle cx="64"  cy="60" r="1.1" fill="white" fillOpacity="0.64" />
      <circle cx="44"  cy="84" r="0.9" fill="white" fillOpacity="0.66" />
      <circle cx="30"  cy="52" r="0.8" fill="white" fillOpacity="0.55" />
      <circle cx="72"  cy="34" r="1.0" fill="white" fillOpacity="0.72" />
      {/* Window cross bars */}
      <line x1="63" y1="13" x2="63" y2="101" stroke="#281e10" strokeWidth="2.5" />
      <line x1="13" y1="57" x2="113" y2="57" stroke="#281e10" strokeWidth="2.5" />
      {/* Windowsill */}
      <path d="M 6,103 L 122,103 L 126,110 L 2,110 Z" fill="#6a4820" />
      <rect x="6" y="103" width="116" height="5" rx="1" fill="#8a6030" />
      {/* Curtains — warm linen, draping */}
      <path d="M 8,8 C 13,36 7,62 12,84 C 14,94 10,105 9,110 L 22,110 C 23,98 27,82 23,62 C 19,40 26,14 20,8 Z"
        fill="url(#bgCurtain)" />
      <path d="M 120,8 C 115,36 121,62 116,84 C 114,94 118,105 119,110 L 106,110 C 105,98 101,82 105,62 C 109,40 102,14 108,8 Z"
        fill="url(#bgCurtain)" />
      {/* Curtain rod */}
      <rect x="4" y="5" width="124" height="5" rx="2.5" fill="#7a5428" />
      <circle cx="4"  cy="7.5" r="4.5" fill="#9a6c38" />
      <circle cx="128" cy="7.5" r="4.5" fill="#9a6c38" />

      {/* ── Gallery wall picture frames ── */}
      {/* Frame A — portrait */}
      <rect x="138" y="10" width="32" height="42" rx="2" fill="#6a4420" stroke="#8a6030" strokeWidth="1.5" />
      <rect x="141" y="13" width="26" height="36" rx="1" fill="#120c06" />
      <rect x="143" y="15" width="22" height="32" rx="1" fill="#1e140a" fillOpacity="0.7" />
      {/* Frame B — landscape */}
      <rect x="180" y="14" width="48" height="34" rx="2" fill="#5a3818" stroke="#7a5428" strokeWidth="1.5" />
      <rect x="183" y="17" width="42" height="28" rx="1" fill="#0e0906" />
      <rect x="185" y="19" width="38" height="24" rx="1" fill="#1a1008" fillOpacity="0.7" />
      {/* Frame C — small square */}
      <rect x="238" y="8"  width="26" height="26" rx="2" fill="#7a5428" stroke="#9a7038" strokeWidth="1.2" />
      <rect x="241" y="11" width="20" height="20" rx="1" fill="#100a05" />
      {/* Frame D — portrait narrow */}
      <rect x="274" y="12" width="22" height="36" rx="2" fill="#5a3818" stroke="#7a5028" strokeWidth="1.2" />
      <rect x="277" y="15" width="16" height="30" rx="1" fill="#0c0806" />

      {/* ── Headboard — warm honey wood with panels ── */}
      <path d="M 24,112 C 24,104 30,100 42,100 L 308,100 C 320,100 326,104 326,112 L 326,140 L 24,140 Z"
        fill="url(#bgHBoard)" />
      {/* Panel inset */}
      <path d="M 32,109 C 32,105 36,103 42,103 L 306,103 C 312,103 316,105 316,109 L 316,138 L 32,138 Z"
        fill="#8a5420" />
      {/* Panel dividers */}
      {[110, 185, 256].map((x, i) => (
        <rect key={i} x={x} y="104" width="2" height="34" rx="1" fill="#6a3e14" fillOpacity="0.6" />
      ))}
      {/* Top highlight */}
      <path d="M 44,100 C 140,96 240,96 304,100"
        fill="none" stroke="#c08040" strokeWidth="2.5" strokeOpacity="0.6" />
      {/* Bottom shadow line */}
      <rect x="24" y="136" width="302" height="5" rx="0" fill="#3a2010" fillOpacity="0.6" />

      {/* ── Bed frame sides ── */}
      <rect x="22"  y="136" width="16" height="144" rx="3" fill="#7a4c20" />
      <rect x="308" y="136" width="16" height="144" rx="3" fill="#7a4c20" />

      {/* ── Mattress ── */}
      <rect x="32" y="140" width="280" height="140" rx="4" fill="#2e1e0e" />

      {/* ── Sheets — warm cream ── */}
      <rect x="38" y="144" width="268" height="132" rx="3" fill="#ece0cc" />

      {/* ── Pillows — stacked, creamy ── */}
      {/* Left pillow */}
      <path d="M 50,150 C 46,150 42,154 42,159 L 42,194 C 42,199 46,202 50,202 L 148,202 C 152,202 156,199 156,194 L 156,159 C 156,154 152,150 148,150 Z"
        fill="#e4d8c4" />
      <path d="M 52,153 C 49,153 46,156 46,160 L 46,192 C 46,197 49,200 52,200 L 146,200 C 149,200 152,197 152,192 L 152,160 C 152,156 149,153 146,153 Z"
        fill="#f2e8d8" />
      <ellipse cx="99" cy="164" rx="38" ry="12" fill="white" fillOpacity="0.2" />
      <path d="M 50,177 Q 100,173 154,177" fill="none" stroke="#d0c4b0" strokeWidth="0.9" strokeOpacity="0.5" />
      {/* Right pillow */}
      <path d="M 164,152 C 160,152 157,155 157,160 L 157,198 C 157,202 160,205 164,205 L 268,205 C 272,205 275,202 275,198 L 275,160 C 275,155 272,152 268,152 Z"
        fill="#ece0cc" />
      <path d="M 166,155 C 163,155 160,158 160,162 L 160,196 C 160,200 163,203 166,203 L 266,203 C 269,203 272,200 272,196 L 272,162 C 272,158 269,155 266,155 Z"
        fill="#f8f0e4" />
      <ellipse cx="216" cy="166" rx="34" ry="11" fill="white" fillOpacity="0.18" />

      {/* ── Duvet — warm sand/cream ── */}
      <path d="M 38,202 L 38,276 C 38,276 44,280 52,280 L 310,280 C 318,280 322,276 322,276 L 322,202 Z"
        fill="url(#bgDuvet)" />
      {/* Duvet turned-down fold */}
      <path d="M 38,202 C 120,195 240,195 322,202 L 322,218 C 240,211 120,211 38,218 Z"
        fill="#ccc0a8" />
      <path d="M 42,202 C 125,196 236,196 318,202"
        fill="none" stroke="#ddd0bc" strokeWidth="1.5" strokeOpacity="0.7" />
      {/* Duvet quilting lines */}
      {[90, 150, 210, 270].map((x, i) => (
        <path key={i} d={`M ${x} 218 C ${x+5} 238 ${x-4} 258 ${x+3} 275`}
          fill="none" stroke="#b0a490" strokeWidth="0.7" strokeOpacity="0.4" />
      ))}
      <path d="M 40,248 C 124,242 236,242 320,248"
        fill="none" stroke="#b8ac98" strokeWidth="0.8" strokeOpacity="0.35" />
      {/* Cozy throw in corner */}
      <path d="M 38,238 C 58,232 88,235 104,244 C 112,249 108,268 94,273 L 38,273 Z"
        fill="#a89070" fillOpacity="0.55" />
      <path d="M 42,240 C 60,236 84,238 100,246" fill="none" stroke="#c0a880" strokeWidth="0.9" strokeOpacity="0.4" />
      <path d="M 40,252 C 60,248 86,250 102,257" fill="none" stroke="#c0a880" strokeWidth="0.9" strokeOpacity="0.35" />

      {/* ── Small potted plant (bottom-left) ── */}
      <path d="M 26,258 C 20,250 13,241 18,234 C 21,229 28,230 30,236 C 30,229 38,227 41,233 C 44,239 39,249 33,256 Z"
        fill="#2e6430" fillOpacity="0.85" />
      <path d="M 28,255 C 16,246 14,232 20,227 C 15,232 16,246 24,252 Z"
        fill="#1e4c20" fillOpacity="0.6" />
      <path d="M 30,236 C 34,228 42,226 45,232" fill="none" stroke="#3a7838" strokeWidth="0.8" strokeOpacity="0.4" />
      <rect x="26" y="258" width="14" height="12" rx="3" fill="#7a4c28" />
      <rect x="27" y="258" width="12" height="4" rx="1" fill="#9a6838" />

      {/* ── Nightstand — honey wood ── */}
      <path d="M 320,140 C 320,136 324,133 330,133 L 394,133 C 398,133 400,136 400,140 L 400,280 L 320,280 Z"
        fill="url(#bgNS)" />
      <path d="M 316,131 C 316,128 320,126 326,126 L 396,126 C 400,126 400,128 400,131 L 400,142 L 316,142 Z"
        fill="#c08840" />
      {/* NS top highlight */}
      <path d="M 318,128 C 340,126 376,126 396,128"
        fill="none" stroke="#d09850" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* NS drawer */}
      <rect x="326" y="188" width="62" height="28" rx="3" fill="#7a5020" stroke="#9a6830" strokeWidth="0.8" />
      <path d="M 348,202 C 348,199 353,197 358,197 C 363,197 368,199 368,202"
        fill="none" stroke="#c07838" strokeWidth="1.8" strokeLinecap="round" />
      {/* NS left shadow edge */}
      <line x1="320" y1="140" x2="320" y2="280" stroke="#6a4018" strokeWidth="2" strokeOpacity="0.5" />

      {/* ── Lamp — organic dome shade ── */}
      {/* Base */}
      <path d="M 346,130 C 340,126 336,119 338,112 C 340,105 347,103 354,103 C 361,103 368,105 370,112 C 372,119 368,126 362,130 Z"
        fill="#8a5c28" />
      <ellipse cx="354" cy="131" rx="13" ry="4" fill="#6a4418" />
      {/* Stem */}
      <path d="M 352,103 C 351,94 351,82 352,72 L 356,72 C 357,82 357,94 356,103 Z"
        fill="#7a5020" />
      {/* Shade */}
      <path d="M 334,72 C 328,65 326,52 330,43 C 334,34 343,30 354,30 C 365,30 374,34 378,43 C 382,52 380,65 374,72 Z"
        fill="#d09030" fillOpacity="0.26" />
      <path d="M 337,72 C 332,66 331,54 334,46 C 337,38 344,34 354,34 C 364,34 371,38 374,46 C 377,54 376,66 371,72 Z"
        fill="url(#bgShade)" fillOpacity="0.70" />
      <path d="M 334,72 C 328,65 326,52 330,43 C 334,34 343,30 354,30 C 365,30 374,34 378,43 C 382,52 380,65 374,72 Z"
        fill="none" stroke="#e8b84a" strokeWidth="1.2" strokeOpacity="0.5" />
      <ellipse cx="354" cy="54" rx="8" ry="7" fill="#fde68a" fillOpacity="0.72" />
      <path d="M 334,72 Q 354,77 374,72" fill="none" stroke="#d4a030" strokeWidth="1.3" strokeOpacity="0.38" />

      {/* ── Clock ── */}
      <rect x="328" y="158" width="26" height="20" rx="3" fill="#0c0907" stroke="#2e1e08" strokeWidth="0.8" />
      <text x="341" y="172" textAnchor="middle" fill="#ff5050" fontSize="7.5" fontFamily="monospace" fontWeight="bold">1:07</text>

      {/* ── Floor ── */}
      <rect x="0" y="274" width="400" height="6" fill="#0c0806" />
      {/* Warm rug suggestion */}
      <ellipse cx="180" cy="278" rx="162" ry="8" fill="#7a4c24" fillOpacity="0.28" />
      <ellipse cx="180" cy="278" rx="120" ry="5" fill="#7a4c24" fillOpacity="0.15" />
    </>
  );
}

// ─── Companion Visuals ────────────────────────────────────────────────────────

function VoiceVisual({ accentColor }) {
  return (
    <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <BedroomBg />
      {/* Sound waves emanating from center of room */}
      {[28, 48, 68, 90, 112].map((r, i) => (
        <motion.circle key={i} cx="174" cy="158" r={r}
          stroke={accentColor} strokeWidth="1.2" fill="none"
          animate={{ opacity: [0, 0.28, 0] }}
          transition={{ duration: 3.4, delay: i * 0.68, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <motion.circle cx="174" cy="158" r="13" fill={accentColor} fillOpacity="0.15"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="174" cy="158" r="5" fill={accentColor} fillOpacity="0.7" />
      {/* Small sound icon lines */}
      <motion.path d="M 168,154 Q 165,158 168,162" fill="none" stroke={accentColor} strokeWidth="1.5" strokeOpacity="0.4"
        animate={{ strokeOpacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path d="M 180,154 Q 183,158 180,162" fill="none" stroke={accentColor} strokeWidth="1.5" strokeOpacity="0.4"
        animate={{ strokeOpacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

// Cartoon cat — round, kawaii, fluffy with soft fur shading
function LunaVisual({ accentColor }) {
  // Fur colour palette
  const fur = '#f0dff8';
  const furShadow = '#d8c0ec';
  const furDark = '#c4a8de';
  const inner = '#fef0ff';

  return (
    <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <BedroomBg />
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>

        {/* ── Tail ── drawn first (behind body) */}
        <path d="M 380,152 C 400,144 408,128 398,116 C 392,108 383,112 385,120 C 387,127 380,133 374,131"
          fill="none" stroke={furShadow} strokeWidth="10" strokeLinecap="round" />
        <path d="M 380,152 C 400,144 408,128 398,116 C 392,108 383,112 385,120 C 387,127 380,133 374,131"
          fill="none" stroke={fur} strokeWidth="7" strokeLinecap="round" />

        {/* ── Body ── round, slightly pear-shaped */}
        <ellipse cx="358" cy="136" rx="26" ry="28" fill={furShadow} />
        <ellipse cx="358" cy="136" rx="24" ry="26" fill={fur} />
        {/* Fluffy chest / belly patch */}
        <ellipse cx="358" cy="140" rx="14" ry="18" fill={inner} fillOpacity="0.85" />
        {/* Body fur shading lines — subtle */}
        <path d="M 340,126 C 338,130 338,138 340,144" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />
        <path d="M 376,126 C 378,130 378,138 376,144" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />

        {/* ── Hind legs / haunches ── */}
        <ellipse cx="342" cy="158" rx="13" ry="9" fill={furShadow} />
        <ellipse cx="342" cy="158" rx="11" ry="7.5" fill={fur} />
        <ellipse cx="374" cy="158" rx="13" ry="9" fill={furShadow} />
        <ellipse cx="374" cy="158" rx="11" ry="7.5" fill={fur} />
        {/* Paw toes left */}
        <ellipse cx="336" cy="163" rx="4.5" ry="3" fill={furShadow} />
        <ellipse cx="342" cy="164" rx="4.5" ry="3" fill={furShadow} />
        <ellipse cx="348" cy="163" rx="4.5" ry="3" fill={furShadow} />
        {/* Paw toes right */}
        <ellipse cx="368" cy="163" rx="4.5" ry="3" fill={furShadow} />
        <ellipse cx="374" cy="164" rx="4.5" ry="3" fill={furShadow} />
        <ellipse cx="380" cy="163" rx="4.5" ry="3" fill={furShadow} />

        {/* ── Ears ── */}
        {/* Ear left outer */}
        <path d="M 333,86 C 328,70 332,57 341,61 C 348,65 350,80 346,88 Z" fill={furShadow} />
        <path d="M 334,85 C 330,71 333,60 340,64 C 346,67 347,79 344,86 Z" fill={fur} />
        {/* Ear left inner */}
        <path d="M 336,83 C 333,73 335,64 339,67 C 343,69 343,78 341,83 Z"
          fill={accentColor} fillOpacity="0.5" />
        {/* Ear right outer */}
        <path d="M 383,86 C 388,70 384,57 375,61 C 368,65 366,80 370,88 Z" fill={furShadow} />
        <path d="M 382,85 C 386,71 383,60 376,64 C 370,67 369,79 372,86 Z" fill={fur} />
        {/* Ear right inner */}
        <path d="M 380,83 C 383,73 381,64 377,67 C 373,69 373,78 375,83 Z"
          fill={accentColor} fillOpacity="0.5" />

        {/* ── Head ── large circle, fluffy */}
        <circle cx="358" cy="96" r="31" fill={furShadow} />
        <circle cx="358" cy="96" r="29" fill={fur} />
        {/* Forehead fur tuft */}
        <path d="M 352,68 C 354,64 358,63 362,64 C 360,68 358,70 356,70 Z" fill={furShadow} />

        {/* ── Eyes — large, shiny, expressive ── */}
        {/* Left eye white */}
        <ellipse cx="346" cy="94" rx="12" ry="12" fill="white" />
        {/* Left iris */}
        <motion.ellipse cx="346" cy="95" rx="9" ry="9" fill={accentColor}
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Left pupil */}
        <motion.ellipse cx="346" cy="95" rx="5" ry="5" fill="#1a0a18"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Left eye shine large */}
        <circle cx="342" cy="91" r="3" fill="white" fillOpacity="0.9" />
        {/* Left eye shine small */}
        <circle cx="349" cy="99" r="1.5" fill="white" fillOpacity="0.55" />
        {/* Left upper lid crease */}
        <path d="M 335,89 Q 346,85 357,89" fill="none" stroke={furDark} strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />

        {/* Right eye white */}
        <ellipse cx="370" cy="94" rx="12" ry="12" fill="white" />
        {/* Right iris */}
        <motion.ellipse cx="370" cy="95" rx="9" ry="9" fill={accentColor}
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Right pupil */}
        <motion.ellipse cx="370" cy="95" rx="5" ry="5" fill="#1a0a18"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Right eye shine large */}
        <circle cx="366" cy="91" r="3" fill="white" fillOpacity="0.9" />
        {/* Right eye shine small */}
        <circle cx="373" cy="99" r="1.5" fill="white" fillOpacity="0.55" />
        {/* Right upper lid */}
        <path d="M 359,89 Q 370,85 381,89" fill="none" stroke={furDark} strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />

        {/* ── Blush ── soft circles under eyes */}
        <ellipse cx="336" cy="106" rx="10" ry="6" fill="#ffb3c6" fillOpacity="0.4" />
        <ellipse cx="380" cy="106" rx="10" ry="6" fill="#ffb3c6" fillOpacity="0.4" />

        {/* ── Nose — small heart shape ── */}
        <path d="M 354,108 C 354,106 357,105 358,107 C 359,105 362,106 362,108 C 362,111 358,114 358,114 C 358,114 354,111 354,108 Z"
          fill="#e88aaa" />

        {/* ── Mouth ── */}
        <path d="M 358,114 Q 353,119 350,117" fill="none" stroke="#d07090" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M 358,114 Q 363,119 366,117" fill="none" stroke="#d07090" strokeWidth="1.4" strokeLinecap="round" />

        {/* ── Whiskers ── */}
        <line x1="330" y1="107" x2="347" y2="110" stroke="#b090c8" strokeWidth="0.9" strokeOpacity="0.6" />
        <line x1="328" y1="112" x2="347" y2="113" stroke="#b090c8" strokeWidth="0.9" strokeOpacity="0.5" />
        <line x1="330" y1="116" x2="347" y2="115" stroke="#b090c8" strokeWidth="0.8" strokeOpacity="0.4" />
        <line x1="386" y1="107" x2="369" y2="110" stroke="#b090c8" strokeWidth="0.9" strokeOpacity="0.6" />
        <line x1="388" y1="112" x2="369" y2="113" stroke="#b090c8" strokeWidth="0.9" strokeOpacity="0.5" />
        <line x1="386" y1="116" x2="369" y2="115" stroke="#b090c8" strokeWidth="0.8" strokeOpacity="0.4" />

        {/* ── Chest glow indicator (robot) ── */}
        <motion.circle cx="358" cy="128" r="5.5" fill={accentColor} fillOpacity="0.55"
          animate={{ fillOpacity: [0.25, 0.8, 0.25], r: [5.5, 7, 5.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="358" cy="128" r="3" fill="white" fillOpacity="0.2" />

      </motion.g>

      {/* Soft glow on nightstand surface */}
      <motion.ellipse cx="358" cy="166" rx="34" ry="7" fill={accentColor} fillOpacity="0.09"
        animate={{ fillOpacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

// Flower robot — looks like a real flower, no face
function BloomVisual({ accentColor }) {
  return (
    <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <BedroomBg />

      {/* Gentle outer glow pulse */}
      <motion.ellipse cx="354" cy="105" rx="38" ry="38"
        fill={accentColor} fillOpacity="0.05"
        animate={{ rx: [38, 52, 38], ry: [38, 52, 38], fillOpacity: [0.04, 0.09, 0.04] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Pot — ceramic rounded shape */}
      <path d="M 338,162 C 334,158 332,151 336,147 L 372,147 C 376,151 374,158 370,162 C 364,168 344,168 338,162 Z"
        fill="#7a5038" />
      {/* Pot rim */}
      <path d="M 333,148 C 337,143 344,141 354,141 C 364,141 371,143 375,148 Z"
        fill="#8a6042" />
      {/* Pot highlight */}
      <path d="M 336,151 C 340,148 346,147 354,147" fill="none" stroke="#9a7050" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Pot shading */}
      <path d="M 368,149 C 373,153 374,160 370,163" fill="none" stroke="#5a3820" strokeWidth="1.5" strokeOpacity="0.4" />
      {/* Soil */}
      <ellipse cx="354" cy="144" rx="19" ry="5.5" fill="#2e1a08" />
      <ellipse cx="350" cy="143" rx="7" ry="2.5" fill="#3a2410" fillOpacity="0.6" />

      {/* Stem — slightly curved, natural */}
      <path d="M 351,143 C 350,133 349,120 351,111 C 352,107 356,107 357,111 C 359,120 358,133 357,143 Z"
        fill="#246030" />
      {/* Stem highlight */}
      <path d="M 353,142 C 352,130 352,118 353,110" fill="none" stroke="#2e7838" strokeWidth="0.8" strokeOpacity="0.5" />

      {/* Leaf left — natural curved shape */}
      <path d="M 351,128 C 345,122 336,122 333,128 C 331,133 336,137 343,135 C 348,133 351,131 351,128 Z"
        fill="#2a6832" />
      <path d="M 351,128 C 346,127 339,127 335,129" fill="none" stroke="#3a8040" strokeWidth="0.8" strokeOpacity="0.5" />
      {/* Leaf right */}
      <path d="M 357,122 C 363,116 372,116 375,122 C 377,127 372,131 365,129 C 360,127 357,125 357,122 Z"
        fill="#2a6832" />
      <path d="M 357,122 C 362,121 369,121 373,123" fill="none" stroke="#3a8040" strokeWidth="0.8" strokeOpacity="0.5" />

      {/* ── Flower head — daisy / gerbera style ── */}
      {/* Petals layer 1 (back petals, slightly darker) */}
      {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = 354 + Math.cos(rad) * 20;
        const py = 103 + Math.sin(rad) * 20;
        return (
          <motion.path key={`b${i}`}
            d={`M 354,103 C ${354 + Math.cos((angle - 18) * Math.PI / 180) * 10},${103 + Math.sin((angle - 18) * Math.PI / 180) * 10} ${px - Math.cos(rad) * 2},${py - Math.sin(rad) * 2} ${px},${py} C ${px + Math.cos(rad) * 2},${py + Math.sin(rad) * 2} ${354 + Math.cos((angle + 18) * Math.PI / 180) * 10},${103 + Math.sin((angle + 18) * Math.PI / 180) * 10} 354,103 Z`}
            fill={accentColor} fillOpacity="0.45"
            animate={{ fillOpacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3.5, delay: i * 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}
      {/* Petals layer 2 (front petals, brighter, offset 22.5°) */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = 354 + Math.cos(rad) * 22;
        const py = 103 + Math.sin(rad) * 22;
        return (
          <motion.path key={`f${i}`}
            d={`M 354,103 C ${354 + Math.cos((angle - 16) * Math.PI / 180) * 11},${103 + Math.sin((angle - 16) * Math.PI / 180) * 11} ${px - Math.cos(rad) * 3},${py - Math.sin(rad) * 3} ${px},${py} C ${px + Math.cos(rad) * 3},${py + Math.sin(rad) * 3} ${354 + Math.cos((angle + 16) * Math.PI / 180) * 11},${103 + Math.sin((angle + 16) * Math.PI / 180) * 11} 354,103 Z`}
            fill={accentColor} fillOpacity="0.78"
            animate={{ fillOpacity: [0.55, 0.92, 0.55] }}
            transition={{ duration: 3.5, delay: i * 0.18 + 0.09, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}

      {/* Flower centre disc — pollen texture, no face */}
      <circle cx="354" cy="103" r="13" fill="#8B6914" />
      <circle cx="354" cy="103" r="11" fill="#a07820" />
      {/* Pollen dots */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a, i) => {
        const r2 = (a * Math.PI) / 180;
        return <circle key={i} cx={354 + Math.cos(r2) * 7} cy={103 + Math.sin(r2) * 7} r="1.2" fill="#c89830" fillOpacity="0.8" />;
      })}
      {/* Inner disc highlight */}
      <circle cx="350" cy="99" r="4" fill="#c89830" fillOpacity="0.3" />
      <circle cx="354" cy="103" r="4" fill="#6e5010" fillOpacity="0.5" />

      {/* Small speaker/mic dot on stem — subtle robot indicator */}
      <circle cx="354" cy="134" r="3.5" fill="#1e3a28" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.5" />
      <motion.circle cx="354" cy="134" r="3.5"
        fill={accentColor} fillOpacity="0.0"
        animate={{ fillOpacity: [0, 0.3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Surface glow on nightstand */}
      <motion.ellipse cx="354" cy="168" rx="28" ry="6" fill={accentColor} fillOpacity="0.08"
        animate={{ fillOpacity: [0.04, 0.13, 0.04] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

// Smart lamp — uses shared bedroom, lamp is the star with extra amber glow
function PebbleVisual({ accentColor }) {
  return (
    <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Extra-bright shade glow for the smart lamp */}
        <radialGradient id="pvShade" cx="50%" cy="65%" r="55%">
          <stop offset="0%"   stopColor="#fde68a" stopOpacity="0.98" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.25" />
        </radialGradient>
        {/* Strong amber room wash for this scene */}
        <radialGradient id="pvRoomGlow" cx="88%" cy="34%" r="60%">
          <stop offset="0%"   stopColor={accentColor} stopOpacity="0.40" />
          <stop offset="40%"  stopColor={accentColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shared bedroom background */}
      <BedroomBg />

      {/* Extra amber lamp wash — stronger than default */}
      <motion.rect x="0" y="0" width="400" height="280"
        fill="url(#pvRoomGlow)"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Wide wall glow from the smart lamp */}
      <motion.ellipse cx="358" cy="95" rx="110" ry="95"
        fill={accentColor} fillOpacity="0.09"
        animate={{ rx: [110, 140, 110], ry: [95, 120, 95], fillOpacity: [0.07, 0.14, 0.07] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── SMART LAMP — the star of this scene ── */}
      {/* Override: remove the regular lamp and draw the smart lamp bigger/brighter */}
      {/* (sits on the same nightstand position, replaces the normal lamp) */}

      {/* Lamp base — wide rounded organic pebble */}
      <path d="M 336,130 C 328,125 324,116 327,108 C 330,100 338,96 354,96 C 370,96 378,100 381,108 C 384,116 380,125 372,130 C 364,135 344,135 336,130 Z"
        fill="#9a6028" />
      <ellipse cx="354" cy="131" rx="20" ry="5.5" fill="#7a4818" />
      {/* Stem */}
      <path d="M 350,96 C 349,86 349,72 350,62 L 358,62 C 359,72 359,86 358,96 Z"
        fill="#8a5220" />
      {/* Shade — wider, glowing */}
      <motion.path
        d="M 324,62 C 316,54 313,38 318,26 C 323,14 336,8 354,8 C 372,8 385,14 390,26 C 395,38 392,54 384,62 Z"
        fill={accentColor} fillOpacity="0.26"
        animate={{ fillOpacity: [0.18, 0.36, 0.18] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Shade inner glow */}
      <motion.path
        d="M 328,62 C 321,55 319,40 323,29 C 327,18 338,13 354,13 C 370,13 381,18 385,29 C 389,40 387,55 380,62 Z"
        fill="url(#pvShade)" fillOpacity="0.78"
        animate={{ fillOpacity: [0.58, 0.92, 0.58] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Shade outline */}
      <path d="M 324,62 C 316,54 313,38 318,26 C 323,14 336,8 354,8 C 372,8 385,14 390,26 C 395,38 392,54 384,62 Z"
        fill="none" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.6" />
      {/* Bulb — big bright glow */}
      <motion.ellipse cx="354" cy="42" rx="12" ry="11"
        fill="#fde68a" fillOpacity="0.9"
        animate={{ fillOpacity: [0.65, 1.0, 0.65], rx: [12, 14, 12] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.ellipse cx="354" cy="42" rx="22" ry="20"
        fill="#fde68a" fillOpacity="0.18"
        animate={{ fillOpacity: [0.10, 0.26, 0.10], rx: [22, 30, 22] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Shade bottom rim */}
      <path d="M 324,62 Q 354,68 384,62" fill="none" stroke={accentColor} strokeWidth="1.8" strokeOpacity="0.45" />
      {/* Downward light cone */}
      <motion.path d="M 330,62 C 338,96 340,120 338,132 L 370,132 C 368,120 370,96 378,62 Z"
        fill="#fde68a" fillOpacity="0.06"
        animate={{ fillOpacity: [0.04, 0.11, 0.04] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

// Humanoid robot — white, round-headed, no legs, like a cute tabletop companion
function HumanoidVisual({ accentColor }) {
  // White robot color palette
  const w0 = '#f4f7fb';   // main surface
  const w1 = '#dde8f2';   // mid shadow
  const w2 = '#c8d8e8';   // deep shadow
  const wh = '#fafcff';   // highlight
  const jt = '#b0c4d6';   // joint/seam color

  return (
    <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <BedroomBg />

      {/* Soft ambient glow around robot */}
      <motion.ellipse cx="357" cy="110" rx="48" ry="72"
        fill={accentColor} fillOpacity="0.04"
        animate={{ fillOpacity: [0.03, 0.09, 0.03], rx: [48, 56, 48] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>

        {/* ── Left arm — round sausage-like, no hands below body ── */}
        {/* Left shoulder joint */}
        <ellipse cx="328" cy="128" rx="10" ry="10" fill={w1} />
        <ellipse cx="328" cy="128" rx="7" ry="7" fill={w0} />
        <path d="M 328,128 C 320,132 316,140 318,148 C 320,156 326,160 330,158 L 332,148 C 330,145 330,138 332,132 Z"
          fill={w1} />
        <path d="M 328,128 C 322,133 318,141 320,149 C 319,145 320,138 325,132 Z"
          fill={w2} fillOpacity="0.5" />
        {/* Left hand — rounded */}
        <ellipse cx="326" cy="160" rx="9" ry="8" fill={w1} />
        <ellipse cx="326" cy="159" rx="7" ry="6" fill={w0} />

        {/* ── Right arm ── */}
        <ellipse cx="386" cy="128" rx="10" ry="10" fill={w1} />
        <ellipse cx="386" cy="128" rx="7" ry="7" fill={w0} />
        <path d="M 386,128 C 394,132 398,140 396,148 C 394,156 388,160 384,158 L 382,148 C 384,145 384,138 382,132 Z"
          fill={w1} />
        <path d="M 386,128 C 392,133 396,141 394,149 C 395,145 394,138 389,132 Z"
          fill={w2} fillOpacity="0.5" />
        {/* Right hand — rounded */}
        <ellipse cx="388" cy="160" rx="9" ry="8" fill={w1} />
        <ellipse cx="388" cy="159" rx="7" ry="6" fill={w0} />

        {/* ── Torso — compact barrel, NO legs ── */}
        {/* Main torso body */}
        <path d="M 330,122 C 328,118 328,113 330,110 C 332,107 338,105 357,105 C 376,105 382,107 384,110 C 386,113 386,118 384,122 L 382,140 C 380,144 376,146 357,146 C 338,146 334,144 332,140 Z"
          fill={w1} />
        <path d="M 332,122 C 330,118 330,113 332,110 C 334,107 340,105 357,105 C 374,105 380,107 382,110 C 384,113 384,118 382,122 L 380,140 C 378,144 374,146 357,146 C 340,146 336,144 334,140 Z"
          fill={w0} />
        {/* Torso top highlight */}
        <path d="M 336,107 C 342,105 350,104 357,104 C 364,104 372,105 378,107"
          fill="none" stroke={wh} strokeWidth="1.8" strokeOpacity="0.7" strokeLinecap="round" />
        {/* Torso side shadow */}
        <path d="M 332,112 C 330,120 330,132 332,140" fill="none" stroke={w2} strokeWidth="2" strokeOpacity="0.4" />
        <path d="M 382,112 C 384,120 384,132 382,140" fill="none" stroke={w2} strokeWidth="2" strokeOpacity="0.4" />

        {/* Chest emblem panel */}
        <path d="M 346,116 C 344,115 344,125 346,127 L 368,127 C 370,125 370,115 368,116 Z"
          fill={w2} fillOpacity="0.5" />
        {/* Chest indicator glow */}
        <motion.circle cx="357" cy="121" r="6"
          fill={accentColor} fillOpacity="0.7"
          animate={{ fillOpacity: [0.4, 0.95, 0.4], r: [6, 7.5, 6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="357" cy="121" r="3.5" fill="white" fillOpacity="0.22" />
        {/* Small logo circle on chest */}
        <circle cx="357" cy="136" r="5" fill={w2} fillOpacity="0.5" />
        <path d="M 354,136 Q 357,133 360,136 Q 357,139 354,136 Z" fill={jt} fillOpacity="0.6" />

        {/* ── Neck joint ── */}
        <rect x="350" y="98" width="14" height="9" rx="4" fill={w1} />
        <rect x="351" y="99" width="12" height="7" rx="3" fill={w0} />
        {/* Neck seam lines */}
        <line x1="353" y1="101" x2="353" y2="105" stroke={jt} strokeWidth="1" strokeOpacity="0.5" />
        <line x1="357" y1="100" x2="357" y2="106" stroke={jt} strokeWidth="0.8" strokeOpacity="0.4" />
        <line x1="361" y1="101" x2="361" y2="105" stroke={jt} strokeWidth="1" strokeOpacity="0.5" />

        {/* ── Head — large round sphere, bigger than body ── */}
        {/* Head shadow/depth */}
        <circle cx="357" cy="72" r="32" fill={w2} />
        {/* Head main surface */}
        <circle cx="357" cy="72" r="30" fill={w0} />
        {/* Head top highlight — sphere sheen */}
        <ellipse cx="348" cy="52" rx="14" ry="9" fill={wh} fillOpacity="0.55" transform="rotate(-15 348 52)" />
        {/* Head side shadow */}
        <path d="M 385,66 C 388,72 388,80 385,86 C 382,82 382,74 383,68 Z" fill={w2} fillOpacity="0.35" />

        {/* ── Eyes — large dark oval, like the reference image ── */}
        {/* Left eye outer (dark socket) */}
        <motion.ellipse cx="343" cy="72" rx="12" ry="14"
          fill="#0a0c0f"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Left eye inner shine */}
        <motion.ellipse cx="343" cy="71" rx="9" ry="11"
          fill="#141820"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="338" cy="65" r="3.5" fill="white" fillOpacity="0.45" />
        <circle cx="344" cy="76" r="1.5" fill="white" fillOpacity="0.2" />

        {/* Right eye outer */}
        <motion.ellipse cx="371" cy="72" rx="12" ry="14"
          fill="#0a0c0f"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Right eye inner */}
        <motion.ellipse cx="371" cy="71" rx="9" ry="11"
          fill="#141820"
          animate={{ scaleY: [1, 0.08, 1] }}
          transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="366" cy="65" r="3.5" fill="white" fillOpacity="0.45" />
        <circle cx="372" cy="76" r="1.5" fill="white" fillOpacity="0.2" />

        {/* Subtle face panel seam — below eyes, above "chin" */}
        <path d="M 340,90 Q 357,94 374,90" fill="none" stroke={jt} strokeWidth="0.8" strokeOpacity="0.3" />

        {/* ── Antenna ── */}
        <line x1="357" y1="42" x2="357" y2="56" stroke={jt} strokeWidth="3" strokeLinecap="round" />
        <motion.circle cx="357" cy="39" r="6"
          fill={accentColor}
          animate={{ fillOpacity: [0.5, 1, 0.5], r: [6, 7.5, 6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="357" cy="39" r="3.5" fill="white" fillOpacity="0.3" />

      </motion.g>

      {/* Drop shadow on nightstand */}
      <motion.ellipse cx="357" cy="148" rx="36" ry="6"
        fill="#000000" fillOpacity="0.18"
        animate={{ rx: [36, 40, 36], fillOpacity: [0.14, 0.22, 0.14] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

function SimulationVisual({ simulation }) {
  switch (simulation.id) {
    case 'voice':    return <VoiceVisual    accentColor={simulation.accentColor} />;
    case 'luna':     return <LunaVisual     accentColor={simulation.accentColor} />;
    case 'bloom':    return <BloomVisual    accentColor={simulation.accentColor} />;
    case 'pebble':   return <PebbleVisual   accentColor={simulation.accentColor} />;
    case 'humanoid': return <HumanoidVisual accentColor={simulation.accentColor} />;
    default:         return null;
  }
}

// ─── Typed Message ────────────────────────────────────────────────────────────

function TypedMessage({ text, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      indexRef.current += 1;
      setDisplayed(text.slice(0, indexRef.current));
      if (indexRef.current >= text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 26);
    return () => clearInterval(interval);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span>{displayed}</span>;
}

// ─── Emoji Rating ─────────────────────────────────────────────────────────────

const COMFORT_EMOJIS = ['😣', '😕', '😐', '🙂', '😌'];
const COMFORT_LABELS = ['Very uncomfortable', 'Uncomfortable', 'Neutral', 'Comfortable', 'Very comfortable'];

function ComfortRating({ value, onChange, accentColor }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 justify-center">
        {COMFORT_EMOJIS.map((emoji, i) => (
          <button
            key={i}
            onClick={() => onChange(i + 1)}
            className="w-14 h-14 rounded-2xl text-2xl flex items-center justify-center transition-all cursor-pointer"
            style={
              value === i + 1
                ? { background: `${accentColor}28`, border: `1px solid ${accentColor}60`, transform: 'scale(1.15)' }
                : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }
            }
          >
            {emoji}
          </button>
        ))}
      </div>
      {value && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center text-sm text-stone-400">
          {COMFORT_LABELS[value - 1]}
        </motion.p>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const MESSAGE_DELAYS = [800, 3200, 6000, 9200];

export default function CategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ratings, setSimulationRating, markVisited } = useStudy();

  const simulation = simulations.find((s) => s.id === id);

  const [stage, setStage] = useState('appearance');
  const [showBeginBtn, setShowBeginBtn] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showReflect, setShowReflect] = useState(false);
  const [typingDone, setTypingDone] = useState(false);

  const existingRating = ratings[id] || {};
  const [localComfort, setLocalComfort] = useState(existingRating.comfort ?? null);
  const [localNote, setLocalNote] = useState(existingRating.note ?? '');

  useEffect(() => {
    if (stage !== 'appearance') return;
    const t = setTimeout(() => setShowBeginBtn(true), 2400);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'demo' || !simulation) return;
    setVisibleMessages(0);
    setShowReflect(false);
    setTypingDone(false);
    const timers = simulation.conversation.map((_, i) =>
      setTimeout(() => setVisibleMessages(i + 1), MESSAGE_DELAYS[i] ?? i * 2800)
    );
    const lastDelay = MESSAGE_DELAYS[simulation.conversation.length - 1] ?? (simulation.conversation.length - 1) * 2800;
    const reflectTimer = setTimeout(() => setShowReflect(true), lastDelay + 3000);
    return () => { timers.forEach(clearTimeout); clearTimeout(reflectTimer); };
  }, [stage]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!simulation) { navigate('/hub'); return null; }

  function handleSaveAndReturn() {
    setSimulationRating(id, 'comfort', localComfort);
    setSimulationRating(id, 'note', localNote);
    markVisited(id);
    navigate('/hub');
  }

  const { accentColor, borderColor, gradient } = simulation;

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: '#070b14' }}>
      <StarField />

      <div className="relative z-10 px-5 pt-5">
        <button onClick={() => navigate('/hub')}
          className="text-sm text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
          ← Back to all simulations
        </button>
      </div>

      <AnimatePresence mode="wait">

        {/* ── Stage 1: Appearance ── */}
        {stage === 'appearance' && (
          <motion.div key="appearance"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col items-center flex-1 px-4 py-6 gap-6 max-w-2xl mx-auto w-full"
          >
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="text-xs uppercase tracking-widest"
              style={{ color: `${accentColor}99` }}>
              Simulation {simulations.findIndex(s => s.id === id) + 1} of {simulations.length}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className={`w-full rounded-2xl border bg-gradient-to-br ${gradient} ${borderColor} overflow-hidden`}
              style={{ boxShadow: `0 0 80px ${accentColor}18, 0 4px 40px rgba(0,0,0,0.6)` }}
            >
              <SimulationVisual simulation={simulation} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="text-center flex flex-col gap-2 max-w-md"
            >
              <h1 className="font-light text-white/90" style={{ fontSize: '2rem', letterSpacing: '0.04em' }}>
                {simulation.introText}
              </h1>
              <p className="text-stone-400 leading-relaxed" style={{ fontSize: '1.2rem' }}>{simulation.description}</p>
            </motion.div>

            <AnimatePresence>
              {showBeginBtn && (
                <motion.button
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  onClick={() => setStage('demo')}
                  className="px-10 py-3.5 rounded-full text-sm tracking-widest uppercase cursor-pointer font-medium"
                  style={{ background: `${accentColor}22`, border: `1px solid ${accentColor}55`, color: accentColor }}
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                >
                  Experience This →
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── Stage 2: Demo ── */}
        {stage === 'demo' && (
          <motion.div key="demo"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col flex-1 px-4 pb-10 max-w-2xl mx-auto w-full"
          >
            <div className="flex justify-center pt-4 pb-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className={`w-52 rounded-xl border bg-gradient-to-br ${gradient} ${borderColor} overflow-hidden`}
                style={{ boxShadow: `0 0 24px ${accentColor}18` }}
              >
                <SimulationVisual simulation={simulation} />
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="text-center mb-6 mt-3">
              <p className="text-xs text-stone-600 uppercase tracking-widest">
                1:07 AM — A moment with your {simulation.name}
              </p>
              <p className="text-xs text-stone-700 mt-1">
                Imagine this is your room. Watch how it responds.
              </p>
            </motion.div>

            <div className="flex flex-col gap-4 flex-1">
              <AnimatePresence>
                {simulation.conversation.slice(0, visibleMessages).map((msg, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`flex ${msg.from === 'user' ? 'justify-end' : msg.from === 'narration' ? 'justify-center' : 'justify-start'}`}
                  >
                    {msg.from === 'narration' ? (
                      <p className="text-sm italic text-stone-500 max-w-sm text-center leading-relaxed px-2 py-1">
                        {msg.text}
                      </p>
                    ) : msg.from === 'ai' ? (
                      <div className="max-w-[72%] rounded-2xl rounded-tl-sm px-5 py-3 text-sm text-white/85 leading-relaxed"
                        style={{ background: `${accentColor}1a`, border: `1px solid ${accentColor}35` }}>
                        {i === visibleMessages - 1 && !typingDone
                          ? <TypedMessage text={msg.text} onComplete={() => setTypingDone(true)} />
                          : msg.text}
                      </div>
                    ) : (
                      <div className="max-w-[72%] rounded-2xl rounded-tr-sm px-5 py-3 text-sm text-white/55 bg-white/5 border border-white/10 leading-relaxed">
                        {msg.text}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {showReflect && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
                  <p className="text-center text-xs text-stone-600 mb-3">
                    Take a moment, then share your reaction.
                  </p>
                  <button
                    onClick={() => setStage('reflection')}
                    className="w-full py-3.5 rounded-full text-sm tracking-widest uppercase cursor-pointer font-medium"
                    style={{ background: `${accentColor}22`, border: `1px solid ${accentColor}55`, color: accentColor }}
                  >
                    Share My Reaction →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── Stage 3: Reflection ── */}
        {stage === 'reflection' && (
          <motion.div key="reflection"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col flex-1 px-4 py-10 max-w-md mx-auto w-full gap-8"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-light text-white/88">How did that feel?</h2>
              <p className="text-stone-400 text-sm leading-relaxed">
                Your honest gut reaction matters most — there's no right answer.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-xs uppercase tracking-widest text-stone-500">
                How comfortable did this feel?
              </label>
              <ComfortRating value={localComfort} onChange={setLocalComfort} accentColor={accentColor} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-stone-500">
                Any thoughts or reactions?{' '}
                <span className="normal-case tracking-normal text-stone-600">(optional)</span>
              </label>
              <textarea rows={4} value={localNote} onChange={(e) => setLocalNote(e.target.value)}
                placeholder="What stood out? What felt off? Would you want this in your room?"
                className="w-full rounded-xl text-sm text-white/70 placeholder-stone-700 resize-none outline-none p-4 leading-relaxed"
                style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${accentColor}30` }}
              />
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              <motion.button onClick={handleSaveAndReturn}
                className="w-full py-3.5 rounded-full text-sm tracking-widest uppercase cursor-pointer font-medium"
                style={{ background: `${accentColor}28`, border: `1px solid ${accentColor}60`, color: accentColor }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              >
                Save &amp; Return to Hub
              </motion.button>
              <button onClick={() => navigate('/hub')}
                className="text-center text-xs text-stone-600 hover:text-stone-400 transition-colors cursor-pointer py-1">
                ← Return without saving
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
