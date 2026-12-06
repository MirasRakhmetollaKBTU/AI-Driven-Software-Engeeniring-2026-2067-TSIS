# T2 — Content, privacy and ethics

Status: draft for owner review; no website implementation or deployment verified. Sources: owner-confirmed requirements and `06-content-privacy-ethics-concept.md`. Public copy is proposed and subject to owner and translation review. The owner does not currently conduct independent research or have completed independent research projects.

CR-04 updates the implementation. The Angular prototype's localized privacy copy describes tab-scoped language storage and disabled private routes. The draft gallery/cookie wording below is historical planning for a future verified backend.

## CR-07 display and asset decisions

The radio uses the public copy below in a single panel. The left menu selects About, University, School, Academic Journey, Technical Background, Interests, Achievements, Creative Life, Future Plans, Contact, Privacy, Login and Gallery. Login and Gallery show status only. Control legends, power hints, sound toggle and reading guide come from the same kk/ru/en resources as the content. Course titles retain their original spelling. The clock reads device time locally. Audio is synthesized after interaction without microphone input. Only the locale is stored in tab session storage.

The upper square CRT is intended for a future public portrait. The owner selected public/assets/myportred.jpg (896 × 1193) for this use. Its bytes differ from both private archive files. This selection does not change the classification of IMG-01 or IMG-02. A local marker check found no EXIF, XMP or IPTC header. Photographer rights and approval for public distribution are separate gates. The current initials are a placeholder. The owner-supplied mockup informs layout only and is excluded from the build. Earlier records are preserved in [CR-06](history/cr06/02_content_privacy_ethics.md).

## Content inventory

| Item | Classification | Source and status | Requirements |
|---|---|---|---|
| Introduction, biography, education | Public draft | Owner-confirmed facts; review final wording and birthplace inclusion | FR-01, FR-02, AC-01, AC-03, AC-04 |
| Academic journey | Public draft | Owner-approved course names and statuses below; exact English titles retained in every locale | FR-03, AC-02, AC-04 |
| Technical background and interests | Public draft | Owner-confirmed background and interests; no proficiency ratings | FR-03, FR-04, AC-02, AC-05 |
| Creative life and future ideas | Public draft | Owner-confirmed ambitions, not completed work | FR-06–FR-08, AC-07 |
| Mathematics award | Public draft | Owner confirmed national-level third place during high school; name, year and grade unknown | FR-05, AC-06 |
| Contact | Public | Owner-approved GitHub profile only | FR-09, AC-08 |
| Privacy statement | Public draft | Intended practices; actual hosting and retention require verification | FR-10, NFR-05, AC-09, AC-10 |
| Private gallery, images | Private feature | Access and asset conditions below; implementation and permissions pending | FR-13–FR-20, AC-15–AC-23 |
| Transcript, grades, GPA, credits, scores, IDs and documents | Omitted | No public or repository copies | C-03, NFR-05, AC-10, AC-28 |
| Other contact details and contact forms | Omitted | Owner decision CR-03 | FR-09, AC-08 |
| Extracurricular section | Omitted | Owner decision; no separate section | FR-05, AC-06 |

## Academic journey — exact source titles

The following list is shared across all three language versions; headings and status labels are localized, while official course titles, repeated entries and semester assignments are preserved. There are 23 completed entries and six ongoing entries.

### 2024–2025 Fall — completed / аяқталған / завершены
- Calculus I
- English (Intermediate B1)
- History of Kazakhstan
- Information and Communication Technologies
- Linear Algebra for Engineers
- Programming Principles I

### 2024–2025 Spring — completed / аяқталған / завершены
- Calculus II
- Discrete Structures
- English (Intermediate B1)
- Socio-political Knowledge Module
- Programming Principles II

### 2025–2026 Fall — completed / аяқталған / завершены
- Algorithms and Data Structures
- Databases
- Physical Education
- Physics I
- Russian Language
- Statistics

### 2025–2026 Spring — completed / аяқталған / завершены
- Object Modeling using Polygon Surface
- Object-Oriented Programming and Design
- Operating Systems and System Programming
- Physical Education
- Professional Kazakh Language (C2)
- Web Development

### 2026–2027 Fall — in progress / оқып жатыр / в процессе изучения
- Computer Architecture
- Differential Equations
- Foundations of Electrical Engineering I
- Introduction to Machine Learning
- Philosophy
- Software Engineering

## Draft website copy

### Қазақша (kk)

**Кіріспе және өмірбаян.** Менің атым — Мирас Рахметолла. Мен оқып, түрлі бағыттарды зерттеп жүрген студентпін. Алматыда дүниеге келдім. [Туған жерді жариялау — иесінің соңғы қарауына ұсынылады.]

**Білім.** М. Түймебаев ауылындағы №20 орта мектепті аяқтадым. Қазір Қазақстан-Британ техникалық университетінде (ҚБТУ) «Есептеу техникасы және бағдарламалық қамтамасыз ету» (CSS / VTiPO) мамандығы бойынша бакалавриаттың үшінші курсында оқимын. [Мамандықтың қазақша ресми атауын нақтылау қажет.]

**Академиялық жол.** Университетте өткен және қазір оқып жатқан пәндерім жоғарыдағы семестрлер бойынша берілген. Пән атаулары дереккөздегі қалпында сақталған.

**Техникалық тәжірибе.** Python, C++, JavaScript, TypeScript, HTML/CSS, Angular, Django және PostgreSQL құралдарымен таныспын. Қазір Rust тілін үйреніп жүрмін.

**Қызығушылықтарым.** Қызығушылығым ойын әзірлеуден компьютерлік графикаға, машиналық оқытуға, ML және радиокөрініске, кейін биоинженерия мен нейротехнологияға қарай өзгерді. Қазір биологиялық сигналдар, цифрлық сигналдарды өңдеу және жасанды интеллектті ықтимал біріктіру қызықтырады.

**Шығармашылық.** Болашақта өзімнің ойдан шығарылған әлемімде кітаптар жазғым және музыкаға қайта оралғым келеді.

**Жетістік.** Мектепте оқып жүргенде республикалық деңгейдегі математика жарысында үшінші орын алдым. [Жарыс атауы, жылы және сыныбы нақтыланбаған.]

**Болашақ жоспарлар.** PhD дәрежесін алуға ұмтыламын. Графикалық және физикалық қозғалтқыш әзірлеу идеям бар. Биологиялық, аналогтық және цифрлық сигналдарды өңдеуге арналған жүйелік бағдарламалау тілін жасау мүмкіндігін зерттегім келеді. Болашақта C++ пен Rust тілдерін негізгі құралдарым ретінде қолдануды жоспарлаймын. Бұлар — жоспарлар мен идеялар.

**Байланыс.** Жалғыз байланыс арнасы: GitHub — https://github.com/MirasRakhmetolla.

**Құпиялылық.** Бұл сайтта тек иесі жариялауға мақұлдаған мәліметтер көрсетіледі. Жеке галереяға серверлік аутентификация және суреттерге тікелей қолжетімділікті шектеу жоспарланған. Кіру сессиясы үшін cookie файлдарын және сәтсіз кіру әрекеттерін шектеу үшін серверлік жазбаларды пайдалану көзделген; нақты сақтау мерзімі мен хостинг шарттары тексерілуде. Сайтта байланыс формасы жоқ және байланыс хабарламалары жиналмайды. GitHub — сыртқы қызмет. Бұл шаралардың іске асырылуы мен тиімділігі әлі тексерілген жоқ.

### Русский (ru)

**Введение и биография.** Меня зовут Мирас Рахметолла. Я студент, который учится и изучает разные направления. Я родился в Алматы. [Публикация места рождения ожидает окончательного решения владельца.]

**Образование.** Я окончил среднюю школу № 20 в селе М. Туймебаева. Сейчас учусь на третьем курсе бакалавриата Казахстанско-Британского технического университета (КБТУ) по специальности «Вычислительная техника и программное обеспечение» (CSS / VTiPO). [Официальное русское название программы требует проверки.]

**Учебный путь.** Выше перечислены пройденные и изучаемые дисциплины по семестрам. Названия сохранены в исходной форме.

**Техническая подготовка.** Я знаком с Python, C++, JavaScript, TypeScript, HTML/CSS, Angular, Django и PostgreSQL. Сейчас изучаю Rust.

**Интересы.** Мои интересы менялись: разработка игр, компьютерная графика, машинное обучение, ML и радиовизуализация, затем биоинженерия и нейротехнологии. Сейчас меня интересуют биологические сигналы, цифровая обработка сигналов и возможная интеграция ИИ.

**Творчество.** В будущем я хочу писать книги в собственной вымышленной вселенной и вернуться к музыке.

**Достижение.** Во время учёбы в школе я занял третье место в соревновании по математике национального уровня. [Название соревнования, год и класс не уточнены.]

**Планы.** Я стремлюсь получить степень PhD и рассматриваю создание графического и физического движка. Также хочу исследовать возможность создания предметно-ориентированного языка системного программирования для обработки биологических, аналоговых и цифровых сигналов. В будущем планирую использовать C++ и Rust как основные инструменты. Это планы и идеи.

**Контакт.** Единственный канал связи: GitHub — https://github.com/MirasRakhmetolla.

**Конфиденциальность.** На сайте предполагается публиковать только сведения, одобренные владельцем. Для закрытой галереи планируются серверная аутентификация и защита от прямого доступа к изображениям. Для входа предполагается использовать сессионные cookie, а для ограничения неудачных попыток — серверные записи; сроки хранения и условия хостинга ещё проверяются. Формы обратной связи и сбора контактных сообщений на сайте нет в планируемой версии. GitHub — внешний сервис. Реализация и эффективность этих мер ещё не проверены.

### English (en)

**Introduction and biography.** My name is Miras Rakhmetolla. I am a student learning and exploring different fields. I was born in Almaty, Kazakhstan. [Public inclusion of birthplace awaits final owner review.]

**Education.** I completed secondary school at Secondary School No. 20 in M. Tuymebayev village. I am a third-year undergraduate at Kazakh-British Technical University (KBTU), studying Computer Systems and Software (CSS / VTiPO). [Localized official program names require review.]

**Academic journey.** My completed and ongoing courses are listed by semester above, retaining their source titles.

**Technical background.** I have experience learning and using Python, C++, JavaScript, TypeScript, HTML/CSS, Angular, Django and PostgreSQL. I am currently learning Rust. No proficiency level is implied.

**Interests.** My interests have evolved from game development to computer graphics, machine learning, ML and radio vision, and then bioengineering and neurotechnology. I am currently interested in biological signals, digital signal processing and possible AI integration.

**Creative life.** I hope to write books set in an original fictional universe and return to music.

**Achievement.** During high school, I placed third in a national-level mathematics competition. [Competition name, year and grade are unknown.]

**Future plans.** I aspire to pursue a PhD and have an idea for a graphics and physics engine. I also hope to investigate developing a domain-specific systems programming language for biological, analog and digital signal processing. I intend to use C++ and Rust as my primary future tools. These are plans and exploratory ideas.

**Contact.** The sole public contact channel is GitHub: https://github.com/MirasRakhmetolla.

**Privacy.** The site is intended to publish only owner-approved information. Server-side authentication and protection against direct image access are planned for the private gallery. Session cookies and server-side failed-login records are intended; retention periods and hosting practices still need verification. The planned site has no contact form and does not collect contact messages. GitHub is an external service. Implementation and effectiveness of these measures have not yet been verified.

## Asset register

| ID | Asset / source | Owner and photographer / rights holder | Permission | Classification and conditions |
|---|---|---|---|---|
| IMG-01 | Cropped mathematics award photograph; owner's personal archive | Owner's archive; photographer and rights holder unknown | Pending; no grant assumed | Private only. Before authorized storage, resolve remaining third-party privacy concerns, strip EXIF and redact readable diploma details. No public or repository copies, including thumbnails. |
| IMG-02 | Portrait; owner's personal archive | Owner's archive; photographer and rights holder unknown | Pending; no grant assumed | Private only. Before authorized storage, resolve remaining third-party privacy concerns, strip EXIF and redact any readable diploma details if present. No public or repository copies, including thumbnails. |
| IMG-03 | Owner-selected public/assets/myportred.jpg | Owner supplied, photographer unconfirmed | Awaiting permission | Intended for the square public portrait screen only. Excluded pending clearance. |
| TEST-01 | Synthetic SVG bust made from three shapes in the browser test | Original project test fixture | Local testing only | Test DOM only. No image file in the bundle. |
| UI-01 | CSS enclosure, geometric monogram, dial geometry and Web Audio clicks | Original project implementation | Public design review | No third-party recording, model name or private photograph. |
| LIB-01 | Three.js 0.184.0 | Three.js authors | MIT, retain copyright and license | Public optional rendering module. Keep build notices. |
| SIG-01 | Optional illustrative signal graphics | Not yet created; creator and license pending | Pending | Public only if approved, original or properly licensed; label synthetic/illustrative in all locales (FR-21). |
| ICON-01 | Exo 2, IBM Plex Sans and IBM Plex Mono | Original font authors named in bundled notices | SIL OFL 1.1 | Public selected faces and matching notices under public/assets/fonts. |

The build and review archive exclude private originals and transcript data. Local private source material must stay outside distributed files. The proposed gallery requires authenticated server-side delivery and direct-request protection. Storage and host security must be verified before real images are placed there; no guarantee against hosting administrators or authorized viewers' copies is implied.

## Privacy and ethics risk assessment

| Risk | Mitigation |
|---|---|
| Oversharing | Publish approved facts only; omit transcript, grades, GPA, credits, scores, identifiers, addresses and other contact information; review public pages and metadata before release. |
| Copyright | Record sources and rights holders; confirm photographer permissions for both private photos and licenses for any icons, fonts or graphics; omit assets without authorization. |
| False claims | Label courses as completed or in progress exactly as supplied; describe interests and ambitions as such; do not invent award details, proficiency, professional experience, research or projects. |
| Bias or translation distortion | Owner reviews all three versions for accurate terminology, respectful wording and equivalent meaning; avoid inflated or stereotyped descriptions. |
| Account security | CR-04 defers private routes until a non-PHP service verifies server-side authentication, password hashing, secure sessions, throttling, logout and protected image delivery under FR-13–FR-20. Test with synthetic data before private use. |
| Third-party privacy | Identify any remaining people or identifying details in each image; obtain appropriate permission or remove the identifying content before authorized storage. |
| Metadata leakage | Strip EXIF and redact readable diploma details before authorized storage; inspect exported files and prevent public URLs, thumbnails, backups or repository copies. |
| External contact and logs | GitHub is external and subject to its own practices; site has no contact form. Determine actual host logs, session and limiter retention before publishing a final privacy notice. |

## Remaining decisions

- Final owner review of all draft copy and birthplace inclusion; verify official localized school/program wording.
- Competition name, year and school grade remain unknown and are intentionally omitted.
- Identify photographer/rightsholder for each image, confirm permission and resolve any remaining third-party privacy concerns before storage or use.
- Verify actual host restrictions, secure gallery behavior, session and rate-limit retention and final privacy wording. No tests, deployment or teacher approval are claimed.

## Reading mode photo review

The owner supplied a portrait and photos of Secondary School No. 20 and KBTU for the interface. Local review uses a stripped derivative of IMG-03 from public/assets/myportred.jpg and stripped derivatives of n20 school.jpg and kbtu.jpg supplied by the owner. The portrait occupies the square CRT. The school and university images appear in their education sections with localized alternative text. Use these three derivatives only in the loopback review configuration while publication rights remain pending. IMG-01 and IMG-02 retain their private classification.
