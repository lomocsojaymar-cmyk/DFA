# Passport Appointment System — Improved Prototype

A close visual recreation of passport.gov.ph with targeted usability improvements. This independent project is not an official DFA service.

## Run locally

Requires Node.js; no dependencies or build step.

```powershell
node server.mjs
```

Open http://127.0.0.1:4173.

```powershell
npm.cmd run check
```

## Familiar design retained

- Gray navigation with the original six menu labels.
- Blue DFA masthead, official seal, serif agency identity, and Bagong Pilipinas logo.
- Centered Office of Consular Affairs / Passport Appointment System heading.
- Four familiar blue-icon service shortcuts.
- Important travel advisory, Philippine contact information, and agency footer.

## Improvements

- Responsive navigation and two-column mobile service shortcuts.
- Readable text, keyboard focus, labeled controls, accessible dialogs, and reduced-motion support.
- Eight navigable views, including requirements, appointment preparation, appointment management, office search, FAQs, payment guidance, and advisories.
- Separate new, renewal, and minor preparation checklists with progress, download, and print.
- Individual/group preparation flow with acknowledgment, office selection, back navigation, and official booking handoff.
- Searchable selected-office directory and searchable FAQs with empty states.
- Local logo assets and system fonts; no third-party requests during normal page use.

## Limitations

There is no DFA backend integration, live appointment inventory, identity collection, or payment processing. Actual applications, appointment lookup, and payments happen on the official DFA site. Checklists are planning aids, not exhaustive document requirement lists. State remains in page memory and resets on reload.

The original site blocked direct automated page access. Its content was reviewed through indexed official pages and its familiar layout through public reference screenshots. Automated rendering/interaction checks and local HTTP checks passed. Live browser visual testing was unavailable in this environment; an exact pixel match is not claimed.

## Sources and assets

Reviewed 1 December 2026:

- https://www.passport.gov.ph/
- https://www.passport.gov.ph/appointment
- https://www.passport.gov.ph/appointment/view
- https://www.passport.gov.ph/sites/site
- https://consular.dfa.gov.ph/services/passport/requirements
- https://consular.dfa.gov.ph/advisories
- Reference screenshots: https://dfacalendar.netpinoy.com/guides/passport-appointment-booking and https://psahelpline.ph/blogs/passport-application-and-renewal-the-ultimate-guide
- DFA seal: https://commons.wikimedia.org/wiki/File:Seal_of_the_Department_of_Foreign_Affairs_of_the_Philippines.svg
- Bagong Pilipinas logo: https://commons.wikimedia.org/wiki/File:Bagong_Pilipinas_logo.png

Government logos are reproduced as reference-service identification in a clearly labeled independent prototype. Wikimedia Commons identifies these government works as public domain under Philippine law.

`dist/` contains the static website. `checks/verify.mjs` verifies rendered routes, assets, filters, appointment preparation transitions, and checklist downloads without external dependencies. `.openai/hosting.json` retains the existing private Site identity.
