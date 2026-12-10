import { Link } from '@inertiajs/react';
import { Globe, Sun } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit as editLanguage } from '@/routes/language';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import { useTranslations } from '@tooinfinity/lingua-react';
import type { NavItem } from '@/types';

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { __ } = useTranslations();
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const sidebarNavItems: NavItem[] = [
        {
            title: __('messages.settings.profile'),
            href: edit(),
            icon: null,
        },
        {
            title: __('messages.settings.security'),
            href: editSecurity(),
            icon: null,
        },
        {
            title: __('messages.settings.appearance'),
            href: editAppearance(),
            icon: Sun,
        },
        {
            title: __('messages.settings.language'),
            href: editLanguage(),
            icon: Globe,
        },
    ];

    return (
        <div className="px-4 py-6">
            <Heading
                title={__('messages.settings.title')}
                description={__('messages.settings.description')}
            />

            <div className="flex flex-col lg:flex-row lg:space-x-12">
                <aside className="w-full max-w-xl lg:w-48">
                    <nav
                        className="flex flex-col space-y-1 space-x-0"
                        aria-label={__('messages.settings.navigation_label')}
                    >
                        {sidebarNavItems.map((item, index) => (
                            <Button
                                key={`${toUrl(item.href)}-${index}`}
                                size="sm"
                                variant="ghost"
                                className={cn('w-full justify-start', {
                                    'bg-muted': isCurrentOrParentUrl(item.href),
                                })}
                                render={<Link href={item.href} />}
                            >
                                {item.icon && <item.icon className="h-4 w-4" />}
                                {item.title}
                            </Button>
                        ))}
                    </nav>
                </aside>

                <Separator className="my-6 lg:hidden" />

                <div className="flex-1 md:max-w-2xl">
                    <section className="max-w-xl space-y-12">
                        {children}
                    </section>
                </div>
            </div>
        </div>
    );
}
