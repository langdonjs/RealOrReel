import { useState } from 'react';
import SmartImage from './SmartImage';

// ── YouTube video embed (landscape 16:9) ─────────────────────────

function VideoEmbed({ videoId }) {
  return (
    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000' }}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?controls=1&rel=0&modestbranding=1`}
        title="Watch this clip carefully"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  );
}

// ── Local vertical video player (9:16 portrait / Reel style) ─────

function VerticalVideoPlayer({ src }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      background: '#000',
      padding: '0',
    }}>
      <video
        src={src}
        controls
        playsInline
        style={{
          maxHeight: '520px',
          width: 'auto',
          maxWidth: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}

// ── Difficulty badge colour map ───────────────────────────────────

const DIFF_CLASS = { easy: 'badge-easy', medium: 'badge-medium', hard: 'badge-hard' };

// ── Main component ────────────────────────────────────────────────

export default function QuestionCard({ question, onAnswer }) {
  const [pressed, setPressed] = useState(null);

  const isVideo         = question.mediaType === 'video';
  const isVerticalVideo = question.mediaType === 'local-video';

  function handleAnswer(isAIGuess) {
    if (pressed) return;
    setPressed(isAIGuess ? 'ai' : 'real');
    setTimeout(() => onAnswer(isAIGuess), 160);
  }

  return (
    <div className="fade-up" style={{ maxWidth: '680px', margin: '0 auto', padding: '28px 20px 40px', width: '100%' }}>

      {/* Meta row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
        <span className={`badge ${DIFF_CLASS[question.difficulty] ?? 'badge-easy'}`}>
          {question.difficulty}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--color-fg-3)', fontWeight: 500 }}>
          {question.category}
        </span>
      </div>

      {/* Question text */}
      <h2 style={{
        fontSize: '22px',
        fontWeight: 700,
        color: 'var(--color-fg)',
        letterSpacing: '-0.03em',
        lineHeight: 1.3,
        margin: '0 0 20px',
      }}>
        Is this {(isVideo || isVerticalVideo) ? 'video clip' : 'image'} real or AI generated?
      </h2>

      {/* Media card */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: '24px', padding: 0 }}>
        {isVideo ? (
          <VideoEmbed videoId={question.videoId} />
        ) : isVerticalVideo ? (
          <VerticalVideoPlayer src={question.videoSrc} />
        ) : (
          <SmartImage
            primaryUrl={question.imageUrl}
            fallbackUrl={question.fallbackUrl}
            alt="Examine this carefully"
            cacheKey={question.id}
            style={{ minHeight: '420px', maxHeight: '560px' }}
            skeletonHeight={420}
            errorHeight={300}
          />
        )}
      </div>

      {(isVideo || isVerticalVideo) && (
        <p style={{ fontSize: '14px', color: 'var(--color-fg-3)', marginBottom: '16px', textAlign: 'center' }}>
          Watch the clip, then choose below.
        </p>
      )}

      {/* Answer buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>

        {/* Real */}
        <button
          onClick={() => handleAnswer(false)}
          disabled={pressed !== null}
          className="btn"
          style={{
            minHeight: '72px',
            fontSize: '17px',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)',
            border: pressed === 'real' ? '2px solid var(--color-correct)' : '2px solid var(--color-border)',
            background: pressed === 'real' ? 'var(--color-correct-bg)' : 'var(--color-surface)',
            color: pressed === 'real' ? 'var(--color-correct)' : 'var(--color-fg)',
            cursor: pressed ? 'default' : 'pointer',
            gap: '8px',
            flexDirection: 'column',
            transition: 'border-color 0.15s, background 0.15s, color 0.15s',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <span>Real {isVideo ? 'Video' : 'Photo'}</span>
        </button>

        {/* AI */}
        <button
          onClick={() => handleAnswer(true)}
          disabled={pressed !== null}
          className="btn"
          style={{
            minHeight: '72px',
            fontSize: '17px',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)',
            border: pressed === 'ai' ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
            background: pressed === 'ai' ? 'var(--color-rule-bg)' : 'var(--color-surface)',
            color: pressed === 'ai' ? 'var(--color-primary)' : 'var(--color-fg)',
            cursor: pressed ? 'default' : 'pointer',
            gap: '8px',
            flexDirection: 'column',
            transition: 'border-color 0.15s, background 0.15s, color 0.15s',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <rect x="9" y="9" width="6" height="6" />
            <line x1="9"  y1="1"  x2="9"  y2="4"  />
            <line x1="15" y1="1"  x2="15" y2="4"  />
            <line x1="9"  y1="20" x2="9"  y2="23" />
            <line x1="15" y1="20" x2="15" y2="23" />
            <line x1="20" y1="9"  x2="23" y2="9"  />
            <line x1="20" y1="14" x2="23" y2="14" />
            <line x1="1"  y1="9"  x2="4"  y2="9"  />
            <line x1="1"  y1="14" x2="4"  y2="14" />
          </svg>
          <span>AI Generated</span>
        </button>
      </div>

      <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--color-fg-3)' }}>
        No time limit — look carefully before choosing.
      </p>
    </div>
  );
}
