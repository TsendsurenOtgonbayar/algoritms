// Төслийн хавтас дотроос node tests/check.mjs гэж ажиллуулна.
// Хөтчийн ашигладаг дарааллаар файл бүрийг уншина. Нэмэлт сан шаардахгүй.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = file => readFileSync(join(root, file), 'utf8');
const html = read('index.html');
const context = vm.createContext({});
const files = new Set();

for (const [, path] of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
  const script = new vm.Script(read(path), {filename: path});
  if (path.startsWith('algorithms/') || path === 'core/engine.js') {
    assert(!files.has(path), 'Файлыг хоёр удаа холбосон байна — ' + path);
    files.add(path);
    script.runInContext(context);
  }
}

function checkFiles(dir) {
  for (const item of readdirSync(join(root, dir), {withFileTypes: true})) {
    const path = dir + '/' + item.name;
    if (item.isDirectory()) checkFiles(path);
    else if (item.name.endsWith('.js')) {
      assert(files.has(path), 'Энэ файлыг index.html дотор холбоно уу — ' + path);
    }
  }
}
checkFiles('algorithms');

const Algo = vm.runInContext('Algo', context);
const topics = Algo.list({includeDrafts: true});
const published = Algo.list();
assert(published.length, 'Цэсэнд харуулах сэдэв алга.');
let count = 0;
for (const topic of topics) {
  assert.equal(published.includes(topic), !topic.draft);
  for (const id of topic.related) {
    assert(Algo.get(id), topic.id + ' сэдвийн холбоос олдсонгүй — ' + id);
  }
  const modes = [...Algo.modes];
  if (topic.random !== false) modes.push('custom');
  for (const mode of modes) {
    const input = Algo.sample(topic, mode);
    const before = [...input.values];
    const frames = Algo.trace(topic, input);
    const label = topic.id + ' / ' + mode;
    assert.deepEqual([...input.values], before, label);
    for (const frame of frames) {
      assert(frame.line === null || topic.code[frame.line - 1], label);
      assert(frame.message.length > 0, label);
      assert(!Object.values(frame.vars).some(v => ['undefined', 'NaN'].includes(v)), label);
    }
    if (topic.category === 'Эрэмбэлэлт') {
      assert.deepEqual([...frames.at(-1).values], before.sort((x, y) => x - y), label);
    }
    count++;
  }
}
console.log('Шалгалт амжилттай. Цэсэнд ' + published.length + ', ноорог ' +
  (topics.length - published.length) + ', шалгасан жишээ ' + count + '.');
