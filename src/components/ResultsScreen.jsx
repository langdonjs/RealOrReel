/**
 * ResultsScreen — final score display.
 * Clean typographic layout, no emojis, SVG icons.
 */

function getPerformance(score, total) {
  const pct = score / total;
  if (score === total) return {
    label: 'Perfect score',
    message: "You didn't miss a single one. You're an AI detector.",
    tier: 'perfect',
  };
  if (pct >= 0.7) return {
    label: 'Great eye',
    message: "You're hard to fool. Most people score much lower.",
    tier: 'high',
  };
  if (pct >= 0.4) return {
    label: 'Getting there',
    message: "You caught some of them. The more you practice, the sharper your eye gets.",
    tier: 'mid',
  };
  return {
    label: 'Keep practicing',
    message: "AI fakes are genuinely tricky — that's why this training matters.",
    tier: 'low',
  };
}

const TIER_COLORS = {
  perfect: { accent: '#2563EB', bg: '#EFF6FF', bd: '#BFDBFE' },
  high:    { accent: '#16A34A', bg: '#F0FDF4', bd: '#BBF7D0' },
  mid:     { accent: '#D97706', bg: '#FFFBEB', bd: '#FDE68A' },
  low:     { accent: '#DC2626', bg: '#FEF2F2', bd: '#FECACA' },
};

const GOLDEN_RULES = [
  'Skin that looks too smooth and flawless — be suspicious.',
  'Hands and fingers that look melted or have extra digits.',
  'Text on signs that is scrambled or unreadable.',
  'Shadows that don\'t match the apparent light source.',
  'Teeth that look too uniform, like a perfect row of tiles.',
];

function RefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function ResultsScreen({ score, total, onPlayAgain, answers = [] }) {
  const perf   = getPerformance(score, total);
  const colors = TIER_COLORS[perf.tier];
  // answers is array of booleans (true = correct); fall back to filled dots up to score
  const dots   = answers.length === total
    ? answers
    : Array.from({ length: total }, (_, i) => i < score);

  return (
    <div className="fade-up" style={{ maxWidth: '680px', margin: '0 auto', padding: '36px 20px 56px', width: '100%' }}>

      {/* Score card */}
      <div
        style={{
          background: colors.bg,
          border: `1px solid ${colors.bd}`,
          borderRadius: 'var(--radius-lg)',
          padding: '32px 24px',
          textAlign: 'center',
          marginBottom: '24px',
        }}
      >
        <p
          style={{
            fontSize: '64px',
            fontWeight: 800,
            color: colors.accent,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            margin: '0 0 8px',
          }}
        >
          {score}<span style={{ fontSize: '32px', color: 'var(--color-fg-3)', fontWeight: 500 }}>/{total}</span>
        </p>
        <p style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-fg)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
          {perf.label}
        </p>
        <p style={{ fontSize: '15px', color: 'var(--color-fg-2)', margin: 0, lineHeight: 1.6 }}>
          {perf.message}
        </p>
      </div>

      {/* Answer dots */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '28px' }}>
        {dots.map((correct, i) => (
          <div
            key={i}
            title={`Q${i + 1}: ${correct ? 'Correct' : 'Missed'}`}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: correct ? 'var(--color-correct-bg)' : 'var(--color-wrong-bg)',
              border: `1.5px solid ${correct ? 'var(--color-correct-bd)' : 'var(--color-wrong-bd)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: correct ? 'var(--color-correct)' : 'var(--color-wrong)',
            }}
          >
            {correct ? <CheckIcon /> : <XIcon />}
          </div>
        ))}
      </div>

      {/* Golden rules */}
      <div className="card" style={{ padding: '20px 24px', marginBottom: '24px' }}>
        <p style={{
          fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: 'var(--color-fg-3)', margin: '0 0 14px',
        }}>
          5 rules to spot AI
        </p>
        <ol style={{ padding: '0 0 0 20px', margin: 0 }}>
          {GOLDEN_RULES.map((rule, i) => (
            <li
              key={i}
              style={{
                fontSize: '15px',
                color: 'var(--color-fg)',
                lineHeight: 1.6,
                padding: '7px 0',
                borderTop: i > 0 ? '1px solid var(--color-border)' : 'none',
              }}
            >
              {rule}
            </li>
          ))}
        </ol>
      </div>

      {/* Share nudge */}
      <div
        style={{
          background: 'var(--color-rule-bg)',
          border: '1px solid var(--color-rule-bd)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
          marginBottom: '28px',
        }}
      >
        <p style={{ fontSize: '15px', color: 'var(--color-fg-2)', lineHeight: 1.65, margin: 0 }}>
          Every time you practice, your eye gets sharper. Share this with someone
          who might benefit — the more people who learn these skills, the harder
          it is for fake images to spread.
        </p>
      </div>

      {/* Play again */}
      <button
        onClick={onPlayAgain}
        className="btn btn-primary"
        style={{
          width: '100%',
          minHeight: '54px',
          fontSize: '16px',
          fontWeight: 600,
          gap: '8px',
        }}
      >
        <RefreshIcon />
        Play again
      </button>
    </div>
  );
}
