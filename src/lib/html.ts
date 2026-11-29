/** Escapes text before it is placed inside HTML (emails, templates). */
export function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Escapes text and keeps the visitor's line breaks. */
export const escapeHtmlMultiline = (value: string) => escapeHtml(value).replace(/\r?\n/g, '<br/>');
