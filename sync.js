/* 雲端同步：用 Firebase Firestore（和旅行分帳共用同一個專案，資料分開放）
   - 每一頁在 <head> 最先載入，攔下 localStorage 的寫入，記下哪個 key 什麼時候改過
   - 打開頁面、回到 app、練習後 2.5 秒：先下載 → 合併 → 有需要再上傳
   - 只有一邊改過就用那邊的；兩邊都改過才合併（進度 *_v1 逐題取最後練習的那筆）
   - 紀錄放在 trips/{32 碼亂數}/expenses/progress：沿用現有規則，拿到連結的人才讀得到 */
(function(){
  const LS=localStorage;
  // apiKey 不是密碼，放在公開網站上是正常的；資料靠猜不到的亂數 ID 保護
  const KEY="AIzaSyDtmyGSKs1HguNGzJUsAEO7vCrAWSnmQn8", DOCS="https://firestore.googleapis.com/v1/projects/trip-split-cd6c6/databases/(default)/documents/trips/";
  const SITE="https://hsujiesi-lang.github.io/english-practice/";
  const SYNC_RE=/^(mem_v1|count_v1|gg_articles_v1|verb_v1|conv_v1|sport_v1|prep_v1|tp|mistakes|plan_start|plan_done|[a-z]+_pin)$/;
  const P=Storage.prototype, raw={get:P.getItem,set:P.setItem,rm:P.removeItem};
  const get=k=>raw.get.call(LS,k), put=(k,v)=>raw.set.call(LS,k,v), del=k=>raw.rm.call(LS,k);
  const J=(s,d)=>{try{return s==null?d:JSON.parse(s)}catch(e){return d}};
  const meta=()=>J(get("sync_meta"),{}), base=()=>J(get("sync_base"),{});
  let timer=null, running=null, again=false, edits=0;

  function touch(k){
    if(!SYNC_RE.test(k)) return;
    const m=meta(); m[k]=Math.max(Date.now(),(m[k]||0)+1); put("sync_meta",JSON.stringify(m));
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
  function merge(L,lm,R,rm,bm){
    const data={}, m={};
    new Set([...Object.keys(L),...Object.keys(R)]).forEach(k=>{
      if(!SYNC_RE.test(k)) return;
      const a=k in L?L[k]:null, b=k in R?R[k]:null, ta=lm[k]||0, tb=rm[k]||0;
      m[k]=Math.max(ta,tb);
      if(a===b){data[k]=a;return;}
      // 上次同步後只有一邊改過 → 直接用那邊（取消打勾、重設進度才不會被蓋回來）
      const t0=bm[k]||0, rec=/_v1$/.test(k), sameR=tb===t0, sameL=ta===t0;
      if(sameR!==sameL){ const v=sameR?a:b; if(!rec||v==null||v==="{}"||(sameR?b:a)==null){data[k]=v; m[k]=sameR?ta:tb; return;} }
      if(a==null||b==null){data[k]=a==null?b:a;m[k]++;return;}
      m[k]++; // 合併出新的內容，時間要比兩邊都新
      if(rec){ // 逐題取比較新的紀錄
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

  const url=(id,q="")=>`${DOCS}${id}/expenses/progress?key=${KEY}${q}`;
  async function pull(id){
    const r=await fetch(url(id),{cache:"no-store"});
    if(r.status===404) return null;
    if(!r.ok) throw new Error("雲端回應 "+r.status);
    const d=await r.json(), b=J(d.fields&&d.fields.json&&d.fields.json.stringValue,{});
    return {data:b.data||{},meta:b.meta||{},time:d.updateTime};
  }
  // 只有雲端還是剛剛讀到的那一版才寫入，避免兩台同時上傳互相蓋掉；回傳 false = 要重讀再合併
  async function push(id,body,time){
    const pre=time?"&currentDocument.updateTime="+encodeURIComponent(time):"&currentDocument.exists=false";
    const r=await fetch(url(id,pre),{method:"PATCH",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({fields:{app:{stringValue:"english-practice"},json:{stringValue:JSON.stringify(body)}}})});
    if(r.ok) return true;
    if(r.status===409||r.status===412) return false;
    const e=await r.json().catch(()=>({})), st=e.error&&e.error.status;
    if(st==="FAILED_PRECONDITION"||st==="ALREADY_EXISTS"||st==="ABORTED"||(st==="NOT_FOUND"&&time)) return false;
    throw new Error("雲端回應 "+r.status);
  }

  async function run(){
    const id=get("sync_id"); if(!id) return false;
    status("同步中…");
    let changed=false;
    for(let n=0;;n++){
      const R=await pull(id)||{data:{},meta:{},time:null};
      if(get("sync_id")!==id) return changed; // 中途中斷連結
      const startEdits=edits, before=snapshot(), {data,m}=merge(before,meta(),R.data,R.meta,base());
      Object.keys(data).forEach(k=>{ if(data[k]!==before[k]&&!(data[k]==null&&before[k]==null)){changed=true; data[k]==null?del(k):put(k,data[k]);} });
      put("sync_meta",JSON.stringify(m));
      const need=!R.time||Object.keys(data).some(k=>data[k]!==(k in R.data?R.data[k]:null)||m[k]!==(R.meta[k]||0));
      if(need&&!await push(id,{v:1,data,meta:m},R.time)){ if(n>=4) throw new Error("雲端忙碌，等一下會再試"); continue; }
      if(get("sync_id")!==id) return changed;
      put("sync_base",JSON.stringify(m));
      if(edits===startEdits) del("sync_dirty");
      put("sync_last",String(Date.now()));
      return changed;
    }
  }
  async function sync(){
    if(running){again=true;return running;}
    running=(async()=>{let changed=false;
      try{ do{again=false; changed=(await run())||changed;}while(again); put("sync_err",""); }
      catch(e){ put("sync_err",e instanceof TypeError?"連不到網路，連上後會自動再試":e.message||"同步失敗"); }
      running=null; document.dispatchEvent(new CustomEvent("synced",{detail:{changed}})); return changed;})();
    return running;
  }
  function schedule(){ if(!get("sync_id")) return; clearTimeout(timer); timer=setTimeout(()=>sync().then(c=>onPulled(c,true)),2500); }

  // 其他裝置有新紀錄：剛打開就直接重新整理；練到一半就顯示提示，不打斷
  const loadedAt=Date.now();
  function onPulled(changed,quiet){
    if(!changed) return;
    if(!quiet&&Date.now()-loadedAt<6000&&Date.now()-(+sessionStorage.getItem("sync_reloaded")||0)>15000){sessionStorage.setItem("sync_reloaded",String(Date.now()));location.reload();return;}
    if(document.getElementById("syncBar")) return;
    const b=document.createElement("button"); b.id="syncBar";
    b.textContent="☁️ 另一台裝置有新的練習紀錄 · 點這裡更新";
    b.style.cssText="position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99;border:0;border-radius:999px;padding:10px 16px;font-size:14px;font-weight:600;background:#1f4e79;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.25)";
    b.onclick=()=>location.reload(); document.body.appendChild(b);
  }
  function status(t){ const el=document.getElementById("syncState"); if(el&&t) el.textContent=t; }

  const newId=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");
  const idOf=t=>{const m=String(t||"").match(/(?:^|#sync=)([0-9a-f]{32})(?![0-9a-f])/i); return m?m[1].toLowerCase():null;};
  // 不帶參數 = 這台開始一份新的同步；帶連結 = 加入另一台已經開始的
  async function connect(link){
    let id;
    if(link===undefined) id=newId();
    else{
      id=idOf(String(link).trim()); if(!id) throw new Error("連結不完整，請從另一台重新複製");
      if(!await pull(id).catch(e=>{throw e instanceof TypeError?new Error("連不到網路"):e;})) throw new Error("找不到這份紀錄，請確認連結有複製完整");
    }
    disconnect(); put("sync_id",id);
    // 第一次連結：把這台現有的紀錄都算進合併
    const m=meta(); Object.keys(snapshot()).forEach(k=>{if(!m[k]) m[k]=1;}); put("sync_meta",JSON.stringify(m)); put("sync_dirty","1");
    const changed=await sync();
    if(link===undefined&&get("sync_err")){const e=get("sync_err"); disconnect(); throw new Error(e);}
    return changed;
  }
  function disconnect(){ clearTimeout(timer); ["sync_id","sync_base","sync_last","sync_err","sync_dirty","sync_token","sync_gist"].forEach(del); }
  ["sync_token","sync_gist"].forEach(del); // 舊版 GitHub 同步留下的 token，不再需要

  window.SYNC={sync,connect,disconnect,
    idOf, get on(){return !!get("sync_id");},
    get id(){return get("sync_id");},
    get link(){return SITE+"#sync="+get("sync_id");},
    get last(){return +get("sync_last")||0;},
    get err(){return get("sync_err")||"";}};

  if(get("sync_id")) sync().then(onPulled);
  document.addEventListener("visibilitychange",()=>{
    if(!get("sync_id")) return;
    if(document.visibilityState==="visible") sync().then(onPulled);
    else if(get("sync_dirty")){clearTimeout(timer); sync();}
  });
  window.addEventListener("online",()=>{ if(get("sync_id")) sync().then(onPulled); });
})();
