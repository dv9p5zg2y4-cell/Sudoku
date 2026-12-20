(function(root){
const A=typeof module==='object'?require('./analysis-core.js').AnalysisCore:root.AnalysisCore;
const L=typeof module==='object'?require('./logic.js').SudokuLogic:root.SudokuLogic;
const copy=x=>JSON.parse(JSON.stringify(x));
function state(p){return {board:p.board.slice(),notes:p.notes.map(a=>a.slice())}}
function create(p){return {version:1,head:0,nodes:[{id:0,parent:null,kind:'initial',state:state(p)}]}}
function append(h,p,kind,meta={},force=false){const s=state(p),old=h.nodes[h.head].state;if(!force&&JSON.stringify(s)===JSON.stringify(old))return h.head;const id=h.nodes.length;h.nodes.push({id,parent:h.head,kind,meta:copy(meta),state:s});h.head=id;return id}
function restore(h,id){if(!Number.isInteger(id)||!h.nodes[id])throw Error('Unknown history node');h.head=id;return copy(h.nodes[id].state)}
function path(h){let a=[],i=h.head;while(i!==null){const n=h.nodes[i];a.push(n);i=n.parent}return a.reverse()}
function diagnose(h){const nodes=path(h),r=A.traceHistory(nodes.map(n=>n.state));return {...r,originId:r.origin===null?null:nodes[r.origin].id,restoreId:r.restore===null?null:nodes[r.restore].id}}
function inferNotes(before,after){const removed=[],added=[];for(let i=0;i<81;i++){if(before.board[i]||after.board[i])continue;for(const d of before.notes[i])if(!after.notes[i].includes(d))removed.push([i,d]);for(const d of after.notes[i])if(!before.notes[i].includes(d))added.push([i,d]);}const a=L.inspect(before.board);const key=([i,d])=>i+':'+d;const keys=new Set(removed.map(key));const matches=(a.steps||[]).filter(s=>s.remove.length&&s.remove.some(x=>keys.has(key(x)))).map(s=>({type:s.type,focus:s.focus,matched:s.remove.filter(x=>keys.has(key(x))),complete:s.remove.every(x=>keys.has(key(x)))}));return {removed,added,matches,status:'inferred',basis:'basic candidates; manual notes are not constraints'}}
root.SudokuHistory={create,append,restore,path,diagnose,inferNotes};})(typeof module==='object'?module.exports:globalThis);
