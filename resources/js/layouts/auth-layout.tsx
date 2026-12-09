import { useTranslations } from '@tooinfinity/lingua-react';
import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    const { __ } = useTranslations();
    const localizedTitles: Record<string, string> = {
        'Log in to your account': __('messages.auth.login_title'),
        'Create an account': __('messages.auth.register_title'),
        'Forgot password': __('messages.auth.forgot_password_title'),
        'Reset password': __('messages.auth.reset_password_title'),
        'Confirm password': __('messages.auth.confirm_password_title'),
        'Email verification': __('messages.auth.email_verification_title'),
    };
    const localizedDescriptions: Record<string, string> = {
        'Enter your email and password below to log in': __(
            'messages.auth.login_description',
        ),
        'Enter your details below to create your account': __(
            'messages.auth.register_description',
        ),
        'Enter your email to receive a password reset link': __(
            'messages.auth.forgot_password_description',
        ),
        'Please enter your new password below': __(
            'messages.auth.reset_password_description',
        ),
        'This is a secure area of the application. Please confirm your password before continuing.':
            __('messages.auth.confirm_password_description'),
        'Please verify your email address by clicking on the link we just emailed to you.':
            __('messages.auth.email_verification_description'),
    };

    return (
        <AuthLayoutTemplate
            title={title ? (localizedTitles[title] ?? title) : title}
            description={
                description
                    ? (localizedDescriptions[description] ?? description)
                    : description
            }
        >
            {children}
        </AuthLayoutTemplate>
    );
}
