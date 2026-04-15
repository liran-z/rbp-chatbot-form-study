import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Section({ heading, children }) {
  return (
    <div className="flex flex-col gap-2">
      <h2
        className="text-sm font-semibold uppercase tracking-widest"
        style={{ color: '#111111', borderLeft: '2px solid #818cf8', paddingLeft: '0.75rem' }}
      >
        {heading}
      </h2>
      <div className="text-sm leading-relaxed pl-4" style={{ color: '#444444' }}>{children}</div>
    </div>
  );
}

export default function Consent() {
  const navigate = useNavigate();
  const [checked, setChecked] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: '#ffffff', color: '#111111' }}>

      <div className="max-w-2xl mx-auto w-full px-6 py-10 flex flex-col gap-8">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          className="text-2xl font-bold leading-snug"
          style={{ color: '#111111' }}
        >
          RBP Companion Study — Participant Information
        </motion.h1>

        {/* Body content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <p className="text-sm leading-relaxed" style={{ color: '#333333' }}>
            This study is part of a larger Master's design project at the University of Tokyo (Graduate School of
            Interdisciplinary Information Studies), conducted by Liran Zhang under the supervision of Professor Miles
            Pennington. The overarching project investigates how design interventions can support people experiencing
            Revenge Bedtime Procrastination (RBP) — a pattern where people deliberately delay sleep to reclaim personal
            time after a day that felt controlled or demanding.
          </p>

          <p className="text-sm leading-relaxed" style={{ color: '#333333' }}>
            This particular interaction is one component of that project. Here, you will experience a voice-based AI
            chatbot in 5 forms, and share which feels most natural and supportive as a nightly companion in helping you
            manage revenge bedtime procrastination.
          </p>

          <Section heading="What will you do?">
            <p>
              You will explore 5 possible physical forms the chatbot might take. For each, a short scripted conversation
              is provided to help you imagine how interacting with it might feel at night. After each, you'll share your
              reactions. The whole experience takes approximately 10–15 minutes.
            </p>
          </Section>

          <Section heading="How will your data be used?">
            <p>
              Your responses will be used solely for academic research purposes. Data will be anonymized and reported in
              aggregate in a Master's thesis. No personal identifying information will be shared publicly.
            </p>
          </Section>

          {/* Italic note */}
          <p
            className="text-sm leading-relaxed italic pl-4"
            style={{ color: '#666666', borderLeft: '2px solid #cccccc' }}
          >
            Thank you for taking the time to participate. Your input is genuinely valuable and will directly shape the
            design direction of this research.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="border-t"
          style={{ borderColor: '#dddddd' }}
        />

        {/* Consent checkbox + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          {/* Checkbox */}
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="sr-only"
              />
              <div
                className="w-5 h-5 rounded border flex items-center justify-center transition-all"
                style={{
                  background: checked ? '#818cf8' : 'transparent',
                  border: checked ? '1px solid #818cf8' : '1px solid #aaaaaa',
                }}
              >
                {checked && (
                  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                    <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-sm leading-relaxed" style={{ color: '#333333' }}>
              I have read and understood the above. I consent to my responses being used for academic research purposes.
            </span>
          </label>

          {/* CTA button */}
          <motion.button
            whileHover={checked ? { scale: 1.02 } : {}}
            whileTap={checked ? { scale: 0.98 } : {}}
            onClick={() => checked && navigate('/screening')}
            disabled={!checked}
            className="w-full py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all cursor-pointer disabled:cursor-not-allowed"
            style={
              checked
                ? { background: '#818cf833', border: '1px solid #818cf866', color: '#5b6ef8' }
                : { background: '#f5f5f5', border: '1px solid #dddddd', color: '#bbbbbb' }
            }
          >
            Begin Study →
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}
