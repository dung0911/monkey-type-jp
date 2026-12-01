/* ============ 漢 Kanji N5 — mục chữ Hán của giáo trình, chương 1–14 ============
   Dữ liệu: data/kanji.js (KANJI_N5). Nạp SAU js/gungun.js: dùng chung khung luyện tập (câu hỏi, chấm điểm,
   kết quả) của tab GUNGUN; file này lo dữ liệu, thanh chọn, bảng học và màn chọn mục. */

const KJ_SECS=(()=>{
  const secs=[];let sec,x;
  for(const line of KANJI_N5.trim().split('\n')){
    if(line.startsWith('# ')){const no=line.slice(2).trim();secs.push(sec={no,ch:parseInt(no),l:[]});}
    else if(line.startsWith('+')){const [w,r,vi]=line.slice(1).split('|');x.ex.push({w,r,vi});}
    else{
      const [k,hv,on,kun,vi]=line.split('|');
      sec.l.push(x={k,hv,on:on?on.split('・'):[],kun:kun?kun.split('・'):[],vi,ex:[]});
    }
  }
  return secs;
})();
const KJ_KEYS=KJ_SECS.map(s=>s.no);
const KJ_CHS=[...new Set(KJ_SECS.map(s=>s.ch))];
const KJ_KINDS=[['mix','🔀 mix'],['on','âm ON'],['kun','âm KUN'],['read','đọc từ'],['hv','Hán Việt'],['pick','chọn chữ']];

const kjSel=()=>new Set(Array.isArray(cfg.kSel)?cfg.kSel.filter(k=>KJ_KEYS.includes(k)):KJ_KEYS);
const kjScope=()=>{const sel=kjSel();return KJ_SECS.filter(s=>sel.has(s.no));};

function kjMake(secs){
  const on=[],kun=[],read=new Map(),hv=[],pick=[];
  for(const s of secs) for(const x of s.l){
    const ex=x.ex.map(e=>`${e.w} (${e.r}) ${e.vi}`).join('\n');
    const tip=`${x.k} · ${x.hv} · ${x.vi}\nON: ${x.on.join('、')||'—'}  ·  KUN: ${x.kun.map(ggKunShow).join('、')||'—'}${ex?'\n'+ex:''}`;
    const vi=`${x.hv} · ${x.vi}`;
    if(x.on.length) on.push(ggItem('Ko'+x.k,'on',x.k,vi,x.on.map(ggHira),x.on.join('・'),tip,s.no));
    if(x.kun.length) kun.push(ggItem('Kk'+x.k,'kun',x.k,vi,x.kun.flatMap(ggKunReads),x.kun.map(ggKunShow).join('・'),tip,s.no));
    hv.push(ggItem('Kh'+x.k,'hv',x.k,x.vi,[x.hv],x.hv,tip,s.no));
    pick.push(ggItem('Kp'+x.k,'pick',vi,vi,[x.k],x.k,tip,s.no));
    for(const e of x.ex){
      const h=ggHira(e.r);if(!ggPlain(h)) continue;
      const w=read.get(e.w);
      if(!w) read.set(e.w,ggItem('Kr'+e.w,'read',e.w,e.vi,[h],e.r,`${x.k}: ${x.hv}`,s.no));
      else if(!w.r.includes(h)) w.r.push(h);
    }
  }
  return {on,kun,read:[...read.values()],hv,pick};
}
let KJITEMS=null,KJALL=null;
function kjItems(){
  const key=[...kjSel()].join();
  if(!KJITEMS||KJITEMS.key!==key) KJITEMS=Object.assign(kjMake(kjScope()),{key});
  return KJITEMS;
}
const kjAll=()=>KJALL||(KJALL=kjMake(KJ_SECS));
function kjPool(){
  const P=kjItems(),k=cfg.kKind;
  return k==='mix'?[].concat(P.on,P.kun,P.read,P.hv):P[k]||[];
}

/* ---------- thanh chọn ---------- */
function renderKjBars(b1,b2){
  const sel=kjSel();
  const label=sel.size===KJ_KEYS.length?'tất cả':!sel.size?'chưa chọn':sel.size<=4?[...sel].join(', '):sel.size+' mục';
  b1.innerHTML=[['study','📖 học'],['quiz','⌨ luyện tập']].map(([k,l])=>opt(cfg.kMode===k,l,'ggm:'+k)).join('')
    +'<span class="sep"></span>'+opt(GPICK,`📚 chọn mục (${label})`,'ggp:1');
  if(cfg.kMode==='study'){
    b2.innerHTML=[['none','hiện hết'],['read','che ON/KUN'],['vi','che Hán Việt + nghĩa']].map(([k,l])=>opt(cfg.kHide===k,l,'ggh:'+k)).join('')
      +'<span class="count">bấm vào ô bị che để xem</span>';
  }else{
    b2.innerHTML=KJ_KINDS.map(([k,l])=>opt(cfg.kKind===k,l,'ggk:'+k)).join('')+'<span class="sep"></span>'
      +[['type','⌨ gõ romaji'],['choice','☑ trắc nghiệm']].map(([k,l])=>opt(cfg.gAns===k,l,'gga:'+k)).join('')+'<span class="sep"></span>'
      +[['random','ngẫu nhiên'],['weak','ưu tiên mục sai']].map(([k,l])=>opt(cfg.gOrder===k,l,'ggo:'+k)).join('')+'<span class="sep"></span>'
      +[10,20,40,9999].map(v=>opt(cfg.gCount===v,v===9999?'hết':v,'ggn:'+v)).join('');
  }
  b2.style.display='';
  $('#tagbox').innerHTML='';
}

/* ---------- bảng học ---------- */
function kjRenderStudy(){
  const secs=kjScope();
  let h='<div class="dt gg"><div class="rk-intro">Chữ Hán theo mục 漢字 của giáo trình (chương 1–14). Âm <b>ON</b> viết katakana, âm <b>KUN</b> viết hiragana (phần sau dấu "-" là okurigana); từ ví dụ lấy theo sách.</div>';
  for(const s of secs) h+=`<section class="dt-sec"><h4>Mục ${s.no} — chương ${s.ch} <small class="bjp">${s.l.map(x=>x.k).join(' ')}</small></h4><div class="gg-kgrid">${s.l.map(x=>ggKanjiCell(x,cfg.kHide,x.ex,[])).join('')}</div></section>`;
  if(!secs.length) h+='<div class="empty">Chưa chọn mục nào (nút 📚).</div>';
  $('#gg').innerHTML=h+'</div>';
  if(secs.length) ggSearchBox('chữ');
}

/* ---------- chọn mục ---------- */
function kjRenderPick(){
  const sel=kjSel();
  let h='<div class="dt gg"><div class="rk-intro">Chọn mục chữ Hán để học và luyện tập. Bấm tên chương để bật/tắt cả chương.</div><div class="gg-ptools">'
    +[['all','chọn tất cả'],['none','bỏ hết'],['q1','chương 1–7'],['q2','chương 8–14']].map(([k,l])=>`<button class="btn" data-gg="sel" data-v="${k}">${l}</button>`).join('')
    +'<button class="btn pri" data-gg="done">xong ↵</button></div><div class="gg-pick">';
  for(const n of KJ_CHS){
    const secs=KJ_SECS.filter(s=>s.ch===n),full=secs.every(s=>sel.has(s.no));
    h+=`<div class="gg-pr"><button class="lchip gg-pch${full?' on':''}" data-gg="ch" data-v="${n}">Chương ${n}<small>${secs.reduce((a,s)=>a+s.l.length,0)} chữ</small></button>`
      +secs.map(s=>`<button class="lchip${sel.has(s.no)?' on':''}" data-gg="part" data-v="${s.no}">${s.no}<small class="bjp">${s.l.map(x=>x.k).join('')}</small></button>`).join('')+'</div>';
  }
  $('#gg').innerHTML=h+'</div></div>';
}
function kjPickAct(k,v){
  let sel=kjSel();
  if(k==='part') sel.has(v)?sel.delete(v):sel.add(v);
  else if(k==='ch'){
    const keys=KJ_SECS.filter(s=>s.ch===+v).map(s=>s.no),full=keys.every(x=>sel.has(x));
    keys.forEach(x=>full?sel.delete(x):sel.add(x));
  }else{
    const f={all:()=>true,none:()=>false,q1:x=>parseInt(x)<=7,q2:x=>parseInt(x)>=8}[v];
    sel=new Set(KJ_KEYS.filter(f));
  }
  cfg.kSel=sel.size===KJ_KEYS.length?null:KJ_KEYS.filter(x=>sel.has(x));
  GQ=null;saveCfg();renderBars();ggShow();
}
