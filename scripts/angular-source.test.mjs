import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { COURSES, GITHUB, INTERESTS, SECTIONS } from '../src/app/content.ts';
import { resolveLocale } from '../src/app/locale.ts';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const json = (path) => JSON.parse(read(path));

test('content preserves every approved course and public destination', () => {
    const inventory = read('docs/02_content_privacy_ethics.md').replaceAll('\r\n', '\n').split('## Draft website copy')[0];
    const groups = [...inventory.matchAll(/^### ([\d–]+) (Fall|Spring) — (completed|in progress).*\n((?:- .+\n)+)/gm)];
    assert.deepEqual(COURSES, groups.map(([, year, term, status, courses]) =>
        [year, term.toLowerCase(), status === 'in progress' ? 'ongoing' : 'completed',
            courses.trim().split('\n').map((line) => line.slice(2))]));
    assert.equal(COURSES.flatMap((row) => row[3]).length, 29);
    assert.ok(SECTIONS.includes('achievements'));
    assert.ok(SECTIONS.includes('university') && SECTIONS.includes('school'));
    assert.ok(SECTIONS.includes('creativeTitle') && SECTIONS.includes('futureTitle'));
    assert.ok(!SECTIONS.includes('extracurricular'));
    assert.equal(GITHUB, 'https://github.com/MirasRakhmetolla');
});

test('locale tables have complete aligned keys and safe fallback', () => {
    const english = json('src/app/locales/en.json');
    for (const locale of ['kk', 'ru', 'en']) {
        assert.equal(resolveLocale(locale), locale);
        const copy = json('src/app/locales/' + locale + '.json');
        assert.deepEqual(Object.keys(copy).sort(), Object.keys(english).sort());
        assert.ok(Object.values(copy).every((value) => typeof value === 'string' && value.trim()));
        for (const key of [...SECTIONS, ...INTERESTS.flat(), 'portraitPending']) {
            assert.ok(copy[key], locale + ': ' + key);
        }
    }
    assert.equal(resolveLocale('unsupported'), 'en');
    assert.equal(resolveLocale(null), 'en');
});

test('static build copies approved photos, fonts and notices', () => {
    const config = json('angular.json').projects['personal-research-journey'].architect.build.options;
    assert.deepEqual(config.assets.map(({ input, glob }) => [input, glob]), [
        ['public/assets/fonts', '*.ttf'], ['public/assets/fonts', '*-OFL.txt'],
        ...['portrait.webp','school.webp','university.webp'].map(name => ['public/assets/portfolio', name]),
    ]);
    assert.deepEqual(readdirSync('public/assets/fonts').sort(), [
        'exo2-OFL.txt', 'exo2.ttf', 'plex-mono-OFL.txt', 'plex-mono.ttf', 'plex-sans-OFL.txt', 'plex-sans.ttf',
    ]);
    const panel = read('src/app/home.component.html');
    assert.doesNotMatch(panel, /t\.unavailable|t\.backendPending/);
    assert.doesNotMatch(panel, /<form|<input|fetch\(/);
    if (existsSync('dist/personal-research-journey/browser')) {
        const files = readdirSync('dist/personal-research-journey/browser', { recursive: true });
        assert.deepEqual(files.filter(file => file.endsWith('.webp')).map(file => file.split(/[\\/]/).at(-1)).sort(),
            ['portrait.webp', 'school.webp', 'university.webp']);
        assert.ok(files.every((file) => !/\.(?:php|jpe?g|png)$/i.test(file)));
    }
});

import { localClock } from '../src/app/clock.ts';

test('local clock rolls over correctly in both formats', () => {
    for (const [hour, digits, period] of [[0,'1207','AM'],[11,'1107','AM'],[12,'1207','PM'],[23,'1107','PM']]) {
        const date = new Date(2026, 4, 12, hour, 7);
        assert.equal(localClock(date, true).digits, digits);
        assert.equal(localClock(date, true).period, period);
        assert.equal(localClock(date, false).digits, String(hour).padStart(2,'0') + '07');
        assert.equal(localClock(date, false).period, '');
    }
});
