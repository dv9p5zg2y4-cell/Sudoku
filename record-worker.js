importScripts('logic.js','analysis-core.js','history.js','assist.js','proof-verifier.js','shared-progress.js','layer-domain.js','logical-trace.js','discovery-archive.js');
self.onmessage=({data:m})=>{try{self.postMessage({result:DiscoveryArchive.collect(m.input)})}catch(e){self.postMessage({error:String(e.message)})}};
