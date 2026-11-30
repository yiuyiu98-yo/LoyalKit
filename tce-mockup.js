/* Template Color Engine — Mockup Studio (Merchant mode) */
(function(){
const W=1086,H=768,SW=242,SH=Math.round(242*812/375);
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const P3=[104.5,415.5,726.5],P2=[256,577],FW=253.92;
const STANDIMG='data:image/webp;base64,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';
const STD=[
 {key:'f1',phones:[{k:'l2',x:431,y:134,w:231,cap:'Sign up / Sign in'},{k:'l5',x:767,y:134,w:231,cap:'Registration Page'}],capY:640,img:{x:59,y:329,w:278,h:278},arrows:[[337,481.5,408,481.5],[679,481.5,750,481.5]]},
 {key:'f2',phones:[{k:'ai1',x:134,y:129,w:266.95,cap:'Add Card'},{k:'ai2',x:682,y:129,w:266.95,cap:'Card page\n(Google and Apple Wallet)'}],capY:700,notes:[{x:441,y:166,t:'1st flows:\nPoint reward\nEarn points by spending'},{x:441,y:385,t:'show member QR code to\noperator for add point or use\ncredit'}],arrows:[[579,230,693,309],[642,402,763,470]]},
 {key:'f3',phones:[{k:'ai1',cap:'Card Page\n(Google and Apple Wallet)'},{k:'ai3',cap:'Card Back'},{k:'mc',cap:'Reward Page'}],capY:671},
 {key:'f4',phones:[{k:'mc',cap:'Reward Page'},{k:'rw1',cap:'eVoucher Details'},{k:'rw1',s:520,cap:'eVoucher Details'}],capY:671},
 {key:'f5',phones:[{k:'mc',cap:'Reward Page'},{k:'rw1',cap:'eVoucher Details'},{k:'h2',cap:'Transaction History'}],capY:671},
 {key:'f6',phones:[{k:'mc',cap:'Reward Page - Points'},{k:'mcs',cap:'Reward Page - Stamps'}],capY:686},
 {key:'f7',phones:[{k:'mc',cap:'Reward Page'},{k:'perks',cap:'Membership perks'}],capY:686},
 {key:'f8',phones:[{k:'n1',cap:"What’s new"},{k:'n2',cap:"What’s new - Details"}],capY:686}
];
const allScreens=()=>(typeof GROUPS!=='undefined'?GROUPS:[]).flatMap(g=>g.items.map(i=>({k:i[0],label:`${i[1]} · ${i[2]}`})));
let tab=LS('tce-wpmk-tab')||'std',res=(LS('tce-wpmk-res')||1086)>1500?2172:1086,fmt=LS('tce-wpmk-fmt')||'png',cur=0;
let texts=LS('tce-wpmk-texts')||{};
let custom=LS('tce-wpmk-custom')||[{id:'c1',title:'End User Flow',phones:[{k:'mc',cap:'Reward Page'},{k:'l1',cap:'Landing'}]}];
const save=()=>{LS('tce-wpmk-texts',texts);LS('tce-wpmk-custom',custom)};

const css=`
.mk-open{white-space:nowrap;flex-shrink:0;font:inherit;font-size:13px;font-weight:500;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--panel);color:var(--fg);cursor:pointer;display:inline-flex;align-items:center;gap:7px}
.mk-open:hover{border-color:var(--fg)}
#mockup .mk-teaser{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:18px 20px;margin-top:14px}
#mockup .mk-teaser p{margin:0;color:var(--muted);font-size:13.5px;max-width:560px}
#mkStudio{position:fixed;inset:0;z-index:2000;background:#EFEEEA;display:none;flex-direction:column;font-family:inherit;color:#141413}
#mkStudio.on{display:flex}
#mkStudio .ms-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;padding:10px 16px;background:#fff;border-bottom:1px solid #E2E0DA}
#mkStudio .ms-top h2{margin:0 8px 0 0;font-size:15px;font-weight:600}
#mkStudio .ms-sp{flex:1}
#mkStudio .mk-seg{display:inline-flex;padding:3px;gap:2px;border:1px solid #E2E0DA;border-radius:999px;background:#fff}
#mkStudio .mk-seg button{font:inherit;font-size:12.5px;border:0;background:none;color:#66645E;padding:6px 12px;border-radius:999px;cursor:pointer}
#mkStudio .mk-seg button[aria-pressed="true"]{background:#141413;color:#fff}
#mkStudio .mk-btn{font:inherit;font-size:12.5px;font-weight:500;border:1px solid #E2E0DA;background:#fff;color:#141413;padding:7px 13px;border-radius:999px;cursor:pointer;display:inline-flex;gap:6px;align-items:center;white-space:nowrap}
#mkStudio .mk-btn:hover{border-color:#141413}
#mkStudio .mk-btn.pri{background:#141413;color:#fff;border-color:#141413}
#mkStudio .mk-btn[disabled]{opacity:.5;cursor:progress}
#mkStudio .ms-x{font:inherit;border:0;background:none;font-size:22px;line-height:1;width:36px;height:36px;border-radius:50%;cursor:pointer;color:#141413}
#mkStudio .ms-x:hover{background:#F0EFEA}
#mkStudio .ms-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:20px}
#mkStudio .ms-frame{position:relative;box-shadow:0 2px 14px rgba(0,0,0,.08);background:#fff}
#mkStudio .ms-frame>.mk-board{position:absolute;left:0;top:0;transform-origin:0 0}
#mkStudio .ms-edit{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:0 16px 10px;min-height:36px}
#mkStudio .ms-edit select{font:inherit;font-size:12.5px;padding:6px 8px;border:1px solid #E2E0DA;border-radius:8px;background:#fff;color:#141413;max-width:230px}
#mkStudio .ms-edit .lbl{font-size:12.5px;color:#66645E}
#mkStudio .mk-xs{font:inherit;border:0;background:none;color:#66645E;cursor:pointer;font-size:15px;padding:2px 5px}
#mkStudio .mk-xs:hover{color:#141413}
#mkStudio .ms-strip{display:flex;gap:12px;align-items:center;overflow-x:auto;padding:12px 16px 16px;background:#fff;border-top:1px solid #E2E0DA}
#mkStudio .ms-th{position:relative;flex:0 0 auto;width:152px;height:107.5px;border-radius:8px;overflow:hidden;cursor:pointer;background:#fff;box-shadow:0 0 0 1px #E2E0DA}
#mkStudio .ms-th>.mk-board{position:absolute;left:0;top:0;transform:scale(${152/W});transform-origin:0 0;pointer-events:none}
#mkStudio .ms-th.sel{box-shadow:0 0 0 2.5px var(--mk-sel,#141413)}
#mkStudio .ms-th .n{position:absolute;left:6px;bottom:5px;font-size:10.5px;font-weight:600;background:rgba(255,255,255,.9);padding:1px 6px;border-radius:999px}
#mkStudio .ms-th .rm{position:absolute;right:4px;top:4px;width:20px;height:20px;border-radius:50%;border:0;background:rgba(20,20,19,.75);color:#fff;font-size:13px;line-height:20px;cursor:pointer;display:none}
#mkStudio .ms-th:hover .rm{display:block}
#mkStudio .ms-add{flex:0 0 auto;width:152px;height:107.5px;border-radius:8px;border:0;background:#F0EFEA;font-size:26px;color:#66645E;cursor:pointer}
#mkStudio .ms-add:hover{background:#E6E4DE}
#mkStudio .ms-hint{font-size:12px;color:#66645E}
.mk-board{width:${W}px;height:${H}px;background:#fff;position:relative;overflow:hidden;font-family:"Quicksand","Montserrat",system-ui,sans-serif}
.mk-board [contenteditable]{outline:none;border-radius:4px}
.mk-board [contenteditable]:hover{box-shadow:0 0 0 1px rgba(0,0,0,.18)}
.mk-board [contenteditable]:focus{box-shadow:0 0 0 1.5px var(--mk-brand)}
.mk-eb{position:absolute;left:64px;top:46px;font-size:19px;letter-spacing:.02em;color:#6E6E6E;font-weight:500;text-transform:uppercase;white-space:nowrap}
.mk-tt{position:absolute;left:64px;top:72px;font-size:25px;line-height:1.25;color:var(--mk-brand);font-weight:500;white-space:nowrap}
.mk-board.hero .mk-tt{top:282px;font-size:46px;line-height:1.1}
.mk-ds{position:absolute;left:64px;top:356px;width:300px;font-size:14.5px;line-height:26px;color:#262626}
.mk-row{position:absolute;left:0;right:0;top:142px;display:flex;justify-content:center;gap:42px}
.mk-ph{position:relative;width:${SW+20}px;height:${SH+20}px;padding:10px;box-sizing:border-box;border-radius:44px;background:linear-gradient(150deg,#4a4a4a 0%,#111 22%,#050505 60%,#3a3a3a 100%);box-shadow:0 0 0 1.6px #2a2a2a,0 0 0 3px #b9b9b9,0 0 0 4.2px #4a4a4a,0 26px 38px -20px rgba(0,0,0,.45)}
.mk-ph:before,.mk-ph:after{content:"";position:absolute;left:-5px;width:3px;border-radius:2px;background:#3a3a3a}
.mk-ph:before{top:96px;height:26px}.mk-ph:after{top:132px;height:44px}
.mk-scr{position:relative;width:${SW}px;height:${SH}px;border-radius:34px;overflow:hidden;background:#fff}
.mk-scr>.screen{width:${SW}px!important;height:${SH}px!important;border-radius:0!important}
.mk-notch{position:absolute;left:50%;top:0;width:112px;height:21px;transform:translateX(-50%);background:#050505;border-radius:0 0 14px 14px;z-index:30}
.mk-notch:after{content:"";position:absolute;right:28px;top:7px;width:6px;height:6px;border-radius:50%;background:#1b2a3a}
.mk-board.hero .mk-row{top:0;bottom:0;left:420px;right:0;display:block}
.mk-board.hero .mk-ph{position:absolute}
.mk-board.hero .mk-ph.p0{left:20px;top:86px;transform:scale(1.18);transform-origin:0 0}
.mk-board.hero .mk-ph.p1{left:300px;top:196px;transform:scale(.98);transform-origin:0 0}
`;
const css2=`
.mk-board.mf{font-family:"Open Sans",system-ui,sans-serif;background:#fff}
.mf-tt{position:absolute;left:58px;top:40px;font-size:28.5px;line-height:38px;font-weight:300;color:#5F5F5F;white-space:nowrap;letter-spacing:.2px}
.mf-bar{position:absolute;left:59px;top:99px;width:53px;height:4px;background:var(--mk-brand,#FD762D)}
.mf-img{position:absolute;object-fit:cover;display:block}
.mf-arr{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.mf-note{position:absolute;display:flex;gap:8.5px;align-items:flex-start}.mf-note .nb{flex:0 0 20px;height:20px;border-radius:50%;background:var(--mk-brand,#FD762D);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
.mf-note .nt{font-size:12.4px;line-height:16px;color:#262626;white-space:pre;padding-top:1px}
.mf-ph{position:absolute;background:#F3F5F7;box-shadow:26px 40px 53px rgba(62,68,128,.25),inset 6.6px 1.3px 13.2px #fff,inset -1.3px -6.6px 13.2px rgba(102,131,188,.25)}
.mf-scr{position:absolute;overflow:hidden;background:#fff}
.mf-scr>.screen{position:absolute!important;left:0;top:0}
.mf-notch{position:absolute;left:50%;top:5px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;z-index:40;pointer-events:none}.mf-notch i{width:31px;height:4.5px;border-radius:3px;background:rgba(0,0,0,.14)}.mf-notch b{width:6px;height:6px;border-radius:50%;background:rgba(0,0,0,.18)}
.mf-cap{position:absolute;text-align:center;font-size:16px;line-height:22px;color:#151517;white-space:pre-line}
`;
const st=document.createElement('style');st.textContent=css+css2;document.head.appendChild(st);
if(!document.querySelector('link[data-mk-font]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.mkFont='1';l.href='https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600&family=Open+Sans:wght@300;400;500&display=swap';document.head.appendChild(l)}

const ICON='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M8 21h8M12 18v3"/></svg>';
const bar=document.querySelector('.modebar');
if(bar){const b=document.createElement('button');b.type='button';b.className='mk-open';b.dataset.aud='merchant';b.innerHTML=ICON+'Mockup Studio';b.onclick=()=>open();bar.prepend(b)}
const anchor=document.getElementById('rebuild');
if(anchor){const sec=document.createElement('section');sec.id='mockup';sec.dataset.aud='merchant';
 sec.innerHTML=`<div class="eyebrow">Presentation</div><h2 style="margin:6px 0 4px">Mockup Export</h2><div class="mk-teaser"><p>Turn your screens into 4:3 presentation slides (1024×768 or 2048×1536). Edit the headings, pick screens and download PNG / JPG.</p><button type="button" class="mk-open">${ICON}Open Mockup Studio</button></div>`;
 sec.querySelector('.mk-open').onclick=()=>open();anchor.after(sec)}

const S=document.createElement('div');S.id='mkStudio';S.dataset.noi18n='';S.setAttribute('role','dialog');S.setAttribute('aria-label','Mockup Studio');
S.innerHTML=`<div class="ms-top"><h2>Mockup Studio</h2>
 <div class="mk-seg" data-g="tab"><button data-v="std">Standard (6)</button><button data-v="custom">Custom</button></div>
 <span class="ms-sp"></span>
 <div class="mk-seg" data-g="res"><button data-v="1086">1086×768</button><button data-v="2172">2172×1536</button></div>
 <div class="mk-seg" data-g="fmt"><button data-v="png">PNG</button><button data-v="jpg">JPG</button></div>
 <button class="mk-btn" data-act="refresh" title="Rebuild from current brand colours">↻</button>
 <button class="mk-btn" data-act="one">Download slide</button>
 <button class="mk-btn pri" data-act="all">Download all (zip)</button>
 <button class="ms-x" data-act="close" aria-label="Close">×</button></div>
<div class="ms-stage"><div class="ms-frame"></div></div>
<div class="ms-edit"></div>
<div class="ms-strip"></div>`;
document.body.appendChild(S);
const frame=S.querySelector('.ms-frame'),strip=S.querySelector('.ms-strip'),edit=S.querySelector('.ms-edit'),stage=S.querySelector('.ms-stage');

function brandVars(){const src=document.getElementById('sx-mc');const out={};if(!src)return out;const cs=getComputedStyle(src);for(let i=0;i<cs.length;i++){const p=cs[i];if(p.startsWith('--'))out[p]=cs.getPropertyValue(p)}out['--mk-brand']=(cs.getPropertyValue('--c-text-brand')||cs.getPropertyValue('--c-surface-brand')||'#FC7631').trim();return out}
let MKMODE=null;
function phone(p,i){const W0=p.w,H0=W0*554.99/266.949,sw=W0*0.925926,sh=sw*812/375,ins=W0*0.0370375;
 const ph=document.createElement('div');ph.className='mf-ph';ph.setAttribute('style',`left:${p.x}px;top:${p.y}px;width:${W0}px;height:${H0}px;border-radius:${W0*0.12346}px`);
 const sc=document.createElement('div');sc.className='mf-scr';sc.setAttribute('style',`left:${ins}px;top:${ins}px;width:${sw}px;height:${sh}px;border-radius:${W0*0.09877}px`);
 const src=document.getElementById('sx-'+p.k);if(src){const c=src.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  c.setAttribute('style',`width:${sw}px;height:${sh}px;border-radius:0;box-shadow:none;margin:0`);const w=c.querySelector('.wp');if(w){w.style.marginBottom='';w.style.marginRight='';delete w.dataset.sc;if(window.matchMedia('(max-width:900px)').matches){w.style.zoom='';w.style.transform='scale('+(sw/375)+')';w.style.transformOrigin='0 0'}else{w.style.transform='';w.style.zoom=sw/375}w.style.height='812px'}
  if(p.s){const scr=c.querySelector('.wp-sc');if(scr&&scr.firstElementChild){scr.style.overflow='hidden';scr.firstElementChild.style.marginTop=(-p.s)+'px'}}
  sc.appendChild(c)}
 const n=document.createElement('div');n.className='mf-notch';n.innerHTML='<i></i><b></b>';sc.appendChild(n);ph.appendChild(sc);return ph}
const pages=()=>tab==='std'?STD:custom;
function flowPos(pg){const n=Math.min(3,pg.phones.length);return pg.phones.slice(0,3).map((p,i)=>p.x!=null?p:{...p,x:(n===3?P3:n===2?P2:[416])[i],y:115.05,w:FW})}
function board(pg,live){MKMODE=pg.mode||null;const isStd=tab==='std';const b=document.createElement('div');b.className='mk-board mf';
 const v=brandVars();for(const k in v)b.style.setProperty(k,v[k]);
 const tx=isStd?(texts[pg.key]||{}):pg;
 const mk=(cls,field,def,st)=>{const e=document.createElement('div');e.className=cls;if(st)e.setAttribute('style',st);e.innerText=tx[field]??def;
  if(live){e.contentEditable='true';e.spellcheck=false;
   e.addEventListener('input',()=>{if(isStd){(texts[pg.key]=texts[pg.key]||{})[field]=e.innerText}else pg[field]=e.innerText;save()});
   e.addEventListener('blur',()=>thumb(cur));
   e.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&field==='title'){ev.preventDefault();e.blur()}})}
  return e};
 b.appendChild(mk('mf-tt','title','End User Flow'));const bar=document.createElement('i');bar.className='mf-bar';b.appendChild(bar);
 if(pg.img){const im=document.createElement('img');im.className='mf-img';im.src=STANDIMG;im.alt='';im.setAttribute('style',`left:${pg.img.x}px;top:${pg.img.y}px;width:${pg.img.w}px;height:${pg.img.h}px`);b.appendChild(im)}
 if(pg.arrows){const ns='http://www.w3.org/2000/svg';const sv=document.createElementNS(ns,'svg');sv.setAttribute('class','mf-arr');sv.setAttribute('width',W);sv.setAttribute('height',H);
  sv.innerHTML=pg.arrows.map(([x1,y1,x2,y2])=>{const a=Math.atan2(y2-y1,x2-x1),L=6,h=3,bx=x2-L*Math.cos(a),by=y2-L*Math.sin(a),px=-Math.sin(a)*h,py=Math.cos(a)*h;return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#696969" stroke-width="1"/><path d="M${x2} ${y2}L${bx+px} ${by+py}L${bx-px} ${by-py}Z" fill="#696969"/>`}).join('');b.appendChild(sv)}
 (pg.notes||[]).forEach((n,i)=>{const d=document.createElement('div');d.className='mf-note';d.setAttribute('style',`left:${n.x}px;top:${n.y}px`);d.innerHTML=`<span class="nb">${i+1}</span>`;d.appendChild(mk('nt','note'+i,n.t));b.appendChild(d)});
 flowPos(pg).forEach((p,i)=>{b.appendChild(phone(p,i));const cw=Math.max(p.w+60,220);b.appendChild(mk('mf-cap','cap'+i,p.cap||'',`left:${p.x+p.w/2-cw/2}px;width:${cw}px;top:${pg.capY||(pg.phones.length>2?671:686)}px`))});
 return b}
function fit(){const r=stage.getBoundingClientRect();const s=Math.max(.1,Math.min((r.width-40)/W,(r.height-40)/H));frame.style.width=W*s+'px';frame.style.height=H*s+'px';const b=frame.firstElementChild;if(b)b.style.transform=`scale(${s})`}
new ResizeObserver(fit).observe(stage);
function thumb(i){const th=strip.children[i];if(!th||!th.classList.contains('ms-th'))return;const old=th.querySelector('.mk-board');const nb=board(pages()[i],false);old?old.replaceWith(nb):th.prepend(nb)}
function showStage(){const ps=pages();if(cur>=ps.length)cur=Math.max(0,ps.length-1);frame.innerHTML='';const pg=ps[cur];if(pg)frame.appendChild(board(pg,true));fit();
 [...strip.querySelectorAll('.ms-th')].forEach((t,i)=>t.classList.toggle('sel',i===cur));
 edit.innerHTML='';
 if(tab==='custom'&&pg){const opts=allScreens();const l=document.createElement('span');l.className='lbl';l.textContent='Screens:';edit.appendChild(l);
  pg.phones.forEach((p,i)=>{const s=document.createElement('select');s.innerHTML=opts.map(o=>`<option value="${o.k}"${o.k===p.k?' selected':''}>${o.label}</option>`).join('');
   s.onchange=()=>{p.k=s.value;save();showStage();thumb(cur)};edit.appendChild(s);
   if(pg.phones.length>1){const x=document.createElement('button');x.className='mk-xs';x.title='Remove screen';x.textContent='×';x.onclick=()=>{pg.phones.splice(i,1);save();showStage();thumb(cur)};edit.appendChild(x)}});
  if(pg.phones.length<3){const a=document.createElement('button');a.className='mk-btn';a.textContent='+ Screen';a.onclick=()=>{pg.phones.push({k:opts[0]?.k||'mc',cap:(opts[0]&&opts[0].label)||''});save();showStage();thumb(cur)};edit.appendChild(a)}}
 else{const h=document.createElement('span');h.className='ms-hint';h.textContent='Click the heading or text on the slide to edit it.';edit.appendChild(h)}
 {const pg=pages()[cur];if(pg){const w=document.createElement('label');w.className='ms-mode';const o=[['','Follow App settings'],['single|points','Single brand · Points'],['single|credit','Single brand · Points + Credit'],['multi|points','Multi-brand · Points'],['multi|credit','Multi-brand · Points + Credit']];const v=pg.mode?pg.mode.b+'|'+pg.mode.w:'';
  w.innerHTML='<span>App mode</span><select>'+o.map(([k,t])=>'<option value="'+k+'"'+(k===v?' selected':'')+'>'+t+'</option>').join('')+'</select>';
  w.querySelector('select').onchange=e=>{const x=e.target.value;if(x){const[b,ww]=x.split('|');pg.mode={b,w:ww,e:document.documentElement.dataset.ge||'0'}}else delete pg.mode;save();showStage();thumb(cur)};edit.appendChild(w)}}}
function render(){
 S.querySelectorAll('.mk-seg').forEach(s=>{const c={tab,res:String(res),fmt}[s.dataset.g];s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===c)))});
 S.style.setProperty('--mk-sel',brandVars()['--mk-brand']||'#141413');
 strip.innerHTML='';pages().forEach((pg,i)=>{const th=document.createElement('div');th.className='ms-th';th.tabIndex=0;th.innerHTML=`<span class="n">${i+1}</span>`;
  th.onclick=()=>{cur=i;showStage()};th.onkeydown=e=>{if(e.key==='Enter'){cur=i;showStage()}};
  if(tab==='custom'){const rm=document.createElement('button');rm.className='rm';rm.title='Remove slide';rm.textContent='×';rm.onclick=e=>{e.stopPropagation();custom.splice(i,1);save();if(cur>=i&&cur>0)cur--;render()};th.appendChild(rm)}
  th.prepend(board(pg,false));strip.appendChild(th)});
 if(tab==='custom'){const a=document.createElement('button');a.className='ms-add';a.title='Add slide';a.textContent='+';a.onclick=()=>{custom.push({id:'c'+Date.now(),title:'End User Flow',phones:[{k:'mc',cap:'Reward Page'}]});save();cur=custom.length-1;render()};strip.appendChild(a)}
 showStage()}
function open(){S.classList.add('on');document.documentElement.style.overflow='hidden';render()}
function close(){S.classList.remove('on');document.documentElement.style.overflow=''}
document.addEventListener('keydown',e=>{if(!S.classList.contains('on'))return;if(e.key==='Escape')close();
 if(document.activeElement&&document.activeElement.isContentEditable)return;
 if(e.key==='ArrowRight'&&cur<pages().length-1){cur++;showStage()}if(e.key==='ArrowLeft'&&cur>0){cur--;showStage()}});

const pname=pg=>((tab==='std'?(texts[pg.key]||{}).title:pg.title)||pg.title||'page').trim();
const fname=(pg,i)=>`${String(i+1).padStart(2,'0')}-${pname(pg).replace(/[^\w\- ]+/g,'').replace(/\s+/g,'-')||'page'}.${fmt}`;
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
const lib=(src,g)=>window[g]?Promise.resolve(window[g]):new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>ok(window[g]);s.onerror=()=>no(new Error('could not load '+g));document.head.appendChild(s)});
async function shot(pg){const h2i=await lib('https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js','htmlToImage');
 const holder=document.createElement('div');holder.style.cssText='position:fixed;left:-20000px;top:0;width:'+W+'px;height:'+H+'px;pointer-events:none';
 const c=board(pg,false);holder.appendChild(c);document.body.appendChild(holder);
 const o={width:W,height:H,pixelRatio:res/W,backgroundColor:'#ffffff'};
 const go=async()=>fmt==='jpg'?await (await fetch(await h2i.toJpeg(c,{...o,quality:.94}))).blob():await h2i.toBlob(c,o);
 try{try{return await go()}catch(e){o.skipFonts=true;return await go()}}finally{holder.remove()}}
async function busy(bt,fn){bt.disabled=true;const l=bt.textContent;try{await fn(t=>bt.textContent=t)}catch(e){alert('Export failed: '+e.message)}bt.textContent=l;bt.disabled=false}

S.querySelectorAll('.mk-seg').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=s.dataset.g,v=b.dataset.v;
 if(g==='tab'){tab=v;cur=0;LS('tce-wpmk-tab',v);render()}else{if(g==='res'){res=+v;LS('tce-wpmk-res',res)}else{fmt=v;LS('tce-wpmk-fmt',v)}S.querySelectorAll('.mk-seg').forEach(x=>{const c={tab,res:String(res),fmt}[x.dataset.g];x.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.v===c)))})}}));
S.querySelector('[data-act="refresh"]').onclick=render;
S.querySelector('[data-act="close"]').onclick=close;
S.querySelector('[data-act="one"]').onclick=e=>busy(e.currentTarget,async()=>{const pg=pages()[cur];if(pg)dl(await shot(pg),fname(pg,cur))});
S.querySelector('[data-act="all"]').onclick=e=>busy(e.currentTarget,async set=>{const JSZip=await lib('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js','JSZip');const z=new JSZip();const ps=pages();
 for(let i=0;i<ps.length;i++){set(`Exporting ${i+1}/${ps.length}…`);z.file(fname(ps[i],i),await shot(ps[i]))}
 dl(await z.generateAsync({type:'blob'}),`mockups-${res}x${Math.round(res*H/W)}.zip`)});
})();
