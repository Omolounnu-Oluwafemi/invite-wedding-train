export default function MuteButton({ visible, muted, onToggle }) {
  return (
    <button
      type="button"
      className={`mute${visible ? ' on' : ''}${muted ? ' muted' : ''}`}
      aria-label={muted ? 'Play music' : 'Mute music'}
      onClick={onToggle}
    >
      <svg className="onI" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" />
      </svg>
      <svg className="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        <path d="M17 9l5 6M22 9l-5 6" />
      </svg>
    </button>
  );
}
