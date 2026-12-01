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

- The original six menu labels in a clean white navigation bar.
- Deep-blue DFA masthead, official seal, updated agency typography, and Bagong Pilipinas logo.
- Familiar Office of Consular Affairs / Passport Appointment System identity with clearer heading hierarchy.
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

## Modern visual design

The presentation uses a compact agency header, light page backgrounds, a prominent blue booking card, consistent icon containers, refined spacing, and rounded content panels. Forms, search results, FAQs, contact cards, and dialogs share the same visual system. Mobile layouts adapt to narrow screens, and the display preferences, focus indicators, form validation, and existing service routes remain available. `dist/modern.css` contains these presentation changes, including high-contrast, forced-color, and reduced-motion adaptations.

The page now includes a subtle Philippine flag illustration behind the main content. Display options offer four saved color themes: Republic, Islands, Sunrise, and Night. The text-size and higher-contrast settings work with every theme. `dist/themes.css` holds the theme palettes and `dist/assets/philippine-flag-watermark.svg` contains the scalable flag artwork.

## Limitations

There is no DFA backend integration, live appointment inventory, identity collection, or payment processing. Actual applications, appointment lookup, and payments happen on the official DFA site. Checklists are planning aids, not exhaustive document requirement lists. Application preparation state remains in page memory and resets on reload. Only text-size and contrast preferences are saved in local storage; the Display options dialog can reset them. Denied or corrupted browser storage does not prevent using the controls.

## Accessibility improvements

- Readable default text, clearer service-card boundaries, and stronger form borders.
- Primary blue/white button contrast measures 5.75:1. Authored foreground/background palette pairs are checked numerically.
- Main buttons, standalone footer links, and display controls have a minimum 44px height; form fields have a minimum 48px height.
- Two-color keyboard focus indicators, heading focus on navigation, and a skip link that preserves the current application view.
- Error summaries receive focus and identify missing fields; each invalid field is connected to its explanatory text.
- Semantic step lists, announced search/checklist progress, download feedback, and descriptions for links that open a new tab.
- Standard, Large, and Extra large text settings, plus optional higher contrast and a reset control.
- Responsive grids, narrow-screen layouts, system high-contrast support, and reduced-motion support.

`checks/accessibility.mjs` verifies preference behavior, restoration/reset, unavailable storage handling, dialog focus restoration, and eleven authored palette pairs, including the modern service cards and masthead. `checks/verify.mjs` includes form error relationships and navigation focus. These checks are not a full WCAG audit: browser rendering, zoom/reflow, screen-reader behavior, and actual keyboard use still require manual verification. Browser automation is unavailable in this environment.

Implementation guidance: [W3C contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [target sizes](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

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
