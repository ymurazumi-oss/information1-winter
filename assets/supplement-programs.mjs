export const SUPPLEMENT_PROGRAMS=[
  {
    "id": "supplement-v2-day3-1",
    "title": "第3回 補充第1問・代入する順序",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "x = 4\ny = x + 3\nx = y * 2\n表示する(x, y)"
  },
  {
    "id": "supplement-v2-day3-2",
    "title": "第3回 補充第2問・境界の年齢",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "nenrei = 12\nもし nenrei < 12 ならば:\n    表示する(500)\nそうでなければ:\n    表示する(800)"
  },
  {
    "id": "supplement-v2-day3-3",
    "title": "第3回 補充第3問・一定数ずつ増やす",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "maisu = 3\nhi を 1 から 4 まで繰り返す:\n    maisu = maisu + 2\n表示する(maisu)"
  },
  {
    "id": "supplement-v2-day3-4",
    "title": "第3回 補充第4問・条件を満たす整数の個数",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "kosuu = 0\ni を 1 から 12 まで繰り返す:\n    もし i % 3 == 0 ならば:\n        kosuu = kosuu + 1\n表示する(kosuu)"
  },
  {
    "id": "supplement-v2-day3-5",
    "title": "第3回 補充第5問・合計と個数の取り違え",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "goukei = 0\ni を 1 から 4 まで繰り返す:\n    goukei = goukei + 1\n表示する(goukei)"
  },
  {
    "id": "supplement-v2-day3-6",
    "title": "第3回 補充第6問・分岐が二つ実行される理由",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "tokuten = 85\nもし tokuten >= 80 ならば:\n    表示する(\"A\")\nもし tokuten >= 60 ならば:\n    表示する(\"B\")\nそうでなければ:\n    表示する(\"C\")"
  },
  {
    "id": "supplement-v2-day4-1",
    "title": "第4回 補充第1問・添字と個数の確認",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [9, 4, 12, 6]\n表示する(Data[0], Data[3], 要素数(Data))"
  },
  {
    "id": "supplement-v2-day4-2",
    "title": "第4回 補充第2問・他の要素を使った更新",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [3, 10, 5]\nData[1] = Data[0] + Data[2]\n表示する(Data)"
  },
  {
    "id": "supplement-v2-day4-3",
    "title": "第4回 補充第3問・条件を満たす要素の合計",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [6, 5, 9, 4, 12]\ngoukei = 0\ni を 0 から 要素数(Data) - 1 まで繰り返す:\n    もし Data[i] % 3 == 0 ならば:\n        goukei = goukei + Data[i]\n表示する(goukei)"
  },
  {
    "id": "supplement-v2-day4-4",
    "title": "第4回 補充第4問・要素の個数と値の合計",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [12, 8, 15, 10, 6, 10]\ncount = 0\ni を 0 から 要素数(Data) - 1 まで繰り返す:\n    もし Data[i] >= 10 ならば:\n        count = count + 1\n表示する(count)"
  },
  {
    "id": "supplement-v2-day4-5",
    "title": "第4回 補充第5問・最大値が二つある場合",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [7, 12, 5, 12, 9]\nbest = 0\ni を 1 から 要素数(Data) - 1 まで繰り返す:\n    もし Data[i] > Data[best] ならば:\n        best = i\n表示する(best, Data[best])"
  },
  {
    "id": "supplement-v2-day4-6",
    "title": "第4回 補充第6問・更新した値を次に使う",
    "group": "冬期講習・補充問題",
    "arrayBase": 0,
    "code": "Data = [2, 4, 1, 3]\ni を 1 から 要素数(Data) - 1 まで繰り返す:\n    Data[i] = Data[i] + Data[i-1]\n表示する(Data)"
  }
];
