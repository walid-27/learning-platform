// After `vite build`: copy dist/index.html to dist/404.html so that deep links
// (e.g. /modules/compilation) also work on GitHub Pages.
import fs from 'node:fs';
fs.copyFileSync('dist/index.html', 'dist/404.html');
console.log('✔ dist/404.html created (SPA fallback)');
