# ED PODS – MUST KNOW

Mobile-first medical education web app built with **React**, **Vite**, and **Tailwind CSS** for **NEET PG**, **INI-CET**, and **FMGE** preparation.

## Features
- **Home Dashboard:** Personalized greeting, target exam switcher, daily 3–7–21 revision alert, recently uploaded pods, and live progress ring.
- **Video Library:** Subject filtering, topic search, stylized thumbnails, embedded YouTube-ready video player (with chapter timestamps & high-yield pearls), and completion tracking.
- **Active Recall Flashcards:** Question-first flip cards, topic filters, Prev/Next + keyboard navigation, shuffle deck, and review tracking.
- **ED PODS 3–7–21 Spaced Repetition:** Day 0 (Learn) → Day 3 (First Recall) → Day 7 (Second Recall) → Day 21 (Final Recall) with pending/completed tabs, recall pearl drawer, and custom topic scheduling.
- **MCQ Practice:** Clinical vignette questions with instant answer feedback, explanations, exam pearls, flag-for-review, jump palette, and score tracking.
- **Profile & Progress:** Dynamic stats, subject mastery bar chart (`recharts`), editable name, JSON export, and reset confirmation modal. All progress persists in `localStorage` with zero API keys exposed.

## Run Locally
```bash
npm install
npm run dev
```

## Easily Add Your Own Content
Open `src/data/medicalContent.js` and append new objects to:
- `SAMPLE_VIDEOS` — set `embedUrl` to any YouTube embed URL (e.g. `https://www.youtube-nocookie.com/embed/VIDEO_ID`) to display your hosted video.
- `SAMPLE_FLASHCARDS` — add `{ id, subject, topic, exam, question, answer, pearl }`.
- `SAMPLE_MCQS` — add `{ id, subject, topic, exam, difficulty, question, options, correctIndex, explanation, pearl }`.

## Deploy to GitHub Pages

### Option 1: Automatic via GitHub Actions (Recommended)
1. Push this project to a new GitHub repository on the `main` branch.
2. In your repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml` and publishes your live site automatically.

### Option 2: Manual with `gh-pages`
```bash
npm run build
npm run deploy
```
