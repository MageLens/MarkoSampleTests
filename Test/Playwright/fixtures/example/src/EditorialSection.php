<?php
// Copyright (c)  MageLens

declare(strict_types=1);

namespace App\Example;

use Marko\Admin\Attributes\AdminPermission;
use Marko\Admin\Attributes\AdminSection;
use Marko\Admin\Contracts\AdminSectionInterface;
use Marko\Admin\MenuItem;

#[AdminSection(id: 'editorial', label: 'Editorial')]
#[AdminPermission(id: 'editorial.publish', label: 'Publish articles')]
final class EditorialSection implements AdminSectionInterface
{
    public function getId(): string { return 'editorial'; }
    public function getLabel(): string { return 'Editorial'; }
    public function getIcon(): string { return ''; }
    public function getSortOrder(): int { return 1; }

    public function getMenuItems(): array
    {
        return [
            new MenuItem('home', 'Overview', '/admin'),
            new MenuItem('publish', 'Publish articles', '/admin/publish', permission: 'editorial.publish'),
        ];
    }
}
