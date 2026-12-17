"use strict";

Algo.add({
  id: "hashpair",
  name: "Hash Map — Two Sum",
  title: "Хэш хүснэгтээр хос олох",
  category: "Массив",
  summary: "Хосын дутуу тоо өмнө нь таарсан эсэхийг хэш хүснэгтээс шалгана.",
  problem: "Эрэмбэлээгүй массивд нийлбэр нь өгсөн тоо болох хосыг нэг явалтаар яаж олох вэ?",
  idea: "Уншсан тоо x бүрийн хувьд target − x өмнө таарсан эсэхийг хүснэгтээс хайна. Хайсны дараа x-ийг хадгалах тул нэг индексийг хоёр удаа ашиглахгүй.",
  related: ["brute", "two", "hashtable"],

  complexity: {
    best: "O(1)", average: "O(n)", worst: "O(n²)*", space: "O(n)",
    why: "Хэшийн хайлт дунджаар O(1). *Муу хэш, мөргөлдөөнтэй ердийн chaining хэрэгжүүлэлтэд нэг хайлт O(n) болж болно. JS Map-ийн тодорхой хэрэгжүүлэлтээс хамаарна.",
    note: "Муу жишээнд бүх элементийг шалгана. Хэшийн мөргөлдөөнийг тусад нь загварчлаагүй."
  },
  writeLabel: "Хадгалсан утга",
  targetLabel: "Хайх нийлбэр",
  resultLabel: "Олдсон",
  compareLabel: "Хүснэгтээс хайсан",
  examples: {
    best: {values: [4, 6, 1, 2, 3, 8], target: 10},
    average: {values: [2, 4, 9, 6, 8, 1], target: 10},
    worst: {values: [1, 2, 3, 4, 5, 6], target: 20}
  },

  code: [
    "seen = empty map",
    "for i = 0 .. n-1",
    "  want = target - A[i]",
    "  if want in seen: return seen[want],i",
    "  seen[A[i]]=i",
    "return not found"
  ],

  run({values: a, target, step}) {
    const seen = new Map();
    const entries = () => `seen = [ ${Array.from(seen.keys()).join('  ')} ]`;
    step(1, 'Өмнө таарсан тоонуудын хүснэгт хоосон байна.');
    for (let i = 0; i < a.length; i++) {
      const active = [i];
      const aux = entries();
      step(2, `${a[i]} тоог уншлаа.`, {active, aux, vars: {i}});
      const want = target - a[i];
      const vars = {i, want};
      step(3, `${target} − ${a[i]} = ${want}.`, {active, aux, vars});
      step(4, `${want} тоо хүснэгтэд байгаа эсэхийг шалгана.`, {active, aux, vars, compare: true});
      if (seen.has(want)) {
        const j = seen.get(want);
        step(4, `${a[j]} + ${a[i]} = ${target}. Хос олдлоо.`, {done: [j, i], aux, vars: {j, i, want}});
        return;
      }
      seen.set(a[i], i);
      step(5, `${a[i]} тооны индексийг хадгаллаа.`, {active, aux: entries(), vars, write: 1});
    }
    step(6, 'Өгсөн нийлбэртэй хос байхгүй.', {aux: entries()});
  }
});
