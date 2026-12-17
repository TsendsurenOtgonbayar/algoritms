"use strict";

Algo.add({
  id: "linear",
  name: "Linear Search",
  title: "Шугаман хайлт",
  category: "Хайлт",
  summary: "Эхнээс нь нэг нэгээр шалгаж, хайсан тоо анх таарсан байрлалыг олно.",
  problem: "Эрэмбэлээгүй жагсаалтаас хайсан утга анх таарсан индексийг яаж олох вэ?",
  idea: "Эхний утгаас эхлэн нэг нэгээр шалгана. Эхний таарсан индексийг шууд буцаана. Жагсаалтын төгсгөлд хүрсэн бол утга байхгүй.",

  complexity: {
    best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)",
    why: "Эхний байрлалд нэг харьцуулалт, олдохгүй бол n. Байрлал жигд тархсан гэж үзвэл (n+1)/2."
  },
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4, 5, 6, 7], target: 1},
    average: {values: [1, 2, 3, 4, 5, 6, 7], target: 5},
    worst: {values: [1, 2, 3, 4, 5, 6, 7], target: 9}
  },

  code: [
    "for i = 0 .. n-1",
    "  if A[i] == target",
    "    return i",
    "return not found"
  ],

  run({values: a, target, step}) {
    for (let i = 0; i < a.length; i++) {
      const state = {active: [i], from: i, vars: {i, 'A[i]': a[i]}};
      step(1, `${i} дугаар индекс дэх тоог шалгана.`, state);
      step(2, a[i] === target ? 'Хайсан тоо таарлаа.' : `${a[i]} ≠ ${target} тул хайлтаа үргэлжлүүлнэ.`,
        {...state, compare: true});
      if (a[i] === target) {
        step(3, `Хайсан тоо ${i} дугаар индекст байна.`, {...state, done: [i]});
        return;
      }
    }
    step(4, 'Бүх тоог шалгалаа. Утга олдсонгүй.', {from: a.length});
  }
});
