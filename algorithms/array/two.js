"use strict";

Algo.add({
  id: "two",
  name: "Two Pointers",
  title: "Хоёр заагч",
  category: "Массив",
  summary: "Эрэмбэлсэн дарааллын хоёр захаас эхлэн нийлбэрийг ихэсгэх эсвэл багасгах заагчийг хөдөлгөнө.",
  problem: "Өсөхөөр эрэмбэлсэн массивд өгсөн нийлбэртэй хос байгаа эсэхийг нэг удаагийн явалтаар яаж мэдэх вэ?",
  idea: "Хамгийн бага ба хамгийн их тоог нэмнэ. Нийлбэр бага бол зүүн заагчийг урагшлуулна. Их бол баруун заагчийг ухраана. Заагчид нийлэхэд шалгах хос үлдэхгүй.",
  related: ["brute", "hashpair", "binary"],

  complexity: {
    best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)",
    why: "Алхам бүр нэг заагч дотогшилно. Хамгийн ихдээ n−1 шалгалт. Эрэмбэлээгүй бол өмнөх эрэмбэлэлтийн зардал нэмэгдэнэ."
  },
  targetLabel: "Хайх нийлбэр",
  resultLabel: "Олдсон",
  examples: {
    best: {values: [1, 2, 3, 4, 5, 9], target: 10},
    average: {values: [1, 2, 3, 4, 6, 8], target: 10},
    worst: {values: [1, 2, 3, 4, 5, 6], target: 20}
  },
  random(input) {
    const {values} = Algo.sortedSample(input);
    return {values, target: values[1] + values[values.length - 2]};
  },

  code: [
    "l=0; r=n-1",
    "while l < r",
    "  sum = A[l]+A[r]",
    "  if sum == target: return l,r",
    "  if sum < target: l++",
    "  else: r--",
    "return not found"
  ],

  run({values: a, target, step}) {
    let l = 0, r = a.length - 1;
    function state() {
      return {
        active: [l, r], from: l, to: r, vars: {l, r},
        labels: l === r ? {[l]: 'L,R'} : {[l]: 'L', [r]: 'R'}
      };
    }

    step(1, 'Хоёр заагчийг массивын хоёр захад байрлуулна.', state());
    while (l < r) {
      step(2, 'Заагчид ялгаатай хоёр байрлалд байна.', state());
      const sum = a[l] + a[r];
      const hint = sum === target ? 'Хайсан нийлбэр мөн.'
        : sum < target ? 'Нийлбэрийг ихэсгэх хэрэгтэй.' : 'Нийлбэрийг багасгах хэрэгтэй.';
      step(3, `${a[l]} + ${a[r]} = ${sum}. ${hint}`, {...state(), vars: {l, r, sum}, compare: true});
      if (sum === target) {
        step(4, `${l} ба ${r} индексийн хос олдлоо.`, {...state(), done: [l, r], vars: {l, r, sum}});
        return;
      }
      if (sum < target) {
        l++;
        step(5, 'Зүүн заагчийг нэгээр урагшлуулав.', state());
      } else {
        r--;
        step(6, 'Баруун заагчийг нэгээр ухраав.', state());
      }
    }
    step(7, 'Заагчид нийлсэн тул шалгах хос үлдсэнгүй.', {from: a.length});
  }
});
