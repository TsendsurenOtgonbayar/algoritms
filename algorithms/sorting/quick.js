"use strict";

Algo.add({
  id: "quick",
  name: "Quick Sort",
  title: "Хурдан эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Тулгуур тооноос бага буюу тэнцүү утгыг зүүн талд, ихийг баруун талд гаргана.",
  problem: "Нэг тоог эцсийн байранд нь тавиад зүүн, баруун хэсгийг тусад нь эрэмбэлж болох уу?",
  idea: "Энд сүүлийн тоог тулгуур болгов. Түүнээс бага буюу тэнцүү тоонуудыг зүүн талд цуглуулж, араас нь тулгуураа тавина. Хоёр талд үлдсэн хэсэг бүрд ижил үйлдлийг давтана.",

  complexity: {
    best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n) дундаж",
    why: "Тэнцүү хуваалт log n түвшинтэй. Тулгуур үргэлж туйлын утга бол n−1 хэмжээтэй хэсэг үлдэж O(n²) болно. Муу тохиолдолд рекурсийн санах ой O(n)."
  },
  view: "bars",
  examples: {
    best: [1, 3, 2, 6, 5, 7, 4],
    average: [5, 3, 6, 4, 2, 1, 7],
    worst: [1, 2, 3, 4, 5, 6, 7]
  },

  code: [
    "quick(l,r)",
    "  if l >= r: return",
    "  pivot = A[r]; i = l",
    "  for j = l .. r-1",
    "    if A[j] <= pivot",
    "      swap(A[i], A[j]); i++",
    "  swap(A[i], A[r])",
    "  quick(l,i-1); quick(i+1,r)"
  ],

  run({values: a, step, swap, sorted}) {
    const done = [];
    function quick(l, r) {
      const active = l <= r ? [l, r] : [];
      step(1, l <= r ? `${l}–${r} индексийн хэсгийг сонгов.` : 'Энэ хэсэг хоосон байна.',
        {active, done, vars: {l, r}});
      if (l >= r) {
        if (l === r) done.push(l);
        step(2, 'Энэ хэсгийг дахин хуваах шаардлагагүй.', {active, done, vars: {l, r}});
        return;
      }
      const pivot = a[r];
      let i = l;
      step(3, `Тулгуур утга нь ${pivot}.`, {active: [r], done, vars: {l, r, pivot, i}});
      for (let j = l; j < r; j++) {
        const vars = {i, j, pivot};
        step(4, `${a[j]} тоог тулгууртай харьцуулна.`, {active: [j, r], done, vars});
        step(5, a[j] <= pivot ? `${a[j]} ≤ ${pivot} тул зүүн хэсэгт оруулна.`
                              : `${a[j]} > ${pivot} тул баруун хэсэгт үлдээнэ.`,
          {active: [j, r], compare: true, done, vars});
        if (a[j] <= pivot) {
          swap(6, i, j, {done, vars});
          i++;
        }
      }
      swap(7, i, r, {done, vars: {i, r, pivot}});
      done.push(i);
      step(8, 'Тулгуур зөв байрандаа орлоо. Хоёр талыг тусад нь эрэмбэлнэ.', {done, vars: {l, i, r}});
      quick(l, i - 1);
      quick(i + 1, r);
    }
    quick(0, a.length - 1);
    sorted();
  }
});
