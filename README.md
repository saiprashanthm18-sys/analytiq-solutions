# ANALYTIQ Solutions — Startup Website (React + Vite)

Frontend-only, modern startup website for **ANALYTIQ Solutions** with responsive UI, routing, smooth animations, and **no-backend** Contact + Appointment submissions via **Google Forms**.

## Tech stack
- React + Vite
- Tailwind CSS
- React Router (HashRouter for static hosting)
- Framer Motion (subtle animations)

## Run locally
```bash
npm install
npm run dev
```

## Configure Contact + Appointment (Google Forms, no backend)
This project submits to Google Forms using a POST to `formResponse` (no server required).

1) Create two Google Forms:
- Contact form: Full Name, Email, Message
- Appointment form: Full Name, Email, Phone Number, Reason, Date preference, Message

2) Get the **POST URL** (looks like):
`https://docs.google.com/forms/d/e/<FORM_ID>/formResponse`

3) Get each field’s **entry id** (looks like `entry.123456789`)

4) Set values via environment variables:
- Copy `.env.example` → `.env` for local dev
- For Netlify/Vercel, set the same `VITE_*` values in the dashboard

Notes:
- If a browser/network blocks the POST, the UI shows an error and (optionally) a link to open the Google Form in a new tab (`VITE_*_FORM_VIEW_URL`).

## Build
```bash
npm run build
```
Output is generated in `dist/`.

## Deploy (always-online static hosting)

### GitHub Pages (recommended via GitHub Actions)
1) Push this project to a GitHub repo (make sure this folder is the repo root).
2) Add the workflow file from this project: `.github/workflows/deploy.yml`.
3) In GitHub:
   - Settings → Pages
   - Build and deployment → Source: **GitHub Actions**
4) Push to `main` → it will deploy automatically.

### Netlify
Create a new site from your repo and set:
- **Build command**: `npm run build`
- **Publish directory**: `dist`

Then add the required `VITE_*` environment variables (optional but recommended).

### Vercel
Import the project and set:
- **Framework**: Vite
- **Build command**: `npm run build`
- **Output**: `dist`

Then add the required `VITE_*` environment variables (optional but recommended).

"# analytiq-solutions" 
