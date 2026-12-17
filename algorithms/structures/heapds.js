"use strict";

Algo.add({
  id: "heapds",
  name: "Binary Heap",
  title: "Хоёртын овоолго",
  category: "Өгөгдлийн бүтэц",
  summary: "Шинэ тоог модны төгсгөлд нэмнэ. Эцгээсээ их байвал байрыг нь сольж дээшлүүлнэ.",
  problem: "Хамгийн их утгаа оройдоо хадгалдаг овоолгод шинэ тоог яаж нэмэх вэ?",
  idea: "Шинэ тоог хамгийн сүүлийн сул байрлалд нэмнэ. Эцгээсээ их байвал байрыг нь сольж, оройд хүрэх эсвэл эцэг нь бага биш болох хүртэл давтана.",
  related: ["heap", "bst", "queue"],

  complexity: {
    best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(n)",
    why: "Нэмэх үйлдлийн үед модны өндрийн хэмжээгээр дээшилнэ. Үндсийг харах O(1)."
  },
  totalSpace: true,
  view: "tree",
  writeLabel: "Солилт",
  targetVar: "x",
  targetLabel: "Нэмэх тоо",
  resultLabel: "Байрандаа орсон",
  examples: {
    best: {values: [9, 7, 8, 2, 3, 4], target: 1},
    average: {values: [9, 7, 8, 2, 3, 4], target: 8},
    worst: {values: [9, 7, 8, 2, 3, 4], target: 12}
  },
  random() {
    return {values: [12, 8, 11, 4, 6, 5], target: 13 + Math.floor(Math.random() * 5)};
  },

  code: [
    "append x",
    "i = last index",
    "while i > 0",
    "  p = floor((i-1)/2)",
    "  if A[p] >= A[i]: break",
    "  swap A[p], A[i]",
    "  i = p"
  ],

  run({values: a, target: x, step, swap, indices}) {
    step(1, 'Овоолгын доод түвшинд шинэ тоо нэмнэ.');
    a.push(x);
    step(1, `${x} тоог хамгийн сүүлд нэмлээ.`, {active: [a.length - 1]});
    let i = a.length - 1;
    step(2, `Сүүлийн индекс ${i}.`, {active: [i], vars: {i}});
    while (i > 0) {
      step(3, 'Оройд хараахан хүрээгүй байна.', {active: [i], vars: {i}});
      const p = Math.floor((i - 1) / 2);
      const state = {active: [p, i], vars: {i, p}};
      step(4, `Эцгийн утга ${a[p]}.`, state);
      step(5, a[p] >= a[i] ? 'Эцгийн утга бага биш тул зогсоно.' : 'Хүүхдийн утга их тул байрыг солино.',
        {...state, compare: true});
      if (a[p] >= a[i]) break;
      swap(6, p, i, {vars: {i, p}});
      i = p;
      step(7, 'Нэг түвшин дээш шилжив.', {active: [i], vars: {i}});
    }
    step(null, 'Шинэ тоо байрандаа орлоо. Хамгийн их тоо оройд байна.',
      {done: indices(0, a.length), vars: {i}});
  }
});
