/* 釘選：每個練習頁用自己的 localStorage key 存一組釘選的 id
   用法：PIN.init("xxx_pin")；清單裡放 PIN.btn(id)；練習用 PIN.only(陣列, x=>x.id) */
const PIN=(()=>{
  let K="", S=new Set();
  const save=()=>{try{localStorage.setItem(K,JSON.stringify([...S]))}catch(e){}};
  const load=()=>{try{S=new Set((JSON.parse(localStorage.getItem(K))||[]).map(String))}catch(e){S=new Set()}};
  const st=document.createElement("style");
  st.textContent=`.pin{border:0;background:none;padding:4px 6px;font-size:16px;line-height:1;cursor:pointer;flex:none;filter:grayscale(1);opacity:.28;transition:opacity .15s,transform .15s}
.pin:hover{opacity:.6}.pin.on{filter:none;opacity:1;transform:rotate(-20deg)}
.pinbar{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:13px;color:var(--muted)}`;
  document.head.appendChild(st);
  // 用 capture 先攔下，避免點到整列 / <details> 展開
  document.addEventListener("click",e=>{
    const b=e.target.closest&&e.target.closest(".pin"); if(!b) return;
    e.preventDefault(); e.stopPropagation();
    const id=b.dataset.pin; load(); /* 先讀最新的，別蓋掉剛同步進來的釘選 */ S.has(id)?S.delete(id):S.add(id); save();
    document.querySelectorAll(".pin").forEach(x=>{ if(x.dataset.pin===id) x.classList.toggle("on",S.has(id)); });
    document.querySelectorAll("[data-pincount]").forEach(x=>x.textContent=S.size);
    if(PIN.onchange) PIN.onchange(id,S.has(id));
  },true);
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  return {
    init(k){K=k;load();},
    has:id=>S.has(String(id)),
    btn:id=>`<button class="pin${S.has(String(id))?" on":""}" data-pin="${esc(id)}" title="釘選 / 取消釘選" aria-label="釘選">📌</button>`,
    bar:id=>`<div class="pinbar">${PIN.btn(id)}<span>釘選這題（之後可以在「📌 釘選」裡專門練）</span></div>`,
    only:(arr,f)=>arr.filter(x=>S.has(String(f(x)))),
    get size(){return S.size},
    count:()=>`<span data-pincount>${S.size}</span>`,
    onchange:null
  };
})();
