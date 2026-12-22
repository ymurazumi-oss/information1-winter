export const EXTRA_PROGRAMS=[
  {
    "id": "winter-assign",
    "title": "DNCLの読み方と代入",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "tanka = 120\nkosuu = 3\ndaikin = tanka * kosuu\n表示する(daikin)"
  },
  {
    "id": "winter-chain",
    "title": "変数の上書き",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "okane = 1000\nokane = okane - 250\nokane = okane + 500\n表示する(okane)"
  },
  {
    "id": "winter-branch",
    "title": "条件分岐と境界の値",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "tokuten = 60\nもし tokuten >= 60 ならば:\n    表示する(\"合格\")\nそうでなければ:\n    表示する(\"不合格\")"
  },
  {
    "id": "winter-grade",
    "title": "複数の条件分岐",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "tokuten = 78\n# 最初の0を【ア】、次の0を【イ】の条件式に置き換える\nもし 0 ならば:\n    表示する(\"A\")\nそうでなくもし 0 ならば:\n    表示する(\"B\")\nそうでなければ:\n    表示する(\"C\")"
  },
  {
    "id": "winter-sum",
    "title": "繰り返しと合計",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "goukei = 0\ni を 1 から 5 まで繰り返す:\n    goukei = goukei + i\n表示する(goukei)"
  },
  {
    "id": "winter-sum-debug",
    "title": "合計が正しく出ない原因",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "i を 1 から 5 まで繰り返す:\n    goukei = 0\n    goukei = goukei + i\n表示する(goukei)"
  },
  {
    "id": "winter-array-read",
    "title": "添字と要素",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\n表示する(Ninzu[2])"
  },
  {
    "id": "winter-array-update",
    "title": "配列要素の更新",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\nNinzu[1] = Ninzu[1] + 3\n表示する(Ninzu)"
  },
  {
    "id": "winter-array",
    "title": "全要素の表示",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\ni を 0 から 要素数(Ninzu) - 1 まで繰り返す:\n    表示する(i + 1, Ninzu[i])"
  },
  {
    "id": "winter-array-total",
    "title": "合計と平均",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\ngoukei = 0\ni を 0 から 要素数(Ninzu) - 1 まで繰り返す:\n    goukei = goukei + Ninzu[i]\n表示する(goukei)"
  },
  {
    "id": "winter-array-count",
    "title": "条件を満たす個数と合計",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\ncount = 0\ngoukei = 0\ni を 0 から 要素数(Ninzu) - 1 まで繰り返す:\n    もし Ninzu[i] >= 10 ならば:\n        count = count\n        goukei = goukei\n表示する(count, goukei)"
  },
  {
    "id": "winter-array-debug",
    "title": "最後の要素が集計されない原因",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Ninzu = [8, 12, 10, 6, 14]\ngoukei = 0\ni を 0 から 要素数(Ninzu) - 2 まで繰り返す:\n    goukei = goukei + Ninzu[i]\n表示する(goukei)"
  },
  {
    "id": "supplement-day3-1",
    "title": "day3 補充第1問",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "goukei = 0\ni を 2 から 6 まで繰り返す:\n    goukei = goukei + i\n表示する(goukei)"
  },
  {
    "id": "supplement-day3-2",
    "title": "day3 補充第2問",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "tokuten = 78\nもし tokuten >= 80 ならば:\n    表示する(\"A\")\nそうでなくもし tokuten >= 60 ならば:\n    表示する(\"B\")\nそうでなければ:\n    表示する(\"C\")"
  },
  {
    "id": "supplement-day4-1",
    "title": "day4 補充第1問",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Data = [4, 7, 10, 3, 8]\ngoukei = 0\ni を 0 から 要素数(Data) - 1 まで繰り返す:\n    もし Data[i] % 2 == 0 ならば:\n        goukei = goukei + Data[i]\n表示する(goukei)"
  },
  {
    "id": "supplement-day4-2",
    "title": "day4 補充第2問",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "goukei = 【ア】\ni を 1 から 【イ】 まで繰り返す:\n    もし i % 【ウ】 == 【エ】 ならば:\n        goukei = 【オ】\n表示する(goukei)"
  },
  {
    "id": "supplement-advanced-1",
    "title": "advanced 補充第1問",
    "group": "冬期講習・追加問題",
    "arrayBase": 1,
    "code": "Iremono = [1, 2, 1]\nShurui = [1, 2, 1]\nKeiryou = [500, 200, 750]\nn = 2\n# このコメントの下へ、種類と計量値を更新する2行を追加する\n# Shurui[n]へ1、Keiryou[n]へ260を保存する\na = 0\nb = 0\ni を 1 から 3 まで繰り返す:\n    omosa = Keiryou[i]\n    もし Iremono[i] == 1 ならば:\n        omosa = omosa - 350\n    表示する(omosa)\n    もし Shurui[i] == 1 ならば:\n        a = a + omosa\n    そうでなければ:\n        b = b + omosa\n表示する(a, b)"
  },
  {
    "id": "supplement-advanced-2",
    "title": "advanced 補充第2問",
    "group": "冬期講習・追加問題",
    "arrayBase": 0,
    "code": "Values = [5, 9, 4, 12, 7]\nbest = 0\ni を 1 から 要素数(Values) - 1 まで繰り返す:\n    もし Values[i] > Values[best] ならば:\n        best = i\n表示する(best, Values[best])"
  }
];
