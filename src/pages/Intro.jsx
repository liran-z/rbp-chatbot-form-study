import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from '../components/StarField';

function WaveformDecor() {
  return (
    <div className="flex items-end gap-[3px] h-8 opacity-30">
      {[4, 8, 14, 10, 18, 12, 7, 16, 9, 13, 6, 11, 15, 8, 5].map((h, i) => (
        <motion.div
          key={i}
          className="w-1 bg-amber-400 rounded-full"
          style={{ height: `${h * 2}px` }}
          animate={{ scaleY: [1, 1.5, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.09, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// Animated bedroom that reveals element-by-element
function BedroomScene({ step }) {
  // step controls which elements are visible (0=none, 1=walls+window, 2=bed, 3=desk+nightstand, 4=lamp+person)
  const show = (minStep) => step >= minStep;

  return (
    <div className="relative w-full mx-auto">
      <svg viewBox="0 0 640 380" className="w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Warm terracotta wall */}
          <linearGradient id="iWallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#1c1008" />
            <stop offset="100%" stopColor="#281808" />
          </linearGradient>
          {/* Lamp warm glow — main light source from right */}
          <radialGradient id="iLampGlow" cx="88%" cy="34%" r="58%">
            <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0.50" />
            <stop offset="28%"  stopColor="#d97706" stopOpacity="0.24" />
            <stop offset="60%"  stopColor="#92400e" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>
          {/* Ceiling bounce */}
          <radialGradient id="iCeilBounce" cx="85%" cy="0%" r="55%">
            <stop offset="0%"   stopColor="#fbbf24" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>
          {/* Night sky */}
          <linearGradient id="iSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#010208" />
            <stop offset="100%" stopColor="#030412" />
          </linearGradient>
          {/* Lamp shade glow */}
          <radialGradient id="iShadeGlow" cx="50%" cy="65%" r="52%">
            <stop offset="0%"   stopColor="#fde68a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.14" />
          </radialGradient>
          {/* Duvet — warm cream/sand */}
          <linearGradient id="iDuvetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#ddd0b8" />
            <stop offset="100%" stopColor="#c8bca0" />
          </linearGradient>
          {/* Headboard honey wood */}
          <linearGradient id="iHBoard" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#a06838" />
            <stop offset="100%" stopColor="#7a4c22" />
          </linearGradient>
          {/* Furniture wood — warm honey */}
          <linearGradient id="iWoodLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#b07838" />
            <stop offset="100%" stopColor="#885820" />
          </linearGradient>
          <linearGradient id="iWoodDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#8a5020" />
            <stop offset="100%" stopColor="#6a3c14" />
          </linearGradient>
          {/* Rug */}
          <radialGradient id="iRugGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#7a4c24" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3a1e08" stopOpacity="0.25" />
          </radialGradient>
          {/* Curtains — warm linen/terracotta */}
          <linearGradient id="iCurtainL" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%"   stopColor="#2e1e10" />
            <stop offset="100%" stopColor="#3a2818" />
          </linearGradient>
          <linearGradient id="iCurtainR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#2e1e10" />
            <stop offset="100%" stopColor="#3a2818" />
          </linearGradient>
          {/* Nightstand */}
          <linearGradient id="iNS" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#b07838" />
            <stop offset="100%" stopColor="#885820" />
          </linearGradient>
        </defs>

        {/* ── Base wall & ambient lighting ── */}
        <rect x="0" y="0" width="640" height="380" fill="url(#iWallGrad)" />
        <rect x="0" y="0" width="640" height="380" fill="url(#iLampGlow)" />
        <rect x="0" y="0" width="640" height="160" fill="url(#iCeilBounce)" />
        {/* Wall baseboard */}
        <rect x="0" y="350" width="640" height="6" fill="#1a1208" />
        {/* Floor */}
        <rect x="0" y="356" width="640" height="24" fill="#100c07" />
        {/* Rug */}
        <ellipse cx="310" cy="364" rx="250" ry="16" fill="url(#iRugGrad)" />
        <ellipse cx="310" cy="364" rx="200" ry="12" fill="none" stroke="#7a4a24" strokeWidth="1.2" strokeOpacity="0.3" />
        <ellipse cx="310" cy="364" rx="150" ry="9"  fill="none" stroke="#7a4a24" strokeWidth="0.8" strokeOpacity="0.2" />

        {/* ── Window + gallery frames (reveals at step 1) ── */}
        {show(1) && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.1 }}>
            {/* Window recess shadow */}
            <rect x="42" y="14" width="190" height="162" rx="5" fill="#06060c" />
            {/* Window frame */}
            <rect x="52" y="22" width="170" height="146" rx="3" fill="#09091e" stroke="#281e10" strokeWidth="3.5" />
            {/* Night sky */}
            <rect x="58" y="28" width="158" height="134" fill="url(#iSkyGrad)" />
            {/* Moon crescent */}
            <circle cx="186" cy="82" r="26" fill="#fffbe8" fillOpacity="0.95" />
            <circle cx="199" cy="74" r="20" fill="#03030e" />
            <circle cx="186" cy="82" r="40" fill="#fef3c7" fillOpacity="0.07" />
            {/* Stars through window */}
            <circle cx="66"  cy="38" r="1.6" fill="white" fillOpacity="0.95" />
            <circle cx="84"  cy="58" r="1.1" fill="white" fillOpacity="0.80" />
            <circle cx="102" cy="34" r="1.8" fill="white" fillOpacity="0.90" />
            <circle cx="64"  cy="108" r="1.1" fill="white" fillOpacity="0.75" />
            <circle cx="120" cy="90" r="1.4" fill="white" fillOpacity="0.65" />
            <circle cx="80"  cy="136" r="1.0" fill="white" fillOpacity="0.70" />
            <circle cx="140" cy="46" r="1.2" fill="white" fillOpacity="0.82" />
            <circle cx="160" cy="110" r="1.5" fill="white" fillOpacity="0.60" />
            <circle cx="76"  cy="72" r="1.0" fill="white" fillOpacity="0.55" />
            <circle cx="112" cy="128" r="1.0" fill="white" fillOpacity="0.62" />
            <circle cx="148" cy="66" r="1.3" fill="white" fillOpacity="0.72" />
            <circle cx="96"  cy="154" r="0.9" fill="white" fillOpacity="0.50" />
            <circle cx="166" cy="142" r="1.0" fill="white" fillOpacity="0.55" />
            {/* Window cross bars */}
            <line x1="137" y1="22" x2="137" y2="168" stroke="#281e10" strokeWidth="3" />
            <line x1="52"  y1="95" x2="222" y2="95" stroke="#281e10" strokeWidth="3" />
            {/* Windowsill */}
            <path d="M 40,168 L 234,168 L 238,178 L 36,178 Z" fill="#7a5020" />
            <rect x="40" y="168" width="194" height="6" rx="1" fill="#9a6830" />
            {/* Curtains — warm linen */}
            <path d="M 42,14 C 48,52 40,92 48,124 C 52,144 48,166 46,178 L 64,178 C 66,158 70,134 66,110 C 60,76 70,38 62,14 Z"
              fill="url(#iCurtainL)" />
            <path d="M 234,14 C 228,52 236,92 228,124 C 224,144 228,166 230,178 L 212,178 C 210,158 206,134 210,110 C 216,76 206,38 214,14 Z"
              fill="url(#iCurtainR)" />
            {/* Curtain rod */}
            <rect x="36" y="10" width="204" height="7" rx="3.5" fill="#7a5428" />
            <circle cx="36"  cy="13.5" r="6" fill="#9a6c38" />
            <circle cx="240" cy="13.5" r="6" fill="#9a6c38" />

            {/* ── Gallery wall frames ── */}
            {/* Frame A — portrait */}
            <rect x="254" y="14" width="44" height="58" rx="2" fill="#6a4420" stroke="#9a6c34" strokeWidth="2" />
            <rect x="258" y="18" width="36" height="50" rx="1" fill="#130e08" />
            <rect x="261" y="21" width="30" height="44" rx="1" fill="#1e1608" fillOpacity="0.8" />
            {/* Frame B — landscape */}
            <rect x="308" y="18" width="66" height="46" rx="2" fill="#5a3818" stroke="#8a6030" strokeWidth="2" />
            <rect x="312" y="22" width="58" height="38" rx="1" fill="#100c08" />
            <rect x="315" y="25" width="52" height="32" rx="1" fill="#1a1208" fillOpacity="0.8" />
            {/* Frame C — small square */}
            <rect x="384" y="12" width="36" height="36" rx="2" fill="#7a5428" stroke="#a87840" strokeWidth="1.5" />
            <rect x="388" y="16" width="28" height="28" rx="1" fill="#120e06" />
            {/* Frame D — portrait narrow */}
            <rect x="430" y="16" width="30" height="50" rx="2" fill="#5a3818" stroke="#7a5028" strokeWidth="1.5" />
            <rect x="434" y="20" width="22" height="42" rx="1" fill="#0e0a06" />
            {/* Frame E — small landscape */}
            <rect x="254" y="82" width="54" height="38" rx="2" fill="#7a5428" stroke="#9a7038" strokeWidth="1.5" />
            <rect x="258" y="86" width="46" height="30" rx="1" fill="#120e08" />
          </motion.g>
        )}

        {/* ── Desk (left side, step 3) ── */}
        {show(3) && (
          <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.1 }}>
            {/* Desk top surface */}
            <path d="M 42,222 L 232,222 L 234,232 L 40,232 Z" fill="url(#iWoodLight)" />
            <rect x="40" y="218" width="194" height="7" rx="2" fill="#c87838" />
            {/* Desk top highlight */}
            <path d="M 44,220 C 90,218 180,218 228,220" fill="none" stroke="#d89848" strokeWidth="1.5" strokeOpacity="0.5" />
            {/* Desk legs */}
            <rect x="46"  y="232" width="12" height="118" rx="3" fill="url(#iWoodDark)" />
            <rect x="218" y="232" width="12" height="118" rx="3" fill="url(#iWoodDark)" />
            {/* Desk crossbar */}
            <rect x="52" y="300" width="172" height="8" rx="3" fill="#8a5020" />
            {/* Desk drawer */}
            <rect x="88" y="235" width="88" height="26" rx="3" fill="#9a6028" stroke="#b07838" strokeWidth="0.8" />
            <path d="M 122,246 C 122,243 125,242 132,242 C 139,242 142,243 142,246"
              fill="none" stroke="#c88040" strokeWidth="2" strokeLinecap="round" />
            {/* Book on desk */}
            <rect x="56" y="210" width="36" height="10" rx="2" fill="#4a6080" />
            <rect x="57" y="208" width="34" height="10" rx="2" fill="#506878" />
            <rect x="94" y="212" width="28" height="8" rx="1.5" fill="#705040" />
            {/* Small plant on desk */}
            <path d="M 190,213 C 186,209 182,205 186,202 C 188,199 192,200 193,204 C 193,200 197,198 200,201 C 203,204 200,209 196,213 Z"
              fill="#3a6840" />
            <rect x="190" y="213" width="8" height="7" rx="2" fill="#8a6038" />
            {/* Lamp on desk — small */}
            <path d="M 152,220 L 154,196 L 158,196 L 160,220 Z" fill="#7a5028" />
            <path d="M 144,196 C 142,191 144,184 156,183 C 168,184 170,191 168,196 Z"
              fill="#d89030" fillOpacity="0.6" />
            <ellipse cx="156" cy="187" rx="6" ry="5" fill="#fde68a" fillOpacity="0.65" />
          </motion.g>
        )}

        {/* ── Bed (step 2) ── */}
        {show(2) && (
          <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0 }}>
            {/* Headboard — honey wood with panel dividers */}
            <path d="M 232,178 C 232,168 240,163 256,163 L 614,163 C 630,163 638,168 638,178 L 638,214 L 232,214 Z"
              fill="url(#iHBoard)" />
            <path d="M 246,175 C 246,170 250,167 258,167 L 610,167 C 618,167 622,170 622,175 L 622,211 L 246,211 Z"
              fill="#8a5420" />
            {[376, 494].map((x, i) => (
              <rect key={i} x={x} y="168" width="3" height="43" rx="1" fill="#6a3e14" fillOpacity="0.55" />
            ))}
            <path d="M 258,163 C 390,158 520,158 608,163"
              fill="none" stroke="#c08040" strokeWidth="3" strokeOpacity="0.65" />
            {/* Bottom shadow strip */}
            <rect x="232" y="210" width="406" height="5" rx="0" fill="#3a2010" fillOpacity="0.5" />

            {/* Bed frame sides */}
            <rect x="230" y="208" width="20" height="162" rx="4" fill="#7a4c20" />
            <rect x="618" y="208" width="20" height="162" rx="4" fill="#7a4c20" />

            {/* Mattress */}
            <rect x="244" y="212" width="384" height="152" rx="5" fill="#2e1e0e" />

            {/* Sheets — warm cream */}
            <rect x="252" y="218" width="368" height="140" rx="4" fill="#ece0cc" />
            <path d="M 256,224 C 380,222 516,222 616,224" fill="none" stroke="#d8ccb8" strokeWidth="1" strokeOpacity="0.5" />

            {/* Left pillow */}
            <path d="M 266,226 C 262,226 258,230 258,236 L 258,276 C 258,281 262,284 266,284 L 408,284 C 413,284 416,281 416,276 L 416,236 C 416,230 413,226 408,226 Z"
              fill="#e0d4c0" />
            <path d="M 269,229 C 266,229 263,232 263,236 L 263,274 C 263,278 266,281 269,281 L 405,281 C 408,281 411,278 411,274 L 411,236 C 411,232 408,229 405,229 Z"
              fill="#f4ece0" />
            <ellipse cx="337" cy="242" rx="60" ry="17" fill="white" fillOpacity="0.2" />
            <path d="M 266,257 Q 337,252 414,257" fill="none" stroke="#ccc0ac" strokeWidth="1" strokeOpacity="0.5" />

            {/* Right pillow */}
            <path d="M 424,228 C 420,228 416,232 416,237 L 416,278 C 416,283 420,286 424,286 L 562,286 C 567,286 570,283 570,278 L 570,237 C 570,232 567,228 562,228 Z"
              fill="#ece0cc" />
            <path d="M 427,231 C 424,231 421,234 421,238 L 421,276 C 421,280 424,283 427,283 L 559,283 C 562,283 565,280 565,276 L 565,238 C 565,234 562,231 559,231 Z"
              fill="#f8f0e4" />
            <ellipse cx="493" cy="246" rx="52" ry="14" fill="white" fillOpacity="0.18" />

            {/* Duvet — warm sand/cream */}
            <path d="M 252,282 L 252,364 C 252,364 260,370 270,370 L 634,370 C 634,370 640,366 640,362 L 640,282 Z"
              fill="url(#iDuvetGrad)" />
            {/* Duvet turned-down fold */}
            <path d="M 252,282 C 380,274 524,274 640,282 L 640,300 C 524,292 380,292 252,300 Z"
              fill="#ccc0a8" />
            <path d="M 258,282 C 384,276 522,276 636,282"
              fill="none" stroke="#ddd0bc" strokeWidth="1.8" strokeOpacity="0.7" />
            {/* Quilting lines */}
            {[310, 390, 470, 550].map((x, i) => (
              <path key={i} d={`M ${x} 300 C ${x+6} 322 ${x-5} 344 ${x+4} 364`}
                fill="none" stroke="#b0a490" strokeWidth="0.8" strokeOpacity="0.4" />
            ))}
            <path d="M 254,332 C 384,325 524,325 638,332"
              fill="none" stroke="#b8ac98" strokeWidth="0.9" strokeOpacity="0.35" />
            {/* Cozy throw blanket in corner */}
            <path d="M 252,314 C 280,307 320,310 342,321 C 354,328 348,364 330,368 L 252,368 Z"
              fill="#a89070" fillOpacity="0.55" />
            <path d="M 256,318 C 282,312 316,314 338,323"
              fill="none" stroke="#c0a880" strokeWidth="1.1" strokeOpacity="0.45" />
            <path d="M 254,334 C 282,329 318,331 340,339"
              fill="none" stroke="#c0a880" strokeWidth="1.0" strokeOpacity="0.35" />
          </motion.g>
        )}

        {/* ── Nightstand + small plant (step 3) ── */}
        {show(3) && (
          <motion.g initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
            {/* Nightstand body */}
            <path d="M 620,216 C 620,211 625,207 632,207 L 638,207 C 638,207 640,210 640,214 L 640,372 L 620,372 Z"
              fill="url(#iNS)" />
            {/* Top surface */}
            <path d="M 615,205 C 615,201 620,198 628,198 L 638,198 C 640,200 640,203 640,206 L 640,218 L 615,218 Z"
              fill="#c08840" />
            <path d="M 617,200 C 624,198 632,198 638,200" fill="none" stroke="#d09850" strokeWidth="1.2" strokeOpacity="0.5" />
            {/* Drawer */}
            <rect x="622" y="270" width="18" height="32" rx="3" fill="#7a5020" stroke="#9a6830" strokeWidth="0.8" />
            <path d="M 625,285 C 625,282 628,281 631,281 C 634,281 637,282 637,285"
              fill="none" stroke="#c07838" strokeWidth="1.8" strokeLinecap="round" />
            {/* Left shadow edge */}
            <line x1="620" y1="216" x2="620" y2="372" stroke="#6a4018" strokeWidth="2" strokeOpacity="0.4" />

            {/* Small potted plant (left of bed, on floor) */}
            <path d="M 218,310 C 210,300 202,288 208,280 C 212,274 220,275 223,282 C 223,274 232,271 236,278 C 240,285 234,298 226,308 Z"
              fill="#2e6430" fillOpacity="0.88" />
            <path d="M 220,308 C 205,297 202,280 210,273" fill="none" stroke="#1e4c20" strokeWidth="1.5" strokeOpacity="0.5" />
            <rect x="214" y="310" width="18" height="14" rx="4" fill="#8a5028" />
            <rect x="215" y="310" width="16" height="5" rx="2" fill="#a06030" />
          </motion.g>
        )}

        {/* ── Lamp — no person (step 4) ── */}
        {show(4) && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.0 }}>
            {/* Lamp base — organic rounded */}
            <path d="M 616,200 C 609,195 605,187 608,179 C 611,171 619,168 627,168 C 635,168 643,171 646,179 C 649,187 645,195 638,200 Z"
              fill="#9a6028" />
            <ellipse cx="627" cy="202" rx="16" ry="5" fill="#7a4818" />
            {/* Stem */}
            <path d="M 624,168 C 623,157 623,141 624,128 L 630,128 C 631,141 631,157 630,168 Z"
              fill="#8a5220" />
            {/* Shade dome */}
            <path d="M 600,128 C 593,120 590,105 595,94 C 600,83 611,78 627,78 C 643,78 654,83 659,94 C 664,105 661,120 654,128 Z"
              fill="#d09030" fillOpacity="0.28" />
            <path d="M 604,128 C 598,121 596,107 600,97 C 604,87 613,83 627,83 C 641,83 650,87 654,97 C 658,107 656,121 650,128 Z"
              fill="url(#iShadeGlow)" fillOpacity="0.78" />
            <path d="M 600,128 C 593,120 590,105 595,94 C 600,83 611,78 627,78 C 643,78 654,83 659,94 C 664,105 661,120 654,128 Z"
              fill="none" stroke="#e8b84a" strokeWidth="1.5" strokeOpacity="0.55" />
            <motion.ellipse cx="627" cy="108" rx="12" ry="10"
              fill="#fde68a" fillOpacity="0.82"
              animate={{ fillOpacity: [0.62, 1.0, 0.62] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path d="M 602,128 Q 627,134 652,128" fill="none" stroke="#d4a030" strokeWidth="1.5" strokeOpacity="0.4" />
            {/* Downward light cone */}
            <path d="M 606,128 C 614,156 616,190 614,210 L 640,210 C 638,190 640,156 648,128 Z"
              fill="#fde68a" fillOpacity="0.04" />

            {/* Clock on nightstand top */}
            <rect x="620" y="222" width="20" height="26" rx="3" fill="#0e0907" stroke="#2e1e08" strokeWidth="0.9" />
            <text x="630" y="239" textAnchor="middle" fill="#ff5050" fontSize="8.5" fontFamily="monospace" fontWeight="bold">1:07</text>
          </motion.g>
        )}

        {/* Lamp glow overlay */}
        {show(4) && (
          <motion.ellipse cx="627" cy="168" rx="100" ry="88"
            fill="#f59e0b" fillOpacity="0.05"
            animate={{ fillOpacity: [0.04, 0.09, 0.04] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </svg>
    </div>
  );
}

const NARRATION = [
  { text: "It's 1am.", delay: 300 },
  { text: "You meant to sleep by 11.", delay: 1600 },
  { text: "You're still scrolling.", delay: 3000 },
  { text: "This happens every night.", delay: 4400 },
];

export default function Intro() {
  const navigate = useNavigate();
  const [sceneStep, setSceneStep] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [showCTA, setShowCTA] = useState(false);

  useEffect(() => {
    // Reveal bedroom step-by-step
    const steps = [
      setTimeout(() => setSceneStep(1), 300),   // window + walls
      setTimeout(() => setSceneStep(2), 900),   // bed
      setTimeout(() => setSceneStep(3), 1600),  // nightstand + desk
      setTimeout(() => setSceneStep(4), 2400),  // lamp + person
    ];

    // Narration text lines
    const lineTimers = NARRATION.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay + 2800)
    );

    // CTA
    const ctaTimer = setTimeout(() => setShowCTA(true), 9000);

    return () => {
      steps.forEach(clearTimeout);
      lineTimers.forEach(clearTimeout);
      clearTimeout(ctaTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-8"
      style={{ background: '#070b14' }}>
      <StarField />

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center gap-6">
        {/* Bedroom illustration */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="w-full rounded-2xl overflow-hidden"
          style={{ boxShadow: '0 0 80px rgba(200,120,30,0.14), 0 4px 40px rgba(0,0,0,0.7)' }}
        >
          <BedroomScene step={sceneStep} />
        </motion.div>

        {/* Narration lines */}
        <div className="flex flex-col items-center gap-2 min-h-[110px]">
          {NARRATION.map((line, i) => (
            <AnimatePresence key={i}>
              {visibleLines > i && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className={`text-center font-light tracking-wide ${
                    i === 0 ? 'text-2xl text-amber-100' :
                    i === NARRATION.length - 1 ? 'text-lg text-amber-300/80' :
                    'text-xl text-stone-300'
                  }`}
                >
                  {line.text}
                </motion.p>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* CTA */}
        <AnimatePresence>
          {showCTA && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center gap-5"
            >
              <WaveformDecor />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-stone-400 text-sm text-center max-w-sm leading-relaxed"
              >
                What if an AI companion could help you wind down?
                <br />
                Try 5 different forms it could take — and tell us which feels right.
              </motion.p>
              <motion.button
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/hub')}
                className="px-10 py-3.5 rounded-full text-sm tracking-widest uppercase transition-colors cursor-pointer font-medium"
                style={{
                  background: 'rgba(245,158,11,0.15)',
                  border: '1px solid rgba(245,158,11,0.40)',
                  color: '#fcd34d',
                }}
              >
                Begin Exploring →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
