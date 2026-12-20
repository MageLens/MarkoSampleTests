// Copyright (c)  MageLens

(() => {
    const widget = document.querySelector('#drafts');
    const status = widget.querySelector('[role="status"]');
    const drafts = widget.querySelectorAll('[data-title]');

    widget.querySelector('input').addEventListener('input', event => {
        const query = event.target.value.trim().toLowerCase();
        let count = 0;
        for (const draft of drafts) {
            draft.hidden = !draft.textContent.toLowerCase().includes(query);
            if (!draft.hidden) count++;
        }
        if (count === 0) {
            status.textContent = 'No matching drafts';
        } else {
            status.textContent = count === 1 ? '1 draft' : count + ' drafts';
        }
    });
})();
