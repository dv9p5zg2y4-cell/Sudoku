(function(root){
const L=typeof module==='object'?require('./logic').SudokuLogic:root.SudokuLogic;
const H=typeof module==='object'?require('./history').SudokuHistory:root.SudokuHistory;
const A=typeof module==='object'?require('./analysis-core').AnalysisCore:root.AnalysisCore;
const key=a=>a.join(':');
function inspectNode(prev,n){const b=prev.state.board,a=n.state.board,changes=a.flatMap((d,i)=>d&&d!==b[i]?[[i,d]]:[]),removed=b.flatMap((d,i)=>!d&&!a[i]?prev.state.notes[i].filter(x=>!n.state.notes[i].includes(x)).map(x=>[i,x]):[]);if(!changes.length&&!removed.length)return null;
const assisted=!!n.meta?.assisted,viable=!!A.solve(b,1).count,afterViable=!!A.solve(a,1).count;const c=L.candidates(b),r=viable?L.inspect(b,c,false,true):{steps:[]};const steps=r.steps||[],keys=new Set(removed.map(key));let matches=[];
if(changes.length===1&&b[changes[0][0]]===0&&b.every((v,i)=>!v||v===a[i]))matches=steps.filter(s=>s.place&&key(s.place)===key(changes[0]));else if(!changes.length&&b.every((v,i)=>v===a[i]))matches=steps.filter(s=>s.remove.length&&s.remove.every(x=>keys.has(key(x))));
return {id:n.id,assisted,viable,afterViable,changes,removed,methods:[...new Set(matches.map(s=>s.type))],status:!viable?'premise-inconsistent':!afterViable?'incompatible':matches.length?'compatible-pattern':'unclassified',basis:'basic-candidates',actualReasoning:'unknown'};}
function collect(h,limit=30){const p=H.path(h),out=[];for(let i=p.length-1;i>0&&out.length<limit;i--){const r=inspectNode(p[i-1],p[i]);if(r)out.push(r);}return out;}
root.LogicalTrace={collect,inspectNode};})(typeof module==='object'?module.exports:globalThis);
