const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);

const euroFormat = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
export const euro = (amount) => euroFormat.format(amount);

export const teamColorClass = (team) => (team?.id === 'blue' ? 'team-blue' : team?.id === 'pink' ? 'team-pink' : '');

// Small rosette shown after the name of members who donated before the early donor cut-off.
const EARLY_BADGE_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g stroke="#141010" stroke-width="3.5" stroke-linejoin="round"><path d="M21 36 L15 60 L22 55 L27 61 L31 41 Z" fill="#e0121b"/><path d="M43 36 L49 60 L42 55 L37 61 L33 41 Z" fill="#e0121b"/><circle cx="32" cy="25" r="20" fill="#ffd60a"/><polygon points="32.0,15.0 34.5,21.5 41.5,21.9 36.1,26.3 37.9,33.1 32.0,29.3 26.1,33.1 27.9,26.3 22.5,21.9 29.5,21.5" fill="#e0121b" stroke-width="3"/></g></svg>';
export const earlyBadge = (member) => (member?.earlyDonor
  ? ` <span class="early-badge" title="Early donor" aria-label="Early donor" role="img">${EARLY_BADGE_SVG}</span>`
  : '');

export const revolutLink = (username) => `https://revolut.me/${encodeURIComponent(username)}`;

export function closedNotice(what) {
  return `
    <div class="jar-panel notice-panel">
      <p class="script">${escapeHtml(what)} opens soon!</p>
      <p>Check back soon — this bit isn't switched on yet.</p>
    </div>`;
}
