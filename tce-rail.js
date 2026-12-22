/* Template Color Engine — side menu helpers: collapse optional colours, readability badge, undo, brand profiles */
(function(){
const rail=document.querySelector('aside.rail');if(!rail||typeof render!=='function')return;
const $=s=>rail.querySelector(s);
const css=`
.rl-bar{display:flex;flex-direction:column;gap:8px}
.rl-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.rl-badge{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:var(--panel);font:inherit;font-size:12.5px;font-weight:600;color:var(--fg);cursor:pointer}
.rl-badge i{width:8px;height:8px;border-radius:50%;background:#2F8F4E}
.rl-badge.warn i{background:#C98A12}.rl-badge.bad i{background:#C2362B}
.rl-badge[aria-expanded="true"]{border-color:var(--fg)}
.rl-sp{display:none}
.rl-bar>.rl-row:first-child{flex-wrap:nowrap}
.rl-badge{flex:1;min-width:0;justify-content:flex-start}
.rl-badge span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rl-ic{flex-shrink:0}
.rl-ic{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:0 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel);font:inherit;font-size:12.5px;color:var(--fg);cursor:pointer}
.rl-ic:disabled{opacity:.4;cursor:default}
.rl-ic[aria-expanded="true"]{border-color:var(--fg)}
.rl-pf{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.rl-pf select,.rl-pf input[type=text]{font:inherit;font-size:13px;min-height:34px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--fg);min-width:0;flex:1}
.rl-pf .btn{min-height:34px;font-size:12.5px}
.rl-msg{font-size:12px;color:var(--muted);margin:0}
.rl-msg.err{color:#C2362B}
.pair.rl-c .pair-body,.pair.rl-c .auto,.pair.rl-c .fdesc{display:none}
.pair .pair-hd.rl-tg{cursor:pointer;user-select:none}
.rl-ch{display:inline-flex;margin-left:6px;transition:transform .15s ease;color:var(--muted)}
.pair:not(.rl-c) .rl-ch{transform:rotate(180deg)}
.rl-sw{display:inline-flex;gap:3px;margin-left:auto;margin-right:6px}
.rl-sw i{width:12px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,.12)}
.rl-ck[hidden]{display:none!important}
aside.rail>.divider{display:none!important}
aside.rail>:not(.divider):not(.sub-open):not([hidden]){border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--panel)}
aside.rail>.rl-bar{padding:10px}
aside.rail>.rl-ck[hidden]{display:none!important}
aside.rail .am-panel{margin:0}
aside.rail .pair{border-top:1px solid var(--line);padding-top:12px}
aside.rail #fields>.pair:first-child{border-top:0;padding-top:0}
`;
const st=document.createElement('style');st.textContent=css+'#rlBadge{display:none!important}.rl-bar>.rl-row:first-child{justify-content:stretch;gap:8px}.rl-bar>.rl-row:first-child .rl-ic{flex:1 1 0;justify-content:center;min-height:36px}';document.head.appendChild(st);

/* ---------- 1. Collapse optional colour pairs ---------- */
const chev='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function setupPairs(){
  rail.querySelectorAll('.pair').forEach(p=>{
    if(p.dataset.rl)return;p.dataset.rl='1';
    const opt=p.querySelector('.ftag.opt');if(!opt)return;if(/card/i.test(p.querySelector('.pair-hd').textContent))return;
    const hd=p.querySelector('.pair-hd');hd.classList.add('rl-tg');hd.setAttribute('role','button');hd.tabIndex=0;
    const sw=document.createElement('span');sw.className='rl-sw';sw.innerHTML='<i></i><i></i>';hd.insertBefore(sw,opt);
    const c=document.createElement('span');c.className='rl-ch';c.innerHTML=chev;hd.appendChild(c);
    p.classList.add('rl-c');hd.setAttribute('aria-expanded','false');
    const tg=()=>{const o=p.classList.toggle('rl-c');hd.setAttribute('aria-expanded',String(!o))};
    hd.addEventListener('click',tg);hd.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});
  });
  rail.querySelectorAll('.pair.rl-c').forEach(p=>{const ins=p.querySelectorAll('.pair-row input[type=color]'),is=p.querySelectorAll('.rl-sw i');ins.forEach((x,i)=>{if(is[i])is[i].style.background=x.value})});
}

/* ---------- 2. Top toolbar: readability badge + undo + profiles ---------- */
const bar=document.createElement('div');bar.className='rl-bar';bar.setAttribute('data-noi18n','');
bar.innerHTML=`<div class="rl-row">
  <button type="button" class="rl-badge" id="rlBadge" aria-expanded="false" title="Readability check"><i></i><span>—</span></button>
  <span class="rl-sp"></span>
  <button type="button" class="rl-ic" id="rlUndo" disabled title="Undo last colour change"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/></svg>Undo</button>
  <button type="button" class="rl-ic" id="rlPfBtn" aria-expanded="false"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/></svg>Brands</button>
</div>
<div class="rl-pf" id="rlPf" hidden>
  <div class="rl-row"><select id="rlSel" aria-label="Saved brands"></select><button type="button" class="btn" id="rlLoad">Load</button><button type="button" class="btn" id="rlDel" aria-label="Delete">Delete</button></div>
  <div class="rl-row"><input type="text" id="rlName" placeholder="Brand name" maxlength="40" aria-label="Brand name"><button type="button" class="btn pri" id="rlSave">Save</button></div>
  <div class="rl-row"><button type="button" class="btn" id="rlExp">Export file</button><button type="button" class="btn" id="rlImp">Import file</button><input type="file" id="rlFile" accept=".json,application/json" hidden></div>
  <p class="rl-msg" id="rlMsg">Saves colours, Wallet Pass settings, imported images and mockup text.</p>
</div>`;
rail.insertBefore(bar,rail.firstChild);
const dv=document.createElement('div');dv.className='divider';rail.insertBefore(dv,bar.nextSibling);

/* Readability section → collapsible, driven by badge */
const ckSec=document.getElementById('checks')&&document.getElementById('checks').parentElement;
if(ckSec){ckSec.classList.add('rl-ck');ckSec.hidden=true;const pv=ckSec.previousElementSibling;if(pv&&pv.classList.contains('divider'))pv.classList.add('rl-ck'),pv.hidden=true;}
const badge=document.getElementById('rlBadge');let lastBad=0;
function showCk(o){if(!ckSec)return;ckSec.hidden=!o;const pv=ckSec.previousElementSibling;if(pv&&pv.classList.contains('rl-ck'))pv.hidden=!o;badge.setAttribute('aria-expanded',String(o))}
badge.addEventListener('click',()=>{showCk(ckSec.hidden);if(!ckSec.hidden){const y=ckSec.getBoundingClientRect().top-rail.getBoundingClientRect().top+rail.scrollTop-12;rail.scrollTo?rail.scrollTo({top:y,behavior:'smooth'}):0}});
function updBadge(){const CK=window.__lastChecks||[];const fix=CK.filter(x=>x[1]==='FIX').length,warn=CK.filter(x=>x[1]==='WARN').length;
  badge.className='rl-badge'+(fix?' bad':warn?' warn':'');
  badge.querySelector('span').textContent=fix?`${fix} to fix`:warn?`${warn} to check`:'Readability OK';
  if(fix>lastBad)showCk(true);lastBad=fix;}

/* ---------- 3. Undo (colours only) ---------- */
const H=[];let cur=null,lastT=0,skip=false;const undoBtn=document.getElementById('rlUndo');
const snap=()=>JSON.stringify(cfg);
const _render=window.render;
window.render=function(){const r=_render.apply(this,arguments);try{
  const s=snap();if(cur===null)cur=s;else if(s!==cur&&!skip){const now=Date.now();if(now-lastT>700||!H.length)H.push(cur);if(H.length>50)H.shift();lastT=now;cur=s}else if(skip)cur=s;
  undoBtn.disabled=!H.length;updBadge();setupPairs();}catch(e){}return r};
undoBtn.addEventListener('click',()=>{if(!H.length)return;skip=true;cfg=JSON.parse(H.pop());syncInputs();render();skip=false;lastT=0;
  document.querySelectorAll('#presets .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===cfg.base)))});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)){if(H.length){e.preventDefault();undoBtn.click()}}});

/* ---------- 4. Brand profiles ---------- */
const PK='tce-wp-profiles',APPK=['tce-wp-p','tce-wp-l','tce-wp-r','tce-wp-land','tce-wp-hero','tce-wp-stamp','tce-wp-strip','tce-wp-strippos','tce-wp-pkg','tce-wp-stampcfg','tce-wp-name','tce-logo','tce-logo-light','tce-wp-aplogo','tce-wp-aptx','tce-logo-rmbg'],MKK=['tce-wpmk-tab','tce-wpmk-res','tce-wpmk-fmt','tce-wpmk-texts','tce-wpmk-custom'];
const pfBtn=document.getElementById('rlPfBtn'),pf=document.getElementById('rlPf'),sel=document.getElementById('rlSel'),nm=document.getElementById('rlName'),msg=document.getElementById('rlMsg');
const say=(t,err)=>{msg.textContent=t;msg.classList.toggle('err',!!err)};
const all=()=>{try{return JSON.parse(localStorage.getItem(PK)||'{}')}catch(e){return{}}};
const fill=()=>{const P=all(),ks=Object.keys(P).sort();sel.innerHTML=ks.length?ks.map(k=>`<option>${k.replace(/</g,'&lt;')}</option>`).join(''):'<option value="">No saved brands</option>';sel.disabled=!ks.length;document.getElementById('rlLoad').disabled=!ks.length;document.getElementById('rlDel').disabled=!ks.length};
pfBtn.addEventListener('click',()=>{pf.hidden=!pf.hidden;pfBtn.setAttribute('aria-expanded',String(!pf.hidden));if(!pf.hidden){fill();if(!nm.value&&window.__brandName)nm.value=window.__brandName}});
function collect(){const ls={};[...APPK,...MKK].forEach(k=>{const v=localStorage.getItem(k);if(v!==null)ls[k]=v});
  const im=window.TCE_IMG?window.TCE_IMG.get():null;return{v:1,saved:new Date().toISOString(),cfg:JSON.parse(snap()),ls,img:im,mode:document.documentElement.dataset.mode}}
function apply(p){if(!p||!p.cfg)throw new Error('bad');
  Object.entries(p.ls||{}).forEach(([k,v])=>{try{localStorage.setItem(k,v)}catch(e){}});
  // Wallet Pass settings live
  if(window.WP&&WP.reload)WP.reload();if(window.WP&&WP.reloadLanding)WP.reloadLanding();if(window.WP&&WP.reloadStamp)WP.reloadStamp();if(window.WP&&WP.reloadStrip)WP.reloadStrip();if(window.WP&&WP.reloadPk)WP.reloadPk();if(window.WP&&WP.reloadName)WP.reloadName();
  if(p.img&&window.TCE_IMG)window.TCE_IMG.set(p.img);
  skip=true;cfg=p.cfg;syncInputs();render();skip=false;H.length=0;cur=snap();undoBtn.disabled=true;
  document.querySelectorAll('#presets .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===cfg.base)));
  if(window.TCE_MK&&window.TCE_MK.reload)window.TCE_MK.reload();}
document.getElementById('rlSave').addEventListener('click',()=>{const n=(nm.value||'').trim();if(!n){nm.focus();say('Type a brand name first.',true);return}
  const P=all();if(P[n]&&!confirm(`Replace saved brand "${n}"?`))return;P[n]=collect();
  try{localStorage.setItem(PK,JSON.stringify(P));fill();sel.value=n;say(`Saved "${n}".`)}
  catch(e){delete P[n].img;try{P[n].imgSkipped=true;localStorage.setItem(PK,JSON.stringify(P));fill();sel.value=n;say(`Saved "${n}" without images (too large for the browser). Use Export file to keep images.`,true)}catch(e2){say('Browser storage is full. Use Export file instead.',true)}}});
document.getElementById('rlLoad').addEventListener('click',()=>{const n=sel.value;const p=all()[n];if(!p)return;try{apply(p);nm.value=n;say(`Loaded "${n}".`+(p.imgSkipped?' Images were not saved for this brand.':''))}catch(e){say('Could not load this brand.',true)}});
document.getElementById('rlDel').addEventListener('click',()=>{const n=sel.value;if(!n||!confirm(`Delete saved brand "${n}"?`))return;const P=all();delete P[n];localStorage.setItem(PK,JSON.stringify(P));fill();say(`Deleted "${n}".`)});
document.getElementById('rlExp').addEventListener('click',()=>{const n=(nm.value||sel.value||window.__brandName||'brand').trim();const d=collect();d.name=n;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download=n.replace(/[^\w\u4e00-\u9fff-]+/g,'-')+'.tce.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);say(`Exported "${n}". Send this file to a colleague, then they click Import file.`)});
const file=document.getElementById('rlFile');document.getElementById('rlImp').addEventListener('click',()=>file.click());
file.addEventListener('change',()=>{const f=file.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const p=JSON.parse(r.result);apply(p);if(p.name)nm.value=p.name;say(`Imported "${p.name||f.name}". Click Save to keep it in this browser.`)}catch(e){say('This file is not a LoyalKit brand file.',true)}file.value=''};r.readAsText(f)});

setupPairs();updBadge();cur=snap();
})();
