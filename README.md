<div align="center">

# TeachMe

**A study dashboard for university students with an AI study assistant.**

Calendar, tasks, notes, quizzes and spaced-repetition reviews in one place.
This repository is the **clickable prototype**: every screen works, no backend needed.

[**Live demo**](https://teachme-teal.vercel.app) · Polish UI · sample data only

![HTML](https://img.shields.io/badge/HTML-CSS-JS-4338ca)
![No backend](https://img.shields.io/badge/backend-none-lightgrey)
![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)

</div>

---

## What is TeachMe

University life is scattered across timetables, lecture recordings, slides, notes and deadlines.
TeachMe puts it all in one private study desk, and adds an assistant (Claude) that works on _your_
materials: it reads them, writes notes, finds weak points, prepares quizzes and proposes a study
plan that you approve.

The full product is a Next.js + Supabase app with an MCP server for Claude. This repository
contains the **prototype of its interface**, so you can click through the whole experience
without installing or configuring anything.

## Try it

Open the **[live demo](https://teachme-teal.vercel.app)**, press _Wyślij link do logowania_ and
enter any digits as the sign-in code. Everything is sample data that lives in memory only:
refresh the page or use **Resetuj dane** in the top bar to start over.

## What you can click through

| Screen                | What it shows                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| **Sign-in**           | Passwordless login with a code from an e-mail (works in an installed home-screen app)               |
| **Dashboard**         | Today's plan, reviews due, upcoming tests and an exam-readiness overview                            |
| **Calendar**          | Weekly view of classes, colour per subject, filters by subject and class form (lecture, lab ...)    |
| **Tasks**             | Board with statuses, editing, optional links (recording, slides) that can be ticked off             |
| **Subjects**          | One colour per subject, class-form filters, a page per subject with its classes and materials       |
| **Quizzes**           | Solving with a timer, results by topic, self-grading of open questions                              |
| **Reviews**           | Spaced repetition queue (1 / 3 / 7 / 14 / 30 days) with ratings and a "tomorrow" postpone          |
| **Notes**             | Markdown with KaTeX formulas                                                                        |
| **Weak points**       | What to revise first, collected from quizzes and notes                                              |
| **Exam mode**         | A focused view for the days before a test                                                           |
| **Settings**          | Notification toggles and previews of the real e-mails (sign-in, morning plan, evening reminder)     |
| **Search**            | `Ctrl` / `Cmd` + `K` palette, works without Polish diacritics                                       |

The layout is responsive and was checked at desktop width and on a 390 px phone.

## About this prototype

- Plain **HTML, CSS and JavaScript**: no framework, no build step, no dependencies to install.
- **No backend and no database.** State is kept in memory, nothing is saved or sent anywhere.
- Design tokens (colours, radii, typography) are copied from the real app, so the look matches it.
- **KaTeX** is bundled in `vendor/`, so formulas render offline. The only external request is
  Google Fonts (Inter, Space Grotesk); without it the page falls back to system fonts.
- The e-mail previews in `mail/` are the same branded templates the real app sends.

## Project structure

```
index.html      entry point
app.js          all screens, routing (hash-based) and interactions
data.js         sample data; dates are relative to the day you open the page
styles.css      component styles
tokens.css      design tokens from the app
icons.js        inline SVG icon set
brand/ icons/   logo and app icons
mail/           e-mail previews: sign-in, morning plan, evening reminder
vendor/katex/   KaTeX (JS, CSS, fonts)
vercel.json     security headers and clean URLs
```

## Run locally

No installation needed. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8787
```

Then open http://localhost:8787. Opening `index.html` directly in the browser also works.

## Deploy

The site is static, so it deploys anywhere. On **Vercel**: Add New → Project → select this
repository, set Framework Preset to **Other**, leave Build Command empty and Output Directory
as `.`. No environment variables are required.

## The full product

The complete application (not included here) is built with Next.js 16 (App Router, TypeScript),
Tailwind CSS v4 and Supabase (Postgres with row-level security, Auth, Storage). Claude connects
over an MCP server secured with OAuth 2.1 and can read materials and write notes, quizzes and
plan proposals, but has no tool for deleting data. Optional morning and evening e-mail
notifications are sent by a cron endpoint over SMTP.

## License

Sample data and design are provided for demonstration purposes.
