# TSIS #01 — Software Requirements Specification

**Project:** Personal Research Journey  
**Owner:** Miras Rakhmetolla | **University:** KBTU  
**Version:** 0.7 · CR-07 · 2026-12-06 · Owner-approved radio direction, implementation pending review.

## 1. Project definition

An original personal academic and creative website documenting a student's learning, exploration and changing interests. The owner is not currently conducting independent research and has no completed independent research projects. The site must distinguish learning activities, aspirations and future ideas from completed work and verified achievements.

**Objectives:** present an accurate academic identity, organize a learning portfolio, communicate evolving interests and creative ambitions, provide a complete multilingual experience, and protect private photographs from unauthorized access.

| Audience | Goal |
|---|---|
| Teachers and academic peers | Understand the owner's education, learning progress and interests without overstated credentials. |
| Potential academic collaborators or mentors | Explore the owner's interests and future direction; use the owner's approved GitHub profile as the sole public contact channel. |
| General visitors | Navigate public academic and creative content in their preferred supported language. |
| Owner | View private photographs after authenticating; maintain accurate content and protect personal data. |

### 1.1 Owner-confirmed facts and proposed content classification

The owner confirmed the following facts on 2026-12-06. Confirmation of accuracy is not blanket authorization to publish every detail; public wording and inclusion must be reviewed by the owner. This register is a requirements-level content inventory, not a claim of implementation.

| Content | Confirmed fact / status | Proposed classification |
|---|---|---|
| Name | Surname: Rakhmetolla; given name: Miras. Display: Miras Rakhmetolla. | Public introduction (already within approved scope). |
| Birthplace | Almaty, Kazakhstan. | Optional public biography; omit until publication explicitly confirmed. |
| Previous school | Secondary School No. 20 in M. Tuymebayev village. | Public education (approved scope; final wording/translation review pending). |
| Current education | Kazakh-British Technical University (KBTU); third-year undergraduate, Computer Systems and Software (CSS / VTiPO). | Public education (approved scope; final wording/translation review pending). |
| Technical background | Python, C++, JavaScript, TypeScript, HTML/CSS, Angular, Django and PostgreSQL. Currently learning Rust. | Proposed public learning portfolio; describe as technical background and ongoing learning, not proficiency ratings, certifications or professional experience. |
| Future technical focus | C++ and Rust as intended primary future tools. | Proposed public future plans, separate from the Angular and TypeScript website stack. |
| Exploratory language idea | Investigate developing a domain-specific systems programming language for biological, analog and digital signal processing. | Proposed public future idea; exploratory ambition, not an existing language, research result or completed project. |
| Portfolio evidence / achievements | Owner confirmed the 23 completed and six ongoing semester entries in `02_content_privacy_ethics.md` and a national-level third-place mathematics result during high school; competition name, year and grade remain unknown. | Course titles/statuses and the achievement are public content; exclude transcript, grades, GPA, credits and scores. No separate extracurricular section. |
| Contact information | Confirmed and owner-approved: [GitHub — MirasRakhmetolla](https://github.com/MirasRakhmetolla), the sole public contact channel (CR-03). | Public in kk/ru/en; exclude email addresses, phone numbers, messaging accounts, other social media links and contact forms. |
| Private gallery assets | IMG-01 cropped award photo and IMG-02 portrait originate from the owner's archive; photographers and rights remain unconfirmed. | Private only after permissions and remaining third-party privacy concerns are resolved; strip EXIF and redact readable diploma details before authorized storage; synthetic images for tests; no public or repository copies. |
| Sensitive information | Real credentials, hashes, private documents, grades, student IDs, addresses, phone numbers and unapproved third-party information. | Omitted from public release and public repository; secrets handled only in private deployment configuration. |

## 2. Scope, exclusions, constraints and dependencies

**In scope:** public introduction; education; learning portfolio; interests; confirmed achievements without a separate extracurricular section; future ideas; creativity; future plans; safe contact; privacy statement; Kazakh (kk), Russian (ru) and English (en); responsive mobile/desktop access; owner-only, read-only private gallery, login/logout, access control and error states.

**Out of scope:** independent research claims, fabricated achievements, actual biosignal collection, medical diagnosis, AI training, research experiments, implementing the exploratory domain-specific language or graphics/physics engine, public registration, multi-user roles, public photo uploads, gallery administration UI, paid services and database integration for the initial release. Email addresses, phone numbers, messaging accounts, other social media links and contact forms are excluded; GitHub is the sole public contact channel. This document does not implement the website.

**Owner-approved constraints (C):**

| ID | Constraint | Verification |
|---|---|---|
| C-01 | Angular with TypeScript, Three.js for the panel dial, auxiliary JavaScript, semantic HTML and CSS. Node.js and npm for local tooling. InfinityFree is the proposed static HTTPS host. No PHP or paid dependencies. | AC-29, AC-30 |
| C-02 | Complete kk/ru/en experiences on mobile and desktop. | AC-12–AC-14, AC-24–AC-26 |
| C-03 | Do not publish grades, student IDs, addresses, phone numbers, private documents or unapproved third-party information; no invented personal facts. GitHub is the sole approved public contact channel; exclude email addresses, messaging accounts, other social media links and contact forms. | AC-02, AC-04, AC-06, AC-08, AC-09, AC-10, AC-28 |
| C-04 | Single owner-configured account, no public registration. A verified non-PHP service must enforce password verification, secure server sessions, rotation, throttling, logout and private image access. Owner routes stay unavailable until verified. | AC-15–AC-23 |
| C-05 | No real credentials, password hashes, private photos or sensitive configuration in public repository; examples only. | AC-28 |
| C-06 | No database or backend in the public prototype. A future private service may use a validated transactional store or locked durable files. Selection remains pending. | AC-18, AC-29 |
| C-07 | No diagnosis, collection or model training; illustrative signals must be identified as such. | AC-05, AC-11 |

**CR-07 design direction.** One analog radio with three CRTs replaces the scrolling card layout and continuous wave background. Retire the CR-06 wave/pause UI and the previous palette obligation. FR-21 and AC-11 remain conditional for future illustrative signals. CRT texture conveys no scientific data.

**Dependencies:** owner-approved content, translations and GitHub destination. Verify the static InfinityFree target over HTTPS separately from the future non-PHP authentication and storage service. Keep private features unavailable until both the relevant security requirements and image rights are verified. Teacher assessment remains final-only.

## 3. Functional requirements

All requirements use **shall** for proposed testable behavior. Priorities: M = Must, S = Should, C = Could. Owner-approved constraints above are fixed; generated details and thresholds remain proposed until accepted.

| ID | Priority | The system shall… | Acceptance criteria |
|---|---|---|---|
| FR-01 | M | Present Miras Rakhmetolla, project title and learning/exploration status, explicitly avoiding completed independent research claims; include birthplace only if public inclusion is approved. | AC-01, AC-02, AC-04 |
| FR-02 | M | Present the confirmed KBTU education, third-year undergraduate status, Computer Systems and Software (CSS / VTiPO) major and Secondary School No. 20 in M. Tuymebayev village; omit unconfirmed details from public release. | AC-03, AC-04 |
| FR-03 | M | Show a learning portfolio of owner-approved coursework, learning activities or practice and technical background from Section 1.1, distinguishing ongoing Rust learning without inventing proficiency levels, certifications, professional experience or completed projects. | AC-02, AC-04 |
| FR-04 | M | Describe the evolution from game development through computer graphics, ML, ML/radio vision to bioengineering/neurotechnology and current interests in biological signals, DSP and possible AI integration. | AC-05 |
| FR-05 | M | Show achievements and extracurricular activities only when confirmed; omit unconfirmed entries and hide the empty section when none are approved. | AC-06 |
| FR-06 | M | Present future ideas (graphics/physics engine, potential signal/AI exploration and investigating a domain-specific systems programming language for biological, analog and digital signal processing) as exploratory ideas, not delivered projects or research results. | AC-07 |
| FR-07 | M | Present creative ambitions (original fictional universe, books and return to music) as owner-approved interests or plans. | AC-07 |
| FR-08 | M | Present long-term future plans including the ambition to pursue a PhD and intended primary future tools C++ and Rust, without claiming admission, qualifications or achievements. | AC-07 |
| FR-09 | M | Display the owner-approved GitHub profile link (https://github.com/MirasRakhmetolla) as the sole public contact channel in Kazakh, Russian and English; exclude email addresses, phone numbers, messaging accounts, other social media links and contact forms. | AC-08 |
| FR-10 | Explain public/private scope, locale session storage and GitHub-only external contact in all languages. Document actual cookies, limiter retention and host practices when known. State private feature availability accurately and provide no contact form or message collection. | AC-09 |
| FR-11 | M | Provide coherent navigation between all available sections and login, including meaningful mobile navigation and a recoverable not-found state. | AC-12, AC-24, AC-27 |
| FR-12 | M | Switch all public pages, gallery labels, authentication forms, errors, privacy text and navigation among kk/ru/en, retaining the selected language and current valid destination within the browsing session. | AC-12–AC-14 |
| FR-13 | Authenticate only the owner-configured account by server-side POST through a verified non-PHP service using a proven password hashing and verification mechanism. Provide no public registration or reset. Until that service is verified, show a localized unavailable page without credential inputs. | AC-15, AC-16, AC-28 |
| FR-14 | M | Rotate session ID at successful login, mark only the new session authenticated, validate authentication and expiration server-side on every protected page/image request, and reject invalid or expired sessions. | AC-15, AC-19, AC-20, AC-21 |
| FR-15 | M | Reject wrong or missing credentials using localized generic errors without revealing account validity or sensitive data; never grant access on failure. | AC-16, AC-17 |
| FR-16 | M | Limit successive failed login attempts server-side using persistent, concurrency-safe state independent of browser cookies and client IP; temporarily reject login attempts after the threshold. | AC-18 |
| FR-17 | M | Require authentication to view the private gallery and owner-approved photographs; do not leak private metadata, filenames or gallery links to images in public output. | AC-19, AC-20 |
| FR-18 | Serve private bytes only through a verified server endpoint using an allowlisted opaque identifier. Deny raw-file URLs and reject unknown IDs and path traversal. | AC-20, AC-22 |
| FR-19 | M | Provide a visible logout action using POST with a valid CSRF token; invalidate server session/authentication, clear its cookie, redirect to a safe public page and block reuse of the old session. | AC-23 |
| FR-20 | M | Provide localized safe responses for missing resources, invalid requests, expired sessions, failed storage and internal errors without exposing stack traces, paths, credentials or private bytes; fail closed for gallery/authentication failures. | AC-17, AC-21, AC-22, AC-27 |
| FR-21 | C | If illustrative signal graphics are included, visibly label them as illustrative/synthetic in all three languages and avoid implying real biological recordings. | AC-11 |
| FR-22 | M | Start with main power off. Left switch enables the portrait, middle supplies power, right enables both content displays. Indicate switch positions and actual power separately. | AC-34 |
| FR-23 | M | Use localized language, section and brightness dials, a menu, right display, side guide, and Left, Right, Enter, Back keys. Provide keyboard and touch input. | AC-12, AC-25, AC-35 |
| FR-24 | M | Show local device time using four numeric tubes. Use 24 hours in kk/ru and 12 hours with one lit period in en. | AC-36 |
| FR-25 | M | Provide short gesture-triggered sounds with mute, scanlines, soft glow and subtle noise over an authorized portrait. Preserve fallback and photo restrictions. | AC-10, AC-33, AC-37 |
| FR-26 | M | Use upright reading mode at phone-sized viewports without requiring device rotation. Offer the layout switch on larger viewports. | AC-24, AC-37 |

## 4. Non-functional requirements

The numerical targets below are proposed and require owner review; they are acceptance targets, not measurements already obtained.

| ID | Priority | Measurable requirement | Acceptance criteria |
|---|---|---|---|
| NFR-01 | M | Responsive layouts at 320, 375, 768, 1024 and 1440 CSS px: no unintended horizontal scrolling, clipped text or overlapping controls on public and private pages. | AC-24 |
| NFR-02 | M | From powered Home, choose any section or private status in at most two actions using the visible or scrollable menu. Allow one initial power action. Keep future logout one action away. | AC-12, AC-23 |
| NFR-03 | M | Accessibility: keyboard access to every interactive control, visible focus, labeled form fields, semantic headings/landmarks, meaningful alt text, contrast at least 4.5:1 for normal text and 3:1 for large text; no keyboard traps. | AC-25 |
| NFR-04 | M | Localization: 100% of user-visible strings and required content have reviewed kk/ru/en translations; UTF-8, correct document language and zero untranslated placeholders or clipped localized text in the release. | AC-13, AC-14, AC-24 |
| NFR-05 | M | Privacy: zero prohibited personal fields, unapproved third-party information, private photo bytes or sensitive metadata in public pages, public assets or repository; strip photo EXIF before deployment. Zero public email addresses, phone numbers, messaging accounts, other social media contact links or contact forms; no website collection of contact messages. | AC-08, AC-09, AC-10, AC-28 |
| NFR-06 | M | Transport/session security: HTTPS only for protected actions, redirect HTTP without processing credentials; session cookies Secure, HttpOnly and SameSite=Lax or stricter, strict session handling, cookie-only IDs, rotate on login; private responses Cache-Control: no-store. | AC-15, AC-20, AC-23, AC-30 |
| NFR-07 | M | Authentication resilience: proposed five failures in a rolling 15-minute window trigger a 15-minute account-wide cooldown; all username inputs share the same single-account counter; threshold persists across sessions and concurrent requests. A successful permitted login resets failure state. | AC-18 |
| NFR-08 | M | Reliability/security: idle expiry after 15 minutes and absolute expiry after eight hours (proposed); storage/session errors must deny protected access. Zero protected bytes returned in all unauthorized, expired and logout-replay cases. | AC-19–AC-23, AC-27 |
| NFR-09 | M | Performance: initial public home payload at most 1 MB transferred; median Largest Contentful Paint at most 3 seconds across three cold loads in a desktop browser with a documented 10 Mbps/100 ms test profile; gallery images load on demand, not with public content. | AC-31 |
| NFR-10 | Maintainable Angular components and Router, shared locale service, separate templates and stylesheet. Require one shared server-side guard before enabling private handlers. Document setup, translations and approved deployment steps. | AC-29, AC-32 |
| NFR-11 | M | Browser compatibility: all mandatory navigation, language switching, login, gallery and logout flows succeed on current stable Chrome, Edge, Firefox and Safari plus Android Chrome and iOS Safari (versions and devices recorded). | AC-26 |
| NFR-12 | Zero paid dependencies. Verify static Angular hosting over HTTPS and independently verify backend sessions, protected storage and atomic limiter updates. Simulated storage/state failures must fail closed until repaired. | AC-27, AC-29, AC-30 |
| NFR-13 | M | One coherent physical radio, DOM controls and localized red labels. Display a square portrait CRT within 2 CSS pixels of equal sides. Support reduced motion, an upright reading mode and a functional CSS fallback without WebGL. | AC-33, AC-37 |

## 5. User stories and acceptance criteria

Every AC below is a planned verification, not a completed test. Use synthetic accounts/photos for tests; real credentials and private assets are never evidence artifacts. Each AC states Given / When / Then; the requirements tables provide forward traceability to AC IDs.

### US-01 — Understand the owner's background (visitor)

As a visitor, I want accurate academic and technical learning information so that I understand the owner's present stage without mistaking learning for professional or research experience.

- **AC-01:** Given a fresh public visit, when the radio appears, then the owner name, title and power instruction are visible. Switching on the centre toggle reveals the introduction without login.
- **AC-02:** Given the home and portfolio content, when I compare all three versions with the approved content register, then the approved technical background (Python, C++, JavaScript, TypeScript, HTML/CSS, Angular, Django and PostgreSQL) is accurately distinguished from ongoing Rust learning; no invented proficiency level, certification, professional experience, independent research, completed project or achievement is claimed; actual work is distinguished from practice and ideas. Only publish entries approved for inclusion.
- **AC-03:** Given owner-confirmed education details, when I visit Education, then Kazakh-British Technical University (KBTU), third-year undergraduate status, Computer Systems and Software (CSS / VTiPO), and Secondary School No. 20 in M. Tuymebayev village appear accurately in each language.
- **AC-04:** Given unconfirmed details or facts not approved for public inclusion (including optional birthplace Almaty, Kazakhstan, if not approved), when a release content audit runs, then those items are absent from published content; approved entries match the owner register and any included birthplace matches the confirmed fact.

### US-02 — Explore interests and aspirations (mentor/peer)

As an academic peer, I want to see evolving interests, intended future tools and exploratory ideas so I can understand potential directions without mistaking ambitions for results.

- **AC-05:** Given the approved interests narrative, when I read it, then the stated progression and current signal/DSP/AI interests are represented accurately; no diagnosis, real collection or training feature is available.
- **AC-06:** Given no confirmed achievements or activities, when the site is rendered, then the empty section is hidden; given confirmed entries, when published, then only those verified entries appear.
- **AC-07:** Given the future ideas, creativity and future plans sections, when I inspect their three language versions, then graphics/physics engine, original fictional universe/books, music, PhD, and possible investigation of a domain-specific systems programming language for biological, analog and digital signal processing are explicitly described as ideas, ambitions or plans, not completed milestones; C++ and Rust are identified as intended primary future tools, not changes to the website stack. No working language, compiler or research outcome is claimed.

### US-03 — Contact and privacy (visitor)

As a visitor, I want to reach the owner's approved GitHub profile and understand the website's contact and privacy boundaries without exposing unnecessary personal information.

- **AC-08:** Given the owner-approved GitHub profile, when I open the contact section in Kazakh, Russian and English on desktop and mobile, then each version consistently presents an accessible, keyboard-operable GitHub link with a meaningful localized label and exact destination `https://github.com/MirasRakhmetolla`; activating it reaches the intended publicly accessible profile. No alternative contact channel, email address, phone number, messaging account, other social media link or contact form is presented anywhere on the public website. Record link availability at test time; an external outage is a test limitation, not a pass.
- **AC-09:** Given the current prototype, verify all three privacy statements explain the public/private boundary, locale storage, disabled gallery, GitHub-only external contact and pending host retention. When a backend is verified, confirm the statement reports actual cookies and limiter retention without prohibited details.
- **AC-10:** Given the public pages and static assets, when I inspect content, source, network responses and metadata as an anonymous visitor, then none contains prohibited personal information, private photos or unapproved third-party details, and no excluded contact channel or contact form is exposed.

### US-04 — Distinguish illustration from science (visitor)

As a visitor, I want to understand what a signal graphic represents so I do not mistake decoration for research data.

- **AC-11:** Given an optional waveform graphic, when I view it in each language, then a visible localized synthetic/illustrative label is adjacent to it and no real biological acquisition, clinical claim or AI training is implied. If no graphic is included, mark this Could criterion not applicable.

### US-05 — Navigate in my language (multilingual visitor)

As a visitor, I want to switch languages without losing my place.

- **AC-12:** Given powered Home, when using the dial or left menu, then the right display changes in place, each menu destination is selectable within two actions and switching languages keeps the selection.
- **AC-13:** Given each public and authenticated view, when I select kk, ru or en, then all visible content and controls (including privacy, gallery, login/logout and every error state) use that language, with correct HTML lang and readable UTF-8 text.
- **AC-14:** Given a selected language, when I navigate, reload, log in or log out within the browsing session, then the language is retained; an unsupported locale safely falls back to a documented default (proposed English) without invalid routing.

### US-06 — Authenticate successfully (owner)

As the owner, I want to log in securely to view my private gallery.

- **AC-15:** Pending a verified non-PHP backend. Given HTTPS and a synthetic configured account, a successful server-side POST verifies the password using a vetted hash, rotates the session, invalidates the old authorization and reaches the gallery. Inspect Secure, HttpOnly, SameSite and cookie-only handling.
- **AC-16:** With private features disabled, verify login displays a localized unavailable notice. Only a localized status is shown. No credential fields, submit controls or login request are available. When the backend is verified, incorrect or blank credentials yield generic localized errors and no authenticated session. No registration or public reset route is available.
- **AC-17:** Given malformed or oversized login input, when it is submitted, then the request is rejected safely with localized validation or generic error, without internal details or an authenticated session.

### US-07 — Resist credential guessing (owner)

As the owner, I want automated guessing constrained without relying on client-side counters.

- **AC-18:** Given a clean limiter and synthetic account, when five failed login attempts occur within 15 minutes (including differing usernames, cookies/IPs and concurrent requests), then the fifth failure triggers a 15-minute cooldown; further attempts, even correct credentials, receive HTTP 429 and a localized retry notice without authentication. When cooldown expires, correct credentials succeed and clear failures. Inspect persisted state, expiry boundaries, rolling-window pruning and locking; verify the counter cannot be bypassed by concurrency or restarting a browser. All times are proposed.

### US-08 — Prevent unauthorized access (owner)

As the owner, I want photos and the gallery protected even when a URL is guessed or shared.

- **AC-19:** With private features disabled, direct gallery navigation shows localized unavailability without private markup, links or storage requests. With a verified backend, unauthenticated requests redirect to login, and an authenticated synthetic account sees only its allowed images.
- **AC-20:** Pending backend verification. Request private image endpoints anonymously and with forged or obsolete credentials and expect 401 and no private bytes. Direct storage URLs must deny access, including with a website session. An authorized allowlisted image response uses the proper MIME type and no-store. Protected pages also use no-store.
- **AC-21:** Given a valid session that exceeds either proposed idle or absolute limit, when a protected page or image is requested, then the session is invalidated, page access redirects to login and image access returns 401 without bytes; separately test both limits using a controlled clock.
- **AC-22:** Given a valid session, when an unknown ID, encoded traversal sequence or non-allowlisted file is requested, then a safe 400/404 response is returned without private bytes or server paths; direct config and rate-state URLs also return 403/404.

### US-09 — End my session (owner)

As the owner, I want logout to prevent subsequent access on a shared device.

- **AC-23:** Given an authenticated gallery page, when I use its one-action logout control (valid CSRF-protected POST), then authentication is invalidated server-side, session cookie cleared and a public page displayed in the selected language. Reusing the old cookie, refreshing a protected page, using browser Back followed by reload, or requesting an image again cannot obtain protected bytes. A forged/missing-token logout request does not change session state. Verify no-store on protected responses; already downloaded or captured images cannot be revoked.

### US-10 — Use the site across devices (visitor/owner)

As a mobile or desktop user, I want readable and accessible pages so I can complete my tasks independently.

- **AC-24:** Given a test matrix at 320/375/768/1024/1440 CSS px, when all required page types and locales (including gallery and login errors) are opened, then navigation, language switching, forms and logout remain usable, and no unintended overflow, clipping or overlap is observed.
- **AC-25:** Given keyboard-only navigation and accessibility checks on all required page types, when all controls are exercised, then focus is visible and ordered, controls have accessible names, headings/landmarks and alternative text are meaningful, no keyboard trap occurs and measured contrast meets NFR-03.
- **AC-26:** Given recorded stable versions of desktop Chrome/Edge/Firefox/Safari and mobile Android Chrome/iOS Safari, when the mandatory navigation, language, login, gallery and logout flows run in each, then each completes with expected results. Any missing device/browser test remains pending, not passed.

### US-11 — Recover from errors and deploy safely (owner/maintainer)

As the maintainer, I want predictable errors and a deployable, privacy-preserving website.

- **AC-27:** Given a missing route, unavailable image or simulated unreadable/unwritable session or rate-state store, when the affected route is requested, then a localized 404/503 or appropriate safe error is returned with public navigation where applicable; no stack trace, path, credential or private byte leaks. With repaired storage, normal behavior is restored. Authentication and image delivery fail closed.
- **AC-28:** Given the public repository, its available history and deployment package, when reviewed for sensitive data, then no real credentials/hashes, private photos, sensitive configuration, prohibited content or private document files exist in publicly accessible sources/history; only harmless placeholders/examples are committed. Approved test images are synthetic. Deployment photos have no EXIF metadata; deployed private files/config are not publicly accessible. Review a secret scan and inspect configuration without recording secrets in evidence.
- **AC-29:** Serve only Angular build output on the authorized InfinityFree test target. Record HTTPS, static asset responses and hash-route refreshes. Verify the separate free non-PHP service for sessions, persistent concurrency-safe throttling and authenticated no-store image delivery. Failed or absent evidence keeps the gallery disabled.
- **AC-30:** Verify HTTPS for the actual public host. Before enabling private features, verify HTTP redirects to HTTPS before credential processing, inspect Secure cookies and rule out mixed content on private routes.
- **AC-31:** Given a cold-cache test profile of 10 Mbps/100 ms, when the public home page loads three times, then median LCP is at most 3 s and initial transferred bytes at most 1 MB. Inspect the public network trace for zero private gallery image requests; gallery loads its images on demand.
- **AC-32:** Given a clean checkout and the setup guide, verify the Angular build, separate locale resources and stylesheet. Change a translation without touching route access. For a later verified backend, provision a synthetic test account and identify the shared gallery/image guard.

### US-12 — Operate a readable analog radio (visitor)

As a visitor I want recognizable physical controls and a readable alternative on small devices.

- **AC-33:** Given the radio, when I use it in each locale, then three framed CRTs, one square portrait, four tubes, three dials, three switches, four keys and an edge guide appear without model branding. Reduced motion stops decorative motion and WebGL failure leaves all controls functional.

### US-13 — Tune and read the portfolio (visitor)

- **AC-34:** Given a cold start, when either outer switch moves, then all CRTs stay dark until main power is on. Each outer switch controls only its display group. Check the proposed latch restoration on power cycling and fresh reset on reload.
- **AC-35:** Given powered screens, when I use touch or keyboard, then the dials change locale, section and bounded brightness. Left/Right select adjacent semesters or topics, Enter opens details and Back returns. Minimum brightness keeps controls identifiable.
- **AC-36:** Given a local clock at midnight, noon or a minute boundary, when the time or language changes, then four digits update with 12 AM, 12 PM or the corresponding 24-hour time and correct indicator state.
- **AC-37:** Given a phone viewport, when I open the site without rotating the device, then the controls select the intended content, long text scrolls and layout changes preserve state. Given a synthetic image, verify overlays, no automatic sound, mute and static reduced-motion rendering.

## 6. Prioritized MoSCoW backlog

| Priority | Mapped items | Outcome |
|---|---|---|
| Must have | FR-01–FR-12; NFR-01–NFR-05 | Accurate confirmed education and technical background, clearly labeled future C++/Rust focus and signal-processing language ambition, owner-reviewed public content, GitHub-only public contact, navigation, privacy and multilingual responsive experience. |
| Must have | FR-13–FR-20; NFR-06–NFR-08 | Authenticated gallery with secure sessions, protected photos, throttling and safe errors. |
| Must have | NFR-09–NFR-12 | Measurable performance, maintainability, compatibility and safe free-host deployment. |
| Must have | FR-22–FR-26, NFR-13 | Radio power, navigation, time, brightness, sound and phone access. |
| Could have | FR-21 | Labeled synthetic signal illustrations. |
| Won't have initially | Scope exclusions (Section 2; no FR assigned) | No registration, database, paid services, alternative public contact channels, contact forms, research experiments, real biosignal capture, training, diagnosis or implementation of the proposed programming language/engine. |

## 7. Agile plan and formal assignment milestones

The owner conducts intermediate reviews and records feedback, changes and evidence. The teacher assesses the final result only. Keep all five formal checkpoint names from the assignment (Lesson #14 – Software Engineering – TSIS #01, p. 48) as milestones; their labels do not mean teacher approval was obtained or is required before proceeding. No teacher feedback has been received. Iteration dates, remaining reviews and implementation completion are not assumed.

| Iteration | Planned outcomes / review evidence | Related milestones |
|---|---|---|
| I-01 — Requirements and public design | Use approved baseline v0.3; owner content register and three-language content matrix; wireframes for desktop/mobile; access/navigation design and capability probe plan. Review FR-01–FR-12, NFR-01–NFR-05, NFR-13, optional FR-21. | CP-01, CP-02 |
| I-02 — Angular migration and verification | Run Angular locally and check all three languages, responsive navigation and disabled private routes. Evaluate the separate non-PHP private service with synthetic data in a later approved test. | CP-02, CP-03 |
| I-03 — Planned implementation and acceptance | Implement accepted scope in later tasks, run AC-01–AC-37 as applicable, capture sanitized evidence, resolve defects; publish only after owner approval and hosting/security gate. Prepare final submission and demo for teacher assessment. | CP-03, CP-04, CP-05 |

| Formal milestone | Review scope / expected evidence | Actual owner feedback | Agreed changes / status | Teacher feedback |
|---|---|---|---|---|
| CP-01 — Requirements approval | Scope, public/private content, stories, criteria and backlog (T1/T2). | Owner requested private gallery (CR-01); supplied confirmed facts and corrected governance (CR-02); approved the requirements baseline and GitHub as sole public contact (CR-03, 2026-12-06). | Baseline approved by owner; CR-01–CR-03 recorded. Outstanding publication details and design verification remain separate. | Not received; not a blocking dependency. |
| CP-02 — Design approval | Sitemap, wireframes, UML, architecture and multilingual plan (T3). | Owner directed Angular migration (CR-04). | Revised architecture pending owner review. | Not received. |
| CP-03 — Prototype review | Local Angular build, repository structure and identified risks (T4/T5). | Pending | CR-04 prototype submitted for review in the workspace. Private backend and deployment pending. | Not received. |
| CP-04 — Quality review | Traceability, executed tests, defects, agentic review and corrections (T6/T7). | Pending | Pending; no tests/review results claimed. | Not received. |
| CP-05 — Launch review | Public URL, final evidence, reflection and short demonstration (T8). | Pending | Pending; no launch or submission claimed. | Not received; final assessment only. |

## 8. Risks and basic threat model

Ratings are preliminary: L = low, M = medium, H = high. Protect owner credentials, sessions, image bytes and private counters. Trust boundaries are the browser, static origin, future non-PHP service and private storage. Only the owner may access private photos.

| Risk / threat | Likelihood | Impact | Mitigation and verification |
|---|---|---|---|
| R-01 Direct URL access, traversal or directory exposure | H | H | Private outside-root storage preferred; otherwise deny direct access and verify every file route, allowlisted IDs and no listing; AC-19–AC-22. |
| R-02 Credential guessing or distributed attempts | H | H | Persistent single-account throttling, generic errors, strong unique owner password; AC-15–AC-18. |
| R-03 Session fixation, cookie theft/replay or CSRF logout | M | H | HTTPS, secured cookies, login ID rotation, timeout, CSRF-protected logout, invalidation, no-store, safe output encoding; AC-15, AC-20–AC-23, AC-30. |
| R-04 Secret/photo exposure through Git, backups, logs or EXIF | M | H | Separate deployment-only assets/config; ignore rules plus history review, strip metadata, no secrets in logs or evidence; AC-10, AC-28. |
| R-05 Host restrictions or rate-state race/storage failure | M | H | Capability probe, locking, bounded records, fail closed, no real photo deployment on failed gate; AC-18, AC-27, AC-29. |
| R-06 Intentional account cooldown denial of service | M | M | Temporary (not permanent) cooldown, safe recovery via private hosting administration; review alternative thresholds if abuse persists; AC-18. |
| R-07 Inaccurate claims or incomplete translations | M | H | Owner-confirmed content register, locale audit and no release of unconfirmed personal facts; AC-02–AC-07, AC-13. |
| R-08 Poor mobile/accessibility/performance | M | M | Responsive and accessibility matrix, payload budget and browser checks; AC-24–AC-26, AC-31. |
| R-09 Host compromise or owner copies photos after viewing | L | H | Minimize gallery sensitivity; acknowledge host trust and inability to revoke downloaded/captured bytes. No guarantee against host administrators or an authorized viewer's own copies. |

**Proposed private limiter:** track a rolling window by configured account in verified durable private state. An atomic transaction or an exclusive lock covers reading, checking and updating counters. Apply the limiter before credential verification. Keep the proposed thresholds and acquisition/failure checks in NFR-07 and AC-18. Implementation is deferred until a non-PHP service is selected and verified.

**References for design review:** [Angular static deployment](https://angular.dev/tools/cli/deployment) and [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html).

## 9. Requirements approval and change log

| Reviewer | Decision | Date | Signature / recorded evidence |
|---|---|---|---|
| Miras Rakhmetolla (owner) | Requirements baseline approved; CR-01 requested, CR-02 facts and governance confirmed, CR-03 GitHub-only public contact approved. Remaining publication details and design verification are tracked separately. | 2026-12-06 | Explicit owner approval and CR-03 contact decision; no signature or teacher approval claimed. |
| KBTU teacher/final assessor | Final assessment only; no intermediate approval required or recorded. | Pending final assessment | No teacher feedback received; no approval claimed. |

Owner review gate: preserve the approved baseline and track remaining publication choices, numerical criteria and design verification; any changes to baseline requirements require explicit owner review. Record actual owner feedback at the five milestones and report teacher feedback as not received until it actually occurs. No intermediate teacher approval blocks development, testing or launch; final assessment follows submission. Changes receive a CR ID, rationale, affected FR/NFR/AC IDs, decision, date, and revised version. Retire rather than reuse IDs.

| CR ID | Change | Rationale / impact | Status |
|---|---|---|---|
| CR-01 | Initial public-only concept amended by owner to include a protected private photo gallery. | Private-photo access requires FR-13–FR-20, NFR-05–NFR-08, NFR-10/NFR-12, AC-15–AC-23, AC-27–AC-30 and related security risks; scope and iteration plan expanded. | Requested/authorized in owner brief; detailed proposed controls pending review. |
| CR-02 | Owner confirmed identity, birthplace, education, technical background, ongoing Rust learning, future C++/Rust focus and exploratory domain-specific language ambition; corrected review governance to owner-led intermediate reviews and final-only teacher assessment. | FR-01–FR-03, FR-06, FR-08; US-01/US-02; AC-01–AC-04, AC-07; content classification, scope, backlog, CP-01–CP-05, approval records and open questions. Existing gallery security and unrelated IDs/criteria preserved. | Owner-requested correction, incorporated in v0.2 on 2026-12-06; remaining publication decisions and proposed controls pending review. No teacher feedback or approval received. |
| CR-03 | Owner approved https://github.com/MirasRakhmetolla as the sole public contact channel and excluded email addresses, phone numbers, messaging accounts, other social media links and contact forms. | Section 1.1 content classification; C-03, FR-09, FR-10, NFR-05, US-03, AC-08–AC-10, backlog, CP-01, approval record and OQ-03/OQ-09. Prevent unnecessary contact-data disclosure or collection; preserve unrelated approved requirements and gallery security. | Owner approved; incorporated in v0.3 on 2026-12-06. OQ-03 resolved; link verification remains a planned test under AC-08. |
| CR-04 | Owner-directed migration from PHP to Angular. | Angular and TypeScript static frontend. Preserve all requirement IDs, CR-01–CR-03 and private security criteria. Defer private operation until a separate service passes verification. | Owner selected the stack on 2026-12-06. Revised architecture pending owner review. No teacher approval. |
| CR-05 | Owner rejected the dashboard-style visual design and requested spacious, expressive scientific sections with interactive timelines and a portrait slot. | Refines FR-01–FR-12, FR-21, NFR-01–NFR-04 and NFR-13. AC-16 permits a localized, visibly disabled sign-in interface. All IDs and private release gates retained. | Owner-directed redesign implemented for review. Portrait publication, backend verification, deployment and teacher assessment remain pending. |
| CR-06 | Owner asked to restore the original blue-grey visual identity and keep the expanded section structure. | Restores the T4 color and card tokens. Uses one shared synthetic waveform layer with pause and reduced-motion support. Applies FR-21, NFR-01–NFR-04, NFR-13 and AC-33 with the existing IDs. | Implemented for owner review. Private release gates remain pending. |
| CR-07 | Owner approved an analog radio panel with three displays, four tubes, localized controls, sound, Three.js and a rotated mobile layout. | Revises AC-01, AC-12, AC-16, NFR-02, NFR-13 and AC-33. Adds FR-22–FR-26 and AC-34–AC-37. Retires CR-06 cards and waves. | Owner review of result pending. Photo rights and backend gates apply. |

## 10. Open questions and assumptions requiring confirmation

| ID | Question / proposed assumption | Disposition |
|---|---|---|
| OQ-01 | Education, name and birthplace facts are confirmed (Section 1.1). Approve final translated education wording, optional dates and whether birthplace should be included publicly. | Facts resolved by CR-02; publication choices pending. Omit optional dates/birthplace unless approved. |
| OQ-02 | Confirm remaining public wording and optional learning evidence; identify the mathematics competition name, year and grade if known. | Owner confirmed the 23 completed and six ongoing course entries and national-level third place; precise competition details remain unknown. No extracurricular section. Technical wording remains subject to review. |
| OQ-03 | Which public contact channel should be visible? | Resolved (CR-03): https://github.com/MirasRakhmetolla is confirmed and approved as the sole public contact channel. No email addresses, phone numbers, messaging accounts, other social media links or contact forms. |
| OQ-04 | Who holds photographic rights for IMG-01 and IMG-02, and are permissions and any remaining third-party privacy issues resolved? | Both photos identified and classified private; permissions, captions and remaining third-party concerns pending. Synthetic assets for tests; no real photo storage until conditions are satisfied. |
| OQ-05 | Is English the default language? Who will review the three translations and confirm terminology/spelling? | Proposed English; pending. |
| OQ-06 | Approve the proposed 5-failure/15-minute window and cooldown, 15-minute idle and 8-hour absolute session limits, secure password choice and private owner recovery process? | Pending; never request actual credentials in shared docs or chat evidence. |
| OQ-07 | Which InfinityFree HTTPS domain and separate non-PHP private service can meet the test plan? | Static suitability documented. Actual target and backend capabilities pending. |
| OQ-08 | Confirm performance, accessibility and browser targets. | CR-07 resolves art direction. Review of the implementation and targets remains pending. |
| OQ-09 | What retention period and handling apply to session state, rate-limit files and hosting logs? Confirm final privacy wording. | Contact handling resolved by CR-03: external GitHub link only, no contact-message collection by the website. Retention and wording otherwise pending; limiter failures pruned after their window, expired cooldown state cleared; verify host log policy separately. |
| OQ-10 | Confirm owner milestone review dates and the final evidence/submission format against the assignment. | Roles and five formal milestone names resolved; dates and final submission preparation pending. Teacher feedback not received; final assessment only. |
| OQ-11 | Retain outer switch positions and section across main power cycles, start with both outer switches set on, and keep clock and red controls on auxiliary power? | Proposed defaults pending owner review. Reload resets all except tab locale. |
| OQ-12 | Which exact portrait file and crop should replace the monogram? | Owner selected myportred.jpg for the upper CRT. Confirm rights, public use and metadata checks before inclusion. |

**Assumptions:** the initial gallery is read-only for the single owner; content is maintained manually by the owner rather than through a CMS; no public analytics/tracking is proposed; all public content is owner-approved before launch. These are proposed scope decisions, not verified facts. The sole public contact channel is the owner-approved external GitHub profile; contact forms and other contact channels are excluded (CR-03). The owner-confirmed technical background is not a proficiency rating; C++/Rust and the exploratory language ambition are future directions, not implementation requirements. The owner reviews intermediate milestones; teacher assessment occurs at final submission and is not an intermediate dependency (confirmed in CR-02). All credentials and private photographs remain excluded from public repository and evidence. No website code is delivered in this T1 requirements task.
