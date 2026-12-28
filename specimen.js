(function(root){
'use strict';
const ink='#526f60',blue='#63869c',orange='#b37d58';
const line=(x,y,X,Y,c=ink,d='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="1.5" ${d?'stroke-dasharray="4 3"':''} fill="none"/>`;
const dot=(x,y,c=ink)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
const rect=(x,y,w,h,c=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke="${c}" fill="${c}" fill-opacity=".09"/>`;
const cross=(x,y)=>line(x-4,y-4,x+4,y+4,orange)+line(x-4,y+4,x+4,y-4,orange);
const txt=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="11" fill="currentColor">${t}</text>`;
const grid=(x,y,n,m,s)=>Array.from({length:n+1},(_,i)=>line(x+i*s,y,x+i*s,y+m*s,'#aeb9b0')).join('')+Array.from({length:m+1},(_,i)=>line(x,y+i*s,x+n*s,y+i*s,'#aeb9b0')).join('');
const map=new Map();const put=(name,body)=>map.set(name,body);
put('Naked Single',rect(40,15,60,60)+Array.from({length:9},(_,i)=>i===4?dot(70,45):cross(50+i%3*20,25+Math.floor(i/3)*20)).join(''));
put('Hidden Single',grid(10,32,5,1,24)+[22,46,94,118].map(x=>cross(x,44)).join('')+dot(70,44));
for(const name of ['Pointing','Claiming'])put(name,grid(10,12,3,3,24)+rect(10,36,120,24,blue)+[22,46,70].map(x=>name==='Pointing'?dot(x,48):x===46?dot(x,48):dot(x,48)).join('')+(name==='Pointing'?[94,118].map(x=>cross(x,48)).join(''):[22,46,70].flatMap(x=>[24,72].map(y=>cross(x,y))).join('')));
for(const [word,n] of [['Pair',2],['Triple',3],['Quad',4]])for(const kind of ['Naked','Hidden']){let b='';for(let i=0;i<n;i++){const x=12+i*30;b+=rect(x,24,26,42)+txt(x+13,40,Array.from({length:n},(_,j)=>String.fromCharCode(97+j)).join(' '));if(kind==='Hidden')b+=cross(x+13,55);}put(kind+' '+word,b+line(12,18,12+n*30-4,18,blue));}
for(const [name,n] of [['X-Wing',2],['Swordfish',3],['Jellyfish',4]]){let b=grid(20,8,5,5,18);const rows=Array.from({length:n},(_,i)=>i),cols=rows;for(const r of rows){b+=line(20,17+r*18,110,17+r*18);for(const c of cols)b+=dot(29+c*18,17+r*18);}for(const c of cols)b+=line(29+c*18,8,29+c*18,98,blue,true)+cross(29+c*18,89);put(name,b);}
put('XY-Wing',rect(51,8,38,24)+txt(70,24,'a b')+rect(10,45,38,24)+txt(29,61,'a c')+rect(92,45,38,24)+txt(111,61,'b c')+line(51,27,29,45,blue,true)+line(89,27,111,45,blue,true)+line(29,69,70,86,blue,true)+line(111,69,70,86,blue,true)+cross(70,86));
put('XYZ-Wing',line(51,27,29,45,blue,true)+line(89,27,111,45,blue,true)+rect(45,8,50,24)+txt(70,24,'a b c')+rect(10,45,38,24)+txt(29,61,'a c')+rect(92,45,38,24)+txt(111,61,'b c')+line(70,32,70,86,blue,true)+line(29,69,70,86,blue,true)+line(111,69,70,86,blue,true)+cross(70,86));
put('W-Wing',rect(8,12,36,25)+txt(26,28,'a b')+rect(96,12,36,25)+txt(114,28,'a b')+dot(48,58)+dot(92,58)+line(48,58,92,58)+line(26,37,48,58,blue,true)+line(114,37,92,58,blue,true)+line(26,37,70,86,blue,true)+line(114,37,70,86,blue,true)+cross(70,86));
for(const name of ['Implication Chain','Grouped AIC']){const pts=[[12,24],[42,24],[70,48],[98,48],[128,75]];let b=pts.map(([x,y],i)=>name==='Grouped AIC'&&i===2?rect(x-10,y-8,20,16):dot(x,y)).join('');for(let i=1;i<pts.length;i++)b+=line(...pts[i-1],...pts[i],i%2?ink:blue,i%2===0);put(name,b);}
put('ALS-XZ',rect(10,20,48,48)+rect(82,20,48,48)+txt(34,40,'a x z')+txt(106,40,'b x z')+line(58,35,82,35,blue,true)+txt(70,28,'x')+line(34,68,70,86,blue,true)+line(106,68,70,86,blue,true)+cross(70,86)+txt(70,99,'z'));
put('Unique Rectangle Type 1',rect(20,12,100,72,blue)+[[20,12],[120,12],[20,84]].map(([x,y])=>dot(x,y)).join('')+txt(34,25,'a b')+txt(106,25,'a b')+txt(34,77,'a b')+txt(106,77,'a b c')+cross(120,84));
// Abstract examples: not certificates of a particular puzzle.
const node=(x,y,t)=>rect(x-15,y-10,30,20)+txt(x,y+4,t);
const edge=(x,y,X,Y)=>line(x,y,X,Y,blue,true);
put('Skyscraper',grid(10,8,5,5,18)+dot(19,17)+dot(91,17)+dot(19,71)+dot(73,71)+line(19,17,91,17)+line(19,71,73,71)+edge(19,17,19,71)+edge(91,17,109,44)+edge(73,71,109,44)+cross(109,44));
put('Two-String Kite',node(25,18,'a')+node(85,18,'b')+node(45,55,'c')+node(45,90,'d')+line(40,18,70,18)+line(45,65,45,80)+edge(25,28,45,45)+edge(85,28,110,90)+edge(60,90,110,90)+cross(110,90));
for(const [name,wrap] of [['Coloring Trap',false],['Coloring Wrap',true]]){let b=dot(25,25)+dot(110,25,blue)+dot(110,75)+line(25,25,110,25)+line(110,25,110,75);b+=wrap?edge(25,25,110,75)+cross(25,25)+cross(110,75):edge(25,25,60,90)+edge(110,25,60,90)+cross(60,90);put(name,b);}
put('ALS Chain',node(20,35,'A')+node(70,35,'B')+node(120,35,'C')+edge(35,35,55,35)+edge(85,35,105,35)+txt(45,25,'x')+txt(95,25,'y')+edge(20,45,70,80)+edge(120,45,70,80)+cross(70,80)+txt(70,98,'z'));
for(const [name,fin] of [['Generalized Fish',false],['Finned Generalized Fish',true],['Finned X-Wing',true],['Finned Swordfish',true]]){const n=name.includes('Sword')?3:2;let b=grid(10,8,6,5,18);for(let i=0;i<n;i++){b+=line(10,17+i*18,118,17+i*18);for(let j=0;j<n;j++)b+=dot(19+j*18,17+i*18);}for(let j=0;j<n;j++)b+=edge(19+j*18,8,19+j*18,98);if(fin){b+=rect(10,8,54,54,blue)+dot(19+n*18,17,blue)+cross(19,53);}else b+=cross(19,89);put(name,b);}
put('Forcing Contradiction',node(70,15,'p')+edge(70,25,70,43)+node(70,53,'q')+edge(70,63,70,80)+cross(70,88)+txt(100,91,'⊥'));
put('Forcing Net',node(70,15,'p / ¬p')+edge(55,25,25,45)+edge(85,25,115,45)+node(25,55,'q')+node(115,55,'q')+edge(25,65,70,85)+edge(115,65,70,85)+dot(70,85)+txt(70,101,'q'));
put('Nested Forcing Contradiction',node(70,12,'p')+edge(70,22,35,40)+edge(70,22,105,40)+node(35,50,'q')+node(105,50,'¬q')+edge(35,60,15,85)+edge(35,60,55,85)+edge(105,60,105,85)+cross(15,85)+cross(55,85)+cross(105,85));
// UR1: uniqueness forces the extra candidate, not removal of the entire cell.
put('Unique Rectangle Type 1',rect(20,12,100,72,blue)+txt(35,28,'a b')+txt(105,28,'a b')+txt(35,72,'a b')+txt(105,72,'a b c')+cross(96,78)+cross(105,78)+dot(117,78,orange)+txt(70,99,'unique'));
put('Unique Loop (trade)',[[20,20],[70,20],[120,20],[120,80],[70,80],[20,80]].map(([x,y],i)=>dot(x,y,i%2?blue:ink)).join('')+line(20,20,120,20)+line(120,20,120,80)+line(120,80,20,80)+line(20,80,20,20)+txt(70,54,'a ↔ b')+txt(70,99,'unique'));
put('BUG+1',rect(10,10,120,70,blue)+[25,55,85,115].map(x=>txt(x,30,'2')).join('')+[25,55,85].map(x=>txt(x,65,'2')).join('')+node(115,61,'3')+dot(115,91,orange)+txt(70,98,'unique'));
function diagram(name){const body=map.get(name);return `<svg viewBox="0 0 140 105" width="100%" role="img" aria-label="${body?'抽象論理図案':'図案準備中'}" xmlns="http://www.w3.org/2000/svg">${body||txt(70,53,'図案準備中')}</svg>`;}
root.specimenDiagram=diagram;if(typeof module==='object')module.exports={diagram,names:[...map.keys()]};
})(typeof globalThis==='object'?globalThis:this);
