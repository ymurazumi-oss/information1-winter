import assert from 'node:assert/strict';
import {QUESTIONS} from '../assets/quiz-data.mjs';import {HARD_QUESTIONS as H} from '../assets/quiz-hard-data.mjs';import {runProgram} from '../assets/dncl-runtime.mjs';
assert.equal(H.length,48);assert.equal(new Set(H.map(q=>q.id)).size,48);assert.equal(new Set(H.map(q=>q.question)).size,48);
for(const q of H){const t=QUESTIONS.find(t=>t.id===q.termId);assert.ok(t);assert.equal(t.category,q.category);assert.equal(t.core,q.core);assert.equal(t.day,q.day);assert.equal(new Set(q.choices).size,4);assert.ok(q.choices.includes(q.correct));assert.deepEqual(new Set(Object.keys(q.reasons)),new Set(q.choices));assert.ok(Object.values(q.reasons).every(v=>v.length>10));}
for(const c of new Set(H.map(q=>q.category)))assert.equal(H.slice(0,24).filter(q=>q.category===c).length,4);
const find=term=>H.find(q=>q.term===term),out=s=>runProgram(s).frames.at(-1).output.at(-1);
assert.equal(find('ビット').correct,`${2**Math.ceil(Math.log2(45))-50}個`);
assert.equal(find('バイト').correct,`${200*100*24/8}バイト／${200*100*24*.5/120000}秒`);
assert.equal(find('パケット交換方式').correct,((2500+Math.ceil(2500/1000)*60)*8/40000).toFixed(2)+'秒');
assert.equal(16000*8/(8000*8),2);assert.equal(8000*16/(8000*8),2);
assert.equal(30/20000*10000,15);assert.equal(24/12000*10000,20);
const old=[10,12,12,14,172],fixed=[10,12,12,14,17.2],mean=a=>a.reduce((s,x)=>s+x,0)/a.length;assert.equal(old[2],fixed[2]);assert.ok(mean(old)>mean(fixed));
assert.equal(find('添字').correct,out(find('添字').code));
const init=find('初期化').code;assert.equal(out(init),'3');const repaired=init.replace('i を 0 から 2 まで繰り返す:\n    goukei = 0','goukei = 0\ni を 0 から 2 まで繰り返す:');assert.equal(out(repaired),'14');
const a='tokuten = 85\nkekka = 0\nもし tokuten >= 60 ならば:\n    kekka = 1\nそうでなくもし tokuten >= 80 ならば:\n    kekka = 2\n表示する(kekka)';const b=a.replace('そうでなくもし','もし');assert.equal(out(a),'1');assert.equal(out(b),'2');
for(let seat=1;seat<=20;seat++){const row=Math.floor((seat-1)/4)+1,col=(seat-1)%4+1;assert.equal((row-1)*4+col,seat);}assert.equal(Math.floor(7/4)+1,2);assert.equal(7%4+1,4);
const realCode=find('条件分岐').code;const realA=realCode.split('Aの処理\n')[1].split('\n\nBの処理')[0],realB=realCode.split('Bの処理\n')[1];assert.equal(out('tokuten = 85\n'+realA+'\n表示する(結果)'),'合格');assert.equal(out('tokuten = 85\n'+realB+'\n表示する(結果)'),'優良');
console.log('PASS: 48 hard items, 6 fields, all four option reasons, stable glossary mapping, independent calculations and DNCL execution');
