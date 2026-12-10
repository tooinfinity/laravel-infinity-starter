import { useEffect } from 'react';
import { router } from '@inertiajs/react';
import { Globe } from 'lucide-react';
import { useTranslations } from '@tooinfinity/lingua-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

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
        <Select
            value={locale}
            onValueChange={(selectedLocale) => {
                if (selectedLocale) {
                    router.post(localeSwitchEndpoint, {
                        locale: selectedLocale,
                    });
                }
            }}
        >
            <SelectTrigger
                aria-label={__('messages.language')}
                className="h-9 min-w-[112px]"
            >
                <Globe aria-hidden="true" className="size-4 shrink-0" />
                <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
                {locales.map((supportedLocale) => (
                    <SelectItem key={supportedLocale} value={supportedLocale}>
                        {languageNames[supportedLocale] ?? supportedLocale}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
