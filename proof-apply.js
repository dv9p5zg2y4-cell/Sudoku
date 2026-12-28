(function(root){
const L=typeof module==='object'?require('./logic').SudokuLogic:root.SudokuLogic;
const H=typeof module==='object'?require('./history').SudokuHistory:root.SudokuHistory;
const D=typeof module==='object'?require('./layer-domain').LayerDomain:root.LayerDomain;
const V=typeof module==='object'?require('./proof-verifier').ProofVerifier:root.ProofVerifier;
function prepare(p,expected,result,proof){
 if(!expected.analysis||p.setup||p.id!==expected.problem||p.timeline.head!==expected.head||JSON.stringify(p.nums)!==JSON.stringify(expected.board)||JSON.stringify(p.notes)!==JSON.stringify(expected.manual))throw Error('盤面が変更されました');
 const b=p.nums.slice(),notes=p.notes.map(a=>a.slice()),domain=D.build(b,notes,p.timeline,1),c=domain.candidates;
 const valid=a=>Array.isArray(a)&&a.length===2&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<81&&Number.isInteger(a[1])&&a[1]>=1&&a[1]<=9&&!b[a[0]]&&c[a[0]].includes(a[1]);
 const remove=result.remove,place=result.place;if(!Array.isArray(remove)||!remove.every(valid)||new Set(remove.map(a=>a.join(':'))).size!==remove.length|| (place?!valid(place)||remove.length:!remove.length))throw Error('適用できない帰結');
 const key=a=>a.map(x=>x.join(':')).sort().join('|');const r=proof?null:L.inspect(b,c,false,true);const match=r&&!r.error&&r.steps.find(s=>place?JSON.stringify(s.place)===JSON.stringify(place):!s.place&&key(s.remove)===key(remove));
 const verified=proof&&V.verify(p.givens||p.timeline.nodes[0].state.board,b,c,proof,domain.requiresUniqueness)&&JSON.stringify(proof.consequence)===JSON.stringify(result);
 if(proof&&!verified)throw Error("証明の再検証に失敗");
 if(!match&&!verified)throw Error('この証明の履歴再生は未対応です。自分で続けてください。');
 if(place){b[place[0]]=place[1];notes[place[0]]=[];}else for(const [i,d] of remove)notes[i]=notes[i].filter(x=>x!==d);
 if(proof&&(proof.version!==1||(proof.system==="uniqueness"&&!expected.options?.uniqueOnly)||JSON.stringify(proof.before.board)!==JSON.stringify(expected.board)||JSON.stringify(proof.before.candidates)!==JSON.stringify(expected.candidates)||JSON.stringify(proof.consequence)!==JSON.stringify(result)))throw Error("証明と観測状態が一致しません");
 const timeline=structuredClone(p.timeline);H.append(timeline,{board:b,notes},place?'number':'assist',{assisted:true,remove,place,method:verified?proof.method:match.type,source:'integrated-observation',basis:verified?'certificate-revalidated':'legacy-revalidated',proof:proof?structuredClone(proof):null},true);
 if(!place){const next=D.build(b,notes,timeline,1);if(remove.some(([i,d])=>next.candidates[i].includes(d)))throw Error('履歴再検証に失敗');}
 return {nums:b,notes,timeline,affected:[...new Set(place?[place[0]]:remove.map(a=>a[0]))]};
}
root.ProofApply={prepare};})(typeof module==='object'?module.exports:globalThis);
