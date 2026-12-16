# 情報Ⅰ 冬期講習

高校1・2年、90分×4回。非プログラミング2回・プログラミング2回。

- 教材：https://ymurazumi-oss.github.io/information1-winter/
- DNCLラボ：https://ymurazumi-oss.github.io/information1-winter/dncl-lab.html
- 教員用：https://ymurazumi-oss.github.io/information1-winter/teacher-guide.html

## 教材

1単元につき1画面。問題・説明・解説・DNCLラボを同じ画面で扱う。「前の単元」「次の単元」で移動し、最後は「終了」。各回に必要な公式問題PDFの印刷ページを教員用画面に記載する。任意の学習シートは各回A4・1ページ。

## DNCLラボ

夏期講習の4分野27題を引き継ぎ、冬期講習の基本・応用例と自由入力を追加した。コード全体を編集し、実行・1行実行・1行戻る・最初から・自動実行を利用できる。配列の開始番号、入力データ、コード保存にも対応する。コードは可能な場合に端末内へ保存する。保存機能を利用できない環境でも実行できる。

実行はJavaScriptのevalやFunctionによる変換ではなく、構文を読み取る学習用インタプリタ。授業で扱う代入、演算、表示、条件分岐、範囲の繰り返し、条件付きの繰り返し、配列、整数入力に対応する。DNCLの全仕様ではなく、独自の関数定義などには未対応。対応表記はラボの「表記・入力」に記載する。

実行上限は2000手順。配列は100要素以内。無制限の繰り返しや大きすぎる出力は、エラーとして停止する。

## 検査

`node tests/runtime.test.mjs`

ブラウザ検査はPlaywrightとChromiumを用意した上で `node tests/classroom.cjs`。既設のPlaywrightはCOURSE_PLAYWRIGHTで指定できる。結果・未確認事項はVALIDATION.md、文体の方針はDESIGN.md。
