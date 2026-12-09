<?php

declare(strict_types=1);

use Illuminate\Validation\Rules\Password;

test('production requires a complex 12-character password by default', function (): void {
    $this->app->detectEnvironment(fn (): string => 'production');

    $rule = Password::default();

    expect($rule->appliedRules())->toBe([
        'min' => 12,
        'max' => null,
        'mixedCase' => true,
        'letters' => true,
        'numbers' => true,
        'symbols' => true,
        'uncompromised' => true,
        'compromisedThreshold' => 0,
        'customRules' => [],
    ]);
});
