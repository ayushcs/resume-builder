# ResumeForge

A fast, privacy-first, **no-login** resume builder built with React, TypeScript, and Vite. Create, customize, save locally in `localStorage`, export/import JSON or standalone HTML, and print or download crisp PDFs right from your browser.

## Features

- **Zero Login Required:** Open and start building immediately.
- **Automatic `localStorage` Persistence:** Edits and template preferences are automatically saved in your browser's `localStorage` (plus a manual **Save** button, **Load Sample**, and **Clear** controls).
- **5 Distinct Resume Templates:**
  - **Classic Executive** — Traditional single-column layout with serif typography and horizontal rules.
  - **Modern Sidebar** — Two-column layout with an accent-colored profile rail.
  - **Minimalist Swiss** — Grid layout with left-rail section labels and clean spacing.
  - **Tech Compact** — ATS-friendly developer layout highlighting skills, links, and projects.
  - **Executive Photo** — Split header with profile photo, dark skill pills, interests, and left-margin accent markers.
- **Live Customization:** Choose from 6 accent color swatches, A4 / US Letter paper sizes, and Compact / Standard / Large text scales.
- **Download & Print:**
  - **Print / Save PDF** — Dedicated `@media print` layout hides all editor chrome and preserves colors and page dimensions.
  - **Download HTML** — Exports a self-contained `.html` file of your formatted resume.
  - **Export / Import JSON** — Back up and restore your resume data and settings across devices.

## Local Development

```bash
npm install
npm run dev
```

## Build & Test

```bash
npm test
npm run build
```
