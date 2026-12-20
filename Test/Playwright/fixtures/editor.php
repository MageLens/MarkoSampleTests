<?php
// Copyright (c)  MageLens

declare(strict_types=1);

use Marko\AdminAuth\Entity\AdminUser;
use Marko\AdminAuth\Repository\AdminUserRepositoryInterface;
use Marko\Authentication\Contracts\PasswordHasherInterface;
use Marko\Core\Application;
use Marko\Database\Connection\ConnectionInterface;

// The caller supplies the project as the working directory. Never reset an existing user.
require getcwd() . '/vendor/autoload.php';
$app = Application::boot(getcwd());
try {
    $db = $app->container->get(ConnectionInterface::class);
    $expected = getcwd() . '/database/marko-sample.sqlite';
    if ($db->driverName() !== 'sqlite' || realpath($expected) !== $expected
        || ($db->query('PRAGMA database_list')[0]['file'] ?? null) !== $expected) {
        throw new RuntimeException('Use a disposable database/marko-sample.sqlite');
    }

    $password = getenv('MARKO_EDITOR_PASSWORD');
    if (!is_string($password) || $password === '') {
        throw new RuntimeException('Set MARKO_EDITOR_PASSWORD');
    }

    $users = $app->container->get(AdminUserRepositoryInterface::class);
    $hasher = $app->container->get(PasswordHasherInterface::class);
    $email = 'marko-sample-editor@example.test';
    if (!$users->findByEmail($email)) {
        $user = new AdminUser();
        $user->email = $email;
        $user->name = 'Sample editor';
        $user->password = $hasher->hash($password);
        $users->save($user);
    }
    $editor = $users->findByEmail($email);
    if (!$editor || $editor->name !== 'Sample editor' || $editor->isActive !== '1'
        || !$hasher->verify($password, $editor->password) || $users->getRolesForUser($editor->id)) {
        throw new RuntimeException('Conflicting sample editor');
    }
    echo $email;
} finally {
    $app->shutdown();
}
