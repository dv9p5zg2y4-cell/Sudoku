/* Read-only integration probe. No history or candidate mutations. */
class EnginePreview {
 constructor(client,read,paint){this.controller=new ObservationController(client,read);this.paint=paint;this.token=0;this.stage=0;this.deep=false;}
 close(){this.token++;this.controller.invalidate();this.stage=0;this.deep=false;this.paint(null);}
 async start(){this.close();const token=this.token;this.paint({loading:true});const r=await this.controller.begin();if(token!==this.token)return;if(r.status!=='ok'||!r.result.count){this.paint({message:r.status==='ok'?'探索範囲内に証明なし':r.status==='cancelled'?'盤面が変更されました':'探索を完了できませんでした'});return;}this.count=r.result.count;this.truncated=r.result.truncated;await this.show(1);}
 async show(stage){if(stage<1||stage>(this.deep?5:3)||!this.controller.current())return this.close();const token=++this.token;this.paint({loading:true});const r=await this.controller.request('observe',0,stage);if(token!==this.token)return;if(r.status!=='ok'){this.close();return;}this.stage=stage;this.lastView=r.result;this.paint({stage,deep:this.deep,view:r.result,count:this.count,truncated:this.truncated});}
 async observe(){if(this.stage!==3||this.deep)return;this.deep=true;await this.show(4);}
 async apply(commit){if(!this.deep||this.stage!==5||!this.controller.current()||this.applying)return;this.applying=true;const token=this.token,expected=JSON.parse(this.controller.snapshot);try{const r=await this.controller.request("apply",0);if(token!==this.token||!this.controller.current())throw Error("盤面が変更されました");if(r.status!=="ok")throw Error("帰結取得失敗: "+(r.error||r.status));if(JSON.stringify(r.result)!==JSON.stringify(this.lastView.consequence))throw Error("帰結が一致しません");const proof=await this.controller.request("record",0);if(token!==this.token||!this.controller.current())throw Error("盤面が変更されました");if(proof.status!=="ok")throw Error("証明取得失敗: "+(proof.error||proof.status));commit(expected,r.result,proof.result);this.close();}finally{this.applying=false;}}
 changed(){if(this.controller.snapshot!==null&&!this.controller.current())this.close();}
}
if(typeof module!=='undefined')module.exports={EnginePreview};
