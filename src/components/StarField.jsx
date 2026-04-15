import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function StarField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.8 + 0.8,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 6,
        minOpacity: 0.05 + Math.random() * 0.1,
        maxOpacity: 0.35 + Math.random() * 0.45,
      })),
    []
  );

  const shootingStars = useMemo(
    () => [
      { id: 0, startX: 8,  startY: 12, angle: 32, delay: 3,  repeatDelay: 12 },
      { id: 1, startX: 52, startY: 7,  angle: 25, delay: 9,  repeatDelay: 15 },
      { id: 2, startX: 72, startY: 18, angle: 38, delay: 17, repeatDelay: 10 },
    ],
    []
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Nebula blobs */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(67,56,202,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translate(-30%, -30%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(88,28,135,0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'translate(30%, 30%)',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-[600px] h-[300px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(30,27,75,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Twinkling stars */}
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
          }}
          animate={{ opacity: [s.minOpacity, s.maxOpacity, s.minOpacity] }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((ss) => (
        <motion.div
          key={ss.id}
          className="absolute"
          style={{
            left: `${ss.startX}%`,
            top: `${ss.startY}%`,
            width: '90px',
            height: '1px',
            rotate: `${ss.angle}deg`,
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.75), transparent)',
            transformOrigin: 'left center',
          }}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: [0, 0.9, 0], x: [0, 180, 220] }}
          transition={{
            duration: 1.1,
            delay: ss.delay,
            repeat: Infinity,
            repeatDelay: ss.repeatDelay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}
