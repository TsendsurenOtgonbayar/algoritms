"use strict";

Algo.add({
  id: "hashtable",
  name: "Hash Table",
  title: "Хэш хүснэгт",
  category: "Өгөгдлийн бүтэц",
  summary: "Түлхүүрийг 5-д хуваасан үлдэгдэл аль нүдэнд хадгалахыг заана. Давхцвал нэг нүдэнд жагсаана.",
  problem: "Хоёр өөр түлхүүр ижил нүдэнд хуваарилагдвал аль алиныг хэрхэн хадгалж, буцааж олох вэ?",
  idea: "Түлхүүрийг 5-д хуваасан үлдэгдлээр нүдийг сонгоно. Ижил үлдэгдэлтэй түлхүүрүүдийг нэг нүдэнд жагсааж, хайхдаа зөвхөн тэр жагсаалтыг шалгана.",
  related: ["hashpair", "linked", "bst"],

  complexity: {
    best: "O(1)", average: "O(1)", worst: "O(n)", space: "O(n+k)",
    why: "k bucket, n түлхүүртэй үед ачааллын коэффициент n/k. Нэг bucket-д бүх түлхүүр орвол шугаман хайлт."
  },
  totalSpace: true,
  view: "table",
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4], target: 2},
    average: {values: [1, 6, 2, 7, 3], target: 7},
    worst: {values: [1, 6, 11, 16, 21], target: 21}
  },

  code: [
    "buckets = k empty lists",
    "for key in keys",
    "  index = key mod k",
    "  append key to buckets[index]",
    "index = target mod k",
    "for key in buckets[index]",
    "  if key == target: return found",
    "return not found"
  ],

  run({values, target, step}) {
    step(1, 'Эхлээд түлхүүр бүрийг хүснэгтэд оруулна.', {view: 'cells'});
    const k = 5;
    const buckets = Array.from({length: k}, () => []);
    const rows = () => buckets.map(bucket => bucket.join(' · ') || '∅');
    step(1, 'Түлхүүрүүдийг хадгалах таван нүд бэлдлээ.', {values: rows(), vars: {k}});
    for (const key of values) {
      step(2, `Дараагийн түлхүүр ${key}.`, {values: rows(), vars: {key}});
      const index = key % k;
      const vars = {key, index};
      step(3, `${key}-ыг ${k}-д хуваасны үлдэгдэл ${index}.`, {values: rows(), active: [index], vars});
      buckets[index].push(key);
      step(4, `${index} дугаар нүдэнд ${key} түлхүүрийг нэмлээ.`, {values: rows(), active: [index], vars});
    }
    const index = target % k;
    const state = {values: rows(), active: [index], vars: {index}};
    step(5, `Хайх түлхүүрийн үлдэгдэл ${index} тул энэ нүдийг сонгов.`, state);
    for (const key of buckets[index]) {
      const vars = {key, index};
      step(6, `Нүдэнд байгаа ${key} утгыг шалгана.`, {...state, vars});
      step(7, `${key} ба ${target} тоог харьцуулна.`, {...state, vars, compare: true});
      if (key === target) {
        step(7, `${index} дугаар нүднээс ${key} олдлоо.`, {...state, vars, done: [index]});
        return;
      }
    }
    step(8, 'Түлхүүр олдсонгүй.', state);
  }
});
