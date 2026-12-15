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

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel.
2. Add the two environment variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Set Build Command to `npm run build` and Output Directory to `dist`.
4. `vercel.json` is already included to rewrite all routes to `/index.html` for React Router.

## 2-Minute Demo Script

1. **Register a Tutor**: Open `/register`, choose **I am a Tutor**, fill in details (subjects, classes, fee, city), and submit. You will see *"Your profile is pending admin approval."*
2. **Admin Approves Tutor**: Log out, open `/login`, click **Fill** in the Admin Demo box (`admin@careerbridge.demo` / `Admin@123`), sign in, open **Approvals**, and click **Approve** on the newly registered tutor.
3. **Student Takes Aptitude Test**: Log out, register a new **Student** account on `/register`, and complete the 20-question **Aptitude Test**.
4. **Career Match & Exam Roadmap**: View your skill bars and top interests, open **Career Matches** to inspect your top 3 courses, and open the **Exam Roadmap** checklist.
5. **Find Tutor & Send Request**: Open **Find Tutor**, filter by city/subject/class, and click **Send request** on the approved tutor.
6. **Tutor Accepts Request**: Log out, log in as the Tutor, and click **Accept** on the student's request on the Tutor Dashboard.
7. **Student Sees Contact Info**: Log back in as the Student, open **My Requests**, and see the unlocked tutor phone number and email.

