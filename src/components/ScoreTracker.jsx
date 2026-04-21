/**
 * ScoreTracker — inline score strip shown below the header during the quiz.
 */

export default function ScoreTracker({ correct, total }) {
  const missed = total - correct;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '10px 20px',
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-surface)',
        gap: '24px',
      }}
    >
      <span
        style={{
          fontSize: '13px',
          fontWeight: 600,
          color: 'var(--color-correct)',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}
      >
        {/* Check icon */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        {correct} correct
      </span>

      <span style={{ color: 'var(--color-border)', fontSize: '13px' }}>|</span>

      <span
        style={{
          fontSize: '13px',
          fontWeight: 500,
          color: missed > 0 ? 'var(--color-wrong)' : 'var(--color-fg-3)',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}
      >
        {/* X icon */}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
        {missed} missed
      </span>
    </div>
  );
}
