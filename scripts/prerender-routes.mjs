import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const SUBROUTES = [
  {
    dir: 'transformations',
    title: 'Transformations & Case Studies | TRENDING FITNESS',
    description:
      'Explore documented member transformations, body recomposition results, and coaching case studies at Trending Fitness Moinabad.',
  },
  {
    dir: 'about-trainer',
    title: 'Coach Akshay — Head Coach & Founder | TRENDING FITNESS',
    description:
      'Meet Coach Akshay, Founder and Head Strength Coach at Trending Fitness. Strength training methodology, coaching philosophy, and 1:1 consultation.',
  },
];

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error(`Missing built HTML at ${BASE_HTML_PATH}`);
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');

for (const route of SUBROUTES) {
  const safeTitle = route.title.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeDesc = escapeHtmlAttr(route.description);

  let html = baseHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*>/i,
    `<meta name="description" content="${safeDesc}">`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(route.title)}">`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*>/i,
    `<meta property="og:description" content="${safeDesc}">`
  );

  const outDir = path.join(DIST_DIR, route.dir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Prerendered metadata HTML: dist/${route.dir}/index.html`);
}
