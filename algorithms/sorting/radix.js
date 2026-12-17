"use strict";

Algo.add({
  id: "radix",
  name: "Radix Sort",
  title: "Орноор эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Нэгжийн орноос эхлэн тоонуудыг цифрээр нь бүлэглэж, дарааллаар нь нэгтгэнэ.",
  problem: "Олон оронтой сөрөг биш бүхэл тоонуудыг нэг удаад ганц орноор нь ялгаж эрэмбэлж болох уу?",
  idea: "Эхлээд нэгжийн цифрээр нь 0–9 гэсэн бүлэгт хуваана. Бүлэг доторх өмнөх дарааллыг хадгалж, бүлгүүдийг дарааллаар нь нэгтгэнэ. Аравт, зуутын орон бүрд давтана.",

  complexity: {
    best: "O(d(n+b))", average: "O(d(n+b))", worst: "O(d(n+b))", space: "O(n+b)",
    why: "d нь цифрийн тоо, b нь суурь (10). Орон бүрт n утгыг b бүлэгт хуваана."
  },
  view: "bars",
  writeLabel: "Бичилт",
  examples: {
    best: [2, 4, 1, 3, 6, 5],
    average: [32, 17, 25, 9, 41, 13],
    worst: [601, 520, 413, 302, 205, 117]
  },

  code: [
    "for exp = 1,10,100,...",
    "  buckets = 10 empty lists",
    "  for x in A",
    "    digit = floor(x/exp) mod 10",
    "    append x to buckets[digit]",
    "  A = concatenate buckets"
  ],

  run({values: a, step, sorted}) {
    const max = Math.max(...a);
    for (let exp = 1; exp <= max; exp *= 10) {
      step(1, `Одоо ${exp}-ын орны цифрийг шалгана.`, {vars: {exp}});
      const buckets = Array.from({length: 10}, () => []);
      step(2, 'Арван хоосон бүлэг бэлдэв.', {vars: {exp}});
      a.forEach((x, i) => {
        step(3, `${x} тоог уншина.`, {active: [i], vars: {exp, x}});
        const digit = Math.floor(x / exp) % 10;
        const state = {active: [i], vars: {exp, x, digit}};
        step(4, `Сонгосон цифр нь ${digit}.`, state);
        buckets[digit].push(x);
        step(5, `${digit} дугаар бүлэгт ${buckets[digit].join(', ')} байна.`, state);
      });
      a.splice(0, a.length, ...buckets.flat());
      step(6, 'Бүлгүүдийг дарааллаар нь нэгтгэв.', {write: a.length, vars: {exp}});
    }
    sorted();
  }
});
