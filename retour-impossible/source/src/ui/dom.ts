export const ui = () => document.getElementById('ui')!;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e }
export function button(cls: string, html: string, on: () => void, label = '') { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', e => { e.stopPropagation(); on() }); return b }
export const esc = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const hook = { modal: () => { } };
/** Panneau posé sur la salle. Renvoie de quoi le fermer. */
export function modal(cls: string, build: (box: HTMLElement, close: () => void) => void, onClose?: () => void) {
  hook.modal(); const m = el('div', 'mod ' + cls), box = el('div', cls.includes('vic') ? 'in' : 'sheet ' + (cls.includes('large') ? 'w' : '')), shut = () => { m.remove() }; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.append(box); build(box, shut);
  if (onClose) m.addEventListener('click', e => { if (e.target === m) { shut(); onClose() } }); ui().append(m); return shut;
}
let sayT = 0; export function say(text: string, ms = 3200) { document.querySelector('.say')?.remove(); clearTimeout(sayT); if (!text) return; const d = el('div', 'say' + (document.querySelector('.vic') ? ' haute' : '')); d.setAttribute('role', 'status'); d.textContent = text; ui().append(d); sayT = window.setTimeout(() => d.remove(), ms) }
