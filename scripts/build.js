import {existsSync, watch} from 'node:fs';
import {readFile, writeFile, mkdir, readdir, copyFile, stat, rm} from 'node:fs/promises';
import {dirname, sep} from 'node:path';
import {createHash} from 'node:crypto';
import {minify as compactHTML} from 'html-minifier-terser';
import {minify as compactJS} from 'terser';
import CleanCSS from 'clean-css';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';

async function compact(path, source) {
  if (path.endsWith('.js')) {
    const result = await compactJS(source, {ecma: 2020});
    return result.code;
  }
  const result = await postcss([autoprefixer]).process(source, {from: path});
  const css = new CleanCSS({rebase: false, level: 1}).minify(result.css);
  if (css.errors.length) throw new Error(css.errors.join('\n'));
  return css.styles;
}

const sources = ['css/styles.css', 'js/works.js', 'js/intro.js', 'js/app.js'];
const watchMode = process.argv.includes('--watch');
const copied = new Map();

// Сначала проверяем и минифицируем весь код, чтобы при ошибке сохранить рабочую страницу.
async function prepareCode() {
  const original = await readFile('index.html', 'utf8');
  let html = original;
  const code = [];
  for (const path of sources) {
    const source = await readFile(path, 'utf8');
    const result = await compact(path, source);
    const hash = createHash('sha256').update(result).digest('hex').slice(0, 8);
    const name = path.replace(/\.(css|js)$/, '.' + hash + '.$1');
    code.push({path, name, source, result});
    html = html.replaceAll(path, name);
  }
  const result = await compactHTML(html, {collapseWhitespace: true, removeComments: true});
  code.push({path: 'index.html', name: 'index.html', source: original, result});
  return code;
}

async function copyAssets() {
  const paths = new Set(['favicon.ico', 'js/gsap.min.js']);
  const entries = await readdir('assets', {recursive: true, withFileTypes: true});
  for (const entry of entries) {
    if (entry.isFile()) paths.add(entry.parentPath.split(sep).join('/') + '/' + entry.name);
  }

  const rows = [];
  for (const path of [...paths].sort()) {
    const output = 'dist/' + path;
    const {size, mtimeMs, ctimeMs} = await stat(path);
    const stamp = [size, mtimeMs, ctimeMs].join('/');
    // При правке текста не копируем заново все видеоролики.
    if (copied.get(path) !== stamp || !existsSync(output)) {
      await mkdir(dirname(output), {recursive: true});
      await copyFile(path, output);
      copied.set(path, stamp);
    }
    const target = await stat(output);
    rows.push({path, output, action: 'copy', before: size, after: target.size});
  }
  for (const path of copied.keys()) {
    if (paths.has(path)) continue;
    await rm('dist/' + path, {force: true});
    copied.delete(path);
  }
  return rows;
}

function totals(rows) {
  const before = rows.reduce((sum, row) => sum + row.before, 0);
  const after = rows.reduce((sum, row) => sum + row.after, 0);
  return {before, after, saved: before - after};
}

async function report(files) {
  const code = totals(files.filter(file => file.action === 'minify'));
  const site = totals(files);
  const data = JSON.stringify({files, code, site}, null, 2);
  await writeFile('build-report.json', data + '\n');
  console.log('\nРазмеры в байтах до и после сборки');
  for (const {path, output, before, after} of files) {
    console.log(path, '→', output, '|', before, '→', after);
  }
  for (const [label, row] of [['Минификация', code], ['Весь сайт', site]]) {
    console.log(label, row.before, '→', row.after, '| Экономия', row.saved, 'байт');
  }
  console.log('Готово. Файлов в сборке', files.length);
}

async function build() {
  const code = await prepareCode();
  const files = await copyAssets();
  for (const {path, name, source, result} of code) {
    const output = 'dist/' + name;
    await mkdir(dirname(output), {recursive: true});
    await writeFile(output, result);
    files.push({path, output, action: 'minify',
      before: Buffer.byteLength(source), after: Buffer.byteLength(result)});
  }
  // Удаляем старые версии CSS и JS только после обновления ссылок в HTML.
  for (const dir of ['css', 'js']) {
    for (const name of await readdir('dist/' + dir)) {
      const path = dir + '/' + name;
      const source = path.replace(/\.[0-9a-f]{8}\.(css|js)$/, '.$1');
      if (source !== path && sources.includes(source) && !code.some(item => item.name === path)) {
        await rm('dist/' + path, {force: true});
      }
    }
  }
  await report(files);
}

function startWatching() {
  let timer;
  let queue = Promise.resolve();
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      queue = queue.then(build).catch(error => console.error('Ошибка сборки', error.message));
    }, 180);
  }
  watch('.', (_, name) => {
    if (name === 'index.html' || name === 'favicon.ico') schedule();
  });
  for (const dir of ['assets', 'css', 'js']) {
    watch(dir, {recursive: true}, schedule);
  }
  console.log('Автосборка включена. Для остановки нажмите Ctrl+C.');
  schedule();
}

if (watchMode) startWatching();
else await build();
