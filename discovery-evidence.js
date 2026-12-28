/* Provisional archive evidence; never awards or asserts player reasoning. */
(function(root){
function classify(record){
 if(!record||!record.viable||!record.afterViable||record.status!=='compatible-pattern'||!Array.isArray(record.methods)||!record.methods.length)return null;
 return {operation:record.id,methods:[...new Set(record.methods)],assistance:record.assisted?'reported-assisted':'unknown',level:'pattern-compatible',actualReasoning:'unknown',awardEligible:false};
}
function collect(records){return records.map(classify).filter(Boolean);}
root.DiscoveryEvidence={classify,collect};})(typeof module==='object'?module.exports:globalThis);
