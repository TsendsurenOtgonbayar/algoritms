"use strict";

Algo.add({
  id: "queue",
  name: "Queue",
  title: "Дараалал",
  category: "Өгөгдлийн бүтэц",
  summary: "Сүүлд нь нэмээд эхнээс нь авна. Түрүүлж орсон тоо хамгийн түрүүнд гарна.",
  problem: "Хэвлэгчид ирсэн ажлуудыг ирсэн дарааллаар нь яаж боловсруулах вэ?",
  idea: "Шинэ ажлыг сүүлд нэмж, дараагийн ажлыг эхнээс авна. Ингэснээр түрүүлж орсон элемент түрүүлж гардаг (FIFO).",

  complexity: {
    best: "O(1)", average: "O(1)", worst: "O(1)", space: "O(n)",
    why: "Тойрог буфер эсвэл толгой, сүүл заагчтай холбоост жагсаалтад нэмэх, хасах O(1).",
    note: "Жишээний массив дээрх shift() үйлдэл O(n) хугацаа шаардаж болно. Хүснэгтэд дарааллын үндсэн үйлдлийн өртгийг тойрог буферээр тооцов."
  },
  totalSpace: true,
  showSize: true,
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "queue = empty",
    "enqueue(x)",
    "  append at rear",
    "dequeue()",
    "  remove front",
    "  return removed"
  ],

  run({values, step}) {
    step(1, 'Эхний дөрвөн тоог дарааллаар нь оруулна.');
    const queue = [];
    function state() {
      const size = queue.length;
      const labels = size ? {0: 'Эхлэл'} : {};
      if (size > 1) labels[size - 1] = 'Сүүл';
      return {values: queue, vars: {size}, labels};
    }
    step(1, 'Хоосон дараалал үүсгэв.', state());
    for (const x of values.slice(0, 4)) {
      step(2, `${x} тоог дарааллын сүүлд нэмнэ.`, state());
      queue.push(x);
      step(3, `${x} тоо сүүлд орлоо.`, {...state(), active: [queue.length - 1]});
    }
    step(4, 'Хамгийн түрүүнд орсон тоог авъя.', {...state(), active: [0]});
    const removed = queue.shift();
    step(5, 'Эхний элементийг авлаа.', {...state(), active: queue.length ? [0] : []});
    step(6, `Гарсан утга ${removed}.`, {...state(), vars: {size: queue.length, removed}});
  }
});
