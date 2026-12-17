"use strict";

Algo.add({
  id: "heap",
  name: "Heap Sort",
  title: "Овоолгон эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Овоолгын орой дахь хамгийн их тоог дарааллын төгсгөлд тавиад үлдсэн хэсгийг засна.",
  problem: "Хамгийн их тоог олон удаа сонгоход үлдсэн бүх тоог дахин дахин шалгах хэрэгтэй юу?",
  idea: "Массивыг хамгийн их утга нь оройд байдаг овоолго болгоно. Оройг сүүлийн тоотой сольж, овоолгын хэмжээг нэгээр багасгана. Шинэ оройг зөв байранд нь хүртэл доошлуулна.",
  related: ["heapds", "quick", "merge"],

  complexity: {
    best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(1)",
    why: "Овоолго байгуулахад O(n), түүнээс хамгийн их утгыг n удаа авахад нийт O(n log n) хугацаа зарцуулна."
  },
  view: "bars",
  labels: ["Өсөх", "Холимог", "Буурах"],

  code: [
    "build max-heap",
    "siftDown(root,end)",
    "  select larger child",
    "  if parent >= child: stop",
    "  swap(parent,child); repeat",
    "for end = n-1 .. 1",
    "  swap(0,end)",
    "  siftDown(0,end-1)"
  ],

  run({values: a, step, swap, sorted, indices}) {
    let done = [];
    function siftDown(root, end) {
      step(2, 'Овоолгын шинжийг сэргээнэ.', {active: [root], done, vars: {root, end}});
      while (2 * root + 1 <= end) {
        let child = 2 * root + 1;
        if (child + 1 <= end) {
          step(3, 'Хоёр хүүхдийн утгыг харьцуулна.',
            {active: [child, child + 1], compare: true, done, vars: {root, end}});
          if (a[child] < a[child + 1]) child++;
        }
        const vars = {root, child, end};
        step(3, `Хүүхдүүдээс ${a[child]} утгыг сонгов.`, {active: [child], done, vars});
        step(4, a[root] >= a[child] ? 'Эцэг нь бага биш тул зогсоно.' : 'Эцгээсээ их тул байрыг нь солино.',
          {active: [root, child], compare: true, done, vars});
        if (a[root] >= a[child]) break;
        swap(5, root, child, {done, vars});
        root = child;
      }
    }
    step(1, 'Хамгийн их утга нь оройдоо байдаг овоолго байгуулна.');
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) siftDown(i, a.length - 1);
    for (let end = a.length - 1; end > 0; end--) {
      step(6, 'Оройн утгыг үлдсэн хэсгийн төгсгөлд тавина.', {active: [end], done, vars: {end}});
      done = indices(end, a.length);
      swap(7, 0, end, {done, vars: {end}});
      step(8, 'Үлдсэн овоолгын оройг шалгана.', {active: [0], done, vars: {end}});
      siftDown(0, end - 1);
    }
    sorted();
  }
});
