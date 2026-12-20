/* Pure, non-mutating logical analysis. No guessing. */
(function(root){
const digits=[1,2,3,4,5,6,7,8,9], range=Array.from({length:9},(_,i)=>i), units=[...range.map(r=>range.map(c=>r*9+c)),...range.map(c=>range.map(r=>r*9+c)),...range.map(b=>range.map(k=>(Math.floor(b/3)*3+Math.floor(k/3))*9+b%3*3+k%3))];
const peers=Array.from({length:81},(_,i)=>new Set(units.filter(u=>u.includes(i)).flat().filter(j=>j!==i)));
function candidates(board){return board.map((n,i)=>n?[]:digits.filter(d=>![...peers[i]].some(j=>board[j]===d)))}
function combos(a,k){if(!k)return [[]];return a.flatMap((v,i)=>combos(a.slice(i+1),k-1).map(t=>[v,...t]))}
function inspect(board,c=candidates(board)){
if(board.some((n,i)=>n&&[...peers[i]].some(j=>board[j]===n))||c.some((a,i)=>!board[i]&&!a.length)||units.some(u=>digits.some(d=>!u.some(i=>board[i]===d||c[i].includes(d)))))return {error:'盤面または候補に矛盾があります'};
const structures=[],steps=[],seen=new Set();function add(type,focus,remove=[],place=null,unit=[]){const key=JSON.stringify([type,focus.slice().sort((a,b)=>a-b),remove.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),place]);if(!seen.has(key)){seen.add(key);const item={type,focus,remove,place,unit};structures.push(item);if(remove.length||place)steps.push(item)}}
c.forEach((a,i)=>{if(a.length===1)add('Naked Single',[i],[],[i,a[0]])});
for(const u of units)for(const d of digits){const a=u.filter(i=>c[i].includes(d));if(a.length===1)add('Hidden Single',a,[],[a[0],d],u)}
for(let a=0;a<27;a++)for(let b=0;b<27;b++){if((a<18)===(b<18))continue;const u=units[a],v=units[b];for(const d of digits){const f=u.filter(i=>c[i].includes(d));if(f.length>=2&&f.every(i=>v.includes(i)))add(a>=18?'Pointing':'Claiming',f,v.filter(i=>!u.includes(i)&&c[i].includes(d)).map(i=>[i,d]),null,u)}}
for(let k=2;k<=4;k++)for(const u of units){const empty=u.filter(i=>!board[i]);for(const f of combos(empty.filter(i=>c[i].length>=2&&c[i].length<=k),k)){const ds=[...new Set(f.flatMap(i=>c[i]))];if(ds.length===k)add('Naked '+['','','Pair','Triple','Quad'][k],f,empty.filter(i=>!f.includes(i)).flatMap(i=>c[i].filter(d=>ds.includes(d)).map(d=>[i,d])),null,u)}
for(const ds of combos(digits.filter(d=>!u.some(i=>board[i]===d)),k)){const loc=ds.map(d=>empty.filter(i=>c[i].includes(d)));if(loc.some(a=>a.length<2))continue;const f=[...new Set(loc.flat())];if(f.length===k)add('Hidden '+['','','Pair','Triple','Quad'][k],f,f.flatMap(i=>c[i].filter(d=>!ds.includes(d)).map(d=>[i,d])),null,u)}}return {steps,structures};}
function analyze(board){const c=candidates(board),trace=[];for(let k=0;k<730;k++){const result=inspect(board,c);if(result.error)return {...result,candidates:c,trace};const step=result.steps[0];if(!step||step.place)return {candidates:c,trace,next:step||null};trace.push(step);for(const [i,d] of step.remove)c[i]=c[i].filter(n=>n!==d)}return {candidates:c,trace,next:null}}
root.SudokuLogic={candidates,inspect,analyze};})(typeof module==='object'?module.exports:globalThis);
