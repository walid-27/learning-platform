// Copies the pdf.js font and character-map files into public/pdfjs/ so the PDF
// viewer can render every PDF correctly (runs automatically after `npm install`).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pdfjsDir = path.dirname(require.resolve('pdfjs-dist/package.json'));
for (const dir of ['cmaps', 'standard_fonts']) {
  fs.cpSync(path.join(pdfjsDir, dir), path.join('public', 'pdfjs', dir), { recursive: true });
}
console.log('✔ pdf.js assets copied to public/pdfjs/');
