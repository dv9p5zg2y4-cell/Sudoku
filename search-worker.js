importScripts('logic.js','links.js','general.js','search.js');
self.onmessage=({data:m})=>{try{const result=AdaptiveSearch.stage(m.board,m.candidates,m.stage);self.postMessage({id:m.id,stage:m.stage,result});}catch(e){self.postMessage({id:m.id,error:String(e)});}};
