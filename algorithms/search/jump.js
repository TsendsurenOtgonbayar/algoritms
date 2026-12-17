"use strict";

Algo.add({
  id: "jump",
  name: "Jump Search",
  title: "Үсрэлттэй хайлт",
  category: "Хайлт",
  summary: "Эрэмбэлсэн дараалал дээгүүр ижил зайгаар үсэрч, хэрэгтэй хэсгээ л нэг бүрчлэн шалгана.",
  problem: "Эрэмбэлсэн жагсаалтаас хайсан утга аль хэсэгт байгааг яаж хурдан тогтоох вэ?",
  idea: "Ойролцоогоор √n урттай хэсэг бүрийн сүүлийн тоог шалгана. Хайсан утгатай тэнцүү эсвэл түүнээс их тоо анх таарсан хэсэг дотор нэг нэгээр хайна.",

  complexity: {
    best: "O(1)", average: "O(√n)", worst: "O(√n)", space: "O(1)",
    why: "m алхамтай бол n/m + m. m≈√n сонгоход O(√n)."
  },
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4, 5, 6, 7], target: 1},
    average: {values: [1, 2, 3, 4, 5, 6, 7], target: 5},
    worst: {values: [1, 2, 3, 4, 5, 6, 7], target: 9}
  },
  random: Algo.sortedSample,

  code: [
    "step=floor(sqrt(n)); start=0",
    "while A[min(start+step,n)-1] < target",
    "  start += step",
    "  if start >= n: return not found",
    "for i in current block",
    "  if A[i] == target: return i",
    "return not found"
  ],

  run({values: a, target, step}) {
    const jump = Math.floor(Math.sqrt(a.length));
    let start = 0;
    step(1, `Нэг удаад ${jump} байр урагшилна.`, {active: [0], vars: {step: jump, start}});
    while (start < a.length) {
      const end = Math.min(start + jump, a.length) - 1;
      const enough = a[end] >= target;
      step(2, enough ? 'Энэ хэсэгт хайсан утга байж болно.' : 'Энэ хэсгийн бүх тоо хайсан утгаас бага.', {
        active: [end], compare: true, from: start, to: enough ? end : a.length - 1, vars: {start, end}
      });
      if (enough) break;
      start += jump;
      step(3, 'Дараагийн хэсэг рүү шилжинэ.',
        {active: start < a.length ? [start] : [], from: start, vars: {start}});
      if (start >= a.length) {
        step(4, 'Сүүлийн хэсгийг шалгалаа. Утга олдсонгүй.', {from: start});
        return;
      }
    }
    const end = Math.min(start + jump, a.length) - 1;
    for (let i = start; i <= end; i++) {
      const state = {active: [i], from: i, to: end, vars: {i, 'A[i]': a[i]}};
      step(5, 'Хэсэг дотроо нэг нэгээр шалгана.', state);
      step(6, `${a[i]} ба ${target} утгыг харьцуулна.`, {...state, compare: true});
      if (a[i] === target) {
        step(6, `Хайсан тоо ${i} дугаар индекст байна.`, {...state, done: [i]});
        return;
      }
    }
    step(7, 'Энэ хэсэгт хайсан тоо алга.', {from: a.length});
  }
});
