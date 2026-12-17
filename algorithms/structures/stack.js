"use strict";

Algo.add({
  id: "stack",
  name: "Stack",
  title: "Стек",
  category: "Өгөгдлийн бүтэц",
  summary: "Дээрээс нь нэмээд дээрээс нь авна. Сүүлд орсон тоо хамгийн түрүүнд гарна.",
  problem: "Засварлагчийн буцаах үйлдэл хамгийн сүүлд хийсэн өөрчлөлтийг яаж түрүүлж авах вэ?",
  idea: "Өөрчлөлт бүрийг стекийн оройд нэмнэ. Буцаахдаа оройгоос нэгийг авна. Ингэснээр сүүлд орсон элемент түрүүлж гардаг (LIFO).",

  complexity: {
    best: "O(1)", average: "O(1)", worst: "O(1)*", space: "O(n)",
    why: "Холбоост хэрэгжүүлэлтэд push/pop O(1). Динамик массивын өсгөлтөд push заримдаа O(n), амортизчилсан O(1)."
  },
  totalSpace: true,
  view: "stack",
  showSize: true,
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "stack = empty",
    "push(x)",
    "  append x at top",
    "pop()",
    "  remove top",
    "  return removed"
  ],

  run({values, step}) {
    step(1, 'Эхний дөрвөн тоог дарааллаар нь стек рүү хийнэ.', {view: 'cells'});
    const stack = [];
    const state = () => ({values: stack, vars: {size: stack.length}});
    step(1, 'Хоосон стек үүсгэв.', state());
    for (const x of values.slice(0, 4)) {
      step(2, `${x} тоог оройд нэмнэ.`, state());
      stack.push(x);
      step(3, `${x} оройд орлоо.`, {...state(), active: [stack.length - 1]});
    }
    step(4, 'Сүүлд орсон утгыг авъя.', {...state(), active: [stack.length - 1]});
    const removed = stack.pop();
    step(5, 'Оройн элементийг авлаа.', state());
    step(6, `Гарсан утга ${removed}.`, {...state(), vars: {size: stack.length, removed}});
  }
});
