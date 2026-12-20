<?php
// Copyright (c)  MageLens

declare(strict_types=1);

namespace App\Example;

use Marko\Admin\Attributes\DashboardWidget;
use Marko\Admin\Contracts\DashboardWidgetInterface;

#[DashboardWidget(id: 'drafts', label: 'Article drafts')]
final class DraftWidget implements DashboardWidgetInterface
{
    public function render(): string
    {
        return <<<'HTML'
            <div id="drafts">
                <label>Filter drafts <input type="search"></label>
                <p data-title>Winter garden</p>
                <p data-title>Summer kitchen</p>
                <p role="status">2 drafts</p>
            </div>
            <script src="/drafts.js" defer></script>
            HTML;
    }
}
