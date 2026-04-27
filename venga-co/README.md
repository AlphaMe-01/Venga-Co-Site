# Venga Co.

Professional, mobile-responsive React + Vite + Tailwind website for a Spain relocation support business.

## Fastest way to open it right now

Use `open-preview.bat` to launch the real built React site in your browser.

If you specifically want the older no-install static fallback, use `open-offline-preview.bat` or open `offline-preview.html` directly.

## Run locally

Requirements: Node.js 20+ and npm

1. Open a terminal in `venga-co`
2. Install dependencies with `npm install`
3. Start the dev server with `npm run dev`
4. Build for production with `npm run build`
5. Preview the production build with `npm run preview`

## Which version is which?

- `open-preview.bat`: launches the built React site through a local preview server
- `offline-preview.html`: older no-install fallback preview
- `src/` + `package.json`: the full React + Vite + Tailwind version

## Contact form submissions

The intake form is wired to FormSubmit and sends submissions to `vengaco.team@outlook.com`.

When the site receives its first real live submission, FormSubmit sends a one-time activation email to that inbox. Open that email and confirm it once to start receiving form requests normally.

## Project structure

```text
venga-co/
|-- index.html
|-- package.json
|-- vite.config.js
`-- src/
    |-- App.jsx
    |-- index.css
    |-- main.jsx
    |-- components/
    |-- data/
    |-- layouts/
    `-- pages/
```
