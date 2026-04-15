import { createContext, useContext, useRef, useState } from 'react';

const AudioCtx = createContext(null);

// ─── Soundscape Factories ────────────────────────────────────────────────────

function createHubSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 2.5);
  master.connect(ctx.destination);

  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.value = 80;

  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.value = 160;

  const g2 = ctx.createGain();
  g2.gain.value = 0.4;

  osc1.connect(master);
  osc2.connect(g2);
  g2.connect(master);
  osc1.start();
  osc2.start();

  return {
    stop(t) {
      master.gain.linearRampToValueAtTime(0, t + 1.5);
      setTimeout(() => { try { osc1.stop(); osc2.stop(); } catch (_) {} }, 1700);
    },
  };
}

function createVoiceSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.025, ctx.currentTime + 2.5);
  master.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = 432;

  // Slow LFO on gain for ethereal breathing effect
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.2; // very slow

  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.012;

  lfo.connect(lfoGain);
  lfoGain.connect(master.gain);
  osc.connect(master);
  osc.start();
  lfo.start();

  return {
    stop(t) {
      master.gain.linearRampToValueAtTime(0, t + 1.5);
      setTimeout(() => { try { osc.stop(); lfo.stop(); } catch (_) {} }, 1700);
    },
  };
}

function createLunaSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5);
  master.connect(ctx.destination);

  // Pentatonic pitches (A pentatonic: A4, B4, D5, E5, F#5)
  const pitches = [440, 494, 587, 659, 740];

  function pluck() {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = pitches[Math.floor(Math.random() * pitches.length)];

    const env = ctx.createGain();
    const now = ctx.currentTime;
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.6, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(env);
    env.connect(master);
    osc.start(now);
    osc.stop(now + 0.65);
  }

  pluck();
  const interval = setInterval(() => pluck(), 1500 + Math.random() * 2500);

  return {
    stop(t) {
      clearInterval(interval);
      master.gain.linearRampToValueAtTime(0, t + 1.5);
    },
  };
}

function createBloomSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 2);
  master.connect(ctx.destination);

  // Higher bell-like pitches
  const pitches = [880, 988, 1109, 1319, 1479];

  function bell() {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = pitches[Math.floor(Math.random() * pitches.length)];

    const env = ctx.createGain();
    const now = ctx.currentTime;
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(0.4, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(env);
    env.connect(master);
    osc.start(now);
    osc.stop(now + 1.3);
  }

  bell();
  const interval = setInterval(() => bell(), 3000 + Math.random() * 4000);

  return {
    stop(t) {
      clearInterval(interval);
      master.gain.linearRampToValueAtTime(0, t + 1.5);
    },
  };
}

function createPebbleSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.5);
  master.connect(ctx.destination);

  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.value = 90;

  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.value = 180;

  const osc3 = ctx.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.value = 270;

  const g2 = ctx.createGain(); g2.gain.value = 0.35;
  const g3 = ctx.createGain(); g3.gain.value = 0.15;

  osc1.connect(master);
  osc2.connect(g2); g2.connect(master);
  osc3.connect(g3); g3.connect(master);

  osc1.start(); osc2.start(); osc3.start();

  return {
    stop(t) {
      master.gain.linearRampToValueAtTime(0, t + 1.5);
      setTimeout(() => {
        try { osc1.stop(); osc2.stop(); osc3.stop(); } catch (_) {}
      }, 1700);
    },
  };
}

function createOrbSoundscape(ctx) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.028, ctx.currentTime + 3);
  master.connect(ctx.destination);

  // Binaural beating: 200Hz + 203Hz = 3Hz beat
  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.value = 200;

  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.value = 203;

  // Slow shimmer
  const osc3 = ctx.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.value = 400;
  const g3 = ctx.createGain(); g3.gain.value = 0.08;

  osc1.connect(master);
  osc2.connect(master);
  osc3.connect(g3); g3.connect(master);
  osc1.start(); osc2.start(); osc3.start();

  return {
    stop(t) {
      master.gain.linearRampToValueAtTime(0, t + 1.5);
      setTimeout(() => {
        try { osc1.stop(); osc2.stop(); osc3.stop(); } catch (_) {}
      }, 1700);
    },
  };
}

const sceneFunctions = {
  hub:    createHubSoundscape,
  voice:  createVoiceSoundscape,
  luna:   createLunaSoundscape,
  bloom:  createBloomSoundscape,
  pebble: createPebbleSoundscape,
  orb:    createOrbSoundscape,
};

// ─── Provider ────────────────────────────────────────────────────────────────

export function AudioProvider({ children }) {
  const ctxRef = useRef(null);
  const currentSceneRef = useRef(null);
  const [isMuted, setIsMuted] = useState(
    () => localStorage.getItem('rbp-muted') === 'true'
  );

  function getCtx() {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  }

  function stopScene() {
    if (currentSceneRef.current && ctxRef.current) {
      currentSceneRef.current.stop(ctxRef.current.currentTime);
      currentSceneRef.current = null;
    }
  }

  function playScene(name) {
    if (isMuted) return;
    const ctx = getCtx();
    // Resume is idempotent — safe to call every time
    ctx.resume().catch(() => {});
    stopScene();
    const factory = sceneFunctions[name];
    if (factory) {
      currentSceneRef.current = factory(ctx);
    }
  }

  function toggleMute() {
    setIsMuted((prev) => {
      const next = !prev;
      localStorage.setItem('rbp-muted', String(next));
      if (next) {
        stopScene();
      }
      return next;
    });
  }

  return (
    <AudioCtx.Provider value={{ playScene, stopScene, isMuted, toggleMute }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  return useContext(AudioCtx);
}
