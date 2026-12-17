"use strict";

Algo.add({
  id: "counting",
  name: "Counting Sort",
  title: "Тоолон эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Тоо бүр хэд давтагдсаныг тоолоод, тэр тоогоор нь багаас их рүү бичнэ.",
  problem: "Цөөн өөр утгатай, олон давхардсан бүхэл тоог хооронд нь харьцуулахгүйгээр яаж эрэмбэлэх вэ?",
  idea: "Утга тус бүрийн давтамжийг тоолно. Хамгийн бага утгаас эхлэн тоо бүрийг давтамжтай нь тэнцүү удаа буцааж бичнэ. Утгуудын хүрээ хэт том бол энэ арга зардалтай.",

  complexity: {
    best: "O(n+k)", average: "O(n+k)", worst: "O(n+k)", space: "O(k)",
    why: "k = max − min + 1. Нийт n тоог уншиж, k утгын давтамжийг шалгаад n тоог буцааж бичнэ."
  },
  view: "bars",
  writeLabel: "Бичилт",
  examples: {
    best: [3, 3, 3, 3, 3, 3, 3],
    average: [3, 2, 6, 2, 5, 1, 3],
    worst: [8, 1, 3, 1, 9, 2, 4]
  },

  code: [
    "count = zero array",
    "for x in A",
    "  count[x]++",
    "for x = min .. max",
    "  while count[x] > 0",
    "    write x; count[x]--"
  ],

  run({values: a, step, sorted, indices}) {
    const count = {};
    step(1, 'Тоо бүрийн давтамжийг бүртгэхэд бэлдэнэ.');
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      step(2, `${x} тоог уншина.`, {active: [i], vars: {i, x}});
      count[x] = (count[x] || 0) + 1;
      const aux = 'Давтамж   ' + Object.entries(count).map(([v, k]) => `${v} × ${k}`).join('   ');
      step(3, `${x} тооны давтамжийг нэгээр нэмлээ.`,
        {active: [i], aux, vars: {x, 'count[x]': count[x]}});
    }
    let k = 0;
    const min = Math.min(...a), max = Math.max(...a);
    for (let x = min; x <= max; x++) {
      step(4, `${x} тоо ${count[x] || 0} удаа таарсан.`, {done: indices(0, k), vars: {x}});
      while (count[x] > 0) {
        step(5, `Цааш бичих тоо ${count[x]} үлдсэн.`,
          {active: [k], done: indices(0, k), vars: {x, k, 'count[x]': count[x]}});
        a[k] = x;
        count[x]--;
        step(6, `${x} тоог ${k} дугаар индекст бичлээ.`,
          {write: 1, done: indices(0, k + 1), vars: {x, k, 'count[x]': count[x]}});
        k++;
      }
    }
    sorted();
  }
});
