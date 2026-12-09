<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia as Assert;

test('renders English by default with the configured locales', function (): void {
    $response = $this->get(route('home'));

    $response->assertOk()
        ->assertSee('lang="en"', false)
        ->assertSee('dir="ltr"', false)
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('lingua.locale', 'en')
            ->where('lingua.locales', ['en', 'fr', 'ar'])
            ->where('lingua.direction', 'ltr')
            ->where('lingua.translations.messages.get_started', "Let's get started"),
        );
});

test('persists French selection and renders French translations', function (): void {
    $this->from(route('home'))
        ->post(route('lingua.locale.update'), ['locale' => 'fr'])
        ->assertRedirect(route('home'))
        ->assertSessionHas('lingua.locale', 'fr');

    $response = $this->get(route('home'));

    $response->assertOk()
        ->assertSee('lang="fr"', false)
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('lingua.locale', 'fr')
            ->where('lingua.direction', 'ltr')
            ->where('lingua.translations.messages.get_started', 'Commençons'),
        );
});

test('persists Arabic selection and renders Arabic with right-to-left direction', function (): void {
    $this->from(route('home'))
        ->post(route('lingua.locale.update'), ['locale' => 'ar'])
        ->assertRedirect(route('home'))
        ->assertSessionHas('lingua.locale', 'ar');

    $response = $this->get(route('home'));

    $response->assertOk()
        ->assertSee('lang="ar"', false)
        ->assertSee('dir="rtl"', false)
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('lingua.locale', 'ar')
            ->where('lingua.direction', 'rtl')
            ->where('lingua.isRtl', true)
            ->where('lingua.translations.messages.get_started', 'لنبدأ'),
        );
});

test('rejects unsupported locales', function (): void {
    $this->from(route('home'))
        ->post(route('lingua.locale.update'), ['locale' => 'es'])
        ->assertRedirect(route('home'))
        ->assertSessionHasErrors('locale')
        ->assertSessionMissing('lingua.locale');
});
