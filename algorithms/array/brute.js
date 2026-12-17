"use strict";

Algo.add({
  id: "brute",
  name: "Brute Force",
  title: "Бүх боломжийг шалгах",
  category: "Массив",
  summary: "Хоёр өөр байрлалын нийлбэр өгсөн тоотой тэнцэх хүртэл хос бүрийг шалгана.",
  problem: "Өгсөн нийлбэрийг үүсгэх хоёр өөр индексийг эрэмбэлээгүй массиваас яаж олох вэ?",
  idea: "Эхний тоог сонгоод баруун талын тоо бүртэй хослуулна. Дараагийн тооноос дахин эхэлнэ. Ингэснээр ижил хосыг хоёр удаа шалгахгүй.",
  related: ["two", "hashpair", "linear"],

  complexity: {
    best: "O(1)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    why: "Нийт боломжит хос n(n−1)/2. Эхний хос таарвал шууд зогсоно."
  },
  targetLabel: "Хайх нийлбэр",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [4, 6, 1, 2, 3, 8], target: 10},
    average: {values: [2, 4, 9, 6, 8, 1], target: 10},
    worst: {values: [1, 2, 3, 4, 5, 6], target: 20}
  },

  code: [
    "for i = 0 .. n-2",
    "  for j = i+1 .. n-1",
    "    if A[i]+A[j] == target",
    "      return i,j",
    "return not found"
  ],

  run({values: a, target, step}) {
    for (let i = 0; i < a.length - 1; i++) {
      step(1, `Эхний тоогоор ${a[i]}-ыг авъя.`, {active: [i], vars: {i}});
      for (let j = i + 1; j < a.length; j++) {
        const active = [i, j];
        step(2, `Хосын хоёр дахь тоо нь ${a[j]}.`, {active, vars: {i, j}});
        const sum = a[i] + a[j];
        const vars = {i, j, sum};
        step(3, `${a[i]} + ${a[j]} = ${sum}. ${sum === target ? 'Хайсан нийлбэр мөн.' : 'Дараагийн хосыг шалгана.'}`,
          {active, vars, compare: true});
        if (sum === target) {
          step(4, `${i} ба ${j} индексийн хос олдлоо.`, {done: active, vars});
          return;
        }
      }
    }
    step(5, 'Өгсөн нийлбэртэй хос байхгүй.');
  }
});
