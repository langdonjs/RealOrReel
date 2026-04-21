import { useState, useEffect } from 'react';

/**
 * SmartImage — image with loading skeleton + silent fallback URL.
 * Shared by QuestionCard and RevealCard.
 *
 * Props:
 *   primaryUrl   string   — first URL to try
 *   fallbackUrl  string   — tried if primaryUrl fails (optional)
 *   alt          string
 *   style        object   — merged onto the <img> element
 *   wrapperStyle object   — merged onto the wrapper div
 *   cacheKey     string   — unique key to cache the resolved image across renders.
 *                           Pass question.id so QuestionCard and RevealCard share
 *                           the same fetched blob — preventing re-requests that
 *                           return a different image (critical for TDNE / TCNE).
 *   skeletonHeight  number
 *   errorHeight     number
 */

// ── Module-level blob cache (persists for the full browser session) ───────────
// Maps cacheKey → resolved blob URL, or null if CORS fetch failed.
const _blobCache = new Map();

async function fetchAsBlob(primaryUrl, fallbackUrl) {
  const urls = [primaryUrl, fallbackUrl].filter(Boolean);
  for (const url of urls) {
    try {
      const r = await fetch(url, { mode: 'cors' });
      if (!r.ok) continue;
      const blob = await r.blob();
      return URL.createObjectURL(blob);
    } catch {
      // CORS blocked or network error — try next URL
    }
  }
  return null; // All CORS attempts failed
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function Skeleton({ minHeight = 420 }) {
  return (
    <div
      style={{
        minHeight,
        background: 'linear-gradient(90deg, #f0f4ff 25%, #e4ecfc 50%, #f0f4ff 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.4s infinite',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
      }}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
        stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <p style={{ fontSize: '13px', color: '#94A3B8', margin: 0 }}>Loading image…</p>
    </div>
  );
}

// ── Error placeholder ─────────────────────────────────────────────────────────

function ErrorPlaceholder({ minHeight = 200 }) {
  return (
    <div
      style={{
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        background: 'var(--color-muted)',
        padding: '20px',
      }}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
        stroke="var(--color-fg-3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p style={{ fontSize: '13px', color: 'var(--color-fg-3)', margin: 0, textAlign: 'center', lineHeight: 1.5 }}>
        Image could not load
      </p>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function SmartImage({
  primaryUrl,
  fallbackUrl,
  alt = '',
  style = {},
  wrapperStyle = {},
  cacheKey,
  skeletonHeight,
  errorHeight,
}) {
  const key = cacheKey ?? primaryUrl;

  const [phase, setPhase] = useState('loading');
  const [src,   setSrc]   = useState(null);

  useEffect(() => {
    let cancelled = false;
    setPhase('loading');
    setSrc(null);

    // If already cached for this key, use it immediately
    if (_blobCache.has(key)) {
      const cached = _blobCache.get(key);
      if (cached) {
        setSrc(cached);
        setPhase('loaded');
      } else {
        // CORS failed on a previous render — fall back to direct img loading
        setSrc(primaryUrl);
      }
      return;
    }

    // First time seeing this key: fetch as blob to lock in one specific image
    fetchAsBlob(primaryUrl, fallbackUrl).then(blobUrl => {
      if (cancelled) return;
      _blobCache.set(key, blobUrl); // null = CORS failed, direct img fallback used
      if (blobUrl) {
        setSrc(blobUrl);
        setPhase('loaded');
      } else {
        // CORS fetch failed — let the <img> element handle loading/errors directly
        setSrc(primaryUrl);
      }
    });

    return () => { cancelled = true; };
  }, [key, primaryUrl, fallbackUrl]);

  // These handlers are only reached when CORS fetch failed and we fall back
  // to direct <img> loading (e.g. TDNE without CORS headers).
  function onLoad()  { setPhase('loaded'); }
  function onError() {
    if (src === primaryUrl && fallbackUrl) {
      setSrc(fallbackUrl);
    } else {
      setPhase('error');
    }
  }

  return (
    <div style={wrapperStyle}>
      {phase === 'loading' && <Skeleton minHeight={skeletonHeight} />}
      {phase === 'error'   && <ErrorPlaceholder minHeight={errorHeight} />}
      {src && (
        <img
          key={src}
          src={src}
          alt={alt}
          onLoad={onLoad}
          onError={onError}
          style={{
            display: phase === 'loaded' ? 'block' : 'none',
            width: '100%',
            objectFit: 'cover',
            ...style,
          }}
        />
      )}
    </div>
  );
}
