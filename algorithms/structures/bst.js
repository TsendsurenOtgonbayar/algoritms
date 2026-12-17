"use strict";

Algo.add({
  id: "bst",
  name: "Binary Search Tree",
  title: "Хоёртын хайлтын мод",
  category: "Өгөгдлийн бүтэц",
  summary: "Одоогийн зангилааны утгаас бага тоог зүүн мөчрөөс, их тоог баруун мөчрөөс хайна.",
  problem: "Модноос өгсөн тоог хайхдаа алхам бүрд аль мөчрийг алгасаж болох вэ?",
  idea: "Зүүн дэд модны утгууд тухайн зангилаанаас бага, баруун талын утгууд их буюу тэнцүү. Хайсан тоог зангилаатай харьцуулж нэг мөчрийг сонгоно.",
  related: ["binary", "heapds", "linked"],

  complexity: {
    best: "O(1)", average: "O(log n)*", worst: "O(n)", space: "O(n)",
    why: "*Дундаж нь санамсаргүй оруулалтын нөхцөлд. Тэнцвэргүй мод жагсаалт шиг урт болно."
  },
  totalSpace: true,
  view: "tree",
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [4, 2, 6, 1, 3, 5, 7], target: 4},
    average: {values: [4, 2, 6, 1, 3, 5, 7], target: 5},
    worst: {values: [1, 2, 3, 4, 5, 6, 7], target: 7}
  },

  code: [
    "node = root",
    "while node != null",
    "  if node.key == target: return node",
    "  if target < node.key: node=left",
    "  else: node=right",
    "return not found"
  ],

  run({values, target, step}) {
    // Модыг жишээний дарааллаар байгуулна. Тоглуулагч зөвхөн хайлтыг тоолно.
    const nodes = [];
    for (const x of values) {
      let index = 0;
      while (nodes[index]) {
        const side = x < nodes[index].x ? 'left' : 'right';
        if (nodes[index][side] === -1) {
          nodes[index][side] = nodes.length;
          break;
        }
        index = nodes[index][side];
      }
      nodes.push({x, left: -1, right: -1});
    }

    let i = 0;
    const state = () => i < 0 ? {nodes, vars: {node: 'null'}}
      : {nodes, active: [i], vars: {key: nodes[i].x}};
    step(1, 'Хайлтыг модны оройгоос эхэлье.', state());
    while (i >= 0) {
      const key = nodes[i].x;
      step(2, `Зангилааны утга ${key}.`, state());
      const message = key === target ? 'Хайсан утга таарлаа.'
        : target < key ? `${target} < ${key} тул зүүн мөчрийг сонгоно.`
                       : `${target} > ${key} тул баруун мөчрийг сонгоно.`;
      step(3, message, {...state(), compare: true});
      if (key === target) {
        step(3, 'Хайсан зангилаа олдлоо.', {...state(), done: [i]});
        return;
      }
      if (target < key) {
        i = nodes[i].left;
        step(4, 'Зүүн хүүхэд рүү шилжинэ.', state());
      } else {
        i = nodes[i].right;
        step(5, 'Баруун хүүхэд рүү шилжинэ.', state());
      }
    }
    step(6, 'Модонд хайсан утга алга.', state());
  }
});
