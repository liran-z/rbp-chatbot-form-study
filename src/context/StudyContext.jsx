import { createContext, useContext, useState } from 'react';
import { simulations } from '../data/simulations';

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const [visited, setVisited] = useState({});
  const [ratings, setRatings] = useState({});
  const [ranking, setRanking] = useState(simulations.map((s) => s.id));
  const [finalAnswers, setFinalAnswers] = useState({ preferred: '', avoided: '' });

  // Participant screening data
  const [participant, setParticipant] = useState({
    name: '',
    age: '',
    status: '',
    rbpFrequency: '',
    hoursDelayedLabel: '',
    hoursDelayedValue: null,
    nightsPerWeekLabel: '',
    nightsPerWeekValue: null,
    severityScore: null,
    rbpReason: '',
  });

  function updateParticipant(fields) {
    setParticipant((prev) => {
      const next = { ...prev, ...fields };
      // Recalculate severity score whenever hours or nights changes
      const h = next.hoursDelayedValue;
      const n = next.nightsPerWeekValue;
      next.severityScore = h != null && n != null ? h * n : null;
      return next;
    });
  }

  function markVisited(simId) {
    setVisited((prev) => ({ ...prev, [simId]: true }));
  }

  function setSimulationRating(simId, field, value) {
    setRatings((prev) => ({
      ...prev,
      [simId]: { ...(prev[simId] || {}), [field]: value },
    }));
  }

  const allVisited = simulations.every((s) => visited[s.id]);

  return (
    <StudyContext.Provider
      value={{
        visited,
        markVisited,
        ratings,
        setSimulationRating,
        ranking,
        setRanking,
        finalAnswers,
        setFinalAnswers,
        allVisited,
        participant,
        updateParticipant,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  return useContext(StudyContext);
}
