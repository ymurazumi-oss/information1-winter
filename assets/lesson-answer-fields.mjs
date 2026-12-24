// IDは保存済み解答との対応に使う。並べ替える場合もIDを変更しない。
const text=(id,label,unit='')=>({id,label,unit,type:'text'});
const prose=(id,label)=>({id,label,type:'textarea'});
const radio=(id,label,options)=>({id,label,type:'radio',options});
const compare=(id='check')=>[radio(id,'予想との比較',[['same','予想と一致した'],['different','予想と違っていた']]),{...prose(id+'-correction','予想と違った箇所と、正しい値'),showWhen:{field:id,value:'different'}}];
export const LESSON_ANSWER_FIELDS={
assign:{1:[text('tanka','1行目：tanka'),text('kosuu','2行目：kosuu'),text('daikin','3行目：daikin'),text('output','4行目の表示')],2:compare(),3:[text('code','変更した行のコード'),text('price','表示された代金','円')]},
chain:{1:[text('line1','1行目の後のokane'),text('line2','2行目の後のokane'),text('line3','3行目の後のokane')],2:[text('prediction','表示の予想'),text('result','実行した結果')],3:[text('before','変更前の途中の値（順に）'),text('after','変更後の途中の値（順に）'),radio('comparison','最後の表示は',[['same','同じ'],['different','異なる']])]},
branch:{1:[text('59','59点の予想'),text('60','60点の予想'),text('61','61点の予想')],2:[text('59','59点の表示'),text('60','60点の表示'),text('61','61点の表示')],3:[text('ge','>=を使う条件式'),text('gt','>を使う条件式'),text('60','60点の表示'),text('61','61点の表示')]},
grade:{1:[text('a','アに入る条件式'),text('i','イに入る条件式')],2:[text('59','59点の表示'),text('60','60点の表示'),text('79','79点の表示'),text('80','80点の表示')],3:[text('prediction','85点で表示する文字の予想'),prose('reason','先に選ばれる分岐と、その理由')]},
sum:{1:[1,2,3,4,5].map(n=>text('day'+n,n+'日目の加算後のgoukei')),2:[text('prediction','最後の表示の予想'),...compare()],3:[text('total','10日間の合計','個')]},
'sum-debug':{1:[text('values','1～5日目の加算後の値（順に）'),prose('reason','前問と異なる理由')],2:[text('line','移した行のコード'),prose('indent','字下げをどう変えたか')],3:[text('total','表示された合計'),prose('reason','goukeiを0にする回数と、合計が残る理由')]},
'array-read':{1:[text('expression','3日目を取り出す式（Ninzu[ ]の形）'),text('value','3日目の人数','人')],2:[text('result','表示された人数','人'),...compare()],3:[text('first-expression','1日目を取り出す式'),text('first-value','1日目の人数','人'),text('last-expression','5日目を取り出す式'),text('last-value','5日目の人数','人')]},
'array-update':{1:[text('array','更新後の配列の予想（[ ]の形）'),text('output','3行目の表示の予想')],2:[text('day','人数が変わった日','日目'),text('before','変更前の人数','人'),text('after','変更後の人数','人')],3:[text('line','書き換えた行のコード'),text('array','表示された配列')]},
array:{1:[text('first','最初に表示する日と人数'),text('last','最後に表示する日と人数'),text('count','表示回数の予想','回')],2:[text('count','実際の表示回数','回'),...compare()],3:[text('last','最後に表示する日と人数'),text('count','表示回数','回')]},
'array-total':{1:[1,2,3,4,5].map(n=>text('day'+n,n+'日目までの合計','人')),2:[text('total','計算した合計','人'),text('mean','計算した平均','人'),radio('comparison','表示された合計と計算は',[['same','一致した'],['different','一致しなかった']])],3:[text('mean','表示された平均','人'),radio('comparison','計算した平均と',[['same','一致した'],['different','一致しなかった']])]},
'array-count':{1:[text('days','該当するのは何日目か'),text('count','該当する日数','日'),text('total','人数の合計','人')],2:[text('count','countを1増やす式'),text('total','goukeiへその日の人数を足す式')],3:[text('ge-count','10人以上：日数','日'),text('ge-total','10人以上：人数の合計','人'),text('gt-count','10人より多い：日数','日'),text('gt-total','10人より多い：人数の合計','人')]},
'array-debug':{1:[text('indices','iに入る添字（小さい順に）'),text('day','集計されないのは何日目か','日目')],2:[text('expression','変更後の終点の式'),text('total','表示された合計','人')],3:[text('total','表示された合計','人'),radio('check','59人に',[['yes','なった'],['no','ならなかった']])]}
};
