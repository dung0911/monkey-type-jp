/* ============ 課 GUNGUN N5 — từ vựng · ngữ pháp · kanji (âm ON / KUN) chương 1–3 ============
   Dữ liệu: data/gungun.js (GUNGUN). Nạp SAU js/ngay.js (dùng dtParts/dtVariants/dtNorm/dtDisp, btEsc, btShuf).
   cfg/store/$/opt/renderBars… chỉ dùng lúc gọi, nên file này chỉ khai báo hàm. */

const ggHira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const GG_TYPES={vocab:'từ vựng',on:'âm ON (音読み)',kun:'âm KUN (訓読み)',word:'từ có kanji'};
const GG_SECS=[['vocab','📝 từ vựng'],['gram','📐 ngữ pháp'],['kanji','漢 kanji ON/KUN']];
const GG_KINDS=[['mix','🔀 mix'],['vocab','từ vựng'],['on','âm ON'],['kun','âm KUN'],['word','từ có kanji']];
const GG_VT={'':'','i':'tính từ い','na':'tính từ な','adv':'phó từ','exp':'cách nói'};

// kanji: bỏ chữ trùng giữa các chương (giữ lần xuất hiện đầu), tách ON/KUN thành mảng
const GG_KANJI=(()=>{
  const seen=new Set(),out=[];
  for(const g of GUNGUN.kanji) for(const x of g.l){
    if(seen.has(x[0])) continue; seen.add(x[0]);
    out.push({ch:g.ch,k:x[0],hv:x[1],on:x[2]?x[2].split('・'):[],kun:x[3]?x[3].split('・'):[],vi:x[4],
      ex:x[5].map(s=>{const p=s.split('|');return {w:p[0],r:p[1],vi:p[2]};})});
  }
  return out;
})();
const ggKunShow=s=>s.replace('.','-');                  // おし.える → おし-える
const ggKunReads=s=>{const i=s.indexOf('.');return i<0?[s]:[s.replace('.',''),s.slice(0,i)];};
const ggPlain=r=>/^[ぁ-ゖー]+$/.test(r)&&!/[ぁぃぅぇぉゎっ]$|[ぁぃぅぇぉゎ]/.test(r);

const ggItem=(id,t,k,vi,r,tip,ch)=>({id,t,k,vi,r,tip:tip||'',ch});
const GG_ITEMS=(()=>{
  const vocab=[],word=[],on=[],kun=[],seenW=new Set();
  GUNGUN.chapters.forEach(c=>c.vocab.forEach((v,i)=>{
    const h=ggHira(v[0]);if(!ggPlain(h)) return;
    vocab.push(ggItem('v'+c.n+'.'+i,'vocab',v[1]||v[0],v[2],[h],v[1]?'':'từ này không có kanji',c.n));
  }));
  GG_KANJI.forEach(x=>{
    const info=`${x.hv} · ${x.vi}\nON: ${x.on.join('、')||'—'}  ·  KUN: ${x.kun.map(ggKunShow).join('、')||'—'}`;
    if(x.on.length) on.push(ggItem('o'+x.k,'on',x.k,`${x.hv} · ${x.vi}`,x.on.map(ggHira),info,x.ch));
    if(x.kun.length) kun.push(ggItem('k'+x.k,'kun',x.k,`${x.hv} · ${x.vi}`,x.kun.flatMap(ggKunReads),info,x.ch));
    x.ex.forEach(e=>{
      const h=ggHira(e.r);if(seenW.has(e.w)||!ggPlain(h)||e.w===h) return;
      seenW.add(e.w);word.push(ggItem('w'+e.w,'word',e.w,e.vi,[h],`${x.k}: ${x.hv}`,x.ch));
    });
  });
  return {vocab,word,on,kun};
})();
let GSTAT=null;
const ggStat=()=>GSTAT||(GSTAT=store.get('kanatype.gstat',{}));
const ggChOk=it=>!cfg.gCh||it.ch===cfg.gCh;
function ggPool(){
  const k=cfg.gKind,P=GG_ITEMS;
  const list=k==='mix'?[].concat(P.vocab,P.word,P.on,P.kun):P[k]||[];
  return list.filter(ggChOk);
}
function ggBuild(n){
  const pool=ggPool(),out=[],weak=cfg.gOrder==='weak';
  if(!pool.length) return out;
  let left=[];
  while(out.length<n){
    if(!left.length) left=pool.slice();
    let pick;
    if(weak){
      const ws=left.map(it=>{const s=ggStat()[it.id];return s?1+6*s.e/(s.e+s.o+1):1.8;});
      let r=Math.random()*ws.reduce((a,b)=>a+b,0),i=0;
      for(;i<left.length-1;i++){r-=ws[i];if(r<=0) break;}
      pick=left.splice(i,1)[0];
    }else pick=left.splice(Math.random()*left.length|0,1)[0];
    out.push(pick);
    if(out.length>=pool.length&&n>pool.length&&!weak) break;   // không lặp khi bộ nhỏ hơn số câu
  }
  if(!weak) btShuf(out);
  return out;
}

/* ---------- thanh chọn ---------- */
let GQ=null;
function renderGgBars(b1,b2){
  let h=[['study','📖 học'],['quiz','⌨ luyện gõ']].map(([k,l])=>opt(cfg.gMode===k,l,'ggm:'+k)).join('');
  h+='<span class="sep"></span>'+[[0,'cả 3 chương'],[1,'chương 1'],[2,'chương 2'],[3,'chương 3']].map(([k,l])=>opt(cfg.gCh===k,l,'ggc:'+k)).join('');
  if(cfg.gMode==='study'){
    b2.innerHTML=GG_SECS.map(([k,l])=>opt(cfg.gSec===k,l,'ggs:'+k)).join('')+'<span class="sep"></span>'
      +(cfg.gSec==='gram'?'<span class="count">mẫu câu · ý nghĩa · ví dụ</span>'
        :(cfg.gSec==='kanji'?[['none','hiện hết'],['read','che ON/KUN'],['vi','che Hán Việt + nghĩa']]:[['none','hiện hết'],['read','che cách đọc'],['vi','che nghĩa']]).map(([k,l])=>opt(cfg.gHide===k,l,'ggh:'+k)).join('')
        +'<span class="count">bấm vào ô bị che để xem</span>');
  }else{
    b2.innerHTML=GG_KINDS.map(([k,l])=>opt(cfg.gKind===k,l,'ggk:'+k)).join('')+'<span class="sep"></span>'
      +[['both','kanji + nghĩa'],['kanji','chỉ kanji'],['vi','chỉ nghĩa']].map(([k,l])=>opt(cfg.gShow===k,l,'ggw:'+k)).join('')+'<span class="sep"></span>'
      +[['random','ngẫu nhiên'],['weak','ưu tiên mục sai']].map(([k,l])=>opt(cfg.gOrder===k,l,'ggo:'+k)).join('')+'<span class="sep"></span>'
      +[10,20,40].map(v=>opt(cfg.gCount===v,v,'ggn:'+v)).join('');
  }
  b1.innerHTML=h;b2.style.display='';
  $('#tagbox').innerHTML='';
}
function ggBarAct(a,v){
  if(a==='ggm') cfg.gMode=v;
  else if(a==='ggc'){cfg.gCh=+v;GQ=null;}
  else if(a==='ggs'){cfg.gSec=v;cfg.gHide='none';}
  else if(a==='ggh') cfg.gHide=v;
  else if(a==='ggk'){cfg.gKind=v;GQ=null;}
  else if(a==='ggw') cfg.gShow=v;
  else if(a==='ggo'){cfg.gOrder=v;GQ=null;}
  else if(a==='ggn'){cfg.gCount=+v;GQ=null;}
  saveCfg();renderBars();ggShow();
}
function ggShow(){
  $('#test').style.display='none';$('#res').classList.remove('show');
  $('#gg').style.display='';
  if(GQ&&GQ.timer){clearTimeout(GQ.timer);GQ.timer=0;}
  if(cfg.gMode==='study') ggRenderStudy(); else ggRenderQuiz();
}

/* ---------- học: bảng ---------- */
const ggChs=()=>GUNGUN.chapters.filter(c=>!cfg.gCh||c.n===cfg.gCh);
function ggVocabCell(v,hide){
  const hira=ggHira(v[0]),kd=v[1]||v[0],plain=ggPlain(hira);
  const ro=plain?btEsc(dtDisp(hira)):'';
  return `<div class="dt-cell gg-cell"><div class="dt-k bjp gg-k${v[1]?'':' gg-kana'}">${btEsc(kd)}</div>`
    +(v[1]?`<div class="dt-r bjp${hide==='read'?' bhid':''}">${btEsc(v[0])}</div>`:'')
    +`<div class="dt-ro${hide==='read'?' bhid':''}">${ro}</div>`
    +`<div class="dt-v${hide==='vi'?' bhid':''}">${btEsc(v[2])}</div>`
    +(v[3]?`<div class="gg-tag">${GG_VT[v[3]]}</div>`:'')+'</div>';
}
function ggKanjiCell(x,hide){
  const ex=x.ex.map(e=>`<div class="gg-ex"><span class="bjp">${btEsc(e.w)}</span> <span class="bjp">${btEsc(e.r)}</span> <small>${btEsc(e.vi)}</small></div>`).join('');
  return `<div class="gg-kc"><div class="gg-kh"><div class="gg-kk bjp">${btEsc(x.k)}</div>`
    +`<div class="gg-km"><div class="gg-hv${hide==='vi'?' bhid':''}">${btEsc(x.hv)}</div><div class="gg-mean${hide==='vi'?' bhid':''}">${btEsc(x.vi)}</div></div></div>`
    +`<div class="gg-rd${hide==='read'?' bhid':''}"><span class="gg-lb on">ON</span><span class="bjp">${x.on.length?x.on.map(btEsc).join('・'):'—'}</span></div>`
    +`<div class="gg-rd${hide==='read'?' bhid':''}"><span class="gg-lb kun">KUN</span><span class="bjp">${x.kun.length?x.kun.map(s=>btEsc(ggKunShow(s))).join('・'):'—'}</span></div>`
    +`<div class="gg-exs">${ex}</div></div>`;
}
function ggRenderStudy(){
  const hide=cfg.gHide,sec=cfg.gSec,chs=ggChs();
  let h='<div class="dt gg">';
  if(sec==='vocab'){
    h+='<div class="rk-intro">Từ vựng GUNGUN JOUTATSU N5. Cột chữ lớn là kanji (hoặc kana nếu từ không có kanji), kèm cách đọc, romaji và nghĩa.</div>';
    for(const c of chs) h+=`<section class="dt-sec"><h4>Chương ${c.n} — ${btEsc(c.jp)} <small>${btEsc(c.vi)} · ${c.vocab.length} từ</small></h4><div class="dt-grid">${c.vocab.map(v=>ggVocabCell(v,hide)).join('')}</div></section>`;
  }else if(sec==='gram'){
    for(const c of chs){
      h+=`<section class="dt-sec"><h4>Chương ${c.n} — ${btEsc(c.jp)} <small>${c.gram.length} mẫu câu</small></h4><div class="gg-gl">`;
      c.gram.forEach((g,i)=>{
        h+=`<div class="gg-g"><div class="gg-gt"><span class="gg-no">${i+1}</span><span class="bjp">${btEsc(g.t)}</span></div><div class="gg-gv">${btEsc(g.vi)}</div>`
          +`<div class="gg-gn">${btEsc(g.note)}</div><div class="gg-ge">${g.e.map(e=>`<div><span class="bjp">${btEsc(e[0])}</span><small>${btEsc(e[1])}</small></div>`).join('')}</div></div>`;
      });
      h+='</div></section>';
    }
  }else{
    h+='<div class="rk-intro">Mỗi chữ kanji: Hán Việt, âm <b>ON</b> (音読み, katakana — thường đọc khi ghép từ Hán) và âm <b>KUN</b> (訓読み, hiragana — đọc kiểu Nhật; phần sau dấu "-" là okurigana). Ví dụ lấy từ chính các từ trong bài.</div>';
    for(const c of chs){
      const list=GG_KANJI.filter(x=>x.ch===c.n);
      h+=`<section class="dt-sec"><h4>Chương ${c.n} — ${btEsc(c.jp)} <small>${list.length} chữ</small></h4><div class="gg-kgrid">${list.map(x=>ggKanjiCell(x,hide)).join('')}</div></section>`;
    }
  }
  $('#gg').innerHTML=h+'</div>';
}

/* ---------- luyện gõ ---------- */
function ggStart(specs){
  if(!specs) specs=ggBuild(cfg.gCount||20).map(it=>({it,retry:false}));
  GQ={q:specs,i:0,total:specs.length,doneU:0,ok:0,err:0,wrong:new Map(),t0:Date.now(),done:false,cur:null,timer:0};
  if(specs.length) ggMake();
}
function ggMake(){GQ.cur={it:GQ.q[GQ.i].it,retry:GQ.q[GQ.i].retry,answered:false,ok:false,given:''};}
function ggPrompt(it){
  const show=cfg.gShow,tx=it.t==='on'||it.t==='kun';
  const hasKanji=it.k!==ggHira(it.r[0]);
  let h='';
  if(tx||show!=='vi'||!hasKanji) h+=`<div class="bq-g bjp dt-big">${btEsc(it.k)}</div>`;
  if(tx) h+=`<div class="bq-p"><b>${btEsc(it.vi)}</b></div>`;
  else if(show!=='kanji'||!hasKanji) h+=show==='vi'?`<div class="bq-g dt-vbig">${btEsc(it.vi)}</div>`:`<div class="bq-p"><b>${btEsc(it.vi)}</b></div>`;
  return h;
}
function ggRenderQuiz(){
  const el=$('#gg');
  if(!GQ) ggStart();
  if(!GQ.total){el.innerHTML='<div class="empty">Chưa có mục nào để luyện (hãy đổi loại hoặc chương).</div>';return;}
  if(GQ.done){ggResult();return;}
  const c=GQ.cur,it=c.it,pct=Math.round(GQ.doneU/GQ.total*100);
  const ask=it.t==='on'?'gõ 1 âm ON bằng romaji':it.t==='kun'?'gõ 1 âm KUN bằng romaji (gốc từ cũng được)':'gõ cách đọc bằng romaji';
  let h=`<div class="bq"><div class="bq-head"><span>câu <b>${Math.min(GQ.doneU+1,GQ.total)}</b>/${GQ.total}</span><span class="g">✓ ${GQ.ok}</span><span class="e">✗ ${GQ.err}</span>${c.retry?'<span class="rt">↻ hỏi lại</span>':''}<div class="bq-bar"><i style="width:${pct}%"></i></div></div><div class="bq-card">`;
  h+=`<div class="bq-s" style="margin:0 0 6px">${GG_TYPES[it.t]} · chương ${it.ch}</div>`+ggPrompt(it);
  h+=`<div class="bq-s">${ask}</div>`
    +`<input id="gq-in" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="vd: gakusei" ${c.answered?'readonly value="'+btEsc(c.given)+'"':''}>`;
  if(c.answered){
    h+=`<div class="bq-fb ${c.ok?'ok':'bad'}">${c.ok?'✓ Đúng':'✗ Chưa đúng'}</div>`
      +`<div class="bq-ans"><div>Đáp án: <b class="bjp">${btEsc(it.r[0])}</b> · <b>${btEsc(dtDisp(it.r[0]))}</b>${it.r.length>1?'<br><small>cũng được: '+it.r.slice(1).map(x=>btEsc(x)+' ('+btEsc(dtDisp(x))+')').join(' · ')+'</small>':''}${it.tip?'<br><small style="white-space:pre-line">'+btEsc(it.tip)+'</small>':''}</div></div>`
      +'<div class="bq-btns"><button class="btn pri" data-gg="next">tiếp ↵</button></div>';
  }else h+='<div class="bq-btns"><button class="btn pri" data-gg="check">kiểm tra ↵</button><button class="btn" data-gg="skip">không biết</button></div>';
  h+='</div><div class="bq-foot"><button class="mini" data-gg="restart">↺ bắt đầu lại</button></div></div>';
  el.innerHTML=h;
  const inp=$('#gq-in');if(inp&&!c.answered) inp.focus({preventScroll:true});
}
function ggAnswer(ok,given){
  const c=GQ.cur;if(c.answered) return;
  c.answered=true;c.ok=ok;c.given=given||'';
  const st=ggStat(),s=st[c.it.id]||(st[c.it.id]={o:0,e:0});
  if(ok) s.o++;else s.e++;
  store.set('kanatype.gstat',GSTAT);
  if(!c.retry){if(ok) GQ.ok++;else{GQ.err++;GQ.wrong.set(c.it.id,c.it);}}
  if(ok) GQ.doneU++;
  else GQ.q.splice(Math.min(GQ.q.length,GQ.i+4),0,{it:c.it,retry:true});
  ggRenderQuiz();
  if(ok) GQ.timer=setTimeout(ggNext,650);
}
function ggNext(){
  if(!GQ||GQ.done) return;
  clearTimeout(GQ.timer);GQ.timer=0;
  GQ.i++;
  if(GQ.i>=GQ.q.length){GQ.done=true;GQ.t1=Date.now();}else ggMake();
  ggRenderQuiz();
}
const ggMatch=(it,s)=>{const t=dtNorm(s);return !!t&&it.r.some(r=>dtVariants(r).some(v=>dtNorm(v)===t));};
function ggEnter(){
  if(!GQ||GQ.done||!GQ.cur) return;
  if(GQ.cur.answered){ggNext();return;}
  const i=$('#gq-in'),v=i?i.value.trim():'';
  ggAnswer(!!v&&ggMatch(GQ.cur.it,v),v);
}
function ggResult(){
  const secs=Math.round((GQ.t1-GQ.t0)/1000),wr=[...GQ.wrong.values()];
  const acc=GQ.total?Math.round((GQ.total-wr.length)/GQ.total*100):0;
  let h=`<div class="bq"><div class="bq-res"><div class="big"><div class="lbl">đúng ngay lần đầu</div><div class="val">${acc}%</div></div>`
    +`<div class="stats"><div class="stat"><div class="lbl">câu hỏi</div><div class="val">${GQ.total}</div></div><div class="stat"><div class="lbl">sai</div><div class="val"><span class="bad">${wr.length}</span></div></div><div class="stat"><div class="lbl">thời gian</div><div class="val">${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</div></div></div>`;
  if(wr.length){
    h+='<div class="miss"><div class="sec-lbl">cần ôn lại</div><div class="rk-wr">'+wr.map(it=>`<div class="rk-w"><span class="bjp k">${btEsc(it.k)}</span><div><b class="bjp">${btEsc(it.r[0])}</b> · ${btEsc(dtDisp(it.r[0]))} · ${btEsc(it.vi)}${it.tip?'<br><small style="white-space:pre-line">'+btEsc(it.tip)+'</small>':''}</div></div>`).join('')+'</div></div>';
  }else h+='<div class="pb">★ Không sai câu nào!</div>';
  h+=`<div class="btns">${wr.length?'<button class="btn pri" data-gg="drill">🔁 luyện lại câu sai</button>':''}<button class="btn${wr.length?'':' pri'}" data-gg="restart">▶ lượt mới</button></div></div></div>`;
  $('#gg').innerHTML=h;
}

/* ---------- sự kiện ---------- */
function ggKeydown(e){
  const t=e.target;
  if(t&&t.id==='gq-in'){
    if(e.key==='Enter'){e.preventDefault();ggEnter();}
    else if(e.key==='Tab'){e.preventDefault();GQ=null;ggShow();}
    return;
  }
  if(t&&(t.tagName==='INPUT'||t.tagName==='SELECT'||t.tagName==='TEXTAREA')) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(e.key==='Tab'){e.preventDefault();if(cfg.gMode==='quiz'){GQ=null;ggShow();}return;}
  if(cfg.gMode!=='quiz') return;
  if(e.key==='Enter'){e.preventDefault();ggEnter();}
  else if(e.key.length===1&&GQ&&!GQ.done&&GQ.cur&&!GQ.cur.answered){const i=$('#gq-in');if(i) i.focus();}
}
// gõ đúng là tự qua câu (không cần Enter)
document.addEventListener('input',e=>{
  if(cfg.app!=='gungun'||!e.target||e.target.id!=='gq-in'||!GQ||GQ.done||!GQ.cur||GQ.cur.answered) return;
  if(ggMatch(GQ.cur.it,e.target.value)) ggAnswer(true,e.target.value);
});
document.addEventListener('click',e=>{
  if(cfg.app!=='gungun') return;
  const root=e.target.closest('#gg');if(!root) return;
  const hid=e.target.closest('.bhid');
  if(hid){hid.classList.remove('bhid');e.stopPropagation();return;}
  const a=e.target.closest('[data-gg]');if(!a) return;
  const k=a.dataset.gg;
  if(k==='check'){const i=$('#gq-in');if(i&&i.value.trim()) ggEnter();else if(i) i.focus();}
  else if(k==='skip') ggAnswer(false,'');
  else if(k==='next') ggNext();
  else if(k==='restart'){GQ=null;ggShow();}
  else if(k==='drill'&&GQ){ggStart(btShuf([...GQ.wrong.values()].map(it=>({it,retry:false}))));ggShow();}
});
