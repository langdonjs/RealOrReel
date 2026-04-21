import { useEffect, useRef } from 'react';

/**
 * RevealCard — full educational breakdown after each answer.
 * Clean, typographic-first layout. No emojis. SVG icons only.
 */

// ── Icon components ───────────────────────────────────────────────

function CheckCircleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function XCircleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="9" y1="18" x2="15" y2="18" />
      <line x1="10" y1="22" x2="14" y2="22" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function VideoEmbed({ videoId }) {
  return (
    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000' }}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?controls=1&rel=0&modestbranding=1`}
        title="Review this clip"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  );
}

// ── Section heading helper ────────────────────────────────────────

function SectionHeading({ icon, label }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        marginBottom: '14px',
        color: 'var(--color-fg-2)',
      }}
    >
      {icon}
      <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────

export default function RevealCard({ question, wasCorrect, onNext, isLast }) {
  const bannerRef = useRef(null);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  useEffect(() => {
    if (!bannerRef.current) return;
    const cls = wasCorrect ? 'pulse-correct' : 'pulse-wrong';
    bannerRef.current.classList.add(cls);
    const t = setTimeout(() => bannerRef.current?.classList.remove(cls), 600);
    return () => clearTimeout(t);
  }, [wasCorrect]);

  const accentColor = wasCorrect ? 'var(--color-correct)' : 'var(--color-wrong)';
  const accentBg    = wasCorrect ? 'var(--color-correct-bg)' : 'var(--color-wrong-bg)';
  const accentBd    = wasCorrect ? 'var(--color-correct-bd)' : 'var(--color-wrong-bd)';

  return (
    <div className="fade-up" style={{ maxWidth: '680px', margin: '0 auto', padding: '28px 20px 48px', width: '100%' }}>

      {/* ── 1. Result banner ─────────────────────────────────────── */}
      <div
        ref={bannerRef}
        style={{
          background: accentBg,
          border: `1px solid ${accentBd}`,
          borderRadius: 'var(--radius-lg)',
          padding: '20px 24px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
        }}
      >
        <span style={{ color: accentColor, flexShrink: 0, marginTop: '2px' }}>
          {wasCorrect ? <CheckCircleIcon /> : <XCircleIcon />}
        </span>
        <div>
          <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-fg)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            {wasCorrect ? 'Correct — you spotted it.' : 'Not quite — here\'s what to look for.'}
          </p>
          <p style={{ fontSize: '15px', color: 'var(--color-fg-2)', margin: 0, lineHeight: 1.55 }}>
            {wasCorrect ? question.correctMessage : question.incorrectMessage}
          </p>
        </div>
      </div>

      {/* ── 2. Verdict ───────────────────────────────────────────── */}
      <div
        className="card"
        style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <div
          style={{
            width: '4px',
            alignSelf: 'stretch',
            borderRadius: '4px',
            background: accentColor,
            flexShrink: 0,
          }}
        />
        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--color-fg-3)', margin: '0 0 4px' }}>
            Answer
          </p>
          <p style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-fg)', margin: 0, letterSpacing: '-0.02em' }}>
            {(() => {
              const isVid = question.mediaType === 'video' || question.mediaType === 'local-video';
              return question.isAI
                ? `This is an AI-generated ${isVid ? 'video' : 'image'}.`
                : `This is a real ${isVid ? 'video' : 'photograph'}.`;
            })()}
          </p>
        </div>
      </div>

      {/* ── 3. What to look for ──────────────────────────────────── */}
      <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
        <SectionHeading icon={<SearchIcon />} label="What to look for" />
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {question.tells.map((tell, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '9px 0',
                borderTop: i > 0 ? '1px solid var(--color-border)' : 'none',
                fontSize: '16px',
                color: 'var(--color-fg)',
                lineHeight: 1.5,
              }}
            >
              <span
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'var(--color-muted)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: 'var(--color-fg-2)',
                  flexShrink: 0,
                  marginTop: '2px',
                }}
              >
                {i + 1}
              </span>
              {/* Strip any leading emoji characters from legacy data */}
              {tell.replace(/^\p{Emoji}+\s*/u, '')}
            </li>
          ))}
        </ul>
      </div>

      {/* ── 4. Full story ────────────────────────────────────────── */}
      <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
        <SectionHeading icon={<LightbulbIcon />} label="The full story" />
        <p style={{ fontSize: '16px', color: 'var(--color-fg-2)', lineHeight: 1.7, margin: 0 }}>
          {question.explanation}
        </p>
      </div>

      {/* ── 5. Golden rule ───────────────────────────────────────── */}
      <div
        style={{
          background: 'var(--color-rule-bg)',
          border: '1px solid var(--color-rule-bd)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px 20px',
          marginBottom: '28px',
        }}
      >
        <SectionHeading icon={<StarIcon />} label="Remember this" />
        <p
          style={{
            fontSize: '17px',
            fontWeight: 600,
            color: 'var(--color-fg)',
            margin: 0,
            letterSpacing: '-0.02em',
            lineHeight: 1.45,
          }}
        >
          {question.rule}
        </p>
      </div>

      {/* ── Next button ──────────────────────────────────────────── */}
      <button
        onClick={onNext}
        className="btn btn-primary"
        style={{
          width: '100%',
          minHeight: '54px',
          fontSize: '16px',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          gap: '8px',
        }}
      >
        {isLast ? 'See my results' : 'Next question'}
        <ArrowRightIcon />
      </button>
    </div>
  );
}
