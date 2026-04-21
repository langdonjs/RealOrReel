# Real or Reel

**Live:** https://real-or-reel-6yvcqd4a5-langdonjs-projects.vercel.app

A free, no-login quiz that teaches people to detect AI-generated images and videos — built for the people who need it most.

## What it is

10 questions per game. Each one shows an image or video and asks: real or AI?

After every answer you get the full breakdown — what to look for, how that content type is used in real scams, and a rule to apply next time you're scrolling. The question pool covers the formats that actually circulate as misinformation: AI babies, deepfake videos, fake "doctor" health scam faces, AI art, and more.

Built with elderly users in mind — the primary targets of AI-generated misinformation on Facebook and WhatsApp. Every design decision (font size, button size, language) is calibrated for someone who isn't comfortable with tech.

## Why I built this

My grandmother sends me AI-generated baby videos convinced they're real. She's been scammed twice by deepfake celebrity endorsements. She's not careless — she just hasn't been taught what to look for. Real or Reel is built for her.

## Stack

- React 18 + Vite
- Tailwind CSS v4
- No backend, no database, no auth — pure static site

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Deploy

The repo includes `vercel.json` for SPA routing. Push to GitHub, import on Vercel, done. Or:

```bash
npm run build   # outputs to dist/
```

## Adding videos

Drop `.mp4` files into `public/` and add an entry to `src/data/questions.js` with `mediaType: 'local-video'` and `videoSrc: '/your-file.mp4'`. Local videos are always included in every quiz.

## How each game is selected

| Slot | Content |
|------|---------|
| All local videos | Always included — baby_dino, subway, etc. |
| 1 YouTube video | Rotates from the pool each game |
| 4 non-face images | Nature, animals, scenes, AI art |
| 3 face images | AI faces, real portraits |

Shuffled into a random order every time.

## License

MIT
