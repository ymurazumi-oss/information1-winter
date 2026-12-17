export const WINTER_PROGRAMS=[
{id:'assign',title:'変数と代入',group:'冬期講習・基本',arrayBase:0,code:'x = 3\nx = x + 2\n表示する(x)'},
{id:'branch',title:'条件分岐',group:'冬期講習・基本',arrayBase:0,code:'score = 60\nもし score >= 60 ならば:\n    表示する("合格")\nそうでなければ:\n    表示する("不合格")'},
{id:'sum',title:'繰り返しと合計',group:'冬期講習・基本',arrayBase:0,code:'total = 0\ni を 1 から 3 まで 1 ずつ増やしながら繰り返す:\n    total = total + i\n表示する(total)'},
{id:'array',title:'配列と添字',group:'冬期講習・基本',arrayBase:0,code:'Values = [6, 3, 8, 4]\n# 要素数(Values)：配列の要素の個数\n# 最後の添字：要素の個数 - 1\ni を 0 から 要素数(Values) - 1 まで繰り返す:\n    表示する(i, Values[i])'},
{id:'group',title:'種類別の合計',group:'冬期講習・基本',arrayBase:1,code:'Kind = [1, 2, 1, 2]\nWeight = [12, 8, 15, 9]\na = 0, b = 0\ni を 1 から 4 まで繰り返す:\n    もし Kind[i] == 1 ならば:\n        a = a + Weight[i]\n    そうでなければ:\n        b = b + Weight[i]\n表示する(a, b)'},
{id:'max',title:'最大値と位置',group:'冬期講習・基本',arrayBase:0,code:'Values = [5, 9, 4, 12, 7]\nbest = 0\ni を 1 から 要素数(Values) - 1 まで繰り返す:\n    もし Values[i] > Values[best] ならば:\n        best = i\n表示する(best, Values[best])'},
{id:'P01',title:'配列への入力（練習用）',group:'冬期講習・応用',arrayBase:1,input:'2, 1, 2, 717',code:'Iremono = 配列(40, 0)\nShurui = 配列(40, 0)\nKeiryou = 配列(40, 0)\n表示する("出席番号")\nn = 【整数を入力】\n表示する("入れ物：バケツ1、ごみ袋2")\nIremono[n] = 【整数を入力】\n表示する("ごみの種類：可燃1、不燃2")\nShurui[n] = 【整数を入力】\n表示する("計量結果")\nKeiryou[n] = 【整数を入力】\n表示する(n, Iremono[n], Shurui[n], Keiryou[n])'},
{id:'P04',title:'最小値と担当者（5人の例）',group:'冬期講習・応用',arrayBase:1,code:'Akibi = [5, 6, 4, 4, 4]\nbuinsu = 要素数(Akibi)\ntantou = 1\nbuin を 2 から buinsu まで繰り返す:\n    もし Akibi[buin] < Akibi[tantou] ならば:\n        tantou = buin\n表示する(tantou)'},
{id:'array-total',title:'配列の合計',group:'冬期講習・基本',arrayBase:0,code:'Data = [4, 7, 3, 6]\ngoukei = 0\ni を 0 から 要素数(Data) - 1 まで繰り返す:\n    goukei = goukei + Data[i]\n表示する(goukei)'},
{id:'free',title:'自由入力',group:'自由入力',arrayBase:0,code:'表示する("DNCL")'}];
