// npm run construire : assemble le jeu dans ../
import { build } from 'esbuild'; import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const r = new URL('..', import.meta.url).pathname, s = r + '../'; const v = JSON.parse(readFileSync(r + 'package.json')).version.split('.').slice(0, 2).join('.');
await build({ entryPoints: [r + 'src/jeu.js'], bundle: true, minify: true, target: 'es2021', outfile: s + 'jeu.js', legalComments: 'none' });
await build({ entryPoints: [r + 'serveur/echo-jeu/source.js'], bundle: true, format: 'esm', target: 'es2022', outfile: r + 'serveur/echo-jeu/index.ts', charset: 'utf8' });
writeFileSync(s + 'jeu.js', readFileSync(s + 'jeu.js', 'utf8')); for (const f of ['index.html', 'style.css']) copyFileSync(r + 'src/' + f, s + f); copyFileSync(r + 'node_modules/@fontsource-variable/jura/files/jura-latin-wght-normal.woff2', s + 'jura.woff2');
const F = ['./', 'index.html', 'style.css', 'jeu.js', 'jura.woff2', 'manifest.json', 'icon-192.png', 'icon-512.png'], h = createHash('md5'); for (const f of F.slice(1)) try { h.update(readFileSync(s + f)) } catch { }
writeFileSync(s + 'sw.js', readFileSync(r + 'src/sw.js', 'utf8').replace('__V__', h.digest('hex').slice(0, 10)).replace('__F__', JSON.stringify(F)));
writeFileSync(s + 'manifest.json', JSON.stringify({ id: './', name: 'ÉCHO', short_name: 'ÉCHO', description: 'Ton passé est la clé de ton avenir.', lang: 'fr', start_url: './', scope: './', display: 'fullscreen', display_override: ['fullscreen', 'standalone'], orientation: 'any', background_color: '#070b18', theme_color: '#070b18', categories: ['games', 'puzzle'], icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }));
console.log('version', v, Math.round(readFileSync(s + 'jeu.js').length / 1024) + ' Ko');
