import { useEffect } from 'react';
import { router } from '@inertiajs/react';
import { useTranslations } from '@tooinfinity/lingua-react';

const languageNames: Record<string, string> = {
    en: 'English',
    fr: 'Français',
    ar: 'العربية',
};

export function LanguageSwitcher() {
    const { __, locale, locales, direction, localeSwitchEndpoint } =
        useTranslations();

    useEffect(() => {
        document.documentElement.lang = locale.replaceAll('_', '-');
        document.documentElement.dir = direction;
    }, [direction, locale]);

    return (
        <select
            aria-label={__('messages.language')}
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value={locale}
            onChange={(event) =>
                router.post(localeSwitchEndpoint, {
                    locale: event.target.value,
                })
            }
        >
            {locales.map((supportedLocale) => (
                <option key={supportedLocale} value={supportedLocale}>
                    {languageNames[supportedLocale] ?? supportedLocale}
                </option>
            ))}
        </select>
    );
}
