# Flashy Spanish Cards

Mobile-first flashcard app for learning Spanish from English phrases.

## Features

- Enter comma-separated English words or phrases.
- Translate to Spanish using MyMemory free API.
- Tap cards to flip with 3D animation.
- Cache translations in `localStorage` to reduce repeated lookups.
- Works as a static GitHub Pages deployment.

## Local development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Tests

```bash
npm run test:run
```

## Build

```bash
npm run build
```

## Optional environment variable

- `VITE_MYMEMORY_CONTACT_EMAIL`: optional contact email to increase free daily quota on MyMemory.
