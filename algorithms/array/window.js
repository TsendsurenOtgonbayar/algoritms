"use strict";

Algo.add({
  id: "window",
  name: "Sliding Window",
  title: "Гулсах цонх",
  category: "Массив",
  summary: "Зэрэгцээ гурван тооны хамгийн их нийлбэрийг олохдоо гарсан тоог хасаж, орсныг нэмнэ.",
  problem: "Дараалсан гурван өдрийн борлуулалтын нийлбэр хамгийн их байх үеийг олъё.",
  idea: "Эхний гурван өдрийн нийлбэрийг бодно. Цонхыг нэг өдрөөр шилжүүлэхдээ гарсан өдрийн дүнг хасаад шинээр орсон өдрийн дүнг нэмнэ. Өмнөх дээд дүнтэй харьцуулна.",
  related: ["prefix", "kadane", "two"],

  complexity: {
    best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1)",
    why: "Эхний k элементийг нийлүүлээд n−k удаа тогтмол өртгөөр шинэчилнэ."
  },
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "sum = sum(A[0:k]); best = sum",
    "for i = k .. n-1",
    "  sum = sum - A[i-k] + A[i]",
    "  best = max(best,sum)",
    "return best"
  ],

  run({values: a, step, indices}) {
    const k = 3;
    step(1, 'Эхлэх дараалал. Элементүүдийн индекс тэгээс эхэлнэ.', {vars: {k}});
    let sum = a.slice(0, k).reduce((x, y) => x + y, 0);
    let best = sum;
    step(1, `Эхний цонхны нийлбэр ${sum}.`, {active: indices(0, k), vars: {sum, best}});
    for (let i = k; i < a.length; i++) {
      step(2, `${a[i - k]} гарч, ${a[i]} шинээр орно.`, {active: [i - k, i], vars: {i, sum, best}});
      const active = indices(i - k + 1, i + 1);
      const previous = sum;
      sum = sum - a[i - k] + a[i];
      step(3, `${previous} − ${a[i - k]} + ${a[i]} = ${sum}.`, {active, vars: {i, sum, best}});
      best = Math.max(best, sum);
      step(4, `Одоогийн хамгийн их нийлбэр ${best}.`, {active, compare: true, vars: {i, sum, best}});
    }
    step(5, `Дараалсан гурван тооны хамгийн их нийлбэр ${best} байна.`, {vars: {best}});
  }
});
