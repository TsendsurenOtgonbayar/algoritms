"use strict";

Algo.add({
  id: "insertion",
  name: "Insertion Sort",
  title: "Оруулан эрэмбэлэх",
  category: "Эрэмбэлэлт",
  summary: "Хөзрөө гартаа эрэмбэлдэг шиг дараагийн тоог зөв байранд нь оруулна.",
  problem: "Эрэмбэлсэн хөзөртөө нэг шинэ хөзөр нэмжээ. Бусад хөзрөө дахин эрэмбэлэхгүйгээр хаана оруулах вэ?",
  idea: "Шинэ утгыг зүүн талын хөрштэй нь харьцуулна. Хөрш нь их байвал байрыг нь солино. Зүүн захад хүрэх эсвэл бага буюу тэнцүү утгатай таарахад зогсоно.",

  complexity: {
    best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    why: "Урвуу дараалалд 1+2+…+(n−1) шилжилт шаардана. Эрэмбэлэгдсэн үед тойрог бүр нэг харьцуулалттай."
  },
  view: "bars",

  code: [
    "for i = 1 .. n-1",
    "  j = i",
    "  while j > 0 and A[j-1] > A[j]",
    "    swap(A[j-1], A[j])",
    "    j = j-1"
  ],

  run({values: a, step, swap, sorted}) {
    for (let i = 1; i < a.length; i++) {
      step(1, `${a[i]} тоог эрэмбэлсэн хэсэгт оруулъя.`, {active: [i], vars: {i}});
      let j = i;
      step(2, 'Оруулах байрыг баруунаас зүүн тийш хайна.', {active: [j], vars: {i, j}});
      while (j > 0) {
        const x = a[j - 1], y = a[j];
        step(3, x > y ? `${x} > ${y} тул ${y}-ыг зүүн тийш шилжүүлнэ.`
                      : `${x} ≤ ${y} тул зөв байрлалыг оллоо.`, {
          active: [j - 1, j], compare: true, kind: x > y ? 'compareSwap' : 'compare', vars: {i, j}
        });
        if (x <= y) break;
        swap(4, j - 1, j, {vars: {i, j}});
        j--;
        step(5, 'Зүүн тийш нэг байр шилжлээ.', {active: [j], vars: {i, j}});
      }
    }
    sorted();
  }
});
