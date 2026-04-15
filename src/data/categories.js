// ─────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH FOR ALL CONCEPT CONTENT
// Edit this file to update names, descriptions, scenarios, and images.
// ─────────────────────────────────────────────────────────────────

export const categories = [
  {
    id: 'voice',
    name: 'No Physical Body',
    tagline: 'Just a voice in the dark.',
    emoji: '🌊',
    color: 'from-indigo-900/60 to-indigo-950/80',
    borderColor: 'border-indigo-500/30',
    accentColor: '#6366f1',
    description:
      'The AI has no physical form. It speaks to you softly in the room — a voice without a body, present but invisible.',
    scenario:
      'It\'s 1am. You\'re in bed, still scrolling. A calm voice gently says: "You\'ve been up for a while now. How are you feeling?"',
    // Replace with real image path when available: '/src/assets/category-voice.png'
    image: null,
    hasSubVariants: false,
    subVariants: [
      {
        id: 'voice-warm',
        name: 'Warm & Conversational',
        description: 'A soft, friendly voice — like a caring friend checking in.',
        image: null,
      },
      {
        id: 'voice-calm',
        name: 'Calm & Minimal',
        description: 'Brief, gentle check-ins. Speaks only when needed.',
        image: null,
      },
      {
        id: 'voice-chime',
        name: 'Chime & Tone',
        description: 'No words — soft audio cues and tones to guide you toward sleep.',
        image: null,
      },
    ],
  },
  {
    id: 'robot',
    name: 'Robot Companion',
    tagline: 'A little friend on your bedside table.',
    emoji: '🤖',
    color: 'from-rose-900/60 to-rose-950/80',
    borderColor: 'border-rose-500/30',
    accentColor: '#f43f5e',
    description:
      'A small physical robot sits on your nightstand. It has a face and can express itself — nodding, glowing, or gently moving to communicate.',
    scenario:
      'You reach for your phone at 1am. The small robot on your nightstand turns its head toward you, its eyes glowing softly amber: "Still awake?"',
    image: null,
    hasSubVariants: true,
    subVariants: [
      {
        id: 'robot-cute',
        name: 'Cute & Expressive',
        description: 'Round, big-eyed, warm. Looks friendly and approachable — like a plush toy that talks.',
        image: null,
      },
      {
        id: 'robot-neutral',
        name: 'Minimal & Neutral',
        description: 'Clean, simple face. More tool-like than creature-like — calm and non-distracting.',
        image: null,
      },
      {
        id: 'robot-abstract',
        name: 'Abstract Shape',
        description: 'No recognizable face — uses light, movement, and color to communicate instead of expressions.',
        image: null,
      },
    ],
  },
  {
    id: 'ambient',
    name: 'Ambient Object',
    tagline: 'It blends into your room.',
    emoji: '✨',
    color: 'from-amber-900/60 to-amber-950/80',
    borderColor: 'border-amber-500/30',
    accentColor: '#f59e0b',
    description:
      'The AI lives inside an everyday object in your room — a lamp, an orb, a glow. It\'s not a robot; it\'s an ambient presence that shifts light and sound to guide you.',
    scenario:
      'At 1am, the warm lamp on your nightstand slowly dims its glow and pulses softly twice — a gentle nudge that it\'s time to rest.',
    image: null,
    hasSubVariants: true,
    subVariants: [
      {
        id: 'ambient-lamp',
        name: 'Bedside Lamp',
        description: 'A familiar lamp that also doubles as the AI — it dims, glows, and changes color to communicate.',
        image: null,
      },
      {
        id: 'ambient-orb',
        name: 'Floating Orb',
        description: 'A small glowing sphere that pulses and breathes — otherworldly and calming.',
        image: null,
      },
      {
        id: 'ambient-ceiling',
        name: 'Ceiling Glow',
        description: 'Subtle light washes across your ceiling. Invisible until it speaks through atmosphere.',
        image: null,
      },
    ],
  },
  {
    id: 'wearable',
    name: 'Wearable',
    tagline: 'Always with you — on your body.',
    emoji: '⌚',
    color: 'from-emerald-900/60 to-emerald-950/80',
    borderColor: 'border-emerald-500/30',
    accentColor: '#10b981',
    description:
      'The AI is worn on your body — a ring, wristband, or watch. It senses when you\'re still awake and communicates through gentle vibration or a soft glow on your skin.',
    scenario:
      'At 1am, your ring vibrates twice — a gentle pulse. No screen, no sound. Just a quiet reminder from something that knows your body.',
    image: null,
    hasSubVariants: true,
    subVariants: [
      {
        id: 'wearable-ring',
        name: 'Ring',
        description: 'Minimal and intimate — a soft vibration or warm glow on your finger.',
        image: null,
      },
      {
        id: 'wearable-band',
        name: 'Wristband',
        description: 'Like a fitness band, but for sleep coaching — tracks and nudges from your wrist.',
        image: null,
      },
      {
        id: 'wearable-watch',
        name: 'Smart Watch',
        description: 'Familiar form factor with a small display — taps and brief messages on your wrist.',
        image: null,
      },
    ],
  },
];

export default categories;
