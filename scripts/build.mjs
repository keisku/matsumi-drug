import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { build, createServer } from 'vite';

const { values } = parseArgs({
  options: { outDir: { type: 'string', default: 'dist' }, manifest: { type: 'boolean' } },
});
const outDir = resolve(values.outDir);
await build({ build: { outDir, manifest: true } });

const template = await readFile(join(outDir, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(outDir, '.vite/manifest.json'), 'utf8'));
const rootPlaceholder = '<div id="root"></div>';
if (!template.includes(rootPlaceholder)) throw new Error('The page root is missing from index.html');

function routeAssetLinks(entry) {
  const visited = new Set(['index.html']);
  const scripts = new Set();
  const styles = new Set();
  function collect(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Missing build manifest entry: ${key}`);
    for (const dependency of chunk.imports ?? []) collect(dependency);
    for (const style of chunk.css ?? []) styles.add(style);
    scripts.add(chunk.file);
  }
  collect(entry);
  return [
    ...[...styles].map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...scripts].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ].join('\n    ');
}

const renderer = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
});
try {
  const { pagePaths, renderPage } = await renderer.ssrLoadModule('/src/entry-server.tsx');
  for (const path of pagePaths) {
    const { entry, markup } = await renderPage(path);
    const assetLinks = routeAssetLinks(entry);
    const html = template
      .replace(rootPlaceholder, () => markup)
      .replace('</head>', () => `  ${assetLinks}\n  </head>`);
    const output = join(outDir, path.slice(1), 'index.html');
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html);
  }
  console.log(`Generated ${pagePaths.length} static pages.`);
} finally {
  await renderer.close();
}

await writeFile(join(outDir, '404.html'), `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ページが見つかりません | まつみ薬局</title>
    <script>location.replace(location.pathname.startsWith('/blog/') ? '/blog/' : '/')</script>
  </head>
  <body>
    <h1>ページが見つかりません</h1>
    <p><a href="/">トップページ</a> · <a href="/blog/">ブログ一覧</a></p>
  </body>
</html>
`);
