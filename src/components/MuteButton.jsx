import { useAudio } from '../context/AudioContext';

export default function MuteButton() {
  const { isMuted, toggleMute } = useAudio();

  return (
    <button
      onClick={toggleMute}
      className="fixed bottom-5 right-5 z-50 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: isMuted ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.5)',
      }}
      title={isMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
    >
      <span style={{ fontSize: '14px' }}>{isMuted ? '🔇' : '🔉'}</span>
    </button>
  );
}
