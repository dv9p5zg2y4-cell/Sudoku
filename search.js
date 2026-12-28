(function(root){
const L=typeof module==='object'?require('./logic').SudokuLogic:root.SudokuLogic;
const K=typeof module==='object'?require('./links').LinkCore:root.LinkCore;
const G=typeof module==='object'?require('./general').GeneralCore:root.GeneralCore;
const tiers=[['Naked Single','Hidden Single','Pointing','Claiming'],['Naked Pair','Hidden Pair','Naked Triple','Hidden Triple','Naked Quad','Hidden Quad'],['X-Wing','Swordfish','Jellyfish','XY-Wing','XYZ-Wing','W-Wing','Skyscraper','Two-String Kite','Coloring Trap','Coloring Wrap'],['Finned X-Wing','Finned Swordfish','ALS-XZ']];
function stage(b,c,i){if(i<4)return L.inspect(b,c,false,true,tiers[i]);if(i===4)return {steps:K.inspect(b,c)};if(i===5)return G.inspect(b,c,{maxAssumptions:729,maxSteps:100});throw Error('Invalid stage');}
function search(b,c,{maxStage=5,accept=()=>true}={}){for(let i=0;i<=maxStage;i++){const r=stage(b,c,i);if(r.error)return r;const steps=r.steps.filter(accept);if(steps.length)return {stage:i,steps,truncated:!!r.truncated};}return {steps:[],exhaustedThrough:maxStage};}
root.AdaptiveSearch={tiers,stage,search};})(typeof module==='object'?module.exports:globalThis);
