<?php
// Copyright (c)  MageLens

declare(strict_types=1);

namespace App\Example;

use Marko\Authentication\Event\LoginEvent;
use Marko\Core\Attributes\Observer;
use Marko\Session\Contracts\SessionInterface;

#[Observer(event: LoginEvent::class)]
final readonly class LoginNotice
{
    public function __construct(private SessionInterface $session) {}

    public function handle(LoginEvent $event): void
    {
        $this->session->flash()->add('success', 'Signed in as <editor>.');
    }
}
