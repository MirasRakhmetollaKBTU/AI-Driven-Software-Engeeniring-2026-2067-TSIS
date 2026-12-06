# T4 — CR-07 analog radio implementation and validation

6 December 2026 · Local review build · Owner review pending

## Implementation record and plan

| Phase | Work and affected files | State |
| --- | --- | --- |
| Preserve | Current T1–T4, diagrams, Angular sources, scripts, README and manifests copied to [CR-06](history/cr06/). Existing AI evidence, concept files and earlier captures preserved in the workspace. | Complete. No Git metadata was available. |
| Single panel | src/app/app.component.ts, routes.ts and home.component.ts/html render one shell. The archived wave layer, card template, scroll reveals and separate status page are retired. | Implemented locally |
| Hardware | dial.component.ts, metal.ts, audio.ts, clock.ts, portrait.component.ts, src/styles.css and three locale resources implement controls, effects, local time, fallback and the monogram. package.json and package-lock.json pin Three.js and its matching types. | Implemented locally |
| Verify | scripts/angular-source.test.mjs and scripts/redesign-browser-test.py cover the radio. Updated diagrams are available as Mermaid and SVG under docs/diagrams. | Results below |
| Review | Confirm switch defaults, copy, phone layout, sound level and legibility with the owner. The owner identified IMG-03. Confirm publication rights before public use. | Pending |
| Release | Test real devices, browsers, contrast, screen readers, performance and authorized hosting. Verify FR-13–FR-20 on a separate service before opening any protected feature. | Pending |

## Observations

Angular 21.2.12 and Node.js 24.13.1 were available. The project originally lacked a local Three.js dependency. Version 0.184.0 and matching types were available locally and installed from the npm cache. The runtime reported revision 184. Three.js uses MIT terms, included in the build's third-party notices. The three local fonts retain OFL notices.

| Check | Actual result |
| --- | --- |
| npm start | Development compilation succeeded and Angular announced 127.0.0.1:4200. Browser automation used the production files at an isolated test origin. |
| npm run build | Passed. Initial JS/CSS 297.81 kB raw, 76.87 kB estimated transfer. Lazy metal module 513.65 kB raw, 107.80 kB estimated transfer. Font transfer, LCP and the total cold-load budget require separate measurement. |
| npm test | Four checks passed for the complete T2 course inventory, locale keys, public asset restrictions and local clock boundaries including noon and midnight. The inventory test normalizes Windows and Unix line endings. Node reported a nonblocking module-type warning. |
| Chrome 158.0.8127.108 | Production bundle rendered with a Three.js cap. A separate run with WebGL unavailable retained dial operation. Reduced motion suppressed animated noise and the WebGL enhancement. |
| Power and sound | Confirmed cold start, independent switches, main power gating, restoration and reset. Instrumented Web Audio recorded zero starts before input, starts after input and suppression during mute. Perceived volume was not assessed. |
| Controls | Checked visible keyboard focus, Space, arrow keys, Home/End, mouse drag, touch input, brightness limits, all five semesters and 29 course disclosures by count, topic navigation, Enter/Back, GitHub destination and locale retention. Clock transition from 11:59 AM to noon used a controlled local test clock. |
| Viewport matrix | 320×568, 375×812, 390×844, 844×390, 768×1024, 1024×768 and 1440×900. All 21 size/locale combinations passed panel bounds, square glass, 13 selections, right-display width and touch checks. All menu entries were exercised by DOM activation, with representative physical tap events on the rotated controls. At 320×568 the side guide scrolls internally. Upright reading mode was exercised at 390×844. |
| Privacy | The test inserted a synthetic SVG bust only in the test DOM and verified image decoding and active scanline/noise layers. Login and Gallery exposed localized status without fields or photos. No page exceptions were recorded in the final run. |
| Mermaid CLI | Rebuilt both [component](diagrams/03_components.svg) and [sequence](diagrams/03_sequence.svg) SVGs using installed Chrome and pipe transport. |

## Review captures

The captures are English viewport screenshots with a controlled clock. Mobile uses touch emulation and reduced motion. Chrome viewport simulation does not establish behavior on a physical phone.

| State | Desktop 1440 × 900 | Portrait phone 390 × 844 |
| --- | --- | --- |
| Initial power off | [Desktop off](screenshots/radio-desktop-off.png) | [Mobile off](screenshots/radio-mobile-off.png) |
| Power on | [Desktop on](screenshots/radio-desktop-on.png) | [Mobile on](screenshots/radio-mobile-on.png) |

## Unverified items

Live GitHub availability, physical Android and iOS devices, other browser engines, measured accessibility and performance targets, host behavior and all backend security tests remain open. No login service, private delivery, real portrait, deployment or teacher approval is claimed. See [T1](01_requirements.md) for OQ-04, OQ-07, OQ-11 and OQ-12 and [T2](02_content_privacy_ethics.md) for asset restrictions.

## Reading mode refinement verification

The production and local review builds passed. All four source tests passed. The Chrome 158 automation passed 21 viewport and language combinations and checked clockwise and counterclockwise dial drags, phone reading defaults, and switching to the rotated panel. The isolated review build displayed and decoded all three supplied images with localized alternative text. The production output contained no JPEG or WebP files. Physical-device input and public image rights remain pending.
