export const LANGUAGES = [
    { code: 'kk', label: 'Қазақша' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
] as const;

export type Locale = (typeof LANGUAGES)[number]['code'];

export function resolveLocale(value: unknown): Locale {
    return LANGUAGES.find(({ code }) => code === value)?.code ?? 'en';
}
