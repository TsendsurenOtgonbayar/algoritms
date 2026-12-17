"use strict";

// Алгоритмууд зөвхөн Algo.add(...) ашиглана. DOM болон тоглуулагч энд хэрэггүй.
const Algo = (() => {
  const registry = new Map();
  const views = ['cells', 'bars', 'linked', 'stack', 'tree', 'table'];
  const modes = ['best', 'average', 'worst'];
  const defaultExamples = {
    best:    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    average: [4, 2, 7, 5, 9, 3, 8, 1, 6],
    worst:   [9, 8, 7, 6, 5, 4, 3, 2, 1]
  };

  const isText = value => typeof value === 'string' && value.trim().length > 0;
  const indices = (start, end) => Array.from({length: Math.max(0, end - start)}, (_, k) => start + k);

  function add(definition) {
    const a = {view: 'cells', examples: defaultExamples, related: [], ...definition};
    const fail = message => { throw new Error('[' + (a.id || '?') + '] ' + message); };
    if (!isText(a.id) || !/^[a-z0-9][a-z0-9_-]*$/.test(a.id) || a.id === 'theory') {
      fail('id хэсэгт жижиг латин үсэг, тоо, - эсвэл _ ашиглана. theory нь лавлахын нэр.');
    }
    if (registry.has(a.id)) fail('Энэ id бүртгэгдсэн байна. Өөр нэр сонгоно уу.');
    for (const field of ['name', 'title', 'category', 'summary', 'problem', 'idea']) {
      if (!isText(a[field])) fail(field + ' талбарт тайлбар бичнэ үү.');
    }
    if (!Array.isArray(a.code) || !a.code.length || !a.code.every(isText)) {
      fail('code нь псевдокодын мөрүүдийн массив байна.');
    }
    if (typeof a.run !== 'function') fail('run функцийг тодорхойлно уу.');
    if (!views.includes(a.view)) fail('Дүрслэлийн төрөл буруу байна.');
    if (!Array.isArray(a.related)) fail('related нь id-нуудын массив байна.');
    if (a.labels && (!Array.isArray(a.labels) || a.labels.length !== 3 || !a.labels.every(isText))) {
      fail('labels дотор гурван товчны нэрийг өгнө үү.');
    }
    for (const key of ['best', 'average', 'worst', 'space', 'why']) {
      if (!a.complexity || !isText(a.complexity[key])) fail('complexity.' + key + ' дутуу байна.');
    }
    for (const mode of modes) unpack(a, a.examples[mode], mode);
    registry.set(a.id, a);
  }

  // Жишээг хуулж өгснөөр run доторх эрэмбэлэлт дараагийн тоглуулалтад нөлөөлөхгүй.
  function unpack(a, example, mode) {
    const spec = Array.isArray(example) ? {values: example} : example;
    if (!spec || !Array.isArray(spec.values) || !spec.values.length) {
      throw new Error('[' + a.id + '] ' + mode + ' жишээнд хоосон бус массив өгнө үү.');
    }
    return {values: spec.values.slice(), target: spec.target};
  }

  function sample(a, mode = 'average', previous = []) {
    if (mode !== 'custom') return unpack(a, a.examples[mode], mode);
    const input = unpack(a, a.examples.average, mode);
    if (typeof a.random === 'function') return unpack(a, a.random(input), mode);
    const values = input.values;
    for (let attempt = 0; attempt < 10; attempt++) {
      for (let i = values.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [values[i], values[j]] = [values[j], values[i]];
      }
      if (values.some((v, i) => v !== previous[i])) break;
    }
    return input;
  }

  function sortedSample({values}) {
    const sorted = values.map((_, i) => (i + 1) * 3 + Math.floor(Math.random() * 3));
    return {values: sorted, target: sorted[Math.floor(Math.random() * sorted.length)]};
  }

  function trace(a, input) {
    const values = input.values.slice();
    const target = input.target;
    const frames = [];
    let comparisons = 0;
    let writes = 0;

    // line дугаар дэлгэцийнхтэй ижил, 1-ээс эхэлнэ. null бол төгсгөлийн тайлбар.
    function step(line, message, options = {}) {
      const fail = text => {
        throw new Error('[' + a.id + '] Алхам ' + (frames.length + 1) + ' · ' + text);
      };
      if (line !== null && (!Number.isInteger(line) || line < 1 || line > a.code.length)) {
        fail('Псевдокодын мөр 1–' + a.code.length + ' дотор байна. Оруулсан утга ' + line);
      }
      if (!isText(message)) fail('Алхмын тайлбар хоосон байна.');
      const {
        values: shown = values, active = [], done = [], vars = {}, labels = {},
        from = 0, to = shown.length - 1, view = a.view, compare = false,
        write = 0, kind = compare ? 'compare' : 'focus', aux = '', nodes, preview = false
      } = options;
      if (!views.includes(view)) fail('Тодорхойгүй дүрслэл ' + view);
      if (!Array.isArray(shown) || !Array.isArray(active) || !Array.isArray(done)) {
        fail('values, active, done нь массив байна.');
      }
      for (const i of [...active, ...done]) {
        if (!Number.isInteger(i) || i < 0 || i >= shown.length) fail('Массиваас хэтэрсэн индекс ' + i);
      }
      if (!Number.isInteger(write) || write < 0) fail('write нь сөрөг биш бүхэл тоо байна.');
      if (view === 'bars' && !shown.every(Number.isFinite)) fail('Баганан дүрслэлд тоон утга өгнө үү.');
      if (compare) comparisons++;
      writes += write;
      const snapshot = {...vars};
      if (target !== undefined && !Object.prototype.hasOwnProperty.call(snapshot, a.targetVar || 'target')) {
        snapshot[a.targetVar || 'target'] = target;
      }
      if (!Object.keys(snapshot).length) snapshot.n = input.values.length;
      for (const key of Object.keys(snapshot)) snapshot[key] = String(snapshot[key]);
      frames.push({
        line, message, values: shown.slice(), active: active.slice(), done: done.slice(),
        vars: snapshot, labels: {...labels}, from, to, view, kind, comparisons, writes,
        aux: String(aux), nodes: nodes && nodes.map(node => ({...node})), preview
      });
    }

    function swap(line, i, j, options = {}) {
      const x = values[i], y = values[j];
      [values[i], values[j]] = [y, x];
      const message = i === j ? x + ' өөрийн байрандаа үлдлээ.'
        : x + ' ба ' + y + ' хоёрын байрыг солилоо.';
      step(line, message, {active: [i, j], kind: 'swap', write: 1, ...options});
    }

    function sorted(line = null, vars = {n: values.length}) {
      const message = a.writeLabel
        ? 'Бүх тоог өсөх дарааллаар эрэмбэллээ.'
        : 'Эрэмбэлж дууслаа. ' + comparisons + ' удаа харьцуулж, ' + writes + ' удаа байр солилоо.';
      step(line, message, {done: indices(0, values.length), vars});
    }

    a.run({values, target, step, swap, sorted, indices});
    if (!frames.length) throw new Error('[' + a.id + '] run дотор step функцийг дор хаяж нэг удаа дуудна уу.');
    return frames;
  }

  return {
    add, sample, sortedSample, trace, modes,
    get: id => registry.get(id),
    list: ({includeDrafts = false} = {}) => Array.from(registry.values()).filter(a => includeDrafts || !a.draft)
  };
})();
