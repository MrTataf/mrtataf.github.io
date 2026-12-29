import { App } from './ui/app';
import { ready } from './save/save';
const boot = () => {
  let app: App; try { app = new App(document.getElementById('c') as HTMLCanvasElement) } catch (e) { const b = document.getElementById('boot')!; b.style.color = '#fff4d9'; b.textContent = 'Ce navigateur ne peut pas afficher la 3D.'; throw e } document.getElementById('boot')?.remove(); if (import.meta.env.DEV || new URLSearchParams(location.search).has('atelier')) (window as any).app = app;
  if (matchMedia('(pointer:coarse)').matches) addEventListener('click', e => { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen && !(e.target as HTMLElement).closest('input,a,textarea,select')) d.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }) });
  try { if (import.meta.env.PROD && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) { const w = navigator.serviceWorker; let had = !!w.controller; w.addEventListener('controllerchange', () => { if (!had) { had = true; return } app.refresh() }); w.register('sw.js').then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }) })).catch(() => { }) } } catch { /* cadre isolé : le jeu marche sans */ }
};
Promise.all([ready(), Promise.race([Promise.all([document.fonts.load('700 40px Philosopher'), document.fonts.load('500 16px Outfit')]), new Promise(r => setTimeout(r, 2500))]).catch(() => { })]).finally(boot);
