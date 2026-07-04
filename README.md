# Echofield

A single-page React showcase site for an AI calling + chatbot + hosting + SEO + marketing business.

## Run it locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with static files you can upload to any host
(Vercel, Netlify, S3 + CloudFront, your own server, etc.).

## Project structure

```
index.html          entry HTML file
src/main.jsx         mounts the React app
src/App.jsx          the entire site (nav, hero, services, dashboard, contact form)
src/index.css        minimal global reset
```

## Notes

- The contact form, mic button, and language switcher are front-end only —
  wire the form to your email/CRM and connect the mic/chat to your real
  AI calling and chatbot APIs when ready.
- All content in `App.jsx` (copy, sample dashboard rows, service descriptions)
  is placeholder — edit the arrays near the top of the file (`SERVICES`,
  `DASHBOARD_ROWS`, `PIPELINE_STEPS`, etc.) to update text without touching
  the layout.
