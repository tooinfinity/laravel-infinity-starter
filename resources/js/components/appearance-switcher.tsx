import type { LucideIcon } from 'lucide-react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useAppearance } from '@/hooks/use-appearance';
import type { Appearance } from '@/hooks/use-appearance';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from '@/components/ui/select';
import { useTranslations } from '@tooinfinity/lingua-react';

export function AppearanceSwitcher() {
    const { appearance, updateAppearance } = useAppearance();
    const { __ } = useTranslations();
    const appearanceOptions: {
        value: Appearance;
        icon: LucideIcon;
        label: string;
    }[] = [
        {
            value: 'light',
            icon: Sun,
            label: __('messages.appearance.light'),
        },
        {
            value: 'dark',
            icon: Moon,
            label: __('messages.appearance.dark'),
        },
        {
            value: 'system',
            icon: Monitor,
            label: __('messages.appearance.system'),
        },
    ];
    const AppearanceIcon =
        appearanceOptions.find((option) => option.value === appearance)?.icon ??
        Monitor;

    return (
        <Select
            value={appearance}
            onValueChange={(value) => {
                if (
                    value === 'light' ||
                    value === 'dark' ||
                    value === 'system'
                ) {
                    updateAppearance(value);
                }
            }}
        >
            <SelectTrigger
                aria-label={__('messages.settings.appearance')}
                className="size-9 justify-center p-0 [&>svg:last-child]:hidden"
            >
                <AppearanceIcon aria-hidden="true" />
            </SelectTrigger>
            <SelectContent align="end">
                {appearanceOptions.map(({ value, icon: Icon, label }) => (
                    <SelectItem key={value} value={value} label={label}>
                        <Icon aria-hidden="true" />
                        {label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
