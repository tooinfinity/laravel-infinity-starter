import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import Heading from '@/components/heading';
import { edit as editAppearance } from '@/routes/appearance';
import { useTranslations } from '@tooinfinity/lingua-react';

export default function Appearance() {
    const { __ } = useTranslations();

    return (
        <>
            <Head title={__('messages.settings.appearance_title')} />

            <h1 className="sr-only">
                {__('messages.settings.appearance_title')}
            </h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title={__('messages.settings.appearance_title')}
                    description={__('messages.settings.appearance_description')}
                />
                <AppearanceTabs />
            </div>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [
        {
            title: 'Appearance settings',
            href: editAppearance(),
        },
    ],
};
