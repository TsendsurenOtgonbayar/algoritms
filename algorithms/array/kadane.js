"use strict";

Algo.add({
  id: "kadane",
  name: "Kadane’s Algorithm",
  title: "Хамгийн их дэд массив",
  category: "Массив",
  summary: "Одоогийн тооноос шинээр эхлэх үү, өмнөх нийлбэрээ үргэлжлүүлэх үү гэдгийг алхам бүрд шийднэ.",
  problem: "Эерэг, сөрөг тоо холилдсон дарааллаас нийлбэр нь хамгийн их, хоосон биш залгаа хэсгийг олъё.",
  idea: "Алхам бүрд одоогийн тооноос шинээр эхлэх, эсвэл өмнөх хэсгээ сунгах хоёрын ихийг авна. Өдий хүртэлх хамгийн их нийлбэрийг тусад нь хадгална.",
  related: ["window", "prefix", "two"],

  complexity: {
    best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1)",
    why: "Элемент бүр дээр хоёр утгыг тогтмол хугацаанд харьцуулна. Сөрөг тоонууд дангаар байсан ч ажиллана."
  },
  labels: ["Эерэг", "Холимог", "Сөрөг"],
  examples: {
    best: [1, 2, 3, 4, 5, 6],
    average: [-3, 4, -1, 2, -6, 5],
    worst: [-1, -2, -3, -4, -5, -6]
  },

  code: [
    "current=best=A[0]",
    "for i = 1 .. n-1",
    "  current=max(A[i], current+A[i])",
    "  best=max(best,current)",
    "return best"
  ],

  run({values: a, step}) {
    let current = a[0], best = current;
    step(1, `Эхний нийлбэр ${current}.`, {active: [0], vars: {current, best}});
    for (let i = 1; i < a.length; i++) {
      const active = [i];
      step(2, `Дараагийн тоо ${a[i]}.`, {active, vars: {i, current, best}});
      const extended = current + a[i];
      current = Math.max(a[i], extended);
      step(3, extended < a[i] ? `${a[i]} тооноос шинээр эхэлнэ.`
                              : `Өмнөх хэсгийг сунгахад нийлбэр ${current} болно.`,
        {active, vars: {i, current, best}, compare: true});
      best = Math.max(best, current);
      step(4, `Одоогийн хамгийн их нийлбэр ${best}.`, {active, vars: {i, current, best}, compare: true});
    }
    step(5, `Хамгийн их нийлбэр ${best} байна.`, {vars: {best}});
  }
});
