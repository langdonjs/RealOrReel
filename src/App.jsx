import { useState } from 'react';
import { selectGameQuestions } from './data/questions';
import Header from './components/Header';
import ScoreTracker from './components/ScoreTracker';
import QuestionCard from './components/QuestionCard';
import RevealCard from './components/RevealCard';
import ResultsScreen from './components/ResultsScreen';

/**
 * Game screens:
 *   'welcome'  — landing / start screen
 *   'question' — showing the image, waiting for a guess
 *   'reveal'   — educational breakdown after a guess
 *   'results'  — final score screen
 *
 * Each call to startQuiz() draws a fresh randomised set of 10 questions
 * from the 24-question pool (3 easy / 4 medium / 3 hard, shuffled order).
 */

export default function App() {
  const [screen,          setScreen]          = useState('welcome');
  const [gameQuestions,   setGameQuestions]   = useState([]);  // 10-question set for this game
  const [currentIndex,    setCurrentIndex]    = useState(0);
  const [score,           setScore]           = useState(0);
  const [answers,         setAnswers]         = useState([]);   // booleans
  const [lastAnswerRight, setLastAnswerRight] = useState(false);

  const currentQuestion = gameQuestions[currentIndex];
  const isLastQuestion  = currentIndex === gameQuestions.length - 1;

  // ── Handlers ──────────────────────────────────────────────────────

  // Go back to the welcome/home screen (Restart button in header)
  function goHome() {
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
    setLastAnswerRight(false);
    setScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Start (or replay) the quiz — draws a fresh randomised question set each time
  function startQuiz() {
    setGameQuestions(selectGameQuestions());
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
    setLastAnswerRight(false);
    setScreen('question');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAnswer(guessedAI) {
    const correct = guessedAI === currentQuestion.isAI;
    setLastAnswerRight(correct);
    setAnswers(prev => [...prev, correct]);
    if (correct) setScore(s => s + 1);
    setScreen('reveal');
  }

  function handleNext() {
    if (isLastQuestion) {
      setScreen('results');
    } else {
      setCurrentIndex(i => i + 1);
      setScreen('question');
    }
  }

  // Whether to show the in-quiz chrome (progress bar, score strip, restart)
  const inQuiz = screen === 'question' || screen === 'reveal';

  // ── Render ────────────────────────────────────────────────────────

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column' }}>

      {/* Header — sticky, always visible */}
      <Header
        current={inQuiz ? currentIndex + 1 : undefined}
        total={inQuiz ? gameQuestions.length : undefined}
        onRestart={goHome}
      />

      {/* Score strip — only during quiz */}
      {inQuiz && (
        <ScoreTracker
          correct={score}
          total={currentIndex + (screen === 'reveal' ? 1 : 0)}
        />
      )}

      {/* ── Welcome Screen ─────────────────────────────────────────── */}
      {screen === 'welcome' && (
        <div
          className="fade-up"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 20px 64px',
            textAlign: 'center',
          }}
        >
          {/* Badge */}
          <span style={{
            display: 'inline-block',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
            background: 'var(--color-rule-bg)',
            border: '1px solid var(--color-rule-bd)',
            borderRadius: '99px',
            padding: '4px 14px',
            marginBottom: '24px',
          }}>
            AI Literacy Training
          </span>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(32px, 7vw, 50px)',
              fontWeight: 800,
              color: 'var(--color-fg)',
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              margin: '0 0 20px',
              maxWidth: '560px',
            }}
          >
            Can you spot what's<br />AI generated?
          </h1>

          <p style={{
            fontSize: '18px',
            color: 'var(--color-fg-2)',
            lineHeight: 1.6,
            margin: '0 0 36px',
            maxWidth: '440px',
          }}>
            10 images and videos. Some are real. Some were made by a computer.
            We'll teach you the difference — one at a time.
          </p>

          {/* Start button — full width on mobile, auto on desktop */}
          <button
            onClick={startQuiz}
            className="btn btn-primary"
            style={{
              minHeight: '56px',
              fontSize: '18px',
              fontWeight: 600,
              padding: '0 40px',
              gap: '10px',
              width: 'min(100%, 320px)',
            }}
          >
            Start the quiz
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          <p style={{ fontSize: '14px', color: 'var(--color-fg-3)', marginTop: '12px' }}>
            Free. No sign-up. Takes about 5 minutes.
          </p>

          {/* Divider */}
          <hr className="divider" style={{ margin: '40px 0', width: '100%', maxWidth: '480px' }} />

          {/* Three features */}
          <div style={{
            display: 'flex',
            gap: '32px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '36px',
          }}>
            {[
              { label: '10 questions', sub: 'Images and videos' },
              { label: 'Learn as you go', sub: 'Full breakdown after each' },
              { label: 'Play anytime', sub: 'No limit, no login' },
            ].map(({ label, sub }) => (
              <div key={label}>
                <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-fg)', margin: '0 0 3px' }}>
                  {label}
                </p>
                <p style={{ fontSize: '13px', color: 'var(--color-fg-3)', margin: 0 }}>
                  {sub}
                </p>
              </div>
            ))}
          </div>

          {/* Why it matters */}
          <div
            style={{
              background: 'var(--color-rule-bg)',
              border: '1px solid var(--color-rule-bd)',
              borderRadius: 'var(--radius-lg)',
              padding: '18px 24px',
              maxWidth: '480px',
              width: '100%',
            }}
          >
            <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--color-primary)', margin: '0 0 8px' }}>
              Why this matters
            </p>
            <p style={{ fontSize: '15px', color: 'var(--color-fg-2)', lineHeight: 1.65, margin: 0 }}>
              AI-generated photos and videos flood Facebook and WhatsApp every day.
              Learning to spot them protects you and the people you love from
              misinformation and scams.
            </p>
          </div>
        </div>
      )}

      {/* ── Question Screen ────────────────────────────────────────── */}
      {screen === 'question' && (
        <QuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          onAnswer={handleAnswer}
        />
      )}

      {/* ── Reveal Screen ─────────────────────────────────────────── */}
      {screen === 'reveal' && (
        <RevealCard
          key={`reveal-${currentQuestion.id}`}
          question={currentQuestion}
          wasCorrect={lastAnswerRight}
          onNext={handleNext}
          isLast={isLastQuestion}
        />
      )}

      {/* ── Results Screen ────────────────────────────────────────── */}
      {screen === 'results' && (
        <ResultsScreen
          score={score}
          total={gameQuestions.length}
          answers={answers}
          onPlayAgain={startQuiz}
        />
      )}

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          marginTop: 'auto',
          padding: '20px',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--color-fg-3)',
        }}
      >
        Real or Reel — building AI literacy, one image at a time.
      </footer>
    </div>
  );
}
