from pathlib import Path
import json,html,csv,copy
from lxml import html as LH
D=Path(__file__).parent;e=html.escape
old=json.loads((D/'source/course-seed.json').read_text());U={u['id']:copy.deepcopy(u) for l in old['lessons']+[old['practice']] for u in l['units']}
U['notation'].update(title='プログラム表記',base='<p>DNCLは、処理の手順を表すための学習用の表記である。処理は基本的に上から順に実行される。字下げは、条件分岐や繰り返しに含まれる範囲を示す。</p>',prompt='プログラムの基本的な実行順序について、正しい説明を選びなさい。',options=['下の行から上の行へ実行する','基本的に上の行から順に実行する','すべての行を同時に実行する'],correct=1,answer='<p>基本的に、上から順に実行する。条件分岐と繰り返しでは、条件や字下げで示された範囲に従って実行順序が変わる。</p>',hint='通常の行と、分岐・繰り返しの行は実行の進み方が異なる。')
U['chain']=dict(id='chain',title='変数の上書き',type='lab',program='summer-0-1',base='<p>同じ変数に再び代入すると、その値は新しい計算結果に変わる。右辺の計算には、その行を実行する直前の値を使う。</p>',prompt='各行を実行した直後のxの値を順に答えなさい。その後、加算と乗算の順序を変更し、最後の出力の違いを説明しなさい。',hint='初期値は3。その後に5を足し、2を掛け、4を引く。',answer='<p>xは3 → 8 → 16 → 12と変わり、12を表示する。乗算を加算より先に実行する場合は3 → 6 → 11 → 7となる。</p>')
U['index']=dict(id='index',title='添字の確認',type='quiz',base='<p>添字は配列内の位置を表す。先頭の番号が0の問題も1の問題もあるため、各問題の定義に従う。</p>',prompt='配列の先頭の番号について、正しい説明を選びなさい。',options=['すべての問題で0から始まる','すべての問題で1から始まる','各問題の説明で開始番号を確認する'],correct=2,answer='<p>各問題の説明に従う。この回の導入例は0始まり。次回のごみ拾いの過去問は1始まりである。</p>',hint='開始番号は、言語名だけで一律に決まるものではない。')
U['array-total']=dict(id='array-total',title='配列の合計',type='lab',program='array-total',base='<p>添字iを順に変えると、配列の全要素を一つずつ扱える。合計の変数は繰り返しの前で0にし、各回でData[i]を加える。要素数(Data)は配列の要素の個数を返す。</p>',prompt='各回の加算直後のgoukeiの値と、最後の出力を答えなさい。その後、配列の要素数や値を変えて実行しなさい。',hint='iの値そのものではなく、Data[i]に入っている値を加える。',answer='<p>配列[4, 7, 3, 6]の合計は20。加算直後のgoukeiは4、11、14、20となる。</p>')
U['P01']['prompt']='入力先の配列と添字を選び、ア・イを埋めなさい。その後、ラボの「入力データ」で出席番号と記録を変更し、保存先を確認しなさい。'
U['max']['prompt']='最初の配列で最大値の添字を答えなさい。その後、Valuesを[9, 4, 9, 7]に変え、>と>=で最終的なbestの違いを説明しなさい。'
lessons=[
 dict(number=1,title='コンピュータとデジタル表現',category='非プログラミング',goal='機器の役割とデータの表現方法を説明できる。',ids=['N01','N04','bits','N07','N08'],timing=[['導入・既習事項',8],['記憶装置 N01',10],['画像 N04',15],['休憩',5],['ビット数の確認・N07',20],['2進数・16進数 N08',20],['振り返り',12]]),
 dict(number=2,title='情報の管理とデータの活用',category='非プログラミング',goal='認証やデータの扱いを、条件を根拠に判断できる。',ids=['N05','N06','N11','missing'],timing=[['導入',5],['認証 N05',25],['表の管理 N06',25],['休憩',5],['欠測・グラフ N11',25],['振り返り',5]]),
 dict(number=3,title='プログラム表記・代入・分岐',category='プログラミング',goal='短いコードを読み、変数や条件を変更して実行できる。',ids=['notation','assign','chain','branch'],timing=[['表記の説明',10],['変数と代入',20],['上書きと実行順序',25],['休憩',5],['条件分岐と境界値',25],['振り返り',5]]),
 dict(number=4,title='繰り返し・配列',category='プログラミング',goal='繰り返しの途中の値と、添字・要素の関係を説明できる。',ids=['sum','array','index','array-total'],timing=[['前回の復習',5],['繰り返しと合計',25],['配列と添字・確認問題',25],['休憩',5],['配列の合計',25],['振り返り',5]]),
 dict(number=5,title='配列への入力・種類別集計',category='プログラミング',goal='配列への入力、容器の補正、種類別の集計をつなげて読める。',ids=['review','P01','group','P02'],timing=[['配列の復習',5],['ごみ拾いの入力 P01',20],['種類別集計の導入',20],['休憩',5],['容器の補正と集計 P02',30],['振り返り',10]])]
# Source page order follows the order of the taught questions; 1-based PDF page numbers.
packets={1:[['H26',1],['T25',2],['T26',1],['H26',3]],2:[['T25',9],['T25',11],['T25',12],['T25',5],['T25',6],['H26',27],['H26',28]],3:[],4:[],5:[['T25',19],['T25',20],['T25',21],['T25',22]]}
required={'N01':[1],'N04':[2],'N07':[1],'N08':[3],'N05':[9,11,12],'N06':[5,6],'N11':[27,28],'P01':[19,20],'P02':[21,22]}
introOverrides={'N11':'オープンデータは、公開され、利用条件の下で再利用できるデータである。分析前に各列の単位や値の意味を確認する。欠測を示す0と測定結果の0を区別し、調べたい内容に応じてグラフの軸を決める。','assign':'変数は値につける名前である。x = x + 2は、現在のxに2を足した結果を、xへ代入する処理である。','branch':'条件分岐では、条件に合う処理だけを実行する。>= は「以上」を表し、境界の値を含む。','sum':'繰り返しでは、同じ範囲の処理を何度も実行する。合計の変数は繰り返しの前で0にする。','array':'配列は複数の値を番号で区別して扱う。添字0から始まる場合、Values[0]が先頭の要素である。','group':'種類ごとに合計を0で初期化し、1件ずつ調べて対応する合計へ加える。','P01':'配列名は保存する項目、添字は生徒の出席番号を表す。この過去問は添字1始まりである。','P02':'容器の重さを先に引き、その後、ごみの種類に応じて合計を更新する。原題は40人分である。ラボでは、値を確認できる先頭5人を用いて同じ処理を試す。'}
for l in lessons:
 assert sum(n for _,n in l['timing'])==90
 l['units']=[copy.deepcopy(U[i]) for i in l.pop('ids')];l['packet']=packets[l['number']];l['worksheetPages']=1
 for n,u in enumerate(l['units'],1):
  u['ordinal']=n;u['day']=l['number'];u['printPrompt']=u['prompt'].split('。')[0]+'。'
  plain=LH.fromstring('<div>'+u['base']+'</div>').text_content()
  first=u['base'].split('</p>')[0]+'</p>'
  u['intro']=introOverrides.get(u['id'],LH.fromstring('<div>'+first+'</div>').text_content())
  if u['type']=='past':u['packPages']=[i+2 for i,(source,p) in enumerate(l['packet'])if source==u['sourceKey']and p in required[u['id']]]
practice=copy.deepcopy(old['practice']);practice['title']='自主課題';practice['units'] += [copy.deepcopy(U['max']),copy.deepcopy(U['P04'])]
practiceDay={'N02':2,'N03':1,'N09':1,'N10':2,'N12':2,'N14':1,'N15':1,'P03':5,'P04':5,'P05':5,'P06':5,'P07':5,'P08':5,'max':5}
# Short code exercises assigned after the two introductory programming days.
for id,program,title,day,prompt,answer in [
 ('branch-extra','summer-0-4','3段階の判定',3,'79点・80点・59点・60点の出力をそれぞれ答えなさい。その後、判定の順序を変えた場合を調べなさい。','80点以上はA、60点以上80点未満はB、それ以外はC。判定の順序を変える場合は、対応する表示内容も含めて検討する。'),
 ('multiple-extra','summer-0-6','倍数の合計',4,'1から20までの5の倍数を列挙し、合計を答えなさい。その後、比較記号を==から!=へ変更して実行しなさい。','5、10、15、20の合計は50。条件を逆にすると210−50＝160。'),
 ('even-extra','summer-1-3','配列の条件付き集計',4,'偶数の要素の合計を答えなさい。その後、条件式を変えて奇数の要素を合計しなさい。','4＋10＋8＝22。奇数の要素は7＋3＝10。')]:
 practice['units'].append(dict(id=id,program=program,title=title,type='lab',base='<p>授業で扱った処理を組み合わせて使う追加問題である。</p>',prompt=prompt,hint='条件に合う場合だけ、合計が更新される。',answer='<p>'+answer+'</p>',day=day))
for n,u in enumerate(practice['units'],1):
 
 if u['type']=='past' and u['prompt'].startswith('出典に示した'):u['prompt']=u['source']+'を解き、選んだ理由を記述しなさい。'
 u['ordinal']=n;u['day']=u.get('day',practiceDay.get(u['id'],5));u['intro']=LH.fromstring('<div>'+u['base']+'</div>').text_content();u['printPrompt']=u['prompt'].split('。')[0]+'。';u['level']='発展' if u['id'] in ['P04','P06','P08','max']else '復習'
routes={u['id']:(f'lesson{l["number"]}.html'if l['number']else'practice.html')for l in lessons+[practice]for u in l['units']}
for l in lessons+[practice]:l['routes']=routes
sources={}
for l in old['lessons']:
 for u in l['units']:
  if u['type']=='past'and u['sourceKey']in ['H26','T25','T26']:
   k=u['sourceKey'];sources[k]=dict(key=k,label=u['source'].split(' 第')[0],url=u['url'].split('#')[0],pages={'H26':34,'T25':33,'T26':36}[k],filename={'H26':'2026_ol_27_joho1.pdf','T25':'2025_on_43_joho1.pdf','T26':'2026_ok_27_joho1.pdf'}[k])
manifest=dict(sources=list(sources.values()),lessons=[dict(number=l['number'],title=l['title'],worksheet=f'output/pdf/winter-lesson{l["number"]}-sheet.pdf',worksheetPages=1,pages=l['packet'])for l in lessons])
(D/'assets/course-data.json').write_text(json.dumps(dict(lessons=lessons,practice=practice),ensure_ascii=False,indent=2));(D/'assets/print-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
# Include editable program metadata needed for instruction and print preparation.
def doc(title,body,cls='',scripts=''):
 return f'<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}｜情報Ⅰ 冬期講習</title><link rel="stylesheet" href="assets/workspace.css"><link rel="stylesheet" href="assets/classroom.css"></head><body class="{cls}">{body}{scripts}</body></html>'
def write(name,title,body,cls='',scripts=''):(D/name).write_text(doc(title,body,cls,scripts))
for l in lessons+[practice]:
 n=l['number'];title=('第'+str(n)+'回'if n else'自主課題')+(' · '+l['title'] if n else '');js=json.dumps(l,ensure_ascii=False).replace('</','<'+chr(92)+'/')
 body=f'''<header class="app-top"><a class="brand" href="index.html">情報Ⅰ 冬期講習</a><span>{e(title)}</span><button id="open-lab" class="text-button" type="button">DNCL全例題</button></header><main id="classroom" class="classroom"><div class="unit-bar"><div><p class="eyebrow" id="unit-count"></p><h1 id="unit-title"></h1></div><label class="unit-picker">単元<select id="unit-picker"></select></label></div><section id="unit-content" class="unit-content"></section><nav class="lesson-controls" aria-label="単元の移動"><button class="button secondary" id="previous">前の単元</button><span id="position" role="status"></span><button class="button" id="forward">次の単元</button></nav></main><dialog class="full-lab-dialog" id="lab-dialog"><div class="dialog-top"><h2>DNCL全例題</h2><button id="close-lab" class="button secondary">授業に戻る</button></div><div id="catalogue-mount"></div></dialog><div class="print-sheet" id="print-sheet"></div><script type="application/json" id="lesson-data">{js}</script>'''
 write(f'lesson{n}.html'if n else'practice.html',title,body,'classroom-page','<script type="module" src="assets/classroom.mjs"></script>')
# Accepted black/white/red cover, now five sessions.
oldhome=(D/'source/home-template.html').read_text();a=oldhome.index('<div class="course-contents">');b=oldhome.index('</main>',a)
topics=['記憶装置／画像／ビット数・進数','認証／表の管理／欠測・グラフ','代入／上書き／条件分岐','繰り返し／添字／配列の合計','配列への入力／容器の補正／種類別集計'];groups=[]
for indices,label in [(range(2),'非プログラミング'),(range(2,5),'プログラミング')]:
 rows=''.join(f'<a class="course-row" href="lesson{i+1}.html"><span class="number">第{i+1}回</span><div><h2>{lessons[i]["title"]}</h2><p>{topics[i]}</p></div><span class="row-arrow" aria-hidden="true">→</span></a>'for i in indices)
 groups.append(f'<section class="contents-group"><h2 class="group-label">{label}</h2>{rows}</section>')
content='<div class="course-contents"><h2 class="contents-title">講習内容</h2><div class="course-menu">'+''.join(groups)+'</div><div class="home-links"><a href="dncl-lab.html">DNCLラボ</a><a href="practice.html">自主課題</a><a href="sources.html">問題の出典</a></div><p class="material-note">過去問は配布プリント、または配布セットPDFを使用。各単元でPDFを読み込むと、画面内で問題を確認できます。</p></div>'
(D/'index.html').write_text((oldhome[:a]+content+oldhome[b:]).replace('90分 × 4回','90分 × 5回').replace('90分×4回','90分×5回').replace('</head>','<link rel="stylesheet" href="assets/classroom.css"></head>'))
# Teacher: allocation, timing, homework, and packet production in one place.
body='<header class="home-top"><a href="index.html">教材一覧</a><strong>教員用資料</strong></header><main class="document"><h1>5回の授業と問題の割り振り</h1><p>90分×5回。非プログラミング2回、プログラミング3回。過去問は配布セット、導入練習とDNCLラボは画面で扱う。</p><a class="button" href="print-prepare.html">配布セットの印刷準備</a><p class="note">公式PDF3種類を読み込むと、各回の必要ページを授業順にまとめられる。公式問題本文を含む配布セットは、利用者の端末内で作成する。</p><label for="guide-picker">回<select id="guide-picker">'+''.join(f'<option value="{i}">第{i+1}回：{l["title"]}</option>'for i,l in enumerate(lessons))+'</select></label>'
for i,l in enumerate(lessons):
 homework=[u for u in practice['units']if u['day']==i+1]
 body+=f'<section class="guide-panel" data-guide="{i}"'+(' hidden'if i else'')+f'><h2>第{i+1}回：{l["title"]}</h2><p>{l["goal"]}</p><h3>授業で扱う問題</h3><table><thead><tr><th>問題</th><th>内容・出典</th></tr></thead><tbody>'+''.join(f'<tr><td>{u["id"]}</td><td>{e(u["title"])}'+('<br>'+e(u['source'])if u['type']=='past'else'（導入練習・自作）')+'</td></tr>'for u in l['units'])+'</tbody></table><h3>時間配分</h3><table><tbody>'+''.join(f'<tr><td>{e(name)}</td><td>{mins}分</td></tr>'for name,mins in l['timing'])+'</tbody></table><h3>自主課題</h3><p>'+ '、'.join(e(u['title'])+('（発展）'if u['level']=='発展'else'')for u in homework)+f'</p><p><a href="practice.html?day={i+1}">この回の自主課題</a></p><div class="actions"><a class="button" href="lesson{i+1}.html">第{i+1}回の教材</a> <a href="output/pdf/winter-lesson{i+1}-sheet.pdf" target="_blank" rel="noopener">確認シートPDF</a></div></section>'
body+='''<h2>授業での操作</h2><p>最初に短い説明を読む。ラボはコードを編集したまま実行・1行実行・1行戻るを使える。入力データや追加機能は必要なときだけ開く。第3回では配列の説明や添字のクイズを先に扱わない。</p><h2>自主課題の扱い</h2><p>最小値探索は授業の必須範囲から外し、第5回後の発展課題へ移した。夏期講習27題はDNCL全例題から利用できる。全員へ一律に全題を課さない。</p><p><a href="problem-allocation.csv">問題割り振りCSV</a> ／ <a href="sources.html">出典</a></p></main><script>document.getElementById('guide-picker').addEventListener('change',function(){document.querySelectorAll('[data-guide]').forEach(s=>s.hidden=s.dataset.guide!==this.value);});</script>'''
write('teacher-guide.html','教員用資料',body)
with (D/'problem-allocation.csv').open('w',newline='',encoding='utf-8-sig')as f:
 w=csv.writer(f,lineterminator='\n');w.writerow(['回','区分','問題ID','題材','出典','設問','PDFページ','配布セットページ','難度の扱い'])
 for l in lessons+[practice]:
  for u in l['units']:w.writerow([l['number']or u['day'],'授業'if l['number']else'自主課題',u['id'],u['title'],u.get('source','導入練習・自作'),u.get('prompt',''),u.get('pages',''),','.join(map(str,u.get('packPages',[]))),u.get('level','基本')])
# Source page and standalone lab.

lab=(D/'source/lab-template.html').read_text().replace('assets/classroom.css','assets/classroom.css')
(D/'dncl-lab.html').write_text(lab);(D/'lab.html').write_text(lab)
(D/'.nojekyll').write_text('')

manifestJson=json.dumps(manifest,ensure_ascii=False).replace('</','<'+chr(92)+'/')
body='<header class="home-top"><a href="teacher-guide.html">教員用資料</a><strong>印刷準備</strong></header><main class="document print-preparation"><h1>5回分の配布セット</h1><p>公式PDF3点を保存して読み込むと、必要なページを授業の順にまとめられる。公式問題のページは印刷用の画像として取り込む。問題本文を含むPDFはこの端末内で作成し、サイトへ送信しない。</p><h2>1．公式PDFを保存・読込</h2><label class="button secondary file-button">3点をまとめて選択<input id="source-files" type="file" accept="application/pdf" multiple></label><div class="source-cards">'
for source in manifest['sources']:
 body+=f'<section><h3>{source["label"]}</h3><p><a href="{e(source["url"],quote=True)}" target="_blank" rel="noopener">大学入試センターの公式PDF</a></p><p class="minor">{source["filename"]}</p><label class="file-button button secondary">PDFを選択<input type="file" accept="application/pdf" data-source-file="{source["key"]}"></label><p data-file-status="{source["key"]}">未読込</p></section>'
body+='</div><p id="file-status" role="status"></p><h2>2．配布セットを作成</h2><p>各セットの先頭は確認シート。その後に公式問題の必要ページが続く。第3・4回は画面と併用する確認シートのみ。</p><div class="packet-days">'+''.join(f'<button class="button secondary" data-make-day="{l["number"]}">第{l["number"]}回 PDF（{len(l["packet"])+1}ページ）</button>'for l in lessons)+'</div><label class="duplex-option"><input type="checkbox" id="duplex-align" checked>一括PDFでは、各回を両面印刷の表から開始</label><button class="button" id="make-all">5回分を1冊にまとめる</button><p id="packet-progress" role="status"></p><p id="packet-error" role="alert"></p><h2>問題の対応</h2><p>生徒画面の「配布セット○ページ」は、各回のセット内のページ。元の問題用紙のページ番号も併記している。</p><table><thead><tr><th>回</th><th>主な内容</th><th>セットのページ数</th></tr></thead><tbody>'+''.join(f'<tr><td>第{l["number"]}回</td><td>{l["title"]}</td><td>{len(l["packet"])+1}</td></tr>'for l in lessons)+'</tbody></table><p class="minor">この作成機能は校内の授業用資料の準備を想定している。公開サイトには公式問題本文を置かない。</p></main><script type="application/json" id="print-manifest">'+manifestJson+'</script>'
write('print-prepare.html','配布セットの印刷準備',body,scripts='<script src="assets/vendor/pdf-lib.min.js"></script><script type="module" src="assets/print-packets.mjs"></script>')
# Keep source attribution synchronized with the five-day allocation.
body='<main class="document"><a href="index.html">教材一覧</a><h1>問題の出典</h1><p>公式過去問は大学入試センターの公開PDFを使用する。説明・導入練習・解説・ラボは本教材用に作成したもの。</p><h2>授業で扱う過去問</h2><ul>'
for l in lessons:
 for u in l['units']:
  if u['type']=='past':body+=f'<li>第{l["number"]}回：{e(u["title"])}／{e(u["source"])} <a href="{e(u["url"],quote=True)}" target="_blank" rel="noopener">公式PDF</a></li>'
body+='</ul><h2>自主課題</h2><p>各課題に年度・設問と、大学入試センターの公式問題・正解へのリンクを記載している。最小値探索は第5回後の発展課題である。</p></main>'
write('sources.html','問題の出典',body)

# Synchronize attribution categories when the curriculum is regenerated.
path=D/'assets/source-catalogue.json'
if path.exists():
 catalogue=json.loads(path.read_text())
 assigned={u['id']:l['number'] for l in lessons+[practice] for u in l['units']}
 for item in catalogue:
  n=assigned.get(item['ID'],0);item['利用区分']=f'第{n}回授業' if n else '自主課題'
 path.write_text(json.dumps(catalogue,ensure_ascii=False,indent=2))

# Version browser entry points to avoid mixing cached earlier assets with current HTML.
import re
for page in D.glob('*.html'):
 text=page.read_text()
 text=re.sub(r'((?:href|src)="assets/[^"?]+\.(?:css|mjs|js))(")',r'\1?v=20261218-8b\2',text)
 text=re.sub(r"(from ['\"]\./assets/[^'\"]+\.mjs)(['\"])",r'\1?v=20261218-8b\2',text)
 page.write_text(text)
