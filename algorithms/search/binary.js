"use strict";

Algo.add({
  id: "binary",
  name: "Binary Search",
  title: "Хоёртын хайлт",
  category: "Хайлт",
  summary: "Эрэмбэлсэн дарааллын голын тоог шалгах бүрд хайх хэсэг хоёр дахин багасна.",
  problem: "Өсөхөөр эрэмбэлсэн жагсаалтаас утга хайхдаа бүх тоог шалгахгүйгээр яаж олох вэ?",
  idea: "Дундах утга хайсан тооноос бага бол зүүн хагасыг, их бол баруун хагасыг хасна. Хайх хүрээ хоосорвол уг утга байхгүй. Эрэмбэлэгдсэн оролт зайлшгүй хэрэгтэй.",

  complexity: {
    best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)",
    why: "Хайх хүрээ n, n/2, n/4… болж багасна. 2^k ≥ n үед k≈log₂ n."
  },
  targetLabel: "Хайх утга",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4, 5, 6, 7], target: 4},
    average: {values: [1, 2, 3, 4, 5, 6, 7], target: 6},
    worst: {values: [1, 2, 3, 4, 5, 6, 7], target: 8}
  },
  random: Algo.sortedSample,

  code: [
    "lo=0; hi=n-1",
    "while lo <= hi",
    "  mid = floor((lo+hi)/2)",
    "  if A[mid] == target: return mid",
    "  if A[mid] < target: lo=mid+1",
    "  else: hi=mid-1",
    "return not found"
  ],

  run({values: a, target, step}) {
    let lo = 0, hi = a.length - 1;
    function bounds(mid) {
      const labels = {};
      if (lo <= hi) {
        labels[lo] = lo === hi ? 'lo,hi' : 'lo';
        if (lo !== hi) labels[hi] = 'hi';
      }
      if (mid !== undefined) labels[mid] = 'mid';
      return {
        from: lo, to: hi, labels,
        active: mid !== undefined ? [mid] : lo <= hi ? [lo, hi] : [],
        vars: mid === undefined ? {lo, hi} : {lo, hi, mid, 'A[mid]': a[mid]}
      };
    }

    step(1, 'Эхлээд бүх дарааллаас хайна.', bounds());
    while (lo <= hi) {
      step(2, `Хайх хүрээ ${lo}–${hi} байна.`, bounds());
      const mid = Math.floor((lo + hi) / 2);
      step(3, `Дундах индекс ${mid} байна.`, bounds(mid));
      const x = a[mid];
      const message = x === target ? `${x} = ${target}. Хайсан тоо таарлаа.`
        : x < target ? `${x} < ${target}. Баруун хагаст хайна.`
                     : `${x} > ${target}. Зүүн хагаст хайна.`;
      step(4, message, {...bounds(mid), compare: true});
      if (x === target) {
        step(4, `Хайсан тоо ${mid} дугаар индекст байна.`, {...bounds(mid), done: [mid]});
        return;
      }
      if (x < target) lo = mid + 1;
      else hi = mid - 1;
      step(x < target ? 5 : 6, lo > hi ? 'Хайх хэсэг хоосон боллоо.'
        : `${x < target ? 'Зүүн' : 'Баруун'} хэсгийг хасахад ${hi - lo + 1} тоо үлдлээ.`, bounds());
    }
    step(7, 'Утга олдсонгүй.', bounds());
  }
});
