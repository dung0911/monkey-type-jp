/* ============ 課 GUNGUN N5 — từ vựng · ngữ pháp · kanji (âm ON / KUN) chương 1–14, chia theo bài ============
   Dữ liệu: data/gungun.js, gungun2.js, gungun3.js (GUNGUN). Nạp SAU js/ngay.js (dùng dtParts/dtVariants/dtNorm/dtDisp, btEsc, btShuf).
   cfg/store/$/opt/renderBars… chỉ dùng lúc gọi, nên file này chỉ khai báo hàm. */

const ggHira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const GG_TYPES={vocab:'từ vựng',on:'âm ON (音読み)',kun:'âm KUN (訓読み)',word:'từ có kanji',read:'đọc từ',hv:'âm Hán Việt',pick:'chọn chữ Hán'};
const ggIsKj=()=>cfg.app==='kanji';                     // tab Kanji N5 (js/kanji.js) dùng chung khung luyện tập
const ggChoiceOnly=it=>it.t==='hv'||it.t==='pick';      // không gõ romaji được, luôn trắc nghiệm
const ggMine=()=>cfg.app==='gungun'||cfg.app==='kanji';
const ggMode=()=>ggIsKj()?cfg.kMode:cfg.gMode;
const GG_SECS=[['vocab','📝 từ vựng'],['gram','📐 ngữ pháp'],['kanji','漢 kanji ON/KUN']];
const GG_KINDS=[['mix','🔀 mix'],['onkun','ON + KUN'],['on','âm ON'],['kun','âm KUN'],['word','từ có kanji'],['vocab','từ vựng']];
const GG_VT={'':'','i':'tính từ い','na':'tính từ な','adv':'phó từ','exp':'cách nói'};
const ggHan=s=>[...String(s)].filter(c=>c!=='々'&&/\p{sc=Han}/u.test(c));

// chương 1–3 chưa ghi bài trong dữ liệu: bài mới bắt đầu từ các từ này
const GG_PART_START={1:{'いま':'B','じしょ':'C'},2:{'だれ':'B','くに':'C'},3:{'ひとりぐらし':'B','にく':'C','やま':'D'}};
GUNGUN.chapters.forEach(c=>{
  let p='A';
  for(const v of c.vocab){
    if(v[4]) continue;
    p=(GG_PART_START[c.n]||{})[v[0]]||p;v[4]=p;
  }
});
// các "bài" chọn được: mỗi bài từ vựng (A, B…) + mục chữ Hán của chương (K)
const ggParts=c=>[...new Set(c.vocab.map(v=>v[4])),...(GUNGUN.book[c.n]?['K']:[])];
const GG_KEYS=GUNGUN.chapters.flatMap(c=>ggParts(c).map(p=>c.n+p));

// kanji: mỗi chữ một mục (giữ lần khai báo đầu), tách ON/KUN thành mảng
const GG_KANJI=(()=>{
  const out=new Map();
  for(const g of GUNGUN.kanji) for(const x of g.l){
    if(out.has(x[0])) continue;
    out.set(x[0],{k:x[0],hv:x[1],on:x[2]?x[2].split('・'):[],kun:x[3]?x[3].split('・'):[],vi:x[4],
      ex:x[5].map(s=>{const p=s.split('|');return {w:p[0],r:p[1],vi:p[2]};})});
  }
  return out;
})();
const ggKunShow=s=>s.replace('.','-');                  // おし.える → おし-える
const ggKunReads=s=>{const i=s.indexOf('.');return i<0?[s]:[s.replace('.',''),s.slice(0,i)];};
const ggPlain=r=>/^[ぁ-ゖー]+$/.test(r)&&!/[ぁぃぅぇぉゎっ]$|[ぁぃぅぇぉゎ]/.test(r);

const ggItem=(id,t,k,vi,r,show,tip,at)=>({id,t,k,vi,r,show,tip:tip||'',at});

/* ---------- phạm vi bài đang chọn ---------- */
const ggSel=()=>new Set(Array.isArray(cfg.gSel)?cfg.gSel.filter(k=>GG_KEYS.includes(k)):GG_KEYS);
// với mỗi chương có chọn bài: từ vựng đã chọn và kanji tương ứng (theo thứ tự xuất hiện)
function ggScope(){
  const sel=ggSel(),out=[];
  for(const c of GUNGUN.chapters){
    const vocab=c.vocab.map((v,i)=>({v,i})).filter(o=>sel.has(c.n+o.v[4]));
    const chars=new Map();
    const add=(ch,p)=>{if(!GG_KANJI.has(ch)) return;if(!chars.has(ch)) chars.set(ch,new Set());chars.get(ch).add(p);};
    vocab.forEach(({v})=>ggHan(v[1]).forEach(ch=>add(ch,v[4])));
    if(sel.has(c.n+'K')) ggHan(GUNGUN.book[c.n]).forEach(ch=>add(ch,'K'));
    if(vocab.length||chars.size) out.push({c,vocab,kanji:[...chars].map(([k,p])=>({x:GG_KANJI.get(k),parts:[...p]}))});
  }
  return out;
}
const ggPartName=p=>p==='K'?'漢':p;
// từ ví dụ của một chữ: ưu tiên từ trong phạm vi đưa vào, không có thì lấy ví dụ soạn sẵn / toàn giáo trình
function ggExamples(x,scope){
  const out=[],seen=new Set();
  const add=(w,r,vi)=>{if(out.length<4&&!seen.has(w)){seen.add(w);out.push({w,r,vi});}};
  scope.forEach(s=>s.vocab.forEach(({v})=>{if(v[1].includes(x.k)) add(v[1],v[0],v[2]);}));
  if(!out.length){
    x.ex.forEach(e=>add(e.w,e.r,e.vi));
    GUNGUN.chapters.forEach(c=>c.vocab.forEach(v=>{if(v[1].includes(x.k)) add(v[1],v[0],v[2]);}));
  }
  return out;
}
let GITEMS=null;
function ggItems(){
  const key=[...ggSel()].join();
  if(GITEMS&&GITEMS.key===key) return GITEMS;
  const scope=ggScope(),vocab=[],word=new Map(),on=new Map(),kun=new Map();
  for(const s of scope){
    for(const {v,i} of s.vocab){
      const h=ggHira(v[0]);if(!ggPlain(h)) continue;
      const at=s.c.n+v[4];
      vocab.push(ggItem('v'+s.c.n+'.'+i,'vocab',v[1]||v[0],v[2],[h],v[0],v[1]?'':'từ này không có kanji',at));
      if(!ggHan(v[1]).length) continue;
      const w=word.get(v[1]);
      if(!w) word.set(v[1],ggItem('w'+v[1],'word',v[1],v[2],[h],v[0],ggHan(v[1]).filter(c=>GG_KANJI.has(c)).map(c=>c+': '+GG_KANJI.get(c).hv).join(' · '),at));
      else if(!w.r.includes(h)) w.r.push(h);   // cùng cách viết, nhiều cách đọc
    }
    for(const {x,parts} of s.kanji){
      if(on.has(x.k)||kun.has(x.k)) continue;
      const ex=ggExamples(x,scope).map(e=>`${e.w} (${e.r}) ${e.vi}`).join('\n');
      const info=`${x.hv} · ${x.vi}\nON: ${x.on.join('、')||'—'}  ·  KUN: ${x.kun.map(ggKunShow).join('、')||'—'}${ex?'\nTừ trong bài:\n'+ex:''}`;
      const at=s.c.n+ggPartName(parts[0]),vi=`${x.hv} · ${x.vi}`;
      if(x.on.length) on.set(x.k,ggItem('o'+x.k,'on',x.k,vi,x.on.map(ggHira),x.on.join('・'),info,at));
      if(x.kun.length) kun.set(x.k,ggItem('k'+x.k,'kun',x.k,vi,x.kun.flatMap(ggKunReads),x.kun.map(ggKunShow).join('・'),info,at));
    }
  }
  return GITEMS={key,vocab,word:[...word.values()],on:[...on.values()],kun:[...kun.values()]};
}
let GSTAT=null;
const ggStat=()=>GSTAT||(GSTAT=store.get('kanatype.gstat',{}));
function ggPool(){
  if(ggIsKj()) return kjPool();
  const k=cfg.gKind,P=ggItems();
  if(k==='mix') return [].concat(P.vocab,P.on,P.kun);
  if(k==='onkun') return [].concat(P.on,P.kun);
  return P[k]||[];
}
function ggBuild(n){
  const left=ggPool().slice(),out=[],weak=cfg.gOrder==='weak';
  while(out.length<n&&left.length){   // không lặp: bộ nhỏ hơn số câu thì lượt ngắn lại
    let i=Math.random()*left.length|0;
    if(weak){
      const ws=left.map(it=>{const s=ggStat()[it.id];return s?1+6*s.e/(s.e+s.o+1):1.8;});
      let r=Math.random()*ws.reduce((a,b)=>a+b,0);
      for(i=0;i<left.length-1;i++){r-=ws[i];if(r<=0) break;}
    }
    out.push(left.splice(i,1)[0]);
  }
  return out;
}
// 4 đáp án trắc nghiệm: đáp án đúng + 3 cách đọc khác cùng loại, không trùng âm
function ggChoices(it){
  const kj=ggIsKj(),P=kj?kjItems():ggItems();
  const all=()=>kj?kjAll()[it.t]:it.t==='on'||it.t==='kun'
    ?[...GG_KANJI.values()].filter(x=>x[it.t].length).map(x=>it.t==='on'
      ?{show:x.on.join('・'),r:x.on.map(ggHira)}:{show:x.kun.map(ggKunShow).join('・'),r:x.kun.flatMap(ggKunReads)})
    :GUNGUN.chapters.flatMap(c=>c.vocab.map(v=>({show:v[0],r:[ggHira(v[0])]})));
  const out=[it.show],used=new Set(it.r);
  // ưu tiên đáp án nhiễu trong các bài đang chọn, thiếu thì lấy thêm từ toàn giáo trình
  for(const src of [()=>P[it.t],all]){
    for(const o of btShuf(src().slice())){
      if(out.length>=4) break;
      if(out.includes(o.show)||o.r.some(r=>used.has(r))) continue;
      out.push(o.show);o.r.forEach(r=>used.add(r));
    }
  }
  return btShuf(out);
}

/* ---------- thanh chọn ---------- */
let GQ=null,GPICK=false;
function renderGgBars(b1,b2){
  if(ggIsKj()){renderKjBars(b1,b2);return;}
  const sel=ggSel();
  let h=[['study','📖 học'],['quiz','⌨ luyện tập']].map(([k,l])=>opt(cfg.gMode===k,l,'ggm:'+k)).join('');
  h+='<span class="sep"></span>'+opt(GPICK,`📚 chọn bài (${ggSelLabel(sel)})`,'ggp:1');
  if(cfg.gMode==='study'){
    b2.innerHTML=GG_SECS.map(([k,l])=>opt(cfg.gSec===k,l,'ggs:'+k)).join('')+'<span class="sep"></span>'
      +(cfg.gSec==='gram'?'<span class="count">mẫu câu · ý nghĩa · ví dụ</span>'
        :(cfg.gSec==='kanji'?[['none','hiện hết'],['read','che ON/KUN'],['vi','che Hán Việt + nghĩa']]:[['none','hiện hết'],['read','che cách đọc'],['vi','che nghĩa']]).map(([k,l])=>opt(cfg.gHide===k,l,'ggh:'+k)).join('')
        +'<span class="count">bấm vào ô bị che để xem</span>');
  }else{
    b2.innerHTML=GG_KINDS.map(([k,l])=>opt(cfg.gKind===k,l,'ggk:'+k)).join('')+'<span class="sep"></span>'
      +[['type','⌨ gõ romaji'],['choice','☑ trắc nghiệm']].map(([k,l])=>opt(cfg.gAns===k,l,'gga:'+k)).join('')+'<span class="sep"></span>'
      +[['both','kanji + nghĩa'],['kanji','chỉ kanji'],['vi','chỉ nghĩa']].map(([k,l])=>opt(cfg.gShow===k,l,'ggw:'+k)).join('')+'<span class="sep"></span>'
      +[['random','ngẫu nhiên'],['weak','ưu tiên mục sai']].map(([k,l])=>opt(cfg.gOrder===k,l,'ggo:'+k)).join('')+'<span class="sep"></span>'
      +[10,20,40,9999].map(v=>opt(cfg.gCount===v,v===9999?'hết':v,'ggn:'+v)).join('');
  }
  b1.innerHTML=h;b2.style.display='';
  $('#tagbox').innerHTML='';
}
function ggSelLabel(sel){
  if(sel.size===GG_KEYS.length) return 'tất cả';
  if(!sel.size) return 'chưa chọn';
  return sel.size<=4?GG_KEYS.filter(k=>sel.has(k)).map(k=>k.replace('K','漢')).join(', '):sel.size+' bài';
}
function ggBarAct(a,v){
  const kj=ggIsKj();
  if(a==='ggm'){cfg[kj?'kMode':'gMode']=v;GPICK=false;}
  else if(a==='ggp') GPICK=!GPICK;
  else if(a==='ggs'){cfg.gSec=v;cfg.gHide='none';GPICK=false;}
  else if(a==='ggh') cfg[kj?'kHide':'gHide']=v;
  else if(a==='ggk'){cfg[kj?'kKind':'gKind']=v;GQ=null;GPICK=false;}
  else if(a==='gga'){cfg.gAns=v;GQ=null;GPICK=false;}
  else if(a==='ggw') cfg.gShow=v;
  else if(a==='ggo'){cfg.gOrder=v;GQ=null;}
  else if(a==='ggn'){cfg.gCount=+v;GQ=null;}
  saveCfg();renderBars();ggShow();
}

/* ---------- chọn bài ---------- */
function ggRenderPick(){
  const sel=ggSel();
  let h='<div class="dt gg"><div class="rk-intro">Chọn bài để học và luyện tập. <b>A, B, C, D</b> là các bài từ vựng (語彙) của chương, <b>漢</b> là mục chữ Hán của chương. Kanji luyện ON/KUN được lấy từ đúng những bài đã chọn.</div>'
    +'<div class="gg-ptools">'+[['all','chọn tất cả'],['none','bỏ hết'],['q1','chương 1–7'],['q2','chương 8–14'],['kanji','chỉ mục 漢']].map(([k,l])=>`<button class="btn" data-gg="sel" data-v="${k}">${l}</button>`).join('')
    +'<button class="btn pri" data-gg="done">xong ↵</button></div><div class="gg-pick">';
  for(const c of GUNGUN.chapters){
    const full=ggParts(c).every(p=>sel.has(c.n+p));
    h+=`<div class="gg-pr"><button class="lchip gg-pch${full?' on':''}" data-gg="ch" data-v="${c.n}">Chương ${c.n}<small class="bjp">${btEsc(c.jp)}</small></button>`
      +ggParts(c).map(p=>{
        const n=p==='K'?ggHan(GUNGUN.book[c.n]).length+' chữ':c.vocab.filter(v=>v[4]===p).length+' từ';
        return `<button class="lchip${sel.has(c.n+p)?' on':''}" data-gg="part" data-v="${c.n+p}">${c.n}${ggPartName(p)}<small>${n}</small></button>`;
      }).join('')+'</div>';
  }
  $('#gg').innerHTML=h+'</div></div>';
}
function ggPickAct(k,v){
  let sel=ggSel();
  if(k==='part') sel.has(v)?sel.delete(v):sel.add(v);
  else if(k==='ch'){
    const keys=ggParts(GUNGUN.chapters.find(c=>c.n===+v)).map(p=>v+p),full=keys.every(x=>sel.has(x));
    keys.forEach(x=>full?sel.delete(x):sel.add(x));
  }else{
    const f={all:()=>true,none:()=>false,q1:x=>parseInt(x)<=7,q2:x=>parseInt(x)>=8,kanji:x=>x.endsWith('K')}[v];
    sel=new Set(GG_KEYS.filter(f));
  }
  cfg.gSel=sel.size===GG_KEYS.length?null:GG_KEYS.filter(x=>sel.has(x));
  GQ=null;saveCfg();renderBars();ggShow();
}
function ggShow(){
  $('#test').style.display='none';$('#res').classList.remove('show');
  $('#gg').style.display='';
  if(GQ&&GQ.timer){clearTimeout(GQ.timer);GQ.timer=0;}
  if(GQ&&GQ.app!==cfg.app){GQ=null;GPICK=false;renderBars();}   // đổi tab: bỏ lượt của tab kia
  if(GPICK) ggIsKj()?kjRenderPick():ggRenderPick();
  else if(ggMode()==='study') ggIsKj()?kjRenderStudy():ggRenderStudy();
  else ggRenderQuiz();
}

/* ---------- học: bảng ---------- */
function ggVocabCell(v,hide){
  const hira=ggHira(v[0]),kd=v[1]||v[0],plain=ggPlain(hira);
  const ro=plain?btEsc(dtDisp(hira)):'';
  return `<div class="dt-cell gg-cell"><div class="dt-k bjp gg-k${v[1]?'':' gg-kana'}">${btEsc(kd)}</div>`
    +(v[1]?`<div class="dt-r bjp${hide==='read'?' bhid':''}">${btEsc(v[0])}</div>`:'')
    +`<div class="dt-ro${hide==='read'?' bhid':''}">${ro}</div>`
    +`<div class="dt-v${hide==='vi'?' bhid':''}">${btEsc(v[2])}</div>`
    +(v[3]?`<div class="gg-tag">${GG_VT[v[3]]}</div>`:'')+'</div>';
}
function ggKanjiCell(x,hide,exs,parts){
  const ex=exs.map(e=>`<div class="gg-ex"><span class="bjp">${btEsc(e.w)}</span> <span class="bjp">${btEsc(e.r)}</span> <small>${btEsc(e.vi)}</small></div>`).join('');
  return `<div class="gg-kc"><div class="gg-kh"><div class="gg-kk bjp">${btEsc(x.k)}</div>`
    +`<span class="gg-at">${parts.map(ggPartName).join(' ')}</span>`
    +`<div class="gg-km"><div class="gg-hv${hide==='vi'?' bhid':''}">${btEsc(x.hv)}</div><div class="gg-mean${hide==='vi'?' bhid':''}">${btEsc(x.vi)}</div></div></div>`
    +`<div class="gg-rd${hide==='read'?' bhid':''}"><span class="gg-lb on">ON</span><span class="bjp">${x.on.length?x.on.map(btEsc).join('・'):'—'}</span></div>`
    +`<div class="gg-rd${hide==='read'?' bhid':''}"><span class="gg-lb kun">KUN</span><span class="bjp">${x.kun.length?x.kun.map(s=>btEsc(ggKunShow(s))).join('・'):'—'}</span></div>`
    +`<div class="gg-exs">${ex}</div></div>`;
}
function ggRenderStudy(){
  const hide=cfg.gHide,sec=cfg.gSec,scope=ggScope();
  const head=(c,extra)=>`<h4>Chương ${c.n} — ${btEsc(c.jp)} <small>${extra}</small></h4>`;
  let h='<div class="dt gg">';
  if(sec==='vocab'){
    h+='<div class="rk-intro">Từ vựng GUNGUN JOUTATSU N5, chia theo bài. Cột chữ lớn là kanji (hoặc kana nếu từ không có kanji), kèm cách đọc, romaji và nghĩa.</div>';
    for(const {c,vocab} of scope) for(const p of [...new Set(vocab.map(o=>o.v[4]))]){
      const list=vocab.filter(o=>o.v[4]===p);
      h+=`<section class="dt-sec">${head(c,`bài ${c.n}${p} · ${btEsc(c.vi)} · ${list.length} từ`)}<div class="dt-grid">${list.map(o=>ggVocabCell(o.v,hide)).join('')}</div></section>`;
    }
  }else if(sec==='gram'){
    h+='<div class="rk-intro">Mẫu câu của từng chương theo giáo trình (chương nào có bài được chọn thì hiện).</div>';
    for(const {c,vocab} of scope){
      if(!c.gram.length||!vocab.length) continue;
      h+=`<section class="dt-sec">${head(c,c.gram.length+' mẫu câu')}<div class="gg-gl">`;
      c.gram.forEach((g,i)=>{
        h+=`<div class="gg-g"><div class="gg-gt"><span class="gg-no">${i+1}</span><span class="bjp">${btEsc(g.t)}</span></div><div class="gg-gv">${btEsc(g.vi)}</div>`
          +`<div class="gg-gn">${btEsc(g.note)}</div><div class="gg-ge">${g.e.map(e=>`<div><span class="bjp">${btEsc(e[0])}</span><small>${btEsc(e[1])}</small></div>`).join('')}</div></div>`;
      });
      h+='</div></section>';
    }
  }else{
    h+='<div class="rk-intro">Mỗi chữ kanji: Hán Việt, âm <b>ON</b> (音読み, katakana — thường đọc khi ghép từ Hán) và âm <b>KUN</b> (訓読み, hiragana — đọc kiểu Nhật; phần sau dấu "-" là okurigana). Góc thẻ ghi bài có chữ đó (A, B… hoặc 漢); ví dụ lấy từ các từ trong bài.</div>';
    for(const s of scope){
      if(!s.kanji.length) continue;
      h+=`<section class="dt-sec">${head(s.c,s.kanji.length+' chữ')}<div class="gg-kgrid">${s.kanji.map(({x,parts})=>ggKanjiCell(x,hide,ggExamples(x,[s]),parts)).join('')}</div></section>`;
    }
  }
  if(!scope.length) h+='<div class="empty">Chưa chọn bài nào (nút 📚).</div>';
  $('#gg').innerHTML=h+'</div>';
  if(sec!=='gram'&&scope.length) ggSearchBox(sec==='kanji'?'chữ':'từ');
}

/* ---------- học: tìm kiếm (khớp một phần), dùng chung với tab Kanji N5 ---------- */
let GG_Q='',GG_QKEY='';
function ggSearchBox(unit){
  const key=cfg.app+':'+(ggIsKj()?'':cfg.gSec);
  if(key!==GG_QKEY){GG_QKEY=key;GG_Q='';}   // đổi tab / mục: xoá từ đang tìm
  $('#gg .rk-intro').insertAdjacentHTML('afterend',`<div class="gg-search"><input class="msearch" id="ggsearch" type="search" placeholder="${unit==='chữ'?'tìm kanji, Hán Việt, nghĩa, âm đọc, từ ví dụ…':'tìm kanji, kana, romaji, nghĩa…'}" autocomplete="off" spellcheck="false"><span class="knote" id="ggfound"></span></div>`);
  const i=$('#ggsearch');i.value=GG_Q;
  i.oninput=()=>{GG_Q=i.value;ggFilter(unit);};
  ggFilter(unit);
}
function ggFilter(unit){
  const q=searchMatcher(GG_Q);
  // chỉ so các ô nội dung, bỏ nhãn ON/KUN và ký hiệu bài
  const fields='.dt-k,.dt-r,.dt-ro,.dt-v,.gg-kk,.gg-hv,.gg-mean,.gg-rd .bjp,.gg-ex .bjp,.gg-ex small';
  let n=0;
  for(const s of document.querySelectorAll('#gg .dt-sec')){
    let any=false;
    for(const c of s.querySelectorAll('.gg-cell,.gg-kc')){
      // "おし-える" cũng khớp khi gõ liền "おしえる"
      const show=!q||[...c.querySelectorAll(fields)].some(f=>q(f.textContent)||q(f.textContent.replace(/-/g,'')));
      c.hidden=!show;if(show){any=true;n++;}
    }
    s.hidden=!any;
  }
  $('#ggfound').textContent=!q?'':n?`${n} ${unit} khớp`:`không tìm thấy trong các ${ggIsKj()?'mục':'bài'} đang chọn`;
}

/* ---------- luyện gõ ---------- */
function ggStart(specs){
  if(!specs) specs=ggBuild(cfg.gCount||20).map(it=>({it,retry:false}));
  GQ={app:cfg.app,q:specs,i:0,total:specs.length,doneU:0,ok:0,err:0,wrong:new Map(),t0:Date.now(),done:false,cur:null,timer:0};
  if(specs.length) ggMake();
}
function ggMake(){
  const it=GQ.q[GQ.i].it;
  GQ.cur={it,retry:GQ.q[GQ.i].retry,answered:false,ok:false,given:'',choices:cfg.gAns==='choice'||ggChoiceOnly(it)?ggChoices(it):null};
}
function ggPrompt(it){
  if(it.t==='hv') return `<div class="bq-g bjp dt-big">${btEsc(it.k)}</div>`;
  if(it.t==='pick') return `<div class="bq-g dt-vbig">${btEsc(it.vi)}</div>`;
  if(it.t==='read') return `<div class="bq-g bjp dt-big">${btEsc(it.k)}</div><div class="bq-p"><b>${btEsc(it.vi)}</b></div>`;
  const show=cfg.gShow,tx=it.t==='on'||it.t==='kun';
  const hasKanji=it.k!==ggHira(it.r[0]);
  let h='';
  if(tx||show!=='vi'||!hasKanji) h+=`<div class="bq-g bjp dt-big">${btEsc(it.k)}</div>`;
  if(tx) h+=`<div class="bq-p"><b>${btEsc(it.vi)}</b></div>`;
  else if(show!=='kanji'||!hasKanji) h+=show==='vi'?`<div class="bq-g dt-vbig">${btEsc(it.vi)}</div>`:`<div class="bq-p"><b>${btEsc(it.vi)}</b></div>`;
  return h;
}
const ggAnsHtml=it=>ggChoiceOnly(it)?`<b class="bjp">${btEsc(it.show)}</b>`:`<b class="bjp">${btEsc(it.r[0])}</b> · <b>${btEsc(dtDisp(it.r[0]))}</b>`;
function ggRenderQuiz(){
  const el=$('#gg');
  if(!GQ) ggStart();
  if(!GQ.total){el.innerHTML='<div class="empty">Chưa có mục nào để luyện (hãy đổi loại hoặc chọn thêm bài ở nút 📚).</div>';return;}
  if(GQ.done){ggResult();return;}
  const c=GQ.cur,it=c.it,pct=Math.round(GQ.doneU/GQ.total*100);
  const ask=c.choices?({on:'chọn âm ON',kun:'chọn âm KUN',hv:'chọn âm Hán Việt',pick:'chọn chữ Hán'}[it.t]||'chọn cách đọc')+' (phím 1–4)'
    :it.t==='on'?'gõ 1 âm ON bằng romaji':it.t==='kun'?'gõ 1 âm KUN bằng romaji (gốc từ cũng được)':'gõ cách đọc bằng romaji';
  let h=`<div class="bq"><div class="bq-head"><span>câu <b>${Math.min(GQ.doneU+1,GQ.total)}</b>/${GQ.total}</span><span class="g">✓ ${GQ.ok}</span><span class="e">✗ ${GQ.err}</span>${c.retry?'<span class="rt">↻ hỏi lại</span>':''}<div class="bq-bar"><i style="width:${pct}%"></i></div></div><div class="bq-card">`;
  h+=`<div class="bq-s" style="margin:0 0 6px">${GG_TYPES[it.t]} · ${ggIsKj()?'mục':'bài'} ${it.at}</div>`+ggPrompt(it);
  h+=`<div class="bq-s">${ask}</div>`;
  if(c.choices) h+='<div class="gg-opts">'+c.choices.map((o,i)=>`<button class="gg-opt${c.answered?(o===it.show?' ok':o===c.given?' bad':''):''}" data-gg="pick" data-v="${i}"${c.answered?' disabled':''}><small>${i+1}</small><span class="bjp">${btEsc(o)}</span></button>`).join('')+'</div>';
  else h+=`<input id="gq-in" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="vd: gakusei" ${c.answered?'readonly value="'+btEsc(c.given)+'"':''}>`;
  if(c.answered){
    h+=`<div class="bq-fb ${c.ok?'ok':'bad'}">${c.ok?'✓ Đúng':'✗ Chưa đúng'}</div>`
      +`<div class="bq-ans"><div>Đáp án: ${ggAnsHtml(it)}${it.r.length>1?'<br><small>cũng được: '+it.r.slice(1).map(x=>btEsc(x)+' ('+btEsc(dtDisp(x))+')').join(' · ')+'</small>':''}${it.tip?'<br><small style="white-space:pre-line">'+btEsc(it.tip)+'</small>':''}</div></div>`
      +'<div class="bq-btns"><button class="btn pri" data-gg="next">tiếp ↵</button></div>';
  }else h+='<div class="bq-btns">'+(c.choices?'':'<button class="btn pri" data-gg="check">kiểm tra ↵</button>')+'<button class="btn" data-gg="skip">không biết</button></div>';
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
function ggChoose(i){
  const c=GQ&&!GQ.done&&GQ.cur;if(!c||!c.choices||c.choices[i]===undefined) return;
  ggAnswer(c.choices[i]===c.it.show,c.choices[i]);
}
function ggEnter(){
  if(!GQ||GQ.done||!GQ.cur) return;
  if(GQ.cur.answered){ggNext();return;}
  if(GQ.cur.choices) return;
  const i=$('#gq-in'),v=i?i.value.trim():'';
  ggAnswer(!!v&&ggMatch(GQ.cur.it,v),v);
}
function ggResult(){
  const secs=Math.round((GQ.t1-GQ.t0)/1000),wr=[...GQ.wrong.values()];
  const acc=GQ.total?Math.round((GQ.total-wr.length)/GQ.total*100):0;
  let h=`<div class="bq"><div class="bq-res"><div class="big"><div class="lbl">đúng ngay lần đầu</div><div class="val">${acc}%</div></div>`
    +`<div class="stats"><div class="stat"><div class="lbl">câu hỏi</div><div class="val">${GQ.total}</div></div><div class="stat"><div class="lbl">sai</div><div class="val"><span class="bad">${wr.length}</span></div></div><div class="stat"><div class="lbl">thời gian</div><div class="val">${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</div></div></div>`;
  if(wr.length){
    h+='<div class="miss"><div class="sec-lbl">cần ôn lại</div><div class="rk-wr">'+wr.map(it=>`<div class="rk-w"><span class="bjp k">${btEsc(it.k)}</span><div>${ggAnsHtml(it)} · ${btEsc(it.vi)}${it.tip?'<br><small style="white-space:pre-line">'+btEsc(it.tip)+'</small>':''}</div></div>`).join('')+'</div></div>';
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
  if(e.key==='Tab'){e.preventDefault();if(ggMode()==='quiz'){GQ=null;ggShow();}return;}
  if(GPICK){if(e.key==='Enter'&&!(t&&t.tagName==='BUTTON')){e.preventDefault();ggBarAct('ggp');}return;}
  if(ggMode()!=='quiz') return;
  if(/^[1-4]$/.test(e.key)&&GQ&&GQ.cur&&GQ.cur.choices){e.preventDefault();ggChoose(e.key-1);return;}
  if(e.key==='Enter'){e.preventDefault();ggEnter();}
  else if(e.key.length===1&&GQ&&!GQ.done&&GQ.cur&&!GQ.cur.answered){const i=$('#gq-in');if(i) i.focus();}
}
// gõ đúng là tự qua câu (không cần Enter)
document.addEventListener('input',e=>{
  if(!ggMine()||!e.target||e.target.id!=='gq-in'||!GQ||GQ.done||!GQ.cur||GQ.cur.answered) return;
  if(ggMatch(GQ.cur.it,e.target.value)) ggAnswer(true,e.target.value);
});
document.addEventListener('click',e=>{
  if(!ggMine()) return;
  const root=e.target.closest('#gg');if(!root) return;
  const hid=e.target.closest('.bhid');
  if(hid){hid.classList.remove('bhid');e.stopPropagation();return;}
  const a=e.target.closest('[data-gg]');if(!a) return;
  const k=a.dataset.gg;
  if(k==='part'||k==='ch'||k==='sel') (ggIsKj()?kjPickAct:ggPickAct)(k,a.dataset.v);
  else if(k==='done') ggBarAct('ggp');
  else if(k==='pick') ggChoose(+a.dataset.v);
  else if(k==='check'){const i=$('#gq-in');if(i&&i.value.trim()) ggEnter();else if(i) i.focus();}
  else if(k==='skip') ggAnswer(false,'');
  else if(k==='next') ggNext();
  else if(k==='restart'){GQ=null;ggShow();}
  else if(k==='drill'&&GQ){ggStart(btShuf([...GQ.wrong.values()].map(it=>({it,retry:false}))));ggShow();}
});
