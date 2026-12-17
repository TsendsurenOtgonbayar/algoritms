"use strict";

Algo.add({
  id: "linked",
  name: "Linked List",
  title: "Холбоост жагсаалт",
  category: "Өгөгдлийн бүтэц",
  summary: "Эхний зангилаанаас эхлээд холбоосыг дагаж хайсан утгаа олно.",
  problem: "Зангилаанууд санах ойд зэрэгцэж байрлаагүй үед хайсан утгадаа яаж хүрэх вэ?",
  idea: "Толгой зангилаанаас эхлэн утгыг нь шалгана. Таарахгүй бол next холбоосоор дараагийн зангилаанд очно. Холбоос хоосон бол хайлт дуусна.",
  related: ["linear", "stack", "queue"],

  complexity: {
    best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(n)",
    why: "Толгой дахь утга шууд олдоно. Дурын байрлалд очихын тулд өмнөх холбоос бүрийг дагана."
  },
  totalSpace: true,
  view: "linked",
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4, 5, 6, 7], target: 1},
    average: {values: [1, 2, 3, 4, 5, 6, 7], target: 5},
    worst: {values: [1, 2, 3, 4, 5, 6, 7], target: 9}
  },

  code: [
    "node = head",
    "while node != null",
    "  if node.value == target: return node",
    "  node = node.next",
    "return not found"
  ],

  run({values, target, step}) {
    const nodes = values.map((value, i) => ({value, i, next: null}));
    for (let i = 0; i + 1 < nodes.length; i++) nodes[i].next = nodes[i + 1];

    let node = nodes[0];
    step(1, 'Толгой зангилаанаас эхэлнэ.', {active: [0]});
    while (node) {
      const state = {active: [node.i], from: node.i, vars: {'node.value': node.value}};
      step(2, 'Одоогийн зангилааг шалгана.', state);
      step(3, `${node.value} ба ${target} тоог харьцуулна.`, {...state, compare: true});
      if (node.value === target) {
        step(3, 'Хайсан зангилаа олдлоо.', {...state, done: [node.i]});
        return;
      }
      node = node.next;
      step(4, node ? 'Дараагийн холбоосоор шилжинэ.' : 'Дараагийн холбоос хоосон байна.',
        {active: node ? [node.i] : [], from: node ? node.i : values.length});
    }
    step(5, 'Жагсаалтад хайсан утга алга.', {from: values.length});
  }
});
