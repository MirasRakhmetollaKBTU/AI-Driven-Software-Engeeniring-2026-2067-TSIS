import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import en from './locales/en.json';
import kk from './locales/kk.json';
import ru from './locales/ru.json';
import { Locale, resolveLocale } from './locale';

type Messages = typeof en;
const MESSAGES: Record<Locale, Messages> = { en, kk, ru };
const KEY = 'prj.locale';

@Injectable({ providedIn: 'root' })
export class LocaleService {
    private readonly document = inject(DOCUMENT);
    private readonly selection = signal<Locale>(this.restore());
    readonly current = this.selection.asReadonly();
    readonly copy = computed(() => MESSAGES[this.current()]);

    constructor() {
        effect(() => {
            this.document.documentElement.lang = this.current();
            this.document.title = this.copy().title + ' · ' + this.copy().name;
        });
    }

    select(value: Locale): void {
        this.selection.set(value);
        try {
            this.document.defaultView?.sessionStorage.setItem(KEY, value);
        } catch {
            // Locale still works for navigation while storage is unavailable.
        }
    }

    private restore(): Locale {
        try {
            return resolveLocale(this.document.defaultView?.sessionStorage.getItem(KEY));
        } catch {
            return 'en';
        }
    }
}
