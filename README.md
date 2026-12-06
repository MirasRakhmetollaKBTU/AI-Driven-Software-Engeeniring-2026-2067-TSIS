# Personal Research Journey — CR-07

Miras Rakhmetolla’s trilingual Angular portfolio uses one interactive analog radio panel. The owner approved the direction. The local implementation is ready for review.

[Desktop off](docs/screenshots/radio-desktop-off.png) · [Desktop on](docs/screenshots/radio-desktop-on.png) · [Mobile off](docs/screenshots/radio-mobile-off.png) · [Mobile on](docs/screenshots/radio-mobile-on.png)

## Local review

Use Node.js 24 and npm in the project root.

```powershell
npm ci
npm start
```

Open http://127.0.0.1:4200/. Flip the middle switch to power the displays. The left and right switches control the portrait and the pair of text screens. Tap, drag or use arrow keys on the dials. Choose a menu entry or turn the large dial. The four buttons move left, move right, open and return. The right screen also scrolls. Phone-sized viewports use upright Reading mode. Larger viewports can switch to the classic radio panel. In Reading mode the name and clock share a plate, and all three dials sit together. Sound can be muted from the speaker panel.

Run the following commands for local checks. The browser script needs Python Playwright and installed Chrome. It loads the compiled application through a local test origin.

```powershell
npm run build
npm test
python scripts/redesign-browser-test.py --screenshots docs/screenshots
```

## Project references

- [Requirements and CR log](docs/01_requirements.md) · [Content and privacy](docs/02_content_privacy_ethics.md)
- [Design and interaction](docs/03_software_design.md) · [Implementation and verification](docs/04_implementation.md)
- [Earlier CR-06 baseline](docs/history/cr06/README.md)

Edit translations in src/app/locales, panel styles in src/styles.css and course data in src/app/content.ts. The application uses Angular 21, TypeScript and a lazy Three.js 0.184.0 dial. Selected font licenses are under public/assets/fonts. Angular emits dependency notices in the production output directory.

The public build includes the owner-selected portrait and the school and university photos as metadata-stripped WebP copies. Private material stays outside the public build.
