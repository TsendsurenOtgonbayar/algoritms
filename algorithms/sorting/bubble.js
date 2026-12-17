"use strict";

Algo.add({
  id: "bubble",
  name: "Bubble Sort",
  title: "Хөөсрүүлэн эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Хөрш хоёр тоог харьцуулж, зүүн талын тоо нь их бол байрыг нь солино.",
  problem: "Зөвхөн хөрш хоёр тооны байрыг сольж болдог бол бүх тоог яаж өсөх дараалалд оруулах вэ?",
  idea: "Зүүнээс баруун тийш нэг удаа явахад хамгийн их тоо баруун захад очно. Дараагийн тойрогт тэр тоог алгасна. Бүтэн тойрогт нэг ч солилт хийгээгүй бол бүх тоо зөв дараалалтай байна.",

  complexity: {
    best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    why: "Муу тохиолдолд (n−1)+(n−2)+…+1 = n(n−1)/2 харьцуулалт. Эрэмбэлэгдсэн оролтод нэг тойрог хангалттай."
  },
  view: "bars",

  code: [
    "for i = 0 to n - 2",
    "  swapped = false",
    "  for j = 0 to n - i - 2",
    "    if A[j] > A[j + 1]",
    "      swap(A[j], A[j + 1])",
    "      swapped = true",
    "  if not swapped",
    "    break",
    "return A"
  ],

  run({values: a, step, swap, sorted, indices}) {
    const n = a.length;
    let swapped = false;
    for (let i = 0; i < n - 1; i++) {
      const upper = n - i - 1;
      const done = indices(upper + 1, n);
      step(1, `${i + 1}-р тойрогт эхний ${upper + 1} тооноос хамгийн ихийг нь баруун захад хүргэнэ.`,
        {done, vars: {i}});
      swapped = false;
      step(2, 'Энэ тойрогт одоогоор солилт хийгдээгүй тул swapped = false.', {done, vars: {i, swapped}});

      for (let j = 0; j < upper; j++) {
        const x = a[j], y = a[j + 1];
        const pair = {
          active: [j, j + 1], done,
          vars: {i, j, 'A[j]': x, 'A[j+1]': y}
        };
        step(3, `${j} ба ${j + 1} индекст байгаа ${x}, ${y} тоог сонголоо.`, {...pair, kind: 'pair'});
        const need = x > y;
        step(4, need ? `${x} > ${y} тул хоёр тооны байрыг солино.`
                     : `${x} ${x === y ? '=' : '<'} ${y} тул байрыг нь солих шаардлагагүй.`, {
          ...pair, compare: true, kind: need ? 'compareSwap' : 'compare',
          preview: i === 1 && j === 3 && need
        });
        if (need) {
          const vars = {i, j, 'A[j]': y, 'A[j+1]': x};
          swap(5, j, j + 1, {done, vars});
          swapped = true;
          step(6, 'Энэ тойрогт солилт хийснийг swapped = true гэж тэмдэглэнэ.', {
            active: pair.active, done, vars: {...vars, swapped}
          });
        }
      }

      step(7, swapped ? `${a[upper]} зөв байрандаа орлоо. Дараагийн тойрогт энэ тоог дахин шалгахгүй.`
                      : 'Нэг ч хосын байрыг сольсонгүй. Бүх тоо өсөх дарааллаар байна.',
        {done: indices(upper, n), vars: {i, swapped}});
      if (!swapped) {
        step(8, 'Дараалал зөв тул үлдсэн тойргуудыг алгасна.', {done: indices(0, n), vars: {i, swapped}});
        break;
      }
    }
    sorted(9, {n, swapped});
  }
});
