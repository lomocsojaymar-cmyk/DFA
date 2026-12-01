# Passport Philippines — Reimagined

An independent, responsive redesign inspired by https://www.passport.gov.ph/. It is not affiliated with DFA and does not process applications or payments.

## Run locally

Requires Node.js. No dependencies or build step.

```sh
npm start
```

Open http://127.0.0.1:4173. Run `npm run check` for JavaScript syntax validation.

## Features

- Responsive home page with custom CSS/SVG passport illustration.
- Application-specific preparation checklists, progress, and text download.
- Searchable selected-office directory with region filtering and empty states.
- Accessible dialogs, keyboard navigation, mobile menu, reduced-motion support, FAQs.
- Verified official DFA links for appointments, appointment management, requirements, and offices.

Checklist selections remain in page memory. No identity or payment data is collected. Google Fonts is the only external presentation dependency; system fonts provide a fallback.

## Source references

Reviewed 1 December 2026:

- https://www.passport.gov.ph/
- https://www.passport.gov.ph/appointment
- https://www.passport.gov.ph/appointment/view
- https://www.passport.gov.ph/sites/site

The requirements page returned a restricted response during research; checklist content is intentionally preparatory rather than an authoritative document checklist. Users are directed to DFA for complete requirements. Office addresses are a selected set from the official homepage. This concept has no live appointment availability or DFA backend integration.

Static assets are in `dist/`; hosting configuration is in `.openai/hosting.json`.
