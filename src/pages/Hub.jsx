import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStudy } from '../context/StudyContext';
import { simulations } from '../data/simulations';
import StarField from '../components/StarField';

const CARD_EXAMPLES = {
  voice:    'e.g. a calming voice, no physical form needed',
  luna:     'e.g. any cute animal you love — a cat, rabbit, dog...',
  bloom:    'e.g. any plant form — a flower, succulent, tree...',
  pebble:   'e.g. any everyday object — a lamp, pebble, clock...',
  humanoid: 'e.g. a human-like robot, the design can vary widely',
};

function SimulationCard({ simulation, visited, onClick, example }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative cursor-pointer rounded-2xl border bg-gradient-to-br ${simulation.gradient} ${simulation.borderColor} p-6 flex flex-col gap-4 transition-all h-full`}
      style={{ boxShadow: visited ? `0 0 24px ${simulation.accentColor}25` : 'none' }}
    >
      {visited && (
        <div
          className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-medium"
          style={{
            background: `${simulation.accentColor}28`,
            color: simulation.accentColor,
            border: `1px solid ${simulation.accentColor}44`,
          }}
        >
          ✓ Explored
        </div>
      )}

      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: `${simulation.accentColor}18`, border: `1px solid ${simulation.accentColor}30` }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{ background: simulation.accentColor, boxShadow: `0 0 8px ${simulation.accentColor}` }}
        />
      </div>

      <div className="flex flex-col gap-1 flex-1">
        <h2 className="text-lg font-semibold text-white/90">{simulation.name}</h2>
        <p className="text-sm text-white/45 leading-snug">{simulation.tagline}</p>
        {example && (
          <p className="text-xs italic mt-1" style={{ color: '#888888' }}>{example}</p>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs" style={{ color: simulation.accentColor }}>
        {visited ? 'Explore again' : 'Begin experience'} <span>→</span>
      </div>
    </motion.div>
  );
}

export default function Hub() {
  const navigate = useNavigate();
  const { visited, allVisited } = useStudy();
  const experiencedCount = Object.keys(visited).length;

  return (
    <div className="relative min-h-screen flex flex-col px-4 py-10" style={{ background: '#070b14' }}>
      <StarField />

      {/* Header */}
      <div className="relative z-10 max-w-2xl mx-auto w-full flex flex-col gap-2 mb-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-indigo-400/60 text-xs uppercase tracking-widest"
        >
          RBP Companion Study
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-semibold text-white/90"
        >
          What form should your AI companion take?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-stone-400 text-sm leading-relaxed"
        >
          Experience each simulation below. Each one puts you inside a different 1am moment — with a different kind of AI presence.
        </motion.p>
      </div>

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 max-w-2xl mx-auto w-full mb-5 rounded-2xl px-5 py-4"
        style={{ background: '#ffffff07', border: '1px solid #ffffff0e' }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium" style={{ color: allVisited ? '#a5b4fc' : '#a8a29e' }}>
            {experiencedCount} of {simulations.length} forms explored
          </span>
          {allVisited
            ? <span className="text-xs text-indigo-400/80">All done — continue below ↓</span>
            : <span className="text-xs text-stone-500">Explore all {simulations.length} to continue</span>
          }
        </div>
        <div className="flex gap-1.5">
          {simulations.map((s) => (
            <motion.div
              key={s.id}
              className="flex-1 h-2 rounded-full"
              animate={{ background: visited[s.id] ? s.accentColor : '#ffffff18' }}
              transition={{ duration: 0.4 }}
            />
          ))}
        </div>
      </motion.div>

      {/* Cards grid — all 5 equal size */}
      <div className="relative z-10 max-w-2xl mx-auto w-full grid grid-cols-2 gap-4" style={{ gridAutoRows: '1fr' }}>
        {simulations.map((sim, i) => (
          <motion.div
            key={sim.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08 }}
            className={`flex${i === simulations.length - 1 && simulations.length % 2 !== 0 ? ' col-span-2 max-w-[calc(50%-8px)]' : ''}`}
          >
            <SimulationCard
              simulation={sim}
              visited={!!visited[sim.id]}
              onClick={() => navigate(`/concept/${sim.id}`)}
              example={CARD_EXAMPLES[sim.id]}
            />
          </motion.div>
        ))}
      </div>

      {/* Continue CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 max-w-2xl mx-auto w-full mt-5"
      >
        <motion.button
          whileHover={allVisited ? { scale: 1.01 } : {}}
          whileTap={allVisited ? { scale: 0.99 } : {}}
          disabled={!allVisited}
          onClick={() => allVisited && navigate('/summary')}
          className="w-full py-4 rounded-2xl text-sm tracking-widest uppercase font-medium transition-all cursor-pointer disabled:cursor-not-allowed"
          style={
            allVisited
              ? { background: '#818cf833', border: '1px solid #818cf866', color: '#a5b4fc' }
              : { background: '#ffffff05', border: '1px solid #ffffff0e', color: '#ffffff22' }
          }
        >
          Continue to Final Reflection →
        </motion.button>
        {!allVisited && (
          <p className="text-center text-xs mt-2" style={{ color: '#ffffff30' }}>
            Explore all {simulations.length} forms above to unlock
          </p>
        )}
      </motion.div>
    </div>
  );
}
