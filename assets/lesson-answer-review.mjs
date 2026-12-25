// 設問別の解説と、答えが一意に決まる欄の確認。保存キー・入力値は変更しない。
const n=(expected,hint)=>({kind:'number',expected,hint});
const list=(expected,hint,set=false)=>({kind:'list',expected,hint,set});
const output=(expected,hint)=>({kind:'output',expected,hint});
const choice=(expected,hint)=>({kind:'choice',expected,hint});
const part=(answer,checks={})=>({answer,checks});
export const ANSWER_REVIEW={
assign:{
1:part('1行目はtanka = 120、2行目はkosuu = 3、3行目はdaikin = 360。4行目の表示は360。代入は右辺を計算してから左辺へ保存する。',{tanka:n(120,'1行目の単価120を確認する。'),kosuu:n(3,'2行目の個数3を確認する。'),daikin:n(360,'120 × 3を計算する。'),output:n(360,'4行目はdaikinの値を表示する。')}),
2:part('元のコードの実行結果はtanka = 120、kosuu = 3、daikin = 360、出力360。（1）の自分の予想と比べ、違う欄があればその正しい値を記録する。予想との比較には個人差があるため自動判定しない。'),
3:part('変更例：kosuu = 5。表示は600、代金は600円。個数を変えた後、120 × 5を改めて計算する。コードは同じ処理になる別の書き方でもよい。',{price:n(600,'個数を5に変更し、単価120との積を確認する。')})},
chain:{
1:part('okaneは1000 → 750 → 1250と変わる。各行の右辺では、その行の直前の値を使う。',{line1:n(1000,'最初に1000を保存する。'),line2:n(750,'1000から250を引く。'),line3:n(1250,'2行目の後の750に500を足す。')}),
2:part('予想・実行結果ともに1250。表示する行は、支払いと入金が終わった後に実行される。',{prediction:n(1250,'1000 − 250 ＋ 500を確認する。'),result:n(1250,'元のコードでは3行目のokaneが表示される。')}),
3:part('変更前：1000 → 750 → 1250。変更後：1000 → 1500 → 1250。途中の値は異なるが、最後の表示は同じ1250。',{before:list([1000,750,1250],'支払いを先に行う順に追う。'),after:list([1000,1500,1250],'入金を先に行う順に追う。'),comparison:choice('same','途中の値ではなく、最後の1250同士を比べる。')})},
branch:{
1:part('59点は不合格、60点と61点は合格。>=は境界の60も含む。',{'59':output('不合格','59 >= 60は成り立たない。'),'60':output('合格','60 >= 60は成り立つ。'),'61':output('合格','61 >= 60は成り立つ。')}),
2:part('59点：不合格、60点：合格、61点：合格。得点を変更するたびに最後まで実行する。',{'59':output('不合格','条件がtokuten >= 60か確認する。'),'60':output('合格','>=は60を含む。>との違いを確認する。'),'61':output('合格','61は60以上である。')}),
3:part('条件式の例：tokuten >= 61、tokuten > 60。得点を整数として扱うと同じ判定になる。60点は不合格、61点は合格。コードは条件の意味と境界の実行結果で照合する。',{'60':output('不合格','新しい合格基準は61点以上。60を含めない。'),'61':output('合格','新しい条件が61を含むことを確認する。')})},
grade:{
1:part('条件式の例：アはtokuten >= 80、イはtokuten >= 60。イに到達する時点で80点未満である。意味が同じ条件式でもよい。'),
2:part('59点：C、60点：B、79点：B、80点：A。二つの0を条件式へ置き換えた上で実行する。',{'59':output('C','60点未満は最後の分岐へ進む。'),'60':output('B','60以上80未満はB。イの境界を確認する。'),'79':output('B','80未満なので最初の分岐を通らず、次の条件を調べる。'),'80':output('A','80以上は最初の分岐でAになる。')}),
3:part('B。85点は最初の「60点以上」を満たす。最初に成り立った分岐だけを実行するので、次の「80点以上」の判定には進まない。理由はこの分岐の順序を説明できているか照合する。',{prediction:output('B','最初に満たす条件が60点以上であることを確認する。')})},
sum:{
1:part('加算後は1、3、6、10、15。前日までの合計に、その日のiを足す。',Object.fromEntries([1,3,6,10,15].map((v,i)=>['day'+(i+1),n(v,'前日までの合計に'+(i+1)+'を足す。')]))),
2:part('最後の表示は15。1 + 2 + 3 + 4 + 5 = 15。予想との比較は、自分の（1）の記録を使って行う。',{prediction:n(15,'1日目から5日目までを加算する。')}),
3:part('終点を10に変更すると、1から10までの合計は55個。終点の10も繰り返しに含む。',{total:n(55,'1～10を足す。goukei = 0は繰り返しの前に一度だけ置く。')})},
'sum-debug':{
1:part('加算直後の値は1、2、3、4、5。繰り返しのたびにgoukei = 0を実行するため、前日までの合計が失われる。',{values:list([1,2,3,4,5],'毎回0へ戻した後、その日のiだけを足している。')}),
2:part('goukei = 0を繰り返しの前へ移し、行頭の字下げをなくす。初期化を一度だけ行い、加算する行は繰り返しの内側に残す。'),
3:part('表示は15。goukeiを0にする処理が最初の一度だけになるため、前日までの合計が残り、1～5を累積できる。',{total:n(15,'初期化が繰り返しの外にあり、加算は内側にあるか確認する。')})},
'array-read':{
1:part('式の例：Ninzu[2]、人数は10人。添字0が1日目なので、3日目の添字は2。',{value:n(10,'配列の3番目の値を読む。添字3ではない。')}),
2:part('表示は10人。Ninzu[2]は3日目の10を取り出す。予想との比較は自分の記録と行う。',{result:n(10,'添字2の要素が10であることを確認する。')}),
3:part('式の例：1日目はNinzu[0]で8人、5日目はNinzu[4]で14人。日数から1を引いた値が添字になる。',{'first-value':n(8,'最初の要素、添字0を読む。'),'last-value':n(14,'最後の要素、添字4を読む。')})},
'array-update':{
1:part('更新後も3行目の表示も[8, 15, 10, 6, 14]。Ninzu[1]だけが12 + 3で15になる。',{array:list([8,15,10,6,14],'添字1の値だけに3を足す。'),output:list([8,15,10,6,14],'3行目は更新後の配列全体を表示する。')}),
2:part('変わったのは2日目。人数は12人から15人になる。添字1は2日目を示す。',{day:n(2,'添字1は2日目に対応する。'),before:n(12,'元の配列の2番目の値を確認する。'),after:n(15,'元の12に3を足す。')}),
3:part('書き換え例：Ninzu[4] = 11。元の配列から実行するので表示は[8, 12, 10, 6, 11]。2日目への加算行は置き換えるため、2日目は12のまま。',{array:list([8,12,10,6,11],'2行目を置き換え、5日目だけを11にする。')})},
array:{
1:part('最初は1, 8、最後は5, 14。表示は5回。iは0～4、表示する日はi + 1なので1～5になる。',{first:list([1,8],'添字0で表示する日は1、人数は8。'),last:list([5,14],'添字4で表示する日は5、人数は14。'),count:n(5,'要素数が5なので5回表示する。')}),
2:part('表示は1, 8／2, 12／3, 10／4, 6／5, 14の5組で5回。自分の予想との違いを記録する。',{count:n(5,'出力の行数を数える。日と人数の組で1回とする。')}),
3:part('最後は6, 9、表示は6回。要素数(Ninzu)も6になるため、他の行を変更せず6日目まで表示できる。',{last:list([6,9],'末尾に追加した6日目の人数9を確認する。'),count:n(6,'配列が6要素になったか確認する。')})},
'array-total':{
1:part('累積した合計は8、20、30、36、50人。順に8、12、10、6、14を足す。',Object.fromEntries([8,20,30,36,50].map((v,i)=>['day'+(i+1),n(v,'前日までの合計に'+[8,12,10,6,14][i]+'人を足す。')]))),
2:part('合計50人、平均10人。50 ÷ 5 = 10。表示された合計との比較は、実際の出力と自分の計算で行う。',{total:n(50,'8 + 12 + 10 + 6 + 14を計算する。'),mean:n(10,'合計50を要素数5で割る。')}),
3:part('表示される平均は10人。heikin = goukei / 要素数(Ninzu)と表示する(heikin)を字下げせず繰り返しの後へ追加する。全要素を足し終えた合計を使う。',{mean:n(10,'全要素の加算後に、合計50を要素数5で割る。')})},
'array-count':{
1:part('該当日は2・3・5日目、日数は3日、人数の合計は12 + 10 + 14 = 36人。10人ちょうどの日も含む。',{days:list([2,3,5],'10人以上なので3日目の10人も含める。',true),count:n(3,'12人、10人、14人の3日を数える。'),total:n(36,'該当する3日の人数12、10、14を足す。')}),
2:part('式の例：count = count + 1、goukei = goukei + Ninzu[i]。日数には1を、人数の合計にはその日の人数を足す。どちらも条件が成り立つ場合の字下げの内側へ置く。'),
3:part('10人以上：3日、36人。10人より多い：2日、26人。条件をNinzu[i] > 10へ変えると、10人ちょうどの3日目が除かれる。',{'ge-count':n(3,'>= 10では10人ちょうども含める。'),'ge-total':n(36,'12 + 10 + 14を計算する。'),'gt-count':n(2,'> 10では12人と14人の2日になる。'),'gt-total':n(26,'10人の日を除き、12 + 14を計算する。')})},
'array-debug':{
1:part('添字は0、1、2、3。集計されないのは5日目（添字4）。要素数5から2を引いた3が現在の終点になっている。',{indices:list([0,1,2,3],'終点は5 − 2 = 3で、始点・終点を両方含む。'),day:n(5,'添字4の要素が何日目か確認する。')}),
2:part('終点の式の例：要素数(Ninzu) - 1。合計は50人。要素数から1を引くと最後の添字4になる。6日目を追加する次の設問でも使える式にする。',{total:n(50,'添字0～4を集計しているか確認する。')}),
3:part('合計は59人。末尾の9を追加すると要素数が6、終点が5となり、6日分の50 + 9を集計する。',{total:n(59,'終点を固定値4にせず、要素数 − 1にしたか確認する。'),check:choice('yes','配列末尾に9を追加し、終点が要素数 − 1か確認する。')})}
};
export function checkAnswer(rule,raw){
const value=String(raw??'').normalize('NFKC').trim();
if(!value)return 'empty';
if(rule.kind==='choice')return value===rule.expected?'correct':'incorrect';
if(rule.kind==='output'){const normalized=value.replace(/^[「『"']|[」』"']$/g,'').trim();return normalized===rule.expected?'correct':'incorrect';}
let clean=value;
if(rule.kind==='number')clean=clean.replace(/\s*(?:円|人|個|回|日目|日)\s*$/,'').trim();
else clean=clean.replace(/日目|人/g,'').replace(/^\s*[\[(（]/,'').replace(/[\])）]\s*$/,'').trim();
if(rule.kind==='number'){
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean))return 'format';
 return Number(clean)===rule.expected?'correct':'incorrect';
}
if(!/^[+\-\d.\s,、・→\/]+$/.test(clean))return 'format';
const tokens=clean.split(/[\s,、・→\/]+/).filter(Boolean);
if(!tokens.length||tokens.some(t=>!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)))return 'format';
const actual=tokens.map(Number),expected=[...rule.expected];if(rule.set){actual.sort((a,b)=>a-b);expected.sort((a,b)=>a-b);}
return actual.length===expected.length&&actual.every((v,i)=>v===expected[i])?'correct':'incorrect';
}
export function mountPartReview(section,review,fields,getValues){
if(!review)return;const checks=Object.entries(review.checks),feedback=[];
for(const [id,rule] of checks){const wrap=section.querySelector(`[data-field-id="${id}"]`);if(!wrap)continue;const note=document.createElement('p');note.className='field-check-feedback';note.id=section.id+'-feedback-'+id;note.setAttribute('aria-live','polite');wrap.append(note);wrap.querySelectorAll('input,textarea').forEach(el=>{el.setAttribute('aria-describedby',note.id);const clear=()=>{note.textContent='';note.removeAttribute('data-result');};el.addEventListener('input',clear);el.addEventListener('change',clear);});feedback.push({id,rule,note,wrap});}
const tools=document.createElement('div');tools.className='part-review-tools';
if(checks.length){const button=document.createElement('button');button.type='button';button.className='button secondary small check-part';button.textContent='この設問の解答を確認';button.addEventListener('click',()=>{for(const {id,rule,note}of feedback){const result=checkAnswer(rule,getValues()[id]);note.dataset.result=result;const label=fields.find(f=>f.id===id)?.label||id;note.textContent=result==='empty'?label+'：未入力です。これまでの解答に記入済みの場合は、解答・解説と照合してください。':result==='correct'?label+'：正解です。':result==='format'?label+'：入力形式を自動確認できません。'+(rule.kind==='number'?'数値を一つ記入するか、':'数値を読点・カンマで区切るか、')+'解答・解説と照合してください。':label+'：再確認してください。'+rule.hint;}const first=feedback.find(f=>f.note.dataset.result!=='correct')||feedback[0];if(first){first.wrap.scrollIntoView({block:'nearest'});}});tools.append(button);}
const details=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div');details.className='part-answer';summary.textContent='この設問の解答・解説';body.className='part-answer-body';const p=document.createElement('p');p.textContent=review.answer;body.append(p);details.append(summary,body);details.addEventListener('toggle',()=>{if(details.open)requestAnimationFrame(()=>summary.scrollIntoView({block:'nearest'}));});tools.append(details);section.append(tools);
const manual=fields.filter(f=>!review.checks[f.id]&&!f.showWhen);if(manual.length){const note=document.createElement('p');note.className='manual-check-note';note.textContent='コード・理由・自分の予想との比較は、解答例と実行結果で照合してください。自動で正誤を判定しません。';section.append(note);}
}
