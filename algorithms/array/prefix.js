"use strict";

Algo.add({
  id: "prefix",
  name: "Prefix Sum",
  title: "Угтвар нийлбэр",
  category: "Массив",
  summary: "Эхнээс нь хуримтлуулсан хоёр нийлбэрийн ялгавраар завсрын нийлбэрийг олно.",
  problem: "Нэг массивын олон өөр завсрын нийлбэрийг дахин дахин нэмж бодохгүйгээр яаж олох вэ?",
  idea: "P[i] нь эхний i тооны нийлбэр. Индекс нь l-ээс r хүртэлх тоонуудын нийлбэрийг P[r+1] − P[l] гэж олно. Энд 1–3 дугаар индексийг жишээ болгосон.",
  related: ["window", "kadane", "brute"],

  complexity: {
    best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(n)",
    why: "Нэг удаагийн бэлтгэл O(n). Дараагийн дурын интервалын нийлбэр O(1)."
  },
  writeLabel: "Бичилт",
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "P[0] = 0",
    "for i = 0 .. n-1",
    "  P[i+1] = P[i] + A[i]",
    "answer = P[r+1] - P[l]"
  ],

  run({values: a, step}) {
    const l = 1, r = 3;
    step(1, 'Эхлэх дараалал. Элементүүдийн индекс тэгээс эхэлнэ.', {vars: {l, r}});
    const p = [0];
    step(1, 'Нэг ч тоо нэмээгүй үед нийлбэр 0 байна.', {values: p, vars: {'P[0]': 0}});
    const aux = `A = [ ${a.join('  ')} ]`;
    for (let i = 0; i < a.length; i++) {
      step(2, `A[${i}] = ${a[i]} утгыг өмнөх нийлбэр дээр нэмнэ.`,
        {active: [i], aux: `P = [ ${p.join('  ')} ]`, vars: {i, 'A[i]': a[i]}});
      p.push(p[i] + a[i]);
      step(3, `P[${i + 1}] = ${p[i]} + ${a[i]} = ${p[i + 1]}.`,
        {values: p, active: [i + 1], write: 1, aux, vars: {i, 'P[i+1]': p[i + 1]}});
    }
    const answer = p[r + 1] - p[l];
    step(4, `${l}–${r} дугаар индекс дэх тоонуудын нийлбэр нь ${p[r + 1]} − ${p[l]} = ${answer}.`,
      {values: p, active: [l, r + 1], aux, vars: {l, r, answer}});
  }
});
