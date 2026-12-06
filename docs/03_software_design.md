# T3 — Interactive analog radio · CR-07

The owner approved the radio direction on 6 December 2026. This implementation awaits review. [CR-06 archive](history/cr06/03_software_design.md) preserves previous wireframes, palette and wave behavior. No model name or reference bitmap appears on the faceplate.

## System and information architecture

Node.js and npm build the static Angular client. The router maps the root, legacy hash destinations and unknown paths to one radio. Startup reads a section, login or gallery selection from the path. Invalid paths reveal a localized recovery action after power-up. Normal selection updates Angular state in place. The left CRT provides a direct selector. The right CRT renders the corresponding content.

| Selector | Right display and actions |
| --- | --- |
| About, University, School | Introduction and journey shortcut, KBTU and academic direction, previous school |
| Academic Journey | Five semesters. Open one for course disclosures and their status. Keep repeated English titles. |
| Technical Background, Interests | Technology list and current Rust learning, five selectable stages with descriptions |
| Achievements, Creative Life, Future Plans | Confirmed mathematics placement, writing and music ambitions, future tools and exploratory ideas |
| Contact, Privacy | Approved GitHub link and localized privacy notice |
| Login, Private Gallery | Localized unavailable status. No input collection or image request. |

## Panel wireframes

| Band | Left | Centre left | Centre right | Right edge |
| --- | --- | --- | --- | --- |
| Top | Owner and project plate | Four local-time tubes | AM/PM lamps | Speaker, sound and reading controls |
| Upper | Language and brightness | Square portrait glass | Portrait, master and paired screen switches | Localized power hint and control guide |
| Middle | Two dial readouts | Same portrait | Left, Right, Enter and Back | Guide continues |
| Lower | Large section dial | Scrollable menu CRT | Wider text CRT with local scrolling | Guide continues |

[Desktop off](screenshots/radio-desktop-off.png) · [Desktop on](screenshots/radio-desktop-on.png) · [Phone off](screenshots/radio-mobile-off.png) · [Phone on](screenshots/radio-mobile-on.png)

On a portrait phone below 760 CSS px wide, rotate the whole panel clockwise 90° with viewport axes exchanged. An upright reading control stays outside the rotated surface. Landscape uses native coordinates. Reading mode stacks the utility bar, identity, clock, switches, dials, keys, menu, text, portrait and guide. It allows vertical scrolling, larger targets and an immediate return to the panel. No orientation lock is requested.

## State, effects and accessibility

- Cold start sets the master down and both outer switches up. Auxiliary power keeps the clock, red guide and centre-switch instruction visible. Lever positions represent requested state. Amber lamps represent effective power. Each screen requires master AND its switch. Power cycling preserves outer positions, selection, brightness and mute in memory. Reload resets these controls and retains only the tab locale. These defaults are proposals under OQ-11.
- Grip drag, tap, plus/minus, arrows and Home/End operate dials. The section dial and menu select the same index. Left/Right move within lists, step through details or page text before moving to an adjacent section. Enter opens a list item, enlarges ordinary text or follows the external contact. Back closes detail or returns home. Escape works inside the text display.
- The localized control labels and guide use one resource at a time. Time uses the visitor's device clock, with four zero-padded digits. English uses 12 at midnight and noon with the active period illuminated. Kazakh and Russian use 00–23 and dark indicators. Time reads refresh every second.
- Three.js 0.184.0 renders an orthographic machined dial from four beveled solids with directional and ambient lighting. A CSS cap remains on low-core devices, reduced motion or failed WebGL. CSS variables control metal, phosphor, LED colors, fonts and overall brightness (76–106%). CRT overlays ignore pointers. Reduced motion stops noise animation and transitions. Web Audio produces short decaying clicks and static on user gestures. Sound can be muted.
- Public imagery is limited to an initials placeholder. The selected IMG-03 portrait, once cleared, would sit beneath the same scanline and noise overlays. No private file path enters Angular. Keyboard focus, semantic switches, sliders and scrollable text remain in HTML. A complete contrast and assistive-technology audit is pending.

## Private backend options and decisions

| Decision | Rationale and status |
|---|---|
| DD-01 revised | Angular browser build, static host and hash routing. This supports deep-link refresh without needing host rewrites. Hash URLs are visible in navigation. |
| DD-02 revised | Keep sessions, account-wide throttling and authorized image delivery on a separate service. A Node.js backend with a persistent transactional store is a candidate. Verify free-tier persistence, HTTPS, cookie behavior, session revocation and no-store before selection. |
| DD-03 revised | Shared Angular locale service and templates. Browser session storage holds only the language preference. |
| DD-04 revised | Owner-approved single-panel radio supersedes the scrolling layout. An integrated scrolling CRT preserves control positions. Reading mode trades the fixed composition for larger upright targets and text. |
| DD-05 | Use a lazy Three.js cap with a CSS equivalent instead of a full WebGL scene. A single render reduces GPU work, while rotating its cached image also rotates the lighting. DOM controls preserve native keyboard and touch handling. |
| DD-06 | Mechanical switch positions survive master-off within one instance. Clearing all switches each time would require extra actions. Owner review pending. |

Supabase Free is a candidate for account and private object storage. Its documentation describes configurable sign-ups and private buckets protected by row-level policies. Managed auth and storage alone need additional proof for single-owner provisioning, cookie-only sessions, account-wide limits, immediate logout revocation and no-store image delivery. A same-origin private portal on the backend host is a candidate to avoid dependence on cross-site cookies with an InfinityFree subdomain. Private endpoints would use authenticated no-store delivery instead of publicly reusable image links. Provider policy, free-tier limits, redirects and retention remain pending. [Supabase plans](https://supabase.com/docs/guides/platform/billing-on-supabase) · [Auth configuration](https://supabase.com/docs/guides/auth/general-configuration) · [Private buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals)

Private release requires server verification on every protected page and image, secure cookies, session rotation and expiry, concurrency-safe throttling before credential checks, CSRF-protected logout, and denial of direct object URLs. Test only with synthetic assets. Final image rights and third-party privacy remain pending. No provider account, credentials or remote service was provisioned.

## Traceability and diagrams

FR-01–FR-12 and AC-01–AC-14 cover public copy, language and navigation. FR-13–FR-20 and AC-15–AC-23 cover deferred protected services. FR-21 and AC-11 are conditional. FR-22–FR-26, AC-24–AC-26 and AC-33–AC-37 cover the panel. AC-27–AC-32 retain the release checks.

[Component source](diagrams/03_components.mmd) · [Rendered components](diagrams/03_components.svg) · [Sequence source](diagrams/03_sequence.mmd) · [Rendered sequence](diagrams/03_sequence.svg)

Static HTTPS hosting on InfinityFree, browser restrictions and integration with any separate service require later authorized target checks. No target capability was probed for CR-07.

## Reading mode refinement

Phones now start in upright reading mode. The visitor can switch to the original panel and back during the session. The default responds to viewport dimensions until the visitor selects a mode. In reading mode, the title and clock share one plate, the three dials share another, and the text CRT has a larger minimum height. Pointer input follows the signed angle around the dial centre, so dragging in an arc works across layouts and reverses by turning the other way. Keyboard steps and the plus/minus buttons remain available. The opt-in local review adds the supplied portrait, university and school images.
