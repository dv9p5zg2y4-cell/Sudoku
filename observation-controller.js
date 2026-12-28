/* Phase 02 adapter: no board mutation; caller owns verified domains and history. */
class ObservationController {
 constructor(client,read){this.client=client;this.read=read;this.revision=0;this.snapshot=null;}
 invalidate(){this.revision++;this.snapshot=null;this.client.cancel();}
 current(){return this.snapshot!==null&&JSON.stringify(this.read())===this.snapshot;}
 async begin(){this.invalidate();const state=structuredClone(this.read()),revision=this.revision;this.snapshot=JSON.stringify(state);const r=await this.client.begin({...state,revision});return this.guard(r,revision);}
 guard(r,revision){if(revision!==this.revision)return {status:'cancelled'};if(!this.current()){this.invalidate();return {status:'cancelled'};}return r;}
 async request(action,index,stage){if(!this.current()){this.invalidate();return {status:'cancelled'};}const revision=this.revision;return this.guard(await this.client.request(action,revision,index,stage),revision);}
}
if(typeof module!=='undefined')module.exports={ObservationController};
