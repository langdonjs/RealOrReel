/**
 * Header — persistent top bar.
 * During a quiz, shows the progress bar and a Restart button.
 */

// Refresh icon (SVG, inline, no emoji)
function RefreshIcon() {
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

export default function Header({ current, total, onRestart }) {
  const inQuiz     = current !== undefined && total !== undefined;
  const progressPct = inQuiz ? Math.round((current / total) * 100) : 0;

  return (
    <header
      style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          padding: '0 20px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexShrink: 0 }}>
          <span
            style={{
              fontSize: '17px',
              fontWeight: 700,
              color: 'var(--color-fg)',
              letterSpacing: '-0.03em',
            }}
          >
            Real
          </span>
          <span style={{ fontSize: '13px', color: 'var(--color-fg-3)', fontWeight: 400 }}>
            or
          </span>
          <span
            style={{
              fontSize: '17px',
              fontWeight: 700,
              color: 'var(--color-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            Reel
          </span>
        </div>

        {/* Progress — centre */}
        {inQuiz && (
          <div style={{ flex: 1, maxWidth: '260px' }}>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <p
              style={{
                textAlign: 'center',
                fontSize: '11px',
                color: 'var(--color-fg-3)',
                marginTop: '4px',
                fontWeight: 500,
              }}
            >
              {current} of {total}
            </p>
          </div>
        )}

        {/* Restart — only during quiz */}
        {inQuiz ? (
          <button
            onClick={onRestart}
            className="btn btn-ghost"
            style={{
              fontSize: '13px',
              fontWeight: 500,
              padding: '6px 10px',
              gap: '5px',
              flexShrink: 0,
              color: 'var(--color-fg-2)',
            }}
            aria-label="Restart game"
          >
            <RefreshIcon />
            Restart
          </button>
        ) : (
          /* Spacer so wordmark stays left-aligned on welcome/results */
          <div style={{ width: '80px' }} />
        )}
      </div>
    </header>
  );
}
