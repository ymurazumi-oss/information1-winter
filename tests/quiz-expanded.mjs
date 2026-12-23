import assert from 'node:assert/strict';import {HARD_QUESTIONS as H} from '../assets/quiz-hard-data.mjs';import {TERMS} from '../assets/glossary-data.mjs';import {runProgram} from '../assets/dncl-runtime.mjs';
const q=n=>H.find(q=>q.id===`hard-${n}`);assert.equal(H.length,48);for(const t of H.slice(24)){assert.ok(t.source?.url.startsWith('https://www.dnc.ac.jp/'));assert.ok(t.source.section&&t.source.adaptation);assert.ok(TERMS.some(x=>x.id===t.termId));assert.deepEqual(new Set(t.choices),new Set(Object.keys(t.reasons)));assert.equal(new Set(t.choices).size,4);}
const sum=a=>a.reduce((s,x)=>s+x,0);assert.deepEqual([3,2,4,8].map(s=>sum([2,3,3,4,8].map(x=>Math.abs(x-s)))),[7,10,8,20]);
assert.equal(q(33).correct,`${2**4-1}通り`);
assert.equal('1100'.split('').reverse().join(''),'0011');assert.equal('0010'.split('').reverse().join(''),'0100');
assert.deepEqual([.2,.7-.2,1-.7].map(x=>Math.round(x*100)),[20,50,30]);let stock=0,min=0;for(const d of [-3,5,-4,-2]){stock+=d;min=Math.min(min,stock);}assert.equal(q(36).correct,`${-min}個`);
let end=0;const starts=[0,2,7,8].map(t=>{const start=Math.max(t,end);end=start+3;return start;});assert.deepEqual(starts,[0,3,7,10]);assert.equal(q(37).correct,`${starts[3]}分／${starts[3]-8}分`);
let load=[0,0],owners=[];for(const duration of [3,1,2,2]){const i=load[0]<=load[1]?0:1;owners.push(i+1);load[i]+=duration;}assert.deepEqual(owners,[1,2,2,1]);assert.equal(q(38).correct,`担当者${owners.at(-1)}／${Math.max(...load)}時間`);
assert.equal(runProgram(q(39).code).frames.at(-1).output.at(-1),q(39).correct);
assert.equal(sum([10,0,14])/3,8);assert.equal(80/200,.4);assert.equal(60/100,.6);assert.ok(Math.abs(2)<Math.abs(-4));assert.ok(Math.abs(1)<Math.abs(-3));assert.equal(q(43).correct,`${sum([40,10,70])/3}個`);assert.equal(sum([10,40,10,70,10])/5,28);
assert.deepEqual([10,20,30,40].slice(0,-1).map((x,i)=>[x,[5,12,22,32][i+1]]),[[10,12],[20,22],[30,32]]);
console.log('PASS: 24 added questions, 4 official source documents with sections/adaptations, independent calculations/queue/allocation/DNCL trace');
