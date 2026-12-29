/** Un geste = un déplacement, jamais deux. Clavier : flèches, ZQSD, WASD. */
export function listen(el: HTMLElement, on: (d: number) => void, keys: { undo: () => void; reset: () => void; back: () => void }, active: () => boolean) {
  let id = -1, x = 0, y = 0, done = false;
  el.addEventListener('pointerdown', e => { if ((e.target as HTMLElement).closest?.('button,a,input') || !active()) return; id = e.pointerId; x = e.clientX; y = e.clientY; done = false });
  addEventListener('pointermove', (e: PointerEvent) => { if (e.pointerId !== id || done) return; const a = e.clientX - x, b = e.clientY - y, A = Math.abs(a), B = Math.abs(b); if (Math.max(A, B) < 20 || Math.max(A, B) < Math.min(A, B) * 1.25) return; done = true; if (active()) on(A > B ? a > 0 ? 1 : 3 : b > 0 ? 2 : 0) });
  const end = (e: PointerEvent) => { if (e.pointerId === id) id = -1 }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
  const M: Record<string, number> = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, KeyW: 0, KeyD: 1, KeyS: 2, KeyA: 3 }, C: Record<string, number> = { z: 0, w: 0, d: 1, s: 2, q: 3, a: 3 };
  addEventListener('keydown', (e: KeyboardEvent) => {
    if (!active() || (e.target as HTMLElement).closest?.('input,textarea,select') || e.ctrlKey || e.metaKey) return; const d = e.code.startsWith('Arrow') ? M[e.code] : C[e.key.toLowerCase()] ?? M[e.code];
    if (d !== undefined) { e.preventDefault(); on(d) } else if (e.code === 'Backspace' || e.key.toLowerCase() === 'u') { e.preventDefault(); keys.undo() } else if (e.key.toLowerCase() === 'r') keys.reset(); else if (e.key === 'Escape') keys.back();
  });
}
export const buzz = (on: boolean, p: number | number[]) => { if (on) try { navigator.vibrate?.(p) } catch { /* non pris en charge */ } };
