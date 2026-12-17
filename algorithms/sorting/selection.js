"use strict";

Algo.add({
  id: "selection",
  name: "Selection Sort",
  title: "Сонгон эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Үлдсэн тоонуудаас хамгийн багыг нь олж, хэсгийн эхэнд тавина.",
  problem: "Тоонуудыг багаас их рүү байрлуулахдаа солилтын тоог яаж цөөн байлгах вэ?",
  idea: "Үлдсэн хэсгийг нэг бүтэн шалгаад хамгийн бага тооны индексийг тогтооно. Уг тоог хэсгийн эхэнд авчрахад нэг л солилт хангалттай.",

  complexity: {
    best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    why: "Оролтын дарааллаас үл хамааран n(n−1)/2 харьцуулалт хийнэ."
  },
  view: "bars",
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "for i = 0 .. n-2",
    "  min = i",
    "  for j = i+1 .. n-1",
    "    if A[j] < A[min]: min = j",
    "  swap(A[i], A[min])"
  ],

  run({values: a, step, swap, sorted, indices}) {
    for (let i = 0; i < a.length - 1; i++) {
      const done = indices(0, i);
      step(1, `${i} дугаар байранд орох утгыг олъё.`, {active: [i], done, vars: {i}});
      let min = i;
      step(2, `Эхлээд ${a[min]} тоог хамгийн бага гэж үзнэ.`, {active: [min], done, vars: {i, min}});
      for (let j = i + 1; j < a.length; j++) {
        const state = {active: [j, min], done, vars: {i, j, min}};
        step(3, 'Үлдсэн хэсгийн дараагийн тоог шалгана.', state);
        const smaller = a[j] < a[min];
        step(4, smaller ? `${a[j]} < ${a[min]} тул шинэ хамгийн бага утга нь ${a[j]}.`
                        : `${a[j]} ≥ ${a[min]} тул хамгийн бага утга ${a[min]} хэвээр байна.`,
          {...state, compare: true});
        if (smaller) {
          min = j;
          step(4, `Хамгийн бага утгын индексийг ${min} болгов.`, {active: [min], done, vars: {i, j, min}});
        }
      }
      const fixed = {done: indices(0, i + 1), vars: {i, min}};
      if (i !== min) swap(5, i, min, fixed);
      else step(5, `${a[i]} зөв байрандаа байна.`, fixed);
    }
    sorted();
  }
});
