/* Read-only domain adapter. Legacy metadata is not a proof certificate. */
(function(root){
const L=typeof module==='object'?require('./logic').SudokuLogic:root.SudokuLogic;
const S=typeof module==='object'?require('./assist').SudokuAssist:root.SudokuAssist;
const P=typeof module==='object'?require('./shared-progress').SharedProgress:root.SharedProgress;
const H=typeof module==='object'?require('./history').SudokuHistory:root.SudokuHistory;
const V=typeof module==='object'?require('./proof-verifier').ProofVerifier:root.ProofVerifier;
const key=([i,d])=>i*9+d;
function build(board,notes,timeline,layer){
 const accepted=new Map();let skipped=0,requiresUniqueness=false;const placements=[];
 for(const n of H.path(timeline)){
  const prev=n.parent===null?null:timeline.nodes[n.parent];if(!prev)continue;
  if(n.kind==='restart')requiresUniqueness=false;
  if(n.meta?.proof && n.meta.proof.consequence?.place){
   const c=S.layers(prev.state.board,[...accepted.values()])[1], q=n.meta.proof, a=q.consequence.place;
   const valid=Array.isArray(a)&&a.length===2&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<81&&!prev.state.board[a[0]]&&c[a[0]].includes(a[1])&&n.state.board.every((v,i)=>v===(i===a[0]?a[1]:prev.state.board[i]))&&V.verify(timeline.nodes[0].state.board,prev.state.board,c,q,requiresUniqueness);
   if(q.requiresUniqueness)requiresUniqueness=true;
   placements.push({id:n.id,verified:!!valid});if(!valid){skipped++;accepted.clear();}
  }
  if(n.kind==='restart' ||prev.state.board.some((v,i)=>v&&v!==n.state.board[i]))accepted.clear();
  for(let i=0;i<81;i++)for(const d of n.state.notes[i])if(!prev.state.notes[i].includes(d))accepted.delete(key([i,d]));
  if(!['assist','manual-proof'].includes(n.kind)||!n.meta?.remove?.length)continue;
  const claims=n.meta.remove;
  if(!Array.isArray(claims)||claims.some(a=>!Array.isArray(a)||a.length!==2||!Number.isInteger(a[0])||a[0]<0||a[0]>80||!Number.isInteger(a[1])||a[1]<1||a[1]>9)||JSON.stringify(prev.state.board)!==JSON.stringify(n.state.board)){skipped++;continue;}
  const c=S.layers(prev.state.board,[...accepted.values()])[1];
  const keys=new Set(claims.map(key));
  if(keys.size!==claims.length||claims.some(([i,d])=>!c[i].includes(d))||(n.kind==='manual-proof'&&claims.some(([i,d])=>!prev.state.notes[i].includes(d)||n.state.notes[i].includes(d)))){skipped++;continue;}
  const r=n.meta.proof?null:L.inspect(prev.state.board,c,false,true);
  const match=(n.meta.proof&&V.verify(timeline.nodes[0].state.board,prev.state.board,c,n.meta.proof,requiresUniqueness)&&JSON.stringify(n.meta.proof.consequence)===JSON.stringify({remove:claims,place:null}))||(!n.meta.proof&&!r.error&&r.steps.some(s=>s.remove.length===keys.size&&s.remove.every(a=>keys.has(key(a)))));
  if(!match){skipped++;continue;}
  if(n.meta.proof?.requiresUniqueness)requiresUniqueness=true;
  for(const a of claims)accepted.set(key(a),a);
 }
 const exclusions=[...accepted.values()];const layers=S.layers(board,exclusions);
 return {requiresUniqueness,candidates:layers[layer===2?2:1],exclusions,skipped,placements,manual:notes.map(a=>a.slice()),legacyCount:P.exclusions(timeline).length};
}
root.LayerDomain={build};})(typeof module==='object'?module.exports:globalThis);
