// Copyright (c)  MageLens

function prepareJourney (journey, editor) {
    const paths = { login: '/admin/login', dashboard: '/admin' };
    switch (journey) {
    case 'guest':
        return { paths };
    case 'navigation':
        return { paths, editor: editor(), section: 'Editorial', visible: 'Overview', hidden: 'Publish articles' };
    case 'drafts':
        return { paths, editor: editor(), query: 'W', match: 'Winter garden', other: 'Summer kitchen' };
    case 'notice':
        return { paths, editor: editor(), notice: 'Signed in as <editor>.' };
    default:
        throw new Error('Unknown admin journey: ' + journey);
    }
}

module.exports = { prepareJourney };
