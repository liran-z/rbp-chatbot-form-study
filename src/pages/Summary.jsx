import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useStudy } from '../context/StudyContext';
import { simulations } from '../data/simulations';
import StarField from '../components/StarField';

function reorder(list, startIndex, endIndex) {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
}

function ThankYou() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 gap-6 text-center"
      style={{ background: '#070b14' }}
    >
      <StarField />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="text-6xl">🌙</div>
        <h1 className="text-2xl font-semibold text-white/90">Thank you.</h1>
        <p className="text-stone-400 text-sm max-w-xs leading-relaxed">
          Your responses have been recorded. This study is part of a thesis project exploring how AI companions can help with bedtime procrastination.
        </p>
        <p className="text-stone-600 text-xs">You can close this window.</p>
      </div>
    </motion.div>
  );
}

// ← Paste your Google Apps Script web app URL here after deploying
const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwJvh-4Uw9XKYxi8a0_x-d007uXh62Gcp37ZTU8q2YSXpy8ywpqJiErVWp11JfmewND/exec';

export default function Summary() {
  const navigate = useNavigate();
  const { ranking, setRanking, ratings, finalAnswers, setFinalAnswers, participant } = useStudy();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const orderedSimulations = ranking.map((id) => simulations.find((s) => s.id === id)).filter(Boolean);

  function onDragEnd(result) {
    if (!result.destination) return;
    const newOrder = reorder(orderedSimulations, result.source.index, result.destination.index);
    setRanking(newOrder.map((s) => s.id));
  }

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(false);

    // Flatten per-simulation ratings into form1–form5 fields
    // using the fixed simulation order (not the drag ranking)
    const ratingFields = {};
    simulations.forEach((sim, i) => {
      const n = i + 1;
      const r = ratings[sim.id] || {};
      ratingFields[`form${n}Name`]     = sim.name;
      ratingFields[`form${n}Rating`]   = r.comfort ?? '';
      ratingFields[`form${n}Comments`] = r.note    ?? '';
    });

    const payload = {
      timestamp: new Date().toISOString(),
      // Participant info
      name:          participant.name,
      age:           participant.age,
      status:        participant.status,
      rbpFrequency:  participant.rbpFrequency,
      hoursDelayed:  participant.hoursDelayedLabel,
      nightsPerWeek: participant.nightsPerWeekLabel,
      severityScore: participant.severityScore,
      rbpReason:     participant.rbpReason,
      // Per-simulation ratings (flat)
      ...ratingFields,
      // Final ranking + open answers
      finalRanking:    ranking.join(' > '),
      preferredAnswer: finalAnswers.preferred,
      avoidedAnswer:   finalAnswers.avoided,
    };

    try {
      if (SHEETS_URL && SHEETS_URL !== 'YOUR_APPS_SCRIPT_URL_HERE') {
        await fetch(SHEETS_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        // Fallback: log to console if URL not set yet
        console.log('Study response:', JSON.stringify(payload, null, 2));
        await new Promise((r) => setTimeout(r, 800));
      }
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) return <ThankYou />;

  return (
    <div className="relative min-h-screen pb-20" style={{ background: '#070b14' }}>
      <StarField />
      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-8 flex flex-col gap-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-1">
          <p className="text-indigo-400/60 text-xs uppercase tracking-widest">Final step</p>
          <h1 className="text-2xl font-semibold text-white/90">Rank your preferences</h1>
          <p className="text-stone-400 text-sm">
            Drag the simulations to rank them from most preferred (top) to least preferred (bottom).
          </p>
        </motion.div>

        {/* Drag-to-rank */}
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="ranking">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="flex flex-col gap-2">
                {orderedSimulations.map((sim, index) => (
                  <Draggable key={sim.id} draggableId={sim.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`flex items-center gap-4 rounded-xl border p-4 transition-all ${
                          snapshot.isDragging
                            ? 'bg-white/10 border-white/20 shadow-lg shadow-black/40'
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        {/* Rank number */}
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{
                            background: index === 0 ? `${sim.accentColor}33` : '#ffffff10',
                            color: index === 0 ? sim.accentColor : '#ffffff40',
                            border: index === 0 ? `1px solid ${sim.accentColor}55` : '1px solid #ffffff15',
                          }}
                        >
                          {index + 1}
                        </div>

                        {/* Accent dot + name */}
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ background: sim.accentColor, boxShadow: `0 0 6px ${sim.accentColor}` }}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white/80">{sim.name}</p>
                          <p className="text-xs text-stone-500">{sim.tagline}</p>
                        </div>

                        {/* Drag handle */}
                        <div className="text-stone-600 text-lg select-none">⠿</div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {/* Open text questions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            <label className="text-sm text-stone-300">
              Which simulation felt most natural or appealing? Why?
            </label>
            <textarea
              value={finalAnswers.preferred || ''}
              onChange={(e) => setFinalAnswers((prev) => ({ ...prev, preferred: e.target.value }))}
              placeholder="Share your thoughts..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-stone-300 placeholder-stone-600 resize-none focus:outline-none focus:ring-1 focus:ring-white/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-stone-300">
              Is there any simulation you would strongly not want? Why?
            </label>
            <textarea
              value={finalAnswers.avoided || ''}
              onChange={(e) => setFinalAnswers((prev) => ({ ...prev, avoided: e.target.value }))}
              placeholder="Optional..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-stone-300 placeholder-stone-600 resize-none focus:outline-none focus:ring-1 focus:ring-white/20"
            />
          </div>
        </motion.div>

        {/* Submit */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all cursor-pointer disabled:opacity-50"
          style={{ background: '#818cf833', border: '1px solid #818cf866', color: '#a5b4fc' }}
        >
          {submitting ? 'Submitting...' : 'Submit My Responses →'}
        </motion.button>

        {submitError && (
          <p className="text-center text-xs text-red-400/80">
            Something went wrong submitting your response. Please try again.
          </p>
        )}

        <button
          onClick={() => navigate('/hub')}
          className="text-xs text-stone-600 hover:text-stone-400 transition-colors text-center cursor-pointer"
        >
          ← Back to simulations
        </button>
      </div>
    </div>
  );
}
