import { Component, ElementRef, HostListener, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PanelAudio } from './audio';
import { localClock } from './clock';
import { COURSES, GITHUB, INTERESTS, SECTIONS, TECHNOLOGIES } from './content';
import { DialComponent } from './dial.component';
import { LANGUAGES } from './locale';
import { LocaleService } from './locale.service';
import { REVIEW_MEDIA } from './review-media';
import { PortraitComponent } from './portrait.component';

const CHANNELS = ['about', ...SECTIONS] as const;

@Component({
    selector: 'prj-home',
    imports: [DialComponent, PortraitComponent],
    templateUrl: './home.component.html',
})
export class HomeComponent implements OnDestroy {
    readonly locale = inject(LocaleService);
    readonly copy = this.locale.copy;
    readonly audio = inject(PanelAudio);
    readonly languages = LANGUAGES;
    readonly language = computed(() => LANGUAGES.findIndex(l => l.code === this.locale.current()));
    readonly channels = CHANNELS;
    readonly courses = COURSES;
    readonly interests = INTERESTS;
    readonly github = GITHUB;
    readonly media = REVIEW_MEDIA;
    readonly technologies = TECHNOLOGIES;
    readonly switches = ['portrait', 'power', 'screens'] as const;
    readonly buttons = ['left', 'right', 'enter', 'back'] as const;
    readonly hints = [['section', 'dialHelp'], ['dials', 'languageHelp'], ['switches', 'switchHelp'], ['navigation', 'buttonHelp']] as const;

    readonly now = signal(new Date());
    readonly clock = computed(() => localClock(this.now(), this.locale.current() === 'en'));
    private readonly timer = setInterval(() => this.now.set(new Date()), 1000);
    readonly toggles = signal([true, false, true]);
    readonly power = computed(() => this.toggles()[1]);
    readonly lit = computed(() => this.power() && this.toggles()[2]);
    readonly brightness = signal(8);
    readonly index = signal(0);
    readonly channel = computed(() => CHANNELS[this.index()]);
    readonly item = signal(0);
    readonly detail = signal(false);
    readonly term = computed(() => COURSES[this.item()]);
    readonly interest = computed(() => INTERESTS[this.item()]);
    private readonly mode = signal(false);
    readonly reading = computed(() => this.phone() || this.mode());
    readonly phone = signal(false);

    setReading(value: boolean) {
        this.mode.set(value);
        window.scrollTo(0, 0);
    }
    readonly missing = signal(false);
    @ViewChild('menu') menu?: ElementRef<HTMLElement>;
    @ViewChild('display') display?: ElementRef<HTMLElement>;

    constructor() {
        this.resize();
        inject(ActivatedRoute).url.subscribe(parts => {
            const path = parts.map(p => p.path).join('/');
            const position = CHANNELS.findIndex(id => id === path);
            this.missing.set(!!path && position < 0);
            this.select(Math.max(0, position), false);
        });
    }

    ngOnDestroy() { clearInterval(this.timer); }

    @HostListener('window:resize')
    resize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.phone.set(Math.min(width, height) < 600 || width < 760);
    }

    toggle(i: number) {
        this.toggles.update(values => values.map((v, j) => i === j ? !v : v));
        this.audio.play('switch');
        this.refresh();
    }

    changeLocale(i: number) {
        this.locale.select(LANGUAGES[i].code);
        this.audio.play();
        this.refresh();
    }

    select(i: number, user = true) {
        if (user) {
            this.audio.play('tune');
            this.missing.set(false);
        }
        this.index.set(i);
        this.item.set(0);
        this.detail.set(false);
        this.refresh();
    }

    private refresh() {
        requestAnimationFrame(() => {
            const menu = this.menu?.nativeElement;
            const current = menu?.querySelector<HTMLElement>('[aria-current]');
            if (menu && current) {
                const top = current.offsetTop;
                if (top < menu.scrollTop || top + current.offsetHeight > menu.scrollTop + menu.clientHeight) {
                    menu.scrollTop = top - (menu.clientHeight - current.offsetHeight) / 2;
                }
            }
            this.display?.nativeElement.scrollTo(0, 0);
        });
    }

    openItem(i: number) {
        this.item.set(i);
        this.detail.set(true);
        this.audio.play();
        this.refresh();
    }

    navigate(action: number) {
        if (!this.lit()) return;
        const channel = this.channel();
        const count = channel === 'journey' ? COURSES.length : channel === 'interests' ? INTERESTS.length : 0;
        if (action === 3) {
            if (!this.detail()) { this.select(0); return; }
            this.detail.set(false);
        } else if (action === 2) {
            if (this.missing()) { this.select(0); return; }
            if (channel === 'contact') {
                this.display?.nativeElement.querySelector('a')?.click();
            } else {
                this.detail.set(!this.detail());
            }
        } else {
            const delta = action === 0 ? -1 : 1;
            if (!count) {
                const el = this.display?.nativeElement;
                if (el && el.scrollHeight > el.clientHeight + 2 &&
                    (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 0)) {
                    el.scrollBy(0, delta * el.clientHeight * 0.8);
                    this.audio.play();
                    return;
                }
                this.select((this.index() + delta + CHANNELS.length) % CHANNELS.length);
                return;
            }
            this.item.update(i => (i + delta + count) % count);
        }
        this.audio.play();
        this.refresh();
        if (count && !this.detail()) requestAnimationFrame(() => {
            const el = this.display?.nativeElement;
            const selected = el?.querySelector<HTMLElement>('.selected');
            if (el && selected) el.scrollTop = selected.offsetTop - el.clientHeight / 2;
        });
    }
}
