# Career Bridge

**Career Bridge** is a mobile-first web prototype built for **OSFIC 2026 (Education and Skilling)** by **Team Snake1.9**. It helps rural and tribal students in Odisha (Class 8–12) go from *"What should I become?"* to *"Where and how do I prepare?"* in one connected journey:

1. **Aptitude Test** — 20 simple questions across Reasoning, Numerical Ability, Language, and Personal Interests.
2. **Career Match** — Rule-based, explainable top 3 course recommendations with match percentages and plain-English reasons.
3. **Exam Roadmap** — Indicative entrance exam & subject preparation checklist (OJEE, JEE Main, NEET, Odisha Police SI, OSSC, Odisha TET, etc.).
4. **Nearby Affordable Tutor** — Search admin-verified local tutors by city, subject, class, and monthly fee, send requests, and unlock contact details upon acceptance.

## Tech Stack

- **Frontend**: Vite + React (JavaScript) + React Router (`BrowserRouter`)
- **Styling**: Tailwind CSS
- **Backend / Auth / Database**: Supabase (`@supabase/supabase-js`)
- **Multilingual UI**: English / Hindi / Odia switcher (`Noto Sans Devanagari` & `Noto Sans Oriya`)

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your two Supabase project values:
   ```bash
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Build for Production

```bash
npm run build
```

The production output is generated in `dist/`.




