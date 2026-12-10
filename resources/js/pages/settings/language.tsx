import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { LanguageSwitcher } from '@/components/language-switcher';
import { edit as editLanguage } from '@/routes/language';
import { useTranslations } from '@tooinfinity/lingua-react';

export default function Language() {
    const { __ } = useTranslations();

    return (
        <>
            <Head title={__('messages.settings.language_title')} />

            <h1 className="sr-only">
                {__('messages.settings.language_title')}
            </h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title={__('messages.settings.language_title')}
                    description={__('messages.settings.language_description')}
                />
                <LanguageSwitcher />
            </div>
        </>
    );
}

Language.layout = {
    breadcrumbs: [
        {
            title: 'Language settings',
            href: editLanguage(),
        },
    ],
};
