/* 雲端同步：把練習紀錄存到你自己 GitHub 帳號的一個私人 gist
   - 每一頁在 <head> 最先載入，攔下 localStorage 的寫入，記下哪個 key 什麼時候改過
   - 打開頁面、回到 app、練習後 2.5 秒：先下載 → 合併 → 有需要再上傳
   - 進度紀錄（*_v1）逐題合併，取「最後練習時間」比較新的那筆；其他設定取比較新改的 */
(function(){
  const LS=localStorage, API="https://api.github.com", FILE="english-practice-sync.json";
  const SYNC_RE=/^(mem_v1|count_v1|gg_articles_v1|verb_v1|conv_v1|sport_v1|prep_v1|tp|mistakes|plan_start|plan_done|[a-z]+_pin)$/;
  const P=Storage.prototype, raw={get:P.getItem,set:P.setItem,rm:P.removeItem};
  const get=k=>raw.get.call(LS,k), put=(k,v)=>raw.set.call(LS,k,v), del=k=>raw.rm.call(LS,k);
  const J=(s,d)=>{try{return s==null?d:JSON.parse(s)}catch(e){return d}};
  const meta=()=>J(get("sync_meta"),{});
  let timer=null, running=null, again=false, edits=0;

  function touch(k){
    if(!SYNC_RE.test(k)) return;
    const m=meta(); m[k]=Date.now(); put("sync_meta",JSON.stringify(m));
    put("sync_dirty","1"); edits++; schedule();
  }
  P.setItem=function(k,v){raw.set.call(this,k,v); if(this===LS) touch(k);};
  P.removeItem=function(k){raw.rm.call(this,k); if(this===LS) touch(k);};

  function snapshot(){
    const d={}, m=meta();
    for(let i=0;i<LS.length;i++){const k=LS.key(i); if(SYNC_RE.test(k)) d[k]=get(k);}
    Object.keys(m).forEach(k=>{ if(SYNC_RE.test(k)&&!(k in d)) d[k]=null; });
    return d;
  }
  const recT=r=>r?(r.last||0)*1e3+(r.seen||0):-1;
  function merge(L,lm,R,rm){
    const data={}, m={};
    new Set([...Object.keys(L),...Object.keys(R)]).forEach(k=>{
      if(!SYNC_RE.test(k)) return;
      const a=k in L?L[k]:null, b=k in R?R[k]:null, ta=lm[k]||0, tb=rm[k]||0;
      m[k]=Math.max(ta,tb);
      if(a===b){data[k]=a;return;}
      if(a==null||b==null){data[k]=tb>ta?b:a;return;}
      if(/_v1$/.test(k)){ // 逐題取比較新的紀錄
        const A=J(a,{}), B=J(b,{}), o={};
        new Set([...Object.keys(A),...Object.keys(B)]).forEach(id=>{o[id]=recT(B[id])>recT(A[id])?B[id]:A[id];});
        data[k]=JSON.stringify(o); return;
      }
      if(k==="plan_done"){ // 每天打勾的步驟取聯集
        const A=J(a,{}), B=J(b,{}), o={...A};
        Object.keys(B).forEach(d=>{o[d]=[...new Set([...(A[d]||[]),...B[d]])].sort((x,y)=>x-y);});
        data[k]=JSON.stringify(o); return;
      }
      if(k==="plan_start"){data[k]=a<b?a:b;return;}
      if(k==="tp"){data[k]=String(Math.max(+a||0,+b||0));return;}
      data[k]=tb>ta?b:a;
    });
    return {data,m};
  }

  const H=()=>({"Authorization":"Bearer "+get("sync_token"),"Accept":"application/vnd.github+json"});
  async function gh(path,opt={}){
    const r=await fetch(API+path,{...opt,cache:"no-store",headers:{...H(),...(opt.body?{"Content-Type":"application/json"}:{})}});
    if(!r.ok) throw new Error(r.status===401?"token 無效或過期了":r.status===404?"找不到同步檔（token 需要 gist 權限）":"GitHub 回應 "+r.status);
    return r.json();
  }

  async function run(){
    const id=get("sync_gist"); if(!get("sync_token")||!id) return false;
    status("同步中…");
    const g=await gh("/gists/"+id);
    const f=g.files&&g.files[FILE];
    let txt=f&&f.content; if(f&&f.truncated) txt=await (await fetch(f.raw_url,{cache:"no-store"})).text();
    const R=J(txt,{}), Rd=R.data||{}, Rm=R.meta||{};
    const startEdits=edits, before=snapshot();
    const {data,m}=merge(before,meta(),Rd,Rm);
    let changed=false;
    Object.keys(data).forEach(k=>{ if(data[k]!==before[k]){changed=true; data[k]==null?del(k):put(k,data[k]);} });
    put("sync_meta",JSON.stringify(m));
    const needPush=get("sync_dirty")||Object.keys(data).some(k=>data[k]!==(k in Rd?Rd[k]:null));
    if(needPush){
      await gh("/gists/"+id,{method:"PATCH",body:JSON.stringify({files:{[FILE]:{content:JSON.stringify({v:1,updated:Date.now(),data,meta:m})}}})});
      if(edits===startEdits) del("sync_dirty");
    }
    put("sync_last",String(Date.now()));
    status("");
    return changed;
  }
  async function sync(){
    if(running){again=true;return running;}
    running=(async()=>{let changed=false;
      try{ do{again=false; changed=(await run())||changed;}while(again); put("sync_err",""); }
      catch(e){ put("sync_err",e.message||"同步失敗"); status(""); }
      running=null; document.dispatchEvent(new CustomEvent("synced",{detail:{changed}})); return changed;})();
    return running;
  }
  function schedule(){ if(!get("sync_token")) return; clearTimeout(timer); timer=setTimeout(sync,2500); }

  // 其他裝置有新紀錄：剛打開就直接重新整理；練到一半就顯示提示，不打斷
  const loadedAt=Date.now();
  function onPulled(changed){
    if(!changed) return;
    if(Date.now()-loadedAt<6000&&Date.now()-(+sessionStorage.getItem("sync_reloaded")||0)>15000){sessionStorage.setItem("sync_reloaded",String(Date.now()));location.reload();return;}
    if(document.getElementById("syncBar")) return;
    const b=document.createElement("button"); b.id="syncBar";
    b.textContent="☁️ 另一台裝置有新的練習紀錄 · 點這裡更新";
    b.style.cssText="position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99;border:0;border-radius:999px;padding:10px 16px;font-size:14px;font-weight:600;background:#1f4e79;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.25)";
    b.onclick=()=>location.reload(); document.body.appendChild(b);
  }
  function status(t){ const el=document.getElementById("syncState"); if(el&&t) el.textContent=t; }

  async function connect(token){
    token=(token||"").trim(); if(!token) throw new Error("請先貼上 token");
    put("sync_token",token);
    try{
      let id=null;
      for(let page=1;page<=5&&!id;page++){
        const list=await gh(`/gists?per_page=100&page=${page}`);
        const hit=list.find(g=>g.files&&g.files[FILE]); if(hit) id=hit.id;
        if(list.length<100) break;
      }
      if(!id){
        const g=await gh("/gists",{method:"POST",body:JSON.stringify({description:"英文練習 · 電腦和手機的練習紀錄同步",public:false,files:{[FILE]:{content:JSON.stringify({v:1,data:{},meta:{}})}}})});
        id=g.id;
      }
      put("sync_gist",id);
      // 第一次連結：把這台裝置現有的紀錄都標成需要合併上傳
      const m=meta(); Object.keys(snapshot()).forEach(k=>{if(!m[k]) m[k]=1;}); put("sync_meta",JSON.stringify(m)); put("sync_dirty","1");
    }catch(e){ del("sync_token"); throw e; }
    return sync();
  }
  function disconnect(){ ["sync_token","sync_gist","sync_last","sync_err","sync_dirty"].forEach(del); }

  window.SYNC={sync,connect,disconnect,
    get on(){return !!(get("sync_token")&&get("sync_gist"));},
    get last(){return +get("sync_last")||0;},
    get err(){return get("sync_err")||"";}};

  if(get("sync_token")&&get("sync_gist")){
    sync().then(onPulled);
    document.addEventListener("visibilitychange",()=>{
      if(document.visibilityState==="visible") sync().then(onPulled);
      else if(get("sync_dirty")){clearTimeout(timer); sync();}
    });
  }
})();
