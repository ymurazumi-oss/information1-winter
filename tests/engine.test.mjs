import assert from 'node:assert/strict';
import {build,TASKS} from '../assets/lab-engine.mjs';
let cases=0;
function check(task,raw,expected){const r=build(task,raw),last=r.frames.at(-1);assert.deepEqual(last.output,expected);assert.equal(r.frames[0].line,null);assert.deepEqual(r.frames[0].vars,{});for(const f of r.frames.slice(1)){assert.ok(Number.isInteger(f.line)&&f.line>=0&&f.line<r.code.length);assert.ok(f.message.length>0);}const snapshot=JSON.stringify(r.frames[0]);last.vars.test=1;assert.equal(JSON.stringify(r.frames[0]),snapshot);cases++;return r;}
for(const x of [-100000,-1,0,3,100000])check('assign',String(x),[String(x+2)]);
for(let s=0;s<=100;s++)check('branch',String(s),[s>=60?'合格':'不合格']);
for(let n=1;n<=20;n++)check('sum',String(n),[String(n*(n+1)/2)]);
for(const a of [[0],[-5,-1,-3],[9,4,9,7],[5,9,4,12,7],[1,2,3,4,5,6,7,8],[0,0]]){const ref=Math.max(...a);check('max',a.join(','),[`${a.indexOf(ref)}, ${ref}`]);check('array',a.join(','),a.map((v,i)=>`${i}, ${v}`));}
for(let i=0;i<30;i++){const a=[i,i+1,i*2,i+3];check('group',a.join(','),[`${a[0]+a[2]}, ${a[1]+a[3]}`]);}
for(const [t,raw] of [['assign',''],['assign','1.5'],['assign','NaN'],['assign','1e2'],['assign','100001'],['branch','-1'],['branch','101'],['sum','0'],['sum','21'],['array',''],['array','1,,2'],['max','1,2,3,4,5,6,7,8,9'],['group','1,2,3'],['group','-1,2,3,4'],['unknown','3']]){assert.throws(()=>build(t,raw));cases++;}
const max=build('max','9,4,9,7');assert.equal(max.frames.at(-1).vars.best,0);const sum=build('sum','3');assert.deepEqual(sum.frames.filter(f=>f.line===2).map(f=>f.vars.total),[1,3,6]);const branch=build('branch','59');assert.ok(!branch.frames.some(f=>f.line===2));
assert.equal(Object.keys(TASKS).length,6);console.log(JSON.stringify({passed:true,cases,extraChecks:['strict maximum tie','running sums','unselected branch skipped','snapshots isolated']}));
