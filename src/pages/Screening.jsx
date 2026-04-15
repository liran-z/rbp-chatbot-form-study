import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStudy } from '../context/StudyContext';
import StarField from '../components/StarField';

const HOURS_OPTIONS = [
  { label: 'Less than 30 minutes', value: 0.25 },
  { label: '30 minutes – 1 hour',  value: 0.75 },
  { label: '1 – 2 hours',          value: 1.5  },
  { label: 'More than 2 hours',    value: 2.5  },
];

const NIGHTS_OPTIONS = [
  { label: '1–2 nights / week', value: 1.5 },
  { label: '3–4 nights / week', value: 3.5 },
  { label: '5–7 nights / week', value: 6   },
];

function FieldLabel({ children, sub }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium text-stone-200">{children}</span>
      {sub && <span className="text-xs text-stone-500 leading-relaxed">{sub}</span>}
    </div>
  );
}

function RadioGroup({ options, value, onChange, accentColor = '#818cf8' }) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const label = typeof opt === 'string' ? opt : opt.label;
        const isSelected = value === label;
        const handleClick = () => onChange(typeof opt === 'string' ? opt : opt);
        return (
          <div key={label} className="flex items-center gap-3 cursor-pointer group" onClick={handleClick}>
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
              style={{
                border: isSelected ? `1px solid ${accentColor}` : '1px solid rgba(255,255,255,0.22)',
                background: isSelected ? `${accentColor}22` : 'transparent',
              }}
            >
              {isSelected && (
                <div className="w-2 h-2 rounded-full" style={{ background: accentColor }} />
              )}
            </div>
            <span className="text-sm text-stone-400 group-hover:text-stone-300 transition-colors">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function Field({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-3 pb-6 border-b border-white/6"
    >
      {children}
    </motion.div>
  );
}

export default function Screening() {
  const navigate = useNavigate();
  const { updateParticipant } = useStudy();

  const [name, setName]         = useState('');
  const [age, setAge]           = useState('');
  const [status, setStatus]     = useState('');
  const [rbpFreq, setRbpFreq]   = useState('');
  const [hoursLabel, setHoursLabel] = useState('');
  const [hoursValue, setHoursValue] = useState(null);
  const [nightsLabel, setNightsLabel] = useState(null);
  const [nightsValue, setNightsValue] = useState(null);
  const [rbpReason, setRbpReason] = useState('');

  function handleHours(opt) {
    setHoursLabel(opt.label);
    setHoursValue(opt.value);
  }

  function handleNights(opt) {
    setNightsLabel(opt.label);
    setNightsValue(opt.value);
  }

  function handleSubmit() {
    const severityScore =
      hoursValue != null && nightsValue != null ? hoursValue * nightsValue : null;

    updateParticipant({
      name,
      age,
      status,
      rbpFrequency: rbpFreq,
      hoursDelayedLabel: hoursLabel,
      hoursDelayedValue: hoursValue,
      nightsPerWeekLabel: nightsLabel,
      nightsPerWeekValue: nightsValue,
      severityScore,
      rbpReason,
    });

    navigate('/intro');
  }

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-stone-300 placeholder-stone-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all';

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: '#070b14' }}>
      <StarField />

      <div className="relative z-10 max-w-2xl mx-auto w-full px-6 py-10 flex flex-col gap-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="flex flex-col gap-2"
        >
          <p className="text-xs uppercase tracking-widest text-indigo-400/60">RBP Companion Study</p>
          <h1 className="text-2xl font-semibold text-white/90">Before We Begin</h1>
          <p className="text-stone-500 text-sm italic leading-relaxed">
            Your answers help us understand who experiences RBP and contextualize your responses.
            All fields are confidential.
          </p>
        </motion.div>

        {/* Fields */}
        <div className="flex flex-col gap-6">

          {/* 1. Name */}
          <Field>
            <FieldLabel>Name or nickname</FieldLabel>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className={inputClass}
            />
          </Field>

          {/* 2. Age */}
          <Field>
            <FieldLabel>Age</FieldLabel>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 24"
              min="10"
              max="99"
              className={inputClass}
              style={{ width: '8rem' }}
            />
          </Field>

          {/* 3. Status */}
          <Field>
            <FieldLabel>Current status</FieldLabel>
            <RadioGroup
              options={['Student', 'Working professional', 'Both (studying and working)']}
              value={status}
              onChange={setStatus}
            />
          </Field>

          {/* 4. RBP frequency */}
          <Field>
            <FieldLabel
              sub="Staying up later than you intended, even when you're tired — to reclaim some time for yourself"
            >
              Do you experience Revenge Bedtime Procrastination?
            </FieldLabel>
            <RadioGroup
              options={['Yes, regularly', 'Yes, occasionally', 'Rarely / not sure', 'No']}
              value={rbpFreq}
              onChange={setRbpFreq}
            />
          </Field>

          {/* 5. Hours delayed */}
          <Field>
            <FieldLabel>
              On nights when you procrastinate, how late do you typically stay up past your intended sleep time?
            </FieldLabel>
            <RadioGroup
              options={HOURS_OPTIONS}
              value={hoursLabel}
              onChange={handleHours}
            />
          </Field>

          {/* 6. Nights per week */}
          <Field>
            <FieldLabel>How many nights per week does this typically happen?</FieldLabel>
            <RadioGroup
              options={NIGHTS_OPTIONS}
              value={nightsLabel}
              onChange={handleNights}
            />
            {/* Silent severity display — hidden, just computed */}
          </Field>

          {/* 7. Open text — optional */}
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-3"
          >
            <FieldLabel>
              In your own words, why do you think you delay going to bed?{' '}
              <span className="text-stone-600 font-normal normal-case">(optional)</span>
            </FieldLabel>
            <textarea
              value={rbpReason}
              onChange={(e) => setRbpReason(e.target.value)}
              placeholder="e.g. I feel like the day belongs to everyone else, and late night is the only time that's mine..."
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </motion.div>

        </div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="w-full py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all cursor-pointer"
          style={{ background: '#818cf833', border: '1px solid #818cf866', color: '#a5b4fc' }}
        >
          Start Exploring →
        </motion.button>

      </div>
    </div>
  );
}
