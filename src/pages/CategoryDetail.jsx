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
      {/* No-body label */}
      <text x="174" y="205" textAnchor="middle" fill={accentColor} fillOpacity="0.55"
        fontSize="11" fontFamily="system-ui, sans-serif" letterSpacing="2">NO PHYSICAL FORM</text>
      <text x="174" y="220" textAnchor="middle" fill={accentColor} fillOpacity="0.32"
        fontSize="9" fontFamily="system-ui, sans-serif" letterSpacing="1">voice only</text>
    </svg>
  );
}

// Cartoon cat — round, kawaii, fluffy with soft fur shading
// ── Luna carousel — 5 animal sub-components ──────────────────────────────────
// Each returns a <motion.g> (no <svg> wrapper, no BedroomBg — shared by carousel)

function CatAnimal({ accentColor }) {
  // Plain solid orange cat — no markings or patches
  const fur = '#e8a050'; const furShadow = '#c07828'; const furDark = '#906020'; const inner = '#fae0b8';
  return (
    <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
      {/* Tail */}
      <path d="M 380,152 C 400,144 408,128 398,116 C 392,108 383,112 385,120 C 387,127 380,133 374,131" fill="none" stroke={furShadow} strokeWidth="10" strokeLinecap="round" />
      <path d="M 380,152 C 400,144 408,128 398,116 C 392,108 383,112 385,120 C 387,127 380,133 374,131" fill="none" stroke={fur} strokeWidth="7" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="358" cy="136" rx="26" ry="28" fill={furShadow} />
      <ellipse cx="358" cy="136" rx="24" ry="26" fill={fur} />
      <ellipse cx="358" cy="140" rx="14" ry="18" fill={inner} fillOpacity="0.85" />
      <path d="M 340,126 C 338,130 338,138 340,144" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />
      <path d="M 376,126 C 378,130 378,138 376,144" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />
      {/* Legs / paws */}
      <ellipse cx="342" cy="158" rx="13" ry="9" fill={furShadow} /><ellipse cx="342" cy="158" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="374" cy="158" rx="13" ry="9" fill={furShadow} /><ellipse cx="374" cy="158" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="336" cy="163" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="342" cy="164" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="348" cy="163" rx="4.5" ry="3" fill={furShadow} />
      <ellipse cx="368" cy="163" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="374" cy="164" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="380" cy="163" rx="4.5" ry="3" fill={furShadow} />
      {/* Ears */}
      <path d="M 333,86 C 328,70 332,57 341,61 C 348,65 350,80 346,88 Z" fill={furShadow} />
      <path d="M 334,85 C 330,71 333,60 340,64 C 346,67 347,79 344,86 Z" fill={fur} />
      <path d="M 336,83 C 333,73 335,64 339,67 C 343,69 343,78 341,83 Z" fill="#ffb3c6" fillOpacity="0.65" />
      <path d="M 383,86 C 388,70 384,57 375,61 C 368,65 366,80 370,88 Z" fill={furShadow} />
      <path d="M 382,85 C 386,71 383,60 376,64 C 370,67 369,79 372,86 Z" fill={fur} />
      <path d="M 380,83 C 383,73 381,64 377,67 C 373,69 373,78 375,83 Z" fill="#ffb3c6" fillOpacity="0.65" />
      {/* Head */}
      <circle cx="358" cy="96" r="31" fill={furShadow} /><circle cx="358" cy="96" r="29" fill={fur} />
      <path d="M 352,68 C 354,64 358,63 362,64 C 360,68 358,70 356,70 Z" fill={furShadow} />
      {/* Eyes */}
      <ellipse cx="346" cy="94" rx="12" ry="12" fill="white" />
      <motion.ellipse cx="346" cy="95" rx="9" ry="9" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.ellipse cx="346" cy="95" rx="5" ry="5" fill="#1a0a18" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="342" cy="91" r="3" fill="white" fillOpacity="0.9" /><circle cx="349" cy="99" r="1.5" fill="white" fillOpacity="0.55" />
      <path d="M 335,89 Q 346,85 357,89" fill="none" stroke={furDark} strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />
      <ellipse cx="370" cy="94" rx="12" ry="12" fill="white" />
      <motion.ellipse cx="370" cy="95" rx="9" ry="9" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.ellipse cx="370" cy="95" rx="5" ry="5" fill="#1a0a18" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.2, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="366" cy="91" r="3" fill="white" fillOpacity="0.9" /><circle cx="373" cy="99" r="1.5" fill="white" fillOpacity="0.55" />
      <path d="M 359,89 Q 370,85 381,89" fill="none" stroke={furDark} strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />
      {/* Cheeks + nose */}
      <ellipse cx="336" cy="106" rx="10" ry="6" fill="#ffb3c6" fillOpacity="0.4" />
      <ellipse cx="380" cy="106" rx="10" ry="6" fill="#ffb3c6" fillOpacity="0.4" />
      <path d="M 354,108 C 354,106 357,105 358,107 C 359,105 362,106 362,108 C 362,111 358,114 358,114 C 358,114 354,111 354,108 Z" fill="#e88aaa" />
      <path d="M 358,114 Q 353,119 350,117" fill="none" stroke="#d07090" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 358,114 Q 363,119 366,117" fill="none" stroke="#d07090" strokeWidth="1.4" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="330" y1="107" x2="347" y2="110" stroke={furDark} strokeWidth="0.9" strokeOpacity="0.6" />
      <line x1="328" y1="112" x2="347" y2="113" stroke={furDark} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="330" y1="116" x2="347" y2="115" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="386" y1="107" x2="369" y2="110" stroke={furDark} strokeWidth="0.9" strokeOpacity="0.6" />
      <line x1="388" y1="112" x2="369" y2="113" stroke={furDark} strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="386" y1="116" x2="369" y2="115" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.4" />
    </motion.g>
  );
}

function DogAnimal({ accentColor }) {
  const fur = '#f5e6c8'; const furShadow = '#e0c898'; const furDark = '#c8a870'; const inner = '#fdf5e4';
  return (
    <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}>
      {/* Floppy ears behind head */}
      <path d="M 332,90 C 320,92 314,108 317,126 C 320,140 332,145 341,138 C 337,128 334,114 337,102 Z" fill={furShadow} />
      <path d="M 333,90 C 322,92 317,107 320,124 C 322,136 332,140 339,134 C 336,125 334,112 337,102 Z" fill={fur} />
      <path d="M 384,90 C 396,92 402,108 399,126 C 396,140 384,145 375,138 C 379,128 382,114 379,102 Z" fill={furShadow} />
      <path d="M 383,90 C 394,92 399,107 396,124 C 394,136 384,140 377,134 C 380,125 382,112 379,102 Z" fill={fur} />
      {/* Body */}
      <ellipse cx="358" cy="136" rx="26" ry="28" fill={furShadow} /><ellipse cx="358" cy="136" rx="24" ry="26" fill={fur} />
      <ellipse cx="358" cy="140" rx="14" ry="18" fill={inner} fillOpacity="0.85" />
      <ellipse cx="342" cy="158" rx="13" ry="9" fill={furShadow} /><ellipse cx="342" cy="158" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="374" cy="158" rx="13" ry="9" fill={furShadow} /><ellipse cx="374" cy="158" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="336" cy="163" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="342" cy="164" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="348" cy="163" rx="4.5" ry="3" fill={furShadow} />
      <ellipse cx="368" cy="163" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="374" cy="164" rx="4.5" ry="3" fill={furShadow} /><ellipse cx="380" cy="163" rx="4.5" ry="3" fill={furShadow} />
      {/* Head */}
      <circle cx="358" cy="96" r="31" fill={furShadow} /><circle cx="358" cy="96" r="29" fill={fur} />
      {/* Eyes */}
      <ellipse cx="346" cy="91" rx="11" ry="11" fill="white" />
      <motion.ellipse cx="346" cy="92" rx="8" ry="8" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.5, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.ellipse cx="346" cy="92" rx="5" ry="5" fill="#2a1800" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.5, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="342" cy="88" r="2.8" fill="white" fillOpacity="0.9" /><circle cx="349" cy="96" r="1.4" fill="white" fillOpacity="0.55" />
      <ellipse cx="370" cy="91" rx="11" ry="11" fill="white" />
      <motion.ellipse cx="370" cy="92" rx="8" ry="8" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.5, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.ellipse cx="370" cy="92" rx="5" ry="5" fill="#2a1800" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.5, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="366" cy="88" r="2.8" fill="white" fillOpacity="0.9" /><circle cx="373" cy="96" r="1.4" fill="white" fillOpacity="0.55" />
      <ellipse cx="336" cy="104" rx="9" ry="5.5" fill="#ffb3a0" fillOpacity="0.4" />
      <ellipse cx="380" cy="104" rx="9" ry="5.5" fill="#ffb3a0" fillOpacity="0.4" />
      {/* Snout */}
      <ellipse cx="358" cy="109" rx="11" ry="8" fill={furShadow} fillOpacity="0.6" />
      <ellipse cx="358" cy="109" rx="9" ry="6" fill={inner} fillOpacity="0.9" />
      <ellipse cx="358" cy="105" rx="5.5" ry="4" fill="#3a2010" />
      <path d="M 351,113 Q 358,119 365,113" fill="none" stroke={furDark} strokeWidth="1.4" strokeLinecap="round" />
      {/* Tongue */}
      <ellipse cx="358" cy="119" rx="5" ry="3.5" fill="#ff9090" fillOpacity="0.85" />
      <line x1="358" y1="116" x2="358" y2="122" stroke="#e07070" strokeWidth="0.8" strokeOpacity="0.5" />
    </motion.g>
  );
}

function RabbitAnimal({ accentColor }) {
  const fur = '#f2f0ec'; const furShadow = '#d8d4cc'; const furDark = '#b8b4ac';
  const pinkInner = '#ffd0d8';
  return (
    <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
      {/* Tall ears — drawn first (behind head) */}
      <path d="M 343,68 C 338,56 336,36 338,18 C 339,8 345,6 349,10 C 352,22 352,50 349,68 Z" fill={furShadow} />
      <path d="M 344,67 C 340,56 338,37 340,20 C 341,11 346,9 349,13 C 351,24 351,51 348,67 Z" fill={fur} />
      <path d="M 345,65 C 342,55 341,39 343,23 C 344,15 348,14 349,18 C 350,28 350,52 348,65 Z" fill={pinkInner} fillOpacity="0.7" />
      <path d="M 373,68 C 378,56 380,36 378,18 C 377,8 371,6 367,10 C 364,22 364,50 367,68 Z" fill={furShadow} />
      <path d="M 372,67 C 376,56 378,37 376,20 C 375,11 370,9 367,13 C 365,24 365,51 368,67 Z" fill={fur} />
      <path d="M 371,65 C 374,55 375,39 373,23 C 372,15 368,14 367,18 C 366,28 366,52 368,65 Z" fill={pinkInner} fillOpacity="0.7" />
      {/* Body — round and fluffy */}
      <ellipse cx="358" cy="138" rx="28" ry="27" fill={furShadow} /><ellipse cx="358" cy="138" rx="26" ry="25" fill={fur} />
      <ellipse cx="358" cy="142" rx="15" ry="18" fill="white" fillOpacity="0.7" />
      <circle cx="386" cy="148" r="9" fill="white" fillOpacity="0.8" />
      <ellipse cx="342" cy="159" rx="14" ry="9" fill={furShadow} /><ellipse cx="342" cy="159" rx="12" ry="7.5" fill={fur} />
      <ellipse cx="374" cy="159" rx="14" ry="9" fill={furShadow} /><ellipse cx="374" cy="159" rx="12" ry="7.5" fill={fur} />
      {/* Head */}
      <circle cx="358" cy="96" r="31" fill={furShadow} /><circle cx="358" cy="96" r="29" fill={fur} />
      {/* Eyes — large dark */}
      <circle cx="346" cy="93" r="11" fill="white" />
      <motion.circle cx="346" cy="93" r="8" fill="#1a0a18" animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 5, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="343" cy="90" r="2.5" fill="white" fillOpacity="0.9" /><circle cx="350" cy="97" r="1.3" fill="white" fillOpacity="0.6" />
      <circle cx="370" cy="93" r="11" fill="white" />
      <motion.circle cx="370" cy="93" r="8" fill="#1a0a18" animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 5, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="367" cy="90" r="2.5" fill="white" fillOpacity="0.9" /><circle cx="374" cy="97" r="1.3" fill="white" fillOpacity="0.6" />
      <ellipse cx="336" cy="105" rx="9" ry="5.5" fill="#ffb3c6" fillOpacity="0.4" />
      <ellipse cx="380" cy="105" rx="9" ry="5.5" fill="#ffb3c6" fillOpacity="0.4" />
      <ellipse cx="358" cy="107" rx="4" ry="3" fill={pinkInner} fillOpacity="0.95" />
      <ellipse cx="358" cy="107" rx="2.5" ry="2" fill="#e07090" />
      <path d="M 354,110 Q 358,114 362,110" fill="none" stroke={furDark} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="358" y1="110" x2="358" y2="113" stroke={furDark} strokeWidth="1.0" strokeLinecap="round" />
    </motion.g>
  );
}

function HamsterAnimal({ accentColor }) {
  const fur = '#f5d5a0'; const furShadow = '#e0b878'; const furDark = '#c89850'; const inner = '#faebd7';
  return (
    <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
      {/* Chubby cheek pouches */}
      <ellipse cx="326" cy="108" rx="22" ry="17" fill={furShadow} /><ellipse cx="326" cy="108" rx="20" ry="15" fill={fur} />
      <ellipse cx="390" cy="108" rx="22" ry="17" fill={furShadow} /><ellipse cx="390" cy="108" rx="20" ry="15" fill={fur} />
      {/* Body — very round */}
      <ellipse cx="358" cy="142" rx="28" ry="25" fill={furShadow} /><ellipse cx="358" cy="142" rx="26" ry="23" fill={fur} />
      <ellipse cx="358" cy="146" rx="15" ry="16" fill={inner} fillOpacity="0.8" />
      <ellipse cx="342" cy="160" rx="10" ry="7" fill={furShadow} /><ellipse cx="342" cy="160" rx="8.5" ry="5.5" fill={fur} />
      <ellipse cx="374" cy="160" rx="10" ry="7" fill={furShadow} /><ellipse cx="374" cy="160" rx="8.5" ry="5.5" fill={fur} />
      {/* Tiny round ears */}
      <circle cx="340" cy="73" r="12" fill={furShadow} /><circle cx="340" cy="73" r="10" fill={fur} />
      <circle cx="340" cy="73" r="6" fill={accentColor} fillOpacity="0.3" />
      <circle cx="376" cy="73" r="12" fill={furShadow} /><circle cx="376" cy="73" r="10" fill={fur} />
      <circle cx="376" cy="73" r="6" fill={accentColor} fillOpacity="0.3" />
      {/* Head */}
      <circle cx="358" cy="96" r="30" fill={furShadow} /><circle cx="358" cy="96" r="28" fill={fur} />
      {/* Eyes */}
      <circle cx="346" cy="91" r="10" fill="white" />
      <motion.circle cx="346" cy="92" r="7" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 3.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.circle cx="346" cy="92" r="4.5" fill="#1a0a08" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 3.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="343" cy="88" r="2.5" fill="white" fillOpacity="0.9" />
      <circle cx="370" cy="91" r="10" fill="white" />
      <motion.circle cx="370" cy="92" r="7" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 3.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.circle cx="370" cy="92" r="4.5" fill="#1a0a08" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 3.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="367" cy="88" r="2.5" fill="white" fillOpacity="0.9" />
      <ellipse cx="335" cy="106" rx="11" ry="7" fill="#ffb080" fillOpacity="0.4" />
      <ellipse cx="381" cy="106" rx="11" ry="7" fill="#ffb080" fillOpacity="0.4" />
      <ellipse cx="358" cy="106" rx="5" ry="4" fill="#e88888" />
      <path d="M 353,110 Q 358,115 363,110" fill="none" stroke={furDark} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="332" y1="106" x2="347" y2="108" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="332" y1="110" x2="347" y2="110" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="384" y1="106" x2="369" y2="108" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="384" y1="110" x2="369" y2="110" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.4" />
    </motion.g>
  );
}

function BearAnimal({ accentColor }) {
  const fur = '#c8a882'; const furShadow = '#a88860'; const furDark = '#8a6840'; const muzzle = '#ddbf96';
  return (
    <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}>
      {/* Round ears */}
      <circle cx="334" cy="72" r="15" fill={furShadow} /><circle cx="334" cy="72" r="13" fill={fur} />
      <circle cx="334" cy="72" r="8" fill={accentColor} fillOpacity="0.25" />
      <circle cx="382" cy="72" r="15" fill={furShadow} /><circle cx="382" cy="72" r="13" fill={fur} />
      <circle cx="382" cy="72" r="8" fill={accentColor} fillOpacity="0.25" />
      {/* Body */}
      <ellipse cx="358" cy="138" rx="27" ry="27" fill={furShadow} /><ellipse cx="358" cy="138" rx="25" ry="25" fill={fur} />
      <ellipse cx="358" cy="143" rx="15" ry="18" fill={muzzle} fillOpacity="0.5" />
      <path d="M 340,128 C 338,133 338,141 340,147" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />
      <path d="M 376,128 C 378,133 378,141 376,147" fill="none" stroke={furDark} strokeWidth="0.8" strokeOpacity="0.3" />
      <ellipse cx="342" cy="159" rx="13" ry="9" fill={furShadow} /><ellipse cx="342" cy="159" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="374" cy="159" rx="13" ry="9" fill={furShadow} /><ellipse cx="374" cy="159" rx="11" ry="7.5" fill={fur} />
      <ellipse cx="336" cy="164" rx="5" ry="3" fill={furShadow} /><ellipse cx="342" cy="165" rx="5" ry="3" fill={furShadow} /><ellipse cx="348" cy="164" rx="5" ry="3" fill={furShadow} />
      <ellipse cx="368" cy="164" rx="5" ry="3" fill={furShadow} /><ellipse cx="374" cy="165" rx="5" ry="3" fill={furShadow} /><ellipse cx="380" cy="164" rx="5" ry="3" fill={furShadow} />
      {/* Head */}
      <circle cx="358" cy="96" r="32" fill={furShadow} /><circle cx="358" cy="96" r="30" fill={fur} />
      {/* Muzzle patch */}
      <ellipse cx="358" cy="109" rx="17" ry="13" fill={muzzle} fillOpacity="0.85" />
      {/* Eyes */}
      <circle cx="345" cy="90" r="11" fill="white" />
      <motion.circle cx="345" cy="91" r="8" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.8, delay: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.circle cx="345" cy="91" r="5" fill="#2a1500" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.8, delay: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="341" cy="87" r="2.8" fill="white" fillOpacity="0.9" /><circle cx="349" cy="95" r="1.4" fill="white" fillOpacity="0.55" />
      <circle cx="371" cy="90" r="11" fill="white" />
      <motion.circle cx="371" cy="91" r="8" fill={accentColor} animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.8, delay: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.circle cx="371" cy="91" r="5" fill="#2a1500" animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 4.8, delay: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="367" cy="87" r="2.8" fill="white" fillOpacity="0.9" /><circle cx="375" cy="95" r="1.4" fill="white" fillOpacity="0.55" />
      <ellipse cx="334" cy="107" rx="10" ry="6" fill="#ffb090" fillOpacity="0.35" />
      <ellipse cx="382" cy="107" rx="10" ry="6" fill="#ffb090" fillOpacity="0.35" />
      <ellipse cx="358" cy="104" rx="6.5" ry="5" fill="#3a1c08" />
      <ellipse cx="357" cy="103" rx="2" ry="1.5" fill="white" fillOpacity="0.3" />
      <path d="M 351,110 Q 358,116 365,110" fill="none" stroke={furDark} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="358" y1="110" x2="358" y2="113" stroke={furDark} strokeWidth="1.0" strokeLinecap="round" />
    </motion.g>
  );
}

// ── Generic carousel wrapper (shared by all physical simulations) ─────────────
function SimCarousel({ items, accentColor }) {
  const n = items.length;
  const [idx, setIdx] = useState(0);
  const { Component } = items[idx];
  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full">
        <svg viewBox="0 0 400 280" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <BedroomBg />
          <AnimatePresence mode="wait">
            <motion.g key={idx}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}>
              <Component accentColor={accentColor} />
            </motion.g>
          </AnimatePresence>
          <motion.ellipse cx="358" cy="166" rx="34" ry="7" fill={accentColor} fillOpacity="0.09"
            animate={{ fillOpacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
        </svg>
        <button onClick={() => setIdx((idx + n - 1) % n)}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-16 rounded-lg flex items-center justify-center cursor-pointer"
          style={{ background: 'rgba(0,0,0,0.22)', color: 'rgba(255,255,255,0.7)', fontSize: '1.5rem', lineHeight: 1 }}>‹</button>
        <button onClick={() => setIdx((idx + 1) % n)}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-16 rounded-lg flex items-center justify-center cursor-pointer"
          style={{ background: 'rgba(0,0,0,0.22)', color: 'rgba(255,255,255,0.7)', fontSize: '1.5rem', lineHeight: 1 }}>›</button>
      </div>
      <div className="flex flex-col items-center gap-1.5 py-2.5">
        <p style={{ color: accentColor, fontSize: '0.75rem', fontStyle: 'italic', opacity: 0.9 }}>{items[idx].label}</p>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <div key={i} onClick={() => setIdx(i)}
              style={{ width: 7, height: 7, borderRadius: '50%', cursor: 'pointer',
                background: i === idx ? accentColor : '#ffffff',
                opacity: i === idx ? 1 : 0.22, transition: 'all 0.2s' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Luna carousel ─────────────────────────────────────────────────────────────
function LunaCarousel({ accentColor }) {
  return <SimCarousel items={[
    { Component: CatAnimal,     label: 'e.g. Cat' },
    { Component: DogAnimal,     label: 'e.g. Dog' },
    { Component: RabbitAnimal,  label: 'e.g. Rabbit' },
    { Component: HamsterAnimal, label: 'e.g. Hamster' },
    { Component: BearAnimal,    label: 'e.g. Bear' },
  ]} accentColor={accentColor} />;
}

// ── Plant sub-components ─────────────────────────────────────────────────────

function FlowerPlant({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M 338,162 C 334,158 332,151 336,147 L 372,147 C 376,151 374,158 370,162 C 364,168 344,168 338,162 Z" fill="#7a5038" />
      <path d="M 333,148 C 337,143 344,141 354,141 C 364,141 371,143 375,148 Z" fill="#8a6042" />
      <ellipse cx="354" cy="144" rx="19" ry="5.5" fill="#2e1a08" />
      <path d="M 351,143 C 350,133 349,120 351,111 C 352,107 356,107 357,111 C 359,120 358,133 357,143 Z" fill="#246030" />
      <path d="M 351,128 C 345,122 336,122 333,128 C 331,133 336,137 343,135 C 348,133 351,131 351,128 Z" fill="#2a6832" />
      <path d="M 357,122 C 363,116 372,116 375,122 C 377,127 372,131 365,129 C 360,127 357,125 357,122 Z" fill="#2a6832" />
      {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = 354 + Math.cos(rad) * 20; const py = 103 + Math.sin(rad) * 20;
        return (
          <motion.path key={`b${i}`}
            d={`M 354,103 C ${354+Math.cos((angle-18)*Math.PI/180)*10},${103+Math.sin((angle-18)*Math.PI/180)*10} ${px-Math.cos(rad)*2},${py-Math.sin(rad)*2} ${px},${py} C ${px+Math.cos(rad)*2},${py+Math.sin(rad)*2} ${354+Math.cos((angle+18)*Math.PI/180)*10},${103+Math.sin((angle+18)*Math.PI/180)*10} 354,103 Z`}
            fill={accentColor} fillOpacity="0.45"
            animate={{ fillOpacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3.5, delay: i * 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = 354 + Math.cos(rad) * 22; const py = 103 + Math.sin(rad) * 22;
        return (
          <motion.path key={`f${i}`}
            d={`M 354,103 C ${354+Math.cos((angle-16)*Math.PI/180)*11},${103+Math.sin((angle-16)*Math.PI/180)*11} ${px-Math.cos(rad)*3},${py-Math.sin(rad)*3} ${px},${py} C ${px+Math.cos(rad)*3},${py+Math.sin(rad)*3} ${354+Math.cos((angle+16)*Math.PI/180)*11},${103+Math.sin((angle+16)*Math.PI/180)*11} 354,103 Z`}
            fill={accentColor} fillOpacity="0.78"
            animate={{ fillOpacity: [0.55, 0.92, 0.55] }}
            transition={{ duration: 3.5, delay: i * 0.18 + 0.09, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}
      <circle cx="354" cy="103" r="13" fill="#8B6914" />
      <circle cx="354" cy="103" r="11" fill="#a07820" />
      {[0,60,120,180,240,300].map((a, i) => {
        const r2 = (a * Math.PI) / 180;
        return <circle key={i} cx={354+Math.cos(r2)*7} cy={103+Math.sin(r2)*7} r="1.4" fill="#c89830" fillOpacity="0.8" />;
      })}
      <circle cx="350" cy="99" r="4" fill="#c89830" fillOpacity="0.3" />
      <circle cx="354" cy="134" r="3" fill="#1e3a28" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.5" />
      <motion.circle cx="354" cy="134" r="3" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.3, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function SucculentPlant({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M 334,163 C 330,159 329,153 333,149 L 375,149 C 379,153 378,159 374,163 C 367,169 341,169 334,163 Z" fill="#7a5038" />
      <path d="M 329,150 C 333,145 341,143 354,143 C 367,143 375,145 379,150 Z" fill="#8a6042" />
      <ellipse cx="354" cy="146" rx="22" ry="5" fill="#2e1a08" />
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const lx = 354 + Math.cos(rad) * 18; const ly = 140 + Math.sin(rad) * 13;
        return (
          <ellipse key={i} cx={lx} cy={ly} rx="11" ry="6"
            fill={i % 2 === 0 ? '#2a8c5a' : '#238050'}
            transform={`rotate(${angle} ${lx} ${ly})`}
          />
        );
      })}
      {[22,112,202,292].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const lx = 354 + Math.cos(rad) * 9; const ly = 140 + Math.sin(rad) * 8;
        return (
          <ellipse key={i} cx={lx} cy={ly} rx="8" ry="5"
            fill="#34d399"
            transform={`rotate(${angle} ${lx} ${ly})`}
          />
        );
      })}
      <ellipse cx="354" cy="134" rx="7" ry="6" fill="#6ee7b7" />
      <circle cx="354" cy="133" r="3" fill="#a7f3d0" fillOpacity="0.7" />
      <circle cx="354" cy="146" r="2.5" fill="#1a3a28" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.6" />
      <motion.circle cx="354" cy="146" r="2.5" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.35, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function BonsaiPlant({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M 330,165 C 327,161 327,156 330,153 L 378,153 C 381,156 381,161 378,165 C 372,170 336,170 330,165 Z" fill="#7a4830" />
      <path d="M 326,154 C 331,149 340,147 354,147 C 368,147 377,149 382,154 Z" fill="#8a5838" />
      <ellipse cx="354" cy="149" rx="26" ry="5" fill="#2e1808" />
      <path d="M 350,148 C 348,138 346,125 348,112 C 350,100 354,96 358,100 C 361,108 360,122 358,132 C 356,140 355,148 354,148 Z" fill="#5a3818" />
      <path d="M 349,120 C 342,116 334,112 328,108 C 323,105 319,108 320,112 C 322,117 328,116 332,115 C 338,113 344,116 348,118 Z" fill="#5a3818" />
      <path d="M 356,110 C 363,106 371,100 377,95 C 382,91 385,93 384,97 C 382,102 376,103 372,104 C 366,106 360,108 357,110 Z" fill="#5a3818" />
      {[[-4,-2],[0,0],[4,-4],[-6,2],[2,4]].map(([dx,dy],i) => (
        <circle key={i} cx={322+dx} cy={107+dy} r="8" fill={i%2===0?'#2d7a40':'#246832'} fillOpacity="0.88" />
      ))}
      {[[0,0],[5,-3],[-3,-4],[4,4],[-2,3]].map(([dx,dy],i) => (
        <circle key={i} cx={378+dx} cy={92+dy} r="8" fill={i%2===0?'#2d7a40':'#246832'} fillOpacity="0.88" />
      ))}
      {[[0,0],[4,-3],[-3,-2],[2,4],[-4,2]].map(([dx,dy],i) => (
        <circle key={i} cx={354+dx} cy={78+dy} r="7" fill={i%2===0?'#34a050':'#2d8040'} fillOpacity="0.88" />
      ))}
      <circle cx="316" cy="104" r="3" fill="#5aba70" fillOpacity="0.35" />
      <circle cx="374" cy="89" r="3" fill="#5aba70" fillOpacity="0.35" />
      <circle cx="351" cy="75" r="3" fill="#5aba70" fillOpacity="0.35" />
      <circle cx="354" cy="149" r="2.5" fill="#1a2e18" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.6" />
      <motion.circle cx="354" cy="149" r="2.5" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.35, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function CactusPlant({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M 338,163 C 334,159 332,152 336,148 L 372,148 C 376,152 374,159 370,163 C 364,169 344,169 338,163 Z" fill="#7a5038" />
      <path d="M 333,149 C 337,144 344,142 354,142 C 364,142 371,144 375,149 Z" fill="#8a6042" />
      <ellipse cx="354" cy="145" rx="20" ry="5" fill="#2e1a08" />
      <path d="M 344,144 C 340,140 338,120 340,100 C 342,82 346,75 354,75 C 362,75 366,82 368,100 C 370,120 368,140 364,144 Z" fill="#2e7840" />
      <path d="M 346,140 C 343,120 343,100 345,82" fill="none" stroke="#3a9050" strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M 342,115 C 336,112 330,110 327,107 C 325,104 327,100 330,101 C 333,101 336,104 339,108 C 341,112 342,115 342,115 Z" fill="#2e7840" />
      <path d="M 366,120 C 372,117 378,115 381,112 C 383,109 381,105 378,106 C 375,106 372,109 369,113 C 367,117 366,120 366,120 Z" fill="#2e7840" />
      {[85,97,109,121,133].map((y, i) => (
        <line key={i} x1="345" y1={y} x2="342" y2={y-2} stroke="#1a5028" strokeWidth="0.8" strokeOpacity="0.55" />
      ))}
      {[85,97,109,121,133].map((y, i) => (
        <line key={i} x1="363" y1={y} x2="366" y2={y-2} stroke="#1a5028" strokeWidth="0.8" strokeOpacity="0.55" />
      ))}
      {[0,60,120,180,240,300].map((a, i) => {
        const rad = (a * Math.PI) / 180;
        return <ellipse key={i} cx={354+Math.cos(rad)*6} cy={75+Math.sin(rad)*5} rx="4" ry="3" fill={accentColor} fillOpacity="0.8" transform={`rotate(${a} ${354+Math.cos(rad)*6} ${75+Math.sin(rad)*5})`} />;
      })}
      <circle cx="354" cy="74" r="4" fill="#fde68a" />
      <circle cx="354" cy="145" r="2.5" fill="#1a3020" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.6" />
      <motion.circle cx="354" cy="145" r="2.5" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.35, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function FernPlant({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M 338,163 C 334,159 332,152 336,148 L 372,148 C 376,152 374,159 370,163 C 364,169 344,169 338,163 Z" fill="#7a5038" />
      <path d="M 333,149 C 337,144 344,142 354,142 C 364,142 371,144 375,149 Z" fill="#8a6042" />
      <ellipse cx="354" cy="145" rx="20" ry="5" fill="#2e1a08" />
      <path d="M 354,144 C 352,130 346,110 336,90 C 330,80 324,75 320,78" fill="none" stroke="#246030" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 354,144 C 356,128 362,106 372,88 C 378,77 384,72 388,74" fill="none" stroke="#246030" strokeWidth="2" strokeLinecap="round" />
      <path d="M 354,144 C 354,128 354,108 354,85 C 354,78 354,72 354,68" fill="none" stroke="#246030" strokeWidth="2.2" strokeLinecap="round" />
      {[[336,90],[330,100],[325,110],[328,120],[333,130]].map(([fx,fy],i) => (
        <ellipse key={i} cx={fx-5} cy={fy} rx="7" ry="4" fill="#2a6832" fillOpacity="0.9"
          transform={`rotate(${-40-i*5} ${fx-5} ${fy})`} />
      ))}
      {[[372,88],[377,98],[381,110],[378,121],[373,131]].map(([fx,fy],i) => (
        <ellipse key={i} cx={fx+5} cy={fy} rx="7" ry="4" fill="#2a6832" fillOpacity="0.9"
          transform={`rotate(${40+i*5} ${fx+5} ${fy})`} />
      ))}
      {[[348,95],[342,82],[356,88],[360,75],[348,70]].map(([fx,fy],i) => (
        <ellipse key={i} cx={fx} cy={fy} rx="6" ry="3.5" fill={i%2===0?'#2a6832':'#347a40'} fillOpacity="0.85"
          transform={`rotate(${i%2===0?-30:30} ${fx} ${fy})`} />
      ))}
      <circle cx="354" cy="145" r="2.5" fill="#1a3020" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.6" />
      <motion.circle cx="354" cy="145" r="2.5" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.35, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function BloomCarousel({ accentColor }) {
  return <SimCarousel items={[
    { Component: FlowerPlant,    label: 'e.g. Flower' },
    { Component: SucculentPlant, label: 'e.g. Succulent' },
    { Component: BonsaiPlant,    label: 'e.g. Bonsai' },
    { Component: CactusPlant,    label: 'e.g. Cactus' },
    { Component: FernPlant,      label: 'e.g. Fern' },
  ]} accentColor={accentColor} />;
}

// ── Familiar object sub-components ───────────────────────────────────────────

function LampObject({ accentColor }) {
  return (
    <>
      <motion.ellipse cx="358" cy="75" rx="90" ry="80"
        fill={accentColor} fillOpacity="0.07"
        animate={{ rx: [90,115,90], ry: [80,100,80], fillOpacity: [0.05, 0.11, 0.05] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M 336,130 C 328,125 324,116 327,108 C 330,100 338,96 354,96 C 370,96 378,100 381,108 C 384,116 380,125 372,130 C 364,135 344,135 336,130 Z" fill="#9a6028" />
        <ellipse cx="354" cy="131" rx="20" ry="5.5" fill="#7a4818" />
        <path d="M 350,96 C 349,86 349,72 350,62 L 358,62 C 359,72 359,86 358,96 Z" fill="#8a5220" />
        <motion.path
          d="M 324,62 C 316,54 313,38 318,26 C 323,14 336,8 354,8 C 372,8 385,14 390,26 C 395,38 392,54 384,62 Z"
          fill={accentColor} fillOpacity="0.26"
          animate={{ fillOpacity: [0.18, 0.36, 0.18] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 328,62 C 321,55 319,40 323,29 C 327,18 338,13 354,13 C 370,13 381,18 385,29 C 389,40 387,55 380,62 Z"
          fill="#fde68a" fillOpacity="0.6"
          animate={{ fillOpacity: [0.45, 0.78, 0.45] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M 324,62 C 316,54 313,38 318,26 C 323,14 336,8 354,8 C 372,8 385,14 390,26 C 395,38 392,54 384,62 Z"
          fill="none" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.6" />
        <motion.ellipse cx="354" cy="42" rx="12" ry="11"
          fill="#fde68a" fillOpacity="0.9"
          animate={{ fillOpacity: [0.65, 1.0, 0.65], rx: [12, 14, 12] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M 324,62 Q 354,68 384,62" fill="none" stroke={accentColor} strokeWidth="1.8" strokeOpacity="0.45" />
        <motion.path d="M 330,62 C 338,96 340,120 338,132 L 370,132 C 368,120 370,96 378,62 Z"
          fill="#fde68a" fillOpacity="0.06"
          animate={{ fillOpacity: [0.04, 0.11, 0.04] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
    </>
  );
}

function StoneObject({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <ellipse cx="354" cy="130" rx="30" ry="5" fill="#000000" fillOpacity="0.12" />
      <ellipse cx="354" cy="112" rx="30" ry="22" fill="#8a8a8a" />
      <ellipse cx="354" cy="111" rx="28" ry="20" fill="#a0a0a0" />
      <ellipse cx="354" cy="110" rx="26" ry="18" fill="#b0b0b0" />
      <ellipse cx="344" cy="101" rx="10" ry="7" fill="white" fillOpacity="0.22" transform="rotate(-15 344 101)" />
      <path d="M 338,108 C 342,106 350,110 356,108" fill="none" stroke="#787878" strokeWidth="0.8" strokeOpacity="0.5" />
      <path d="M 356,115 C 360,113 366,116 370,114" fill="none" stroke="#787878" strokeWidth="0.7" strokeOpacity="0.4" />
      <circle cx="354" cy="95" r="4" fill="#1a1a1a" stroke={accentColor} strokeWidth="0.8" strokeOpacity="0.7" />
      <motion.circle cx="354" cy="95" r="4" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.5, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.circle cx="354" cy="95" r="7" fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.12, 0], r: [7, 12, 7] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function ClockObject({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
      <rect x="332" y="95" width="44" height="36" rx="6" fill="#1a1a2e" />
      <rect x="333" y="96" width="42" height="34" rx="5" fill="#0f0f1a" />
      <rect x="337" y="100" width="34" height="20" rx="3" fill="#0a1a0a" />
      <motion.rect x="337" y="100" width="34" height="20" rx="3"
        fill={accentColor} fillOpacity="0.08"
        animate={{ fillOpacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x="354" y="115" textAnchor="middle" fill={accentColor} fillOpacity="0.9"
        fontSize="12" fontFamily="monospace" letterSpacing="1">1:07</text>
      <text x="362" y="122" textAnchor="middle" fill={accentColor} fillOpacity="0.5"
        fontSize="5" fontFamily="monospace">AM</text>
      <circle cx="354" cy="126" r="2.5" fill="#0a0a0a" />
      <motion.circle cx="354" cy="126" r="2.5" fill={accentColor} fillOpacity="0.5"
        animate={{ fillOpacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }} />
      <ellipse cx="354" cy="131" rx="22" ry="4" fill="#000000" fillOpacity="0.15" />
    </motion.g>
  );
}

function BookObject({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}>
      <ellipse cx="354" cy="132" rx="30" ry="5" fill="#000000" fillOpacity="0.12" />
      <path d="M 324,130 L 326,98 L 382,96 L 384,130 Z" fill="#eeeeee" />
      <path d="M 326,130 L 328,100 L 380,98 L 382,130 Z" fill="#f5f5f5" />
      <path d="M 328,130 L 330,102 L 378,100 L 380,130 Z" fill="#2a2060" />
      <path d="M 328,130 L 330,102" fill="none" stroke="#1a1440" strokeWidth="3" strokeLinecap="round" />
      <path d="M 336,108 L 374,107" fill="none" stroke="white" strokeWidth="1.5" strokeOpacity="0.35" />
      <path d="M 336,114 L 368,113" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.2" />
      <path d="M 370,100 L 370,120 L 366,116 L 362,120 L 362,100 Z" fill={accentColor} fillOpacity="0.85" />
      <motion.path d="M 370,100 L 370,120 L 366,116 L 362,120 L 362,100 Z"
        fill={accentColor} fillOpacity="0"
        animate={{ fillOpacity: [0, 0.3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.g>
  );
}

function CandleObject({ accentColor }) {
  return (
    <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
      <motion.ellipse cx="354" cy="130" rx="26" ry="8" fill="#fde68a" fillOpacity="0.1"
        animate={{ rx: [26, 34, 26], fillOpacity: [0.07, 0.16, 0.07] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M 344,105 C 342,108 341,114 342,118" fill="none" stroke="#f0e0b0" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
      <path d="M 364,108 C 365,112 365,117 364,120" fill="none" stroke="#f0e0b0" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
      <rect x="342" y="105" width="24" height="25" rx="4" fill="#f0e0b0" />
      <rect x="343" y="106" width="22" height="23" rx="3" fill="#faf0c8" />
      <rect x="360" y="106" width="5" height="23" rx="2" fill="#d4c090" fillOpacity="0.5" />
      <line x1="354" y1="82" x2="354" y2="106" stroke="#4a3820" strokeWidth="1.5" strokeLinecap="round" />
      <motion.path d="M 354,82 C 350,78 349,72 351,67 C 353,62 356,62 357,67 C 359,72 358,78 354,82 Z"
        fill="#fde68a"
        animate={{ scaleX: [1, 0.7, 1, 1.2, 1], scaleY: [1, 1.1, 0.9, 1, 1], opacity: [0.9, 1, 0.8, 1, 0.9] }}
        style={{ transformOrigin: '354px 82px' }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path d="M 354,80 C 352,77 351,73 352,70 C 353,67 355,67 356,70 C 357,73 356,77 354,80 Z"
        fill="#ff9a00"
        animate={{ scaleX: [1, 0.8, 1, 1.1, 1], opacity: [0.8, 1, 0.7, 1, 0.8] }}
        style={{ transformOrigin: '354px 80px' }}
        transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <ellipse cx="354" cy="130" rx="12" ry="3" fill="#000000" fillOpacity="0.15" />
    </motion.g>
  );
}

function PebbleCarousel({ accentColor }) {
  return <SimCarousel items={[
    { Component: LampObject,   label: 'e.g. Lamp' },
    { Component: StoneObject,  label: 'e.g. Stone' },
    { Component: ClockObject,  label: 'e.g. Clock' },
    { Component: BookObject,   label: 'e.g. Book' },
    { Component: CandleObject, label: 'e.g. Candle' },
  ]} accentColor={accentColor} />;
}

// ── Robot sub-components ──────────────────────────────────────────────────────

function ClassicRobot({ accentColor }) {
  const w0 = '#f4f7fb'; const w1 = '#dde8f2'; const w2 = '#c8d8e8'; const wh = '#fafcff'; const jt = '#b0c4d6';
  return (
    <>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="328" cy="128" rx="10" ry="10" fill={w1} />
        <ellipse cx="328" cy="128" rx="7" ry="7" fill={w0} />
        <path d="M 328,128 C 320,132 316,140 318,148 C 320,156 326,160 330,158 L 332,148 C 330,145 330,138 332,132 Z" fill={w1} />
        <ellipse cx="326" cy="160" rx="9" ry="8" fill={w1} />
        <ellipse cx="326" cy="159" rx="7" ry="6" fill={w0} />
        <ellipse cx="386" cy="128" rx="10" ry="10" fill={w1} />
        <ellipse cx="386" cy="128" rx="7" ry="7" fill={w0} />
        <path d="M 386,128 C 394,132 398,140 396,148 C 394,156 388,160 384,158 L 382,148 C 384,145 384,138 382,132 Z" fill={w1} />
        <ellipse cx="388" cy="160" rx="9" ry="8" fill={w1} />
        <ellipse cx="388" cy="159" rx="7" ry="6" fill={w0} />
        <path d="M 330,122 C 328,118 328,113 330,110 C 332,107 338,105 357,105 C 376,105 382,107 384,110 C 386,113 386,118 384,122 L 382,140 C 380,144 376,146 357,146 C 338,146 334,144 332,140 Z" fill={w1} />
        <path d="M 332,122 C 330,118 330,113 332,110 C 334,107 340,105 357,105 C 374,105 380,107 382,110 C 384,113 384,118 382,122 L 380,140 C 378,144 374,146 357,146 C 340,146 336,144 334,140 Z" fill={w0} />
        <path d="M 336,107 C 342,105 350,104 357,104 C 364,104 372,105 378,107" fill="none" stroke={wh} strokeWidth="1.8" strokeOpacity="0.7" strokeLinecap="round" />
        <path d="M 346,116 C 344,115 344,125 346,127 L 368,127 C 370,125 370,115 368,116 Z" fill={w2} fillOpacity="0.5" />
        <motion.circle cx="357" cy="121" r="6"
          fill={accentColor} fillOpacity="0.7"
          animate={{ fillOpacity: [0.4, 0.95, 0.4], r: [6, 7.5, 6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="357" cy="121" r="3.5" fill="white" fillOpacity="0.22" />
        <circle cx="357" cy="136" r="5" fill={w2} fillOpacity="0.5" />
        <rect x="350" y="98" width="14" height="9" rx="4" fill={w1} />
        <rect x="351" y="99" width="12" height="7" rx="3" fill={w0} />
        <circle cx="357" cy="72" r="32" fill={w2} />
        <circle cx="357" cy="72" r="30" fill={w0} />
        <ellipse cx="348" cy="52" rx="14" ry="9" fill={wh} fillOpacity="0.55" transform="rotate(-15 348 52)" />
        <motion.ellipse cx="343" cy="72" rx="12" ry="14" fill="#0a0c0f"
          animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.ellipse cx="343" cy="71" rx="9" ry="11" fill="#141820"
          animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="338" cy="65" r="3.5" fill="white" fillOpacity="0.45" />
        <circle cx="344" cy="76" r="1.5" fill="white" fillOpacity="0.2" />
        <motion.ellipse cx="371" cy="72" rx="12" ry="14" fill="#0a0c0f"
          animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.ellipse cx="371" cy="71" rx="9" ry="11" fill="#141820"
          animate={{ scaleY: [1, 0.08, 1] }} transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="366" cy="65" r="3.5" fill="white" fillOpacity="0.45" />
        <circle cx="372" cy="76" r="1.5" fill="white" fillOpacity="0.2" />
        <line x1="357" y1="42" x2="357" y2="56" stroke={jt} strokeWidth="3" strokeLinecap="round" />
        <motion.circle cx="357" cy="39" r="6" fill={accentColor}
          animate={{ fillOpacity: [0.5, 1, 0.5], r: [6, 7.5, 6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="357" cy="39" r="3.5" fill="white" fillOpacity="0.3" />
      </motion.g>
      <motion.ellipse cx="357" cy="148" rx="36" ry="6" fill="#000000" fillOpacity="0.18"
        animate={{ rx: [36, 40, 36], fillOpacity: [0.14, 0.22, 0.14] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

function BoxyRobot({ accentColor }) {
  const w0 = '#e8eef4'; const w1 = '#ccd8e4'; const w2 = '#b0c0d0'; const jt = '#98aec0';
  return (
    <>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="316" y="118" width="14" height="28" rx="4" fill={w1} />
        <rect x="317" y="119" width="12" height="26" rx="3" fill={w0} />
        <rect x="382" y="118" width="14" height="28" rx="4" fill={w1} />
        <rect x="383" y="119" width="12" height="26" rx="3" fill={w0} />
        <rect x="330" y="108" width="52" height="40" rx="5" fill={w1} />
        <rect x="331" y="109" width="50" height="38" rx="4" fill={w0} />
        <path d="M 335,110 L 377,110" fill="none" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" />
        <rect x="340" y="118" width="32" height="16" rx="3" fill={w2} fillOpacity="0.5" />
        <motion.circle cx="356" cy="126" r="5" fill={accentColor} fillOpacity="0.7"
          animate={{ fillOpacity: [0.4, 0.95, 0.4], r: [5, 6.5, 5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="356" cy="126" r="2.5" fill="white" fillOpacity="0.25" />
        <circle cx="330" cy="118" r="6" fill={w1} />
        <circle cx="382" cy="118" r="6" fill={w1} />
        <rect x="349" y="100" width="14" height="10" rx="3" fill={w1} />
        <rect x="350" y="101" width="12" height="8" rx="2" fill={w0} />
        <rect x="322" y="60" width="68" height="42" rx="8" fill={w1} />
        <rect x="323" y="61" width="66" height="40" rx="7" fill={w0} />
        <path d="M 328,62 L 384,62" fill="none" stroke="white" strokeWidth="1.5" strokeOpacity="0.45" />
        <rect x="330" y="70" width="52" height="16" rx="4" fill="#0a0c10" />
        <rect x="331" y="71" width="50" height="14" rx="3" fill="#0f1218" />
        <motion.rect x="332" y="74" width="6" height="8" rx="1"
          fill={accentColor} fillOpacity="0.7"
          animate={{ x: [332, 372, 332] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.rect x="331" y="71" width="50" height="14" rx="3"
          fill={accentColor} fillOpacity="0.05"
          animate={{ fillOpacity: [0.03, 0.10, 0.03] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M 326,72 L 326,90" fill="none" stroke={jt} strokeWidth="1.2" strokeOpacity="0.4" />
        {[76,80,84].map(y => <path key={y} d={`M 326,${y} L 330,${y}`} fill="none" stroke={jt} strokeWidth="0.8" strokeOpacity="0.3" />)}
        <path d="M 386,72 L 386,90" fill="none" stroke={jt} strokeWidth="1.2" strokeOpacity="0.4" />
        {[76,80,84].map(y => <path key={y} d={`M 382,${y} L 386,${y}`} fill="none" stroke={jt} strokeWidth="0.8" strokeOpacity="0.3" />)}
        <rect x="352" y="53" width="8" height="9" rx="2" fill={jt} />
        <motion.circle cx="356" cy="50" r="5" fill={accentColor}
          animate={{ fillOpacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
      <motion.ellipse cx="356" cy="149" rx="34" ry="6" fill="#000000" fillOpacity="0.18"
        animate={{ rx: [34, 38, 34], fillOpacity: [0.13, 0.20, 0.13] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

function CuteRobot({ accentColor }) {
  const w0 = '#f0f4f8'; const w1 = '#dce6f0'; const wh = '#fafcff';
  return (
    <>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="322" cy="150" rx="8" ry="12" fill={w1} />
        <ellipse cx="322" cy="150" rx="6" ry="10" fill={w0} />
        <ellipse cx="390" cy="150" rx="8" ry="12" fill={w1} />
        <ellipse cx="390" cy="150" rx="6" ry="10" fill={w0} />
        <ellipse cx="356" cy="152" rx="22" ry="16" fill={w1} />
        <ellipse cx="356" cy="151" rx="20" ry="14" fill={w0} />
        <path d="M 340,145 L 372,144" fill="none" stroke={wh} strokeWidth="1.5" strokeOpacity="0.5" />
        <motion.path d="M 356,158 C 352,154 346,152 346,156 C 346,159 349,161 356,166 C 363,161 366,159 366,156 C 366,152 360,154 356,158 Z"
          fill={accentColor} fillOpacity="0.6"
          animate={{ fillOpacity: [0.35, 0.8, 0.35] }}
          style={{ transformOrigin: '356px 158px' }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="349" y="131" width="14" height="10" rx="4" fill={w1} />
        <rect x="350" y="132" width="12" height="8" rx="3" fill={w0} />
        <circle cx="356" cy="95" r="42" fill={w1} />
        <circle cx="356" cy="94" r="40" fill={w0} />
        <ellipse cx="344" cy="74" rx="16" ry="11" fill={wh} fillOpacity="0.5" transform="rotate(-12 344 74)" />
        <circle cx="340" cy="94" r="14" fill="#0c0d12" />
        <circle cx="340" cy="94" r="11" fill="#12141c" />
        <motion.circle cx="340" cy="94" r="11" fill="#12141c"
          animate={{ scaleY: [1, 0.05, 1] }} transition={{ duration: 5, delay: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="334" cy="88" r="4" fill="white" fillOpacity="0.55" />
        <circle cx="344" cy="100" r="2" fill="white" fillOpacity="0.2" />
        <circle cx="372" cy="94" r="14" fill="#0c0d12" />
        <circle cx="372" cy="94" r="11" fill="#12141c" />
        <motion.circle cx="372" cy="94" r="11" fill="#12141c"
          animate={{ scaleY: [1, 0.05, 1] }} transition={{ duration: 5, delay: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="366" cy="88" r="4" fill="white" fillOpacity="0.55" />
        <ellipse cx="325" cy="106" rx="8" ry="5" fill="#ffb3c6" fillOpacity="0.4" />
        <ellipse cx="387" cy="106" rx="8" ry="5" fill="#ffb3c6" fillOpacity="0.4" />
        <path d="M 346,114 Q 356,122 366,114" fill="none" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="356" y1="53" x2="356" y2="62" stroke="#b0c4d6" strokeWidth="2.5" strokeLinecap="round" />
        <motion.circle cx="356" cy="50" r="5" fill={accentColor}
          animate={{ fillOpacity: [0.5, 1, 0.5], r: [5, 6.5, 5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
      <motion.ellipse cx="356" cy="166" rx="28" ry="5" fill="#000000" fillOpacity="0.14"
        animate={{ rx: [28, 32, 28] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

function SlimRobot({ accentColor }) {
  const w0 = '#eef2f7'; const w1 = '#d8e4ee'; const jt = '#a8bece';
  return (
    <>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M 337,118 C 328,122 322,130 324,140 C 325,148 330,152 334,150 L 335,140 C 332,136 332,128 336,122 Z" fill={w1} />
        <ellipse cx="333" cy="152" rx="7" ry="6" fill={w1} />
        <path d="M 375,118 C 384,122 390,130 388,140 C 387,148 382,152 378,150 L 377,140 C 380,136 180,128 176,122 Z" fill={w1} />
        <ellipse cx="379" cy="152" rx="7" ry="6" fill={w1} />
        <path d="M 337,108 C 335,105 335,100 337,97 C 339,94 344,92 356,92 C 368,92 373,94 375,97 C 377,100 377,105 375,108 L 373,138 C 371,141 367,143 356,143 C 345,143 341,141 339,138 Z" fill={w1} />
        <path d="M 339,108 C 337,105 337,100 339,97 C 341,94 346,92 356,92 C 366,92 371,94 373,97 C 375,100 375,105 373,108 L 371,138 C 369,141 365,143 356,143 C 347,143 343,141 341,138 Z" fill={w0} />
        <motion.rect x="345" y="112" width="22" height="4" rx="2"
          fill={accentColor} fillOpacity="0.5"
          animate={{ fillOpacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.rect x="348" y="120" width="16" height="3" rx="1.5"
          fill={accentColor} fillOpacity="0.3"
          animate={{ fillOpacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 2.4, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="349" y="82" width="14" height="12" rx="5" fill={w1} />
        <rect x="350" y="83" width="12" height="10" rx="4" fill={w0} />
        <ellipse cx="356" cy="62" rx="22" ry="28" fill={w1} />
        <ellipse cx="356" cy="62" rx="20" ry="26" fill={w0} />
        <ellipse cx="348" cy="46" rx="10" ry="7" fill="white" fillOpacity="0.45" transform="rotate(-15 348 46)" />
        <motion.rect x="338" y="57" width="12" height="7" rx="3.5" fill="#0a0c10"
          animate={{ scaleX: [1, 0.1, 1] }} transition={{ duration: 5, delay: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '344px 60.5px' }}
        />
        <circle cx="341" cy="58" r="2.5" fill="white" fillOpacity="0.5" />
        <motion.rect x="362" y="57" width="12" height="7" rx="3.5" fill="#0a0c10"
          animate={{ scaleX: [1, 0.1, 1] }} transition={{ duration: 5, delay: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '368px 60.5px' }}
        />
        <circle cx="365" cy="58" r="2.5" fill="white" fillOpacity="0.5" />
        <path d="M 350,76 L 362,76" fill="none" stroke={jt} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5" />
      </motion.g>
      <motion.ellipse cx="356" cy="145" rx="28" ry="5" fill="#000000" fillOpacity="0.14"
        animate={{ rx: [28, 32, 28], fillOpacity: [0.10, 0.18, 0.10] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

function TeddyRobot({ accentColor }) {
  const w0 = '#e8e0d8'; const w1 = '#d4c8bc'; const w2 = '#bca898'; const wh = '#f8f4f0'; const jt = '#a89080';
  return (
    <>
      <motion.ellipse cx="356" cy="110" rx="44" ry="66"
        fill={accentColor} fillOpacity="0.04"
        animate={{ fillOpacity: [0.02, 0.08, 0.02] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="325" cy="135" rx="12" ry="18" fill={w1} />
        <ellipse cx="325" cy="134" rx="10" ry="16" fill={w0} />
        <ellipse cx="323" cy="150" rx="9" ry="8" fill={w1} />
        <ellipse cx="387" cy="135" rx="12" ry="18" fill={w1} />
        <ellipse cx="387" cy="134" rx="10" ry="16" fill={w0} />
        <ellipse cx="389" cy="150" rx="9" ry="8" fill={w1} />
        <ellipse cx="356" cy="138" rx="28" ry="24" fill={w1} />
        <ellipse cx="356" cy="136" rx="26" ry="22" fill={w0} />
        <ellipse cx="356" cy="138" rx="16" ry="14" fill={w2} fillOpacity="0.5" />
        <ellipse cx="356" cy="136" rx="14" ry="12" fill={w1} fillOpacity="0.6" />
        {[[-10,-8],[10,-8],[0,-4],[-10,4],[10,4]].map(([dx,dy],i) => (
          <circle key={i} cx={356+dx} cy={138+dy} r="1.5" fill={jt} fillOpacity="0.7" />
        ))}
        <motion.circle cx="356" cy="138" r="6"
          fill={accentColor} fillOpacity="0.6"
          animate={{ fillOpacity: [0.3, 0.85, 0.3], r: [6, 7.5, 6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="356" cy="138" r="3" fill="white" fillOpacity="0.2" />
        <path d="M 334,120 C 340,117 348,116 356,116 C 364,116 372,117 378,120" fill="none" stroke={wh} strokeWidth="1.8" strokeOpacity="0.6" strokeLinecap="round" />
        <ellipse cx="356" cy="115" rx="11" ry="7" fill={w1} />
        <ellipse cx="356" cy="114" rx="9" ry="6" fill={w0} />
        <circle cx="356" cy="86" r="32" fill={w1} />
        <circle cx="356" cy="85" r="30" fill={w0} />
        <ellipse cx="346" cy="68" rx="13" ry="9" fill={wh} fillOpacity="0.5" transform="rotate(-15 346 68)" />
        <circle cx="330" cy="60" r="14" fill={w1} />
        <circle cx="330" cy="60" r="12" fill={w0} />
        <circle cx="330" cy="60" r="7" fill={accentColor} fillOpacity="0.3" />
        <circle cx="382" cy="60" r="14" fill={w1} />
        <circle cx="382" cy="60" r="12" fill={w0} />
        <circle cx="382" cy="60" r="7" fill={accentColor} fillOpacity="0.3" />
        <ellipse cx="356" cy="96" rx="14" ry="10" fill={w2} fillOpacity="0.65" />
        <ellipse cx="356" cy="95" rx="12" ry="8" fill={w1} fillOpacity="0.7" />
        <path d="M 353,90 L 356,94 L 359,90 Z" fill={jt} />
        <path d="M 350,97 Q 356,103 362,97" fill="none" stroke={jt} strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
        <circle cx="342" cy="80" r="10" fill="#0a0c10" />
        <motion.circle cx="342" cy="80" r="8" fill={accentColor} fillOpacity="0.2"
          animate={{ fillOpacity: [0.1, 0.3, 0.1], r: [8, 9, 8] }}
          transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="342" cy="80" r="6" fill="#141820" />
        <motion.circle cx="342" cy="80" r="6" fill="#141820"
          animate={{ scaleY: [1, 0.06, 1] }} transition={{ duration: 5, delay: 3, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="337" cy="75" r="3" fill="white" fillOpacity="0.5" />
        <circle cx="370" cy="80" r="10" fill="#0a0c10" />
        <motion.circle cx="370" cy="80" r="8" fill={accentColor} fillOpacity="0.2"
          animate={{ fillOpacity: [0.1, 0.3, 0.1], r: [8, 9, 8] }}
          transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="370" cy="80" r="6" fill="#141820" />
        <motion.circle cx="370" cy="80" r="6" fill="#141820"
          animate={{ scaleY: [1, 0.06, 1] }} transition={{ duration: 5, delay: 3, repeat: Infinity, ease: 'easeInOut' }} />
        <circle cx="365" cy="75" r="3" fill="white" fillOpacity="0.5" />
        <path d="M 340,122 L 372,122" fill="none" stroke={jt} strokeWidth="0.8" strokeOpacity="0.4" />
      </motion.g>
      <motion.ellipse cx="356" cy="161" rx="32" ry="6" fill="#000000" fillOpacity="0.16"
        animate={{ rx: [32, 36, 32], fillOpacity: [0.12, 0.20, 0.12] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

function HumanoidCarousel({ accentColor }) {
  return <SimCarousel items={[
    { Component: ClassicRobot, label: 'e.g. Classic' },
    { Component: BoxyRobot,   label: 'e.g. Boxy' },
    { Component: CuteRobot,   label: 'e.g. Cute' },
    { Component: TeddyRobot,  label: 'e.g. Teddy' },
  ]} accentColor={accentColor} />;
}

function SimulationVisual({ simulation }) {
  switch (simulation.id) {
    case 'voice':    return <VoiceVisual      accentColor={simulation.accentColor} />;
    case 'luna':     return <LunaCarousel     accentColor={simulation.accentColor} />;
    case 'bloom':    return <BloomCarousel    accentColor={simulation.accentColor} />;
    case 'pebble':   return <PebbleCarousel   accentColor={simulation.accentColor} />;
    case 'humanoid': return <HumanoidCarousel accentColor={simulation.accentColor} />;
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

// ─── Effectiveness Rating ──────────────────────────────────────────────────────

const EFFECTIVENESS_OPTIONS = [
  '1 — Would not help',
  '2 — Probably not',
  '3 — Might help',
  '4 — Likely would',
  '5 — Definitely would',
];

function ComfortRating({ value, onChange, accentColor }) {
  return (
    <div className="flex flex-col gap-2">
      {EFFECTIVENESS_OPTIONS.map((label, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className="w-full py-3 px-4 rounded-xl text-sm text-left leading-snug transition-all cursor-pointer"
          style={
            value === i + 1
              ? { background: `${accentColor}28`, border: `1px solid ${accentColor}60`, color: accentColor }
              : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }
          }
        >
          {label}
        </button>
      ))}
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
              {simulation.subtitle && (
                <p className="text-white/55" style={{ fontSize: '1.05rem', letterSpacing: '0.01em' }}>{simulation.subtitle}</p>
              )}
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
              <h2 className="text-2xl font-light text-white/88">How effective was this form?</h2>
              <p className="text-stone-400 text-sm leading-relaxed">
                Focus on the physical form — not the conversation content. There's no right answer.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-sm font-bold text-stone-300">
                How effective do you think this form would be at helping you go to sleep?
              </label>
              <ComfortRating value={localComfort} onChange={setLocalComfort} accentColor={accentColor} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-stone-300">
                Why do you think so, and is there a specific form you'd find more or less effective?
              </label>
              <textarea rows={4} value={localNote} onChange={(e) => setLocalNote(e.target.value)}
                placeholder=""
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
