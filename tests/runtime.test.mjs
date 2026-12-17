import assert from 'node:assert/strict';import {runProgram} from '../assets/dncl-runtime.mjs';import {SUMMER_LESSONS,summerProgram} from '../assets/summer-catalogue.mjs';
let count=0;const out=(code,options)=>{count++;return runProgram(code,options).frames.at(-1).output;};
assert.deepEqual(out('x = 3\nx = x + 2\n表示する(x)'),['5']);
for(let n=1;n<=30;n++)assert.deepEqual(out(`s = 0\ni を 1 から ${n} まで 1 ずつ増やしながら繰り返す:\n    s = s + i\n表示する(s)`),[String(n*(n+1)/2)]);
for(let x=0;x<=100;x++)assert.deepEqual(out(`x = ${x}\nもし x >= 80 ならば:\n    表示する("A")\nそうでなくもし x >= 60 ならば:\n    表示する("B")\nそうでなければ:\n    表示する("C")`),[x>=80?'A':x>=60?'B':'C']);
assert.deepEqual(out('A=[5,8,3]\nA[1]=A[1]+4\n表示する(A)'),['[5, 12, 3]']);assert.deepEqual(out('A=[5,8,3]\nA[1]=A[1]+4\n表示する(A)',{arrayBase:1}),['[9, 8, 3]']);
assert.deepEqual(out('s=0\ni を 5 から 1 まで 1 ずつ減らしながら繰り返す:\n    s=s+i\n表示する(s)'),['15']);
assert.deepEqual(out('s=0\ni を 1 から 3 まで繰り返す:\n    j を 1 から 2 まで繰り返す:\n        s=s+i*j\n表示する(s)'),['18']);
assert.deepEqual(out('i=0\ni < 3 の間繰り返す:\n    i=i+1\n表示する(i)'),['3']);
assert.deepEqual(out('x=【整数を入力】\ny=整数入力()\n表示する(x+y)',{input:[7,8]}),['15']);
assert.deepEqual(out('A=配列(3,0)\nA[2]=4\n表示する(要素数(A), max(A[0], A[2]), 商(17,5), 17%5)'),['3, 4, 3, 2']);
assert.deepEqual(out('表示する("a,b", "#test", "x=3")'),['a,b, #test, x=3']);
assert.deepEqual(out('もし 偽 かつ 未定義 > 0 ならば:\n    表示する(1)\nそうでなければ:\n    表示する(0)'),['0']);
const errors=['x =','表示する(x)','x=1/0','A=[1]\n表示する(A[1])','もし 真 ならば:\n表示する(3)','x=1\n    y=2','表示する(globalThis.alert(1))','x=配列(101,0)','もし x=1 ならば:\n    表示する(2)','x=整数入力()','x=1\n真 の間繰り返す:\n    x=x+1'];
for(const code of errors){assert.throws(()=>runProgram(code));count++;}
const summer=[];for(let g=0;g<SUMMER_LESSONS.length;g++)for(let i=0;i<SUMMER_LESSONS[g].items.length;i++){const ex=summerProgram(g,i);let r;try{r=runProgram(ex.code,{arrayBase:ex.arrayBase});}catch(err){console.error(ex.title,ex.code);throw err;}const original=ex.reference.frames.at(-1).vars,last=r.frames.at(-1).vars;const ignored=new Set(['i','j','buin','kougeihin']);for(const [key,value]of Object.entries(original)){if(ignored.has(key))continue;assert.ok(key in last,`${ex.id}: ${key}がありません`);const expected=Array.isArray(value)&&value[0]==='—'?value.slice(1):value;assert.deepEqual(last[key],expected,`${ex.id} ${key}`);}summer.push(ex.id);count++;}
const r=runProgram('x=1\nx=x+2');r.frames.at(-1).vars.x=99;assert.equal(r.frames[1].vars.x,1);

assert.deepEqual(out('表示する(\"←−≧【整数を入力】\")'),['←−≧【整数を入力】']);

assert.deepEqual(out('ｘ＝３\nｘ＝ｘ×２\n表示する（ｘ）'),['6']);
assert.deepEqual(out('x=60\nもしx>=60ならば:\n    表示する("合格")'),['合格']);
for(let seed=1;seed<=40;seed++){const values=Array.from({length:seed%7+1},(_,i)=>(seed*17+i*13)%47-20),max=Math.max(...values);for(const base of [0,1]){const code=`A=[${values}]\nbest=${base}\ni を ${base+1} から 要素数(A)-1+${base} まで繰り返す:\n    もし A[i] > A[best] ならば:\n        best=i\n表示する(best,A[best])`;assert.deepEqual(out(code,{arrayBase:base}),[`${values.indexOf(max)+base}, ${max}`]);}}
assert.deepEqual(out('i を 0 から 1 まで繰り返す:\n    j を 0 から 2 まで繰り返す:\n        表示する(i,j)'),['0, 0','0, 1','0, 2','1, 0','1, 1','1, 2']);
const{WINTER_PROGRAMS}=await import('../assets/winter-programs.mjs');
const expected={assign:'5',branch:'合格',sum:'6','array-total':'20',array:'3, 4',group:'27, 17',max:'3, 12',P01:'2, 1, 2, 717',P04:'3',free:'DNCL'};
for(const ex of WINTER_PROGRAMS)assert.equal(out(ex.code,{arrayBase:ex.arrayBase,input:ex.input?.split(',').map(Number)??[]}).at(-1),expected[ex.id]);
console.log(JSON.stringify({passed:true,cases:count,summerExamples:summer.length,winterPrograms:WINTER_PROGRAMS.length}));
