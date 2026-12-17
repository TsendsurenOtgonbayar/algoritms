"use strict";

Algo.add({
  id: "merge",
  name: "Merge Sort",
  title: "Нийлүүлэн эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Дарааллыг жижиг хэсгүүдэд хувааж, бага утгаас нь эхлэн буцааж нийлүүлнэ.",
  problem: "Хоёр эрэмбэлсэн жагсаалтыг нэг эрэмбэлсэн жагсаалт болгох аргыг бүхэл массивд яаж ашиглах вэ?",
  idea: "Нэг элемент үлдтэл дарааллыг хоёр хуваана. Буцааж нийлүүлэхдээ хоёр хэсгийн эхний утгуудыг харьцуулж багыг нь авна. Нэг хэсэг дуусвал нөгөөгийн үлдэгдлийг залгана.",

  complexity: {
    best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)",
    why: "T(n)=2T(n/2)+O(n). log₂ n түвшин бүрт нийт n элемент боловсруулна."
  },
  view: "bars",
  writeLabel: "Бичилт",
  examples: {
    best: [1, 2, 3, 4, 5, 6, 7, 8],
    average: [5, 2, 6, 1, 3, 8, 4, 7],
    worst: [1, 5, 3, 7, 2, 6, 4, 8]
  },

  code: [
    "mergeSort(l,r)",
    "  if l >= r: return",
    "  m = floor((l+r)/2)",
    "  mergeSort(l,m)",
    "  mergeSort(m+1,r)",
    "  L,R = copies of halves",
    "  repeatedly take smaller head",
    "  copy remaining elements"
  ],

  run({values: a, step, sorted}) {
    function mergeSort(l, r) {
      const part = {active: [l, r], vars: {l, r}};
      step(1, `${l}–${r} индексийн хэсгийг сонгов.`, part);
      if (l >= r) {
        step(2, 'Нэг элемент өөрөө эрэмбэлэгдсэн.', part);
        return;
      }
      const m = Math.floor((l + r) / 2);
      const vars = {l, m, r};
      step(3, 'Хэсгийг хоёр хуваана.', {active: [m], vars});
      step(4, 'Зүүн хэсгийг эрэмбэлнэ.', {active: [l, m], vars});
      mergeSort(l, m);
      step(5, 'Баруун хэсгийг эрэмбэлнэ.', {active: [m + 1, r], vars});
      mergeSort(m + 1, r);

      const L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1);
      const aux = `L = [${L.join(', ')}]   R = [${R.join(', ')}]`;
      step(6, 'Хоёр эрэмбэлсэн хэсгийг хуулж авна.', {...part, aux, vars});
      let i = 0, j = 0, k = l;
      while (i < L.length && j < R.length) {
        const x = L[i], y = R[j];
        a[k] = x <= y ? L[i++] : R[j++];
        step(7, `${x} ба ${y} тооноос ${a[k]}-ыг сонгон бичлээ.`,
          {active: [k], compare: true, write: 1, aux, vars: {i, j, k}});
        k++;
      }
      while (i < L.length || j < R.length) {
        a[k] = i < L.length ? L[i++] : R[j++];
        step(8, `Үлдсэн ${a[k]} тоог бичлээ.`, {active: [k], write: 1, aux, vars: {i, j, k}});
        k++;
      }
    }
    mergeSort(0, a.length - 1);
    sorted();
  }
});
