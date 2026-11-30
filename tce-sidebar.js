/* Wallet Pass — sidebar organiser: groups the rail into collapsible steps, hides long help behind tips */
(function(){
const rail=document.querySelector('aside.rail');if(!rail)return;
const $=s=>rail.querySelector(s);
const LSK='tce-wp-sb';
const css=`
aside.rail{gap:10px;padding-left:12px!important;padding-right:12px!important}
aside.rail>.sb{flex-shrink:0;margin:0!important;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:0!important;overflow:hidden}
aside.rail>*{flex-shrink:0}
.sb-hd{all:unset;box-sizing:border-box;display:grid;grid-template-columns:24px 1fr auto 14px;align-items:center;gap:10px;width:100%;padding:14px 18px;cursor:pointer}
.sb-hd:focus-visible{outline:2px solid var(--accent);outline-offset:-2px;border-radius:12px}
.sb-n{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;background:var(--soft,#F0EFEA);color:var(--fg)}
.sb.open .sb-n{background:var(--fg);color:var(--panel)}
.sb-t{display:flex;flex-direction:column;min-width:0}
.sb-t b{font-size:13.5px;font-weight:600;color:var(--fg);line-height:18px}
.sb-t small{font-size:11.5px;color:var(--muted);line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-sum{display:flex;gap:4px;align-items:center}
.sb-sum i{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.sb-sum .bad{font-style:normal;font-size:11px;font-weight:600;padding:1px 7px;border-radius:999px;background:#FBE4E1;color:#B42318}
.sb-sum .ok{font-style:normal;font-size:11px;font-weight:600;padding:1px 7px;border-radius:999px;background:#E3F3E8;color:#1E7A4A}
.sb-sum .warn{font-style:normal;font-size:11px;font-weight:600;padding:1px 7px;border-radius:999px;background:#FBEFD9;color:#93570A}
.sb-ch{color:var(--muted);transition:transform .15s ease;display:grid}
.sb.open .sb-ch{transform:rotate(180deg)}
.sb-body{display:none;flex-direction:column;gap:16px;padding:18px 18px 20px;border-top:1px solid var(--line)}
.sb.open .sb-body{display:flex}
.sb-body>*{border:0!important;padding:0!important;margin:0!important;background:none!important;box-shadow:none!important}
.sb-body>.am-panel>.eyebrow,.sb-body>.wz-entry>.hint,.sb-body .sb-hide{display:none!important}
.sb-body .am-panel{display:flex;flex-direction:column;gap:10px}
.sb-body>.rl-ck,.sb-body>.rl-ck[hidden]{display:flex!important;flex-direction:column;gap:8px}
.sb-body>.sb-sep{border-top:1px solid var(--line)!important;padding-top:16px!important}
.sb-body>.sb-sep>.sb-sub{display:block!important;margin-bottom:10px;font-family:inherit;font-size:14px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--fg)}
.sb-body .sb-sub{font-family:var(--f-mono,monospace);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-tip{font-size:12px;color:var(--muted)}
.sb-tip>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}
.sb-tip>summary::-webkit-details-marker{display:none}
.sb-tip>summary:before{content:"i";width:14px;height:14px;border-radius:50%;border:1px solid currentColor;display:grid;place-items:center;font:600 9px/1 serif;font-style:italic}
.sb-tip[open]>summary{color:var(--fg)}
.sb-tip>*:not(summary){margin-top:8px!important}
.sb-tip .st-spec,.sb-tip .hint{display:block!important}
.sb-link>summary{list-style:none;cursor:pointer;font-size:12px;color:var(--fg);text-decoration:underline;text-underline-offset:2px}
.sb-link>summary::-webkit-details-marker{display:none}
.sb-link[open]>summary{margin-bottom:8px}
aside.rail>#subOpen,#subOpen{display:none!important}
aside.rail>.divider{display:none!important}
.tb-rl{display:flex;gap:8px;align-items:center}
.tb-rl .rl-ic{white-space:nowrap;flex:0 0 auto!important;font:inherit;font-size:13px;font-weight:500;min-height:40px!important;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--panel);color:var(--fg);gap:7px}
.tb-rl .rl-ic:not(:disabled):hover,.tb-rl .rl-ic[aria-expanded="true"]{border-color:var(--fg)}
.tb-pfw{position:relative}
.tb-pfw .rl-pf{position:absolute;right:0;top:calc(100% + 8px);width:320px;z-index:60;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14)}
.tb-pfw .rl-pf[hidden]{display:none!important}
.tb-pfw .rl-pf .rl-row{display:flex;gap:8px;align-items:center}
.tb-pfw .rl-msg{margin:0;font-size:12px;color:var(--muted);line-height:1.45}
.sb-fl{display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:600;color:var(--fg)}.sb-fl input{font:inherit;font-weight:400;font-size:14px;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--fg)}.sb-fl input:focus{outline:2px solid var(--fg);outline-offset:-1px}.sb-name .hint{margin:0}.sb-fl>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sb-logos{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sb-lg{display:flex;flex-direction:column;gap:4px;min-width:0}.sb-lg b{font-size:12.5px;font-weight:600}.sb-lg small{font-size:11px;color:var(--muted);line-height:1.3;min-height:28px}.sb-lgbox{all:unset;box-sizing:border-box;cursor:pointer;height:64px;border-radius:10px;border:1px dashed var(--line);display:grid;place-items:center;padding:8px;margin-top:4px;background:#F1F2F7;color:#888}.sb-lg[data-lv=light] .sb-lgbox{background:#2B2B2B;color:#bbb}.sb-lgbox img{max-width:100%;max-height:44px;object-fit:contain}.sb-lg.def .sb-lgbox img{opacity:.55}.sb-lgbox:hover{border-color:var(--fg)}.sb-lgrow{display:flex;gap:6px;margin-top:4px}.sb-lgrow .btn{flex:1;min-width:0;min-height:30px;font-size:12px;padding:0 6px;border-radius:8px}.sb-lgrow .btn[hidden]{display:none}
.sb-rg{display:grid;grid-template-columns:1fr 44px;align-items:center;gap:10px}.sb-rg input{width:100%;accent-color:var(--fg)}.sb-rg output{font:11px var(--f-mono,monospace);color:var(--muted);text-align:right}.sb-al .hint{margin:0}
.pair-alert,.rl-ck,#rlBadge,.pair-prev small{display:none!important}.pair-prev[data-grade]{box-shadow:inset 0 0 0 1px var(--line)!important}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const chev='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const T=k=>k; // text is translated by tce-i18n's observer

/* collect existing blocks */
const wallet=[...rail.children].find(e=>e.classList&&e.classList.contains('am-panel')&&e.querySelector('[data-k="p"]'));
const landing=$('.wl-card'),stamp=$('#stCard'),cbImg=$('#cbCard'),imp=$('.wz-entry');
const presetBox=$('#presets')&&$('#presets').parentElement;
const fields=$('#fields');
const checks=$('#checks')&&$('#checks').parentElement;
const sub=$('#subOpen');
const wPair=document.getElementById('c-walletBg')&&document.getElementById('c-walletBg').closest('.pair');
if(!wallet||!fields)return;

/* tips + "paste link" disclosures */
const tip=(els,label)=>{els=els.filter(Boolean);if(!els.length)return;const d=document.createElement('details');d.className='sb-tip';d.innerHTML=`<summary>${label}</summary>`;els[0].before(d);els.forEach(e=>d.appendChild(e))};
const linkify=row=>{if(!row||row.closest('.sb-link'))return;const d=document.createElement('details');d.className='sb-link';d.innerHTML='<summary>或者貼上圖片連結</summary>';row.before(d);d.appendChild(row)};
/* sign-in options -> own block (goes to Landing & Sign-in) */
const lkRow=wallet.querySelector('[data-lk]')&&wallet.querySelector('[data-lk]').closest('.am-row');
let signBox=null;
if(lkRow){signBox=document.createElement('div');signBox.className='am-panel sb-sign';signBox.appendChild(lkRow);const ln=document.getElementById('wpLnote');if(ln)signBox.appendChild(ln);
 const h=document.createElement('p');h.className='hint';h.textContent='手機號碼登入一定有，呢度揀額外嘅登入方式。';signBox.appendChild(h)}
wallet.querySelectorAll(':scope>p.hint:not(#wpLnote)').forEach(p=>{const n=document.createElement('p');n.className='hint';n.textContent='錢包平台決定「Add card to wallet」顯示邊啲畫面，同埋上面第 3 部手機預覽邊個錢包。';p.replaceWith(n)});
tip([...wallet.querySelectorAll(':scope>p.hint:not(#wpLnote)')],'點樣運作');
if(landing){const h=landing.querySelector(':scope>p.hint');if(h)h.classList.add('sb-hide');if(signBox){landing.classList.add('sb-sep');const e=landing.querySelector(':scope>.eyebrow');if(e){e.classList.remove('eyebrow','sb-hide');e.classList.add('sb-sub')}}}
if(cbImg){tip([cbImg.querySelector('.st-spec')],'圖片尺寸');linkify(cbImg.querySelector('.wp-urlrow'))}
if(stamp){tip([stamp.querySelector('.bs-img .st-spec')],'圖片尺寸');linkify(stamp.querySelector('.bs-img .wp-urlrow'))}
[stamp].concat(signBox?[]:[landing]).forEach(c=>{if(c){const e=c.querySelector(':scope>.eyebrow');if(e)e.classList.add('sb-hide')}});
if(cbImg){cbImg.classList.add('sb-sep');const e=cbImg.querySelector(':scope>.eyebrow');if(e){e.classList.remove('eyebrow','sb-hide');e.classList.add('sb-sub')}}
if(wPair)wPair.classList.add('sb-sep');
if(presetBox){const e=presetBox.querySelector('.eyebrow');if(e){e.classList.remove('eyebrow');e.classList.add('sb-sub');e.textContent='或者揀一個 Preset'}}
if(checks){const e=checks.querySelector('.eyebrow');if(e)e.classList.add('sb-hide')}

/* merchant name */
const NK='tce-wp-name';
const nameBox=document.createElement('div');nameBox.className='am-panel sb-name';
nameBox.innerHTML='<label class="sb-fl"><span>商戶名稱</span><input type="text" id="wpName" maxlength="40" placeholder="RAW JUICY" autocomplete="off" spellcheck="false"></label><p class="hint">會顯示喺會員卡同錢包卡上面。用「Import from website」會自動填入網站名稱。</p>'+'<div class="sb-logos">'+['dark','light'].map(v=>'<div class="sb-lg" data-lv="'+v+'"><b>'+(v==='dark'?'Logo Dark':'Logo Light')+'</b><small>'+(v==='dark'?'用喺淺色底':'用喺深色底或者相片上面')+'</small><button type="button" class="sb-lgbox" aria-label="Upload '+(v==='dark'?'Logo Dark':'Logo Light')+'"></button><span class="sb-lgrow"><button type="button" class="btn sb-lgup">上載</button><button type="button" class="btn sb-lgrm">移除</button></span><input type="file" accept=".svg,.png,.jpg,.jpeg,image/svg+xml,image/png,image/jpeg" hidden></div>').join('')+'</div><p class="sub-warn" id="sbLgMsg" hidden></p>';
const nIn=nameBox.querySelector('#wpName');
const getN=()=>{try{return localStorage.getItem(NK)||''}catch(e){return''}};
const applyN=(v,save)=>{v=(v||'').trim();if(save){try{v?localStorage.setItem(NK,v):localStorage.removeItem(NK)}catch(e){}}window.__brandName=v||null;if(document.activeElement!==nIn)nIn.value=v;if(typeof window.render==='function')window.render()};
nIn.addEventListener('input',()=>applyN(nIn.value,true));
if(window.WP){WP.reloadName=()=>applyN(getN(),false);WP.setName=v=>applyN(v,true)}
nIn.value=getN();if(nIn.value){window.__brandName=nIn.value;setTimeout(()=>{if(getN())applyN(getN(),false)},0);setTimeout(()=>{if(getN()&&window.__brandName!==getN())applyN(getN(),false)},600)}

/* Logo Dark / Logo Light */
const LGK={dark:'tce-logo',light:'tce-logo-light'};
const okLg=u=>/^data:image\/(svg\+xml|png|jpeg);base64,/.test(u||'');
const lgGet=v=>v==='dark'?(window.__userLogo||null):(window.__logoLight||null);
const lgMsg=nameBox.querySelector('#sbLgMsg');const lgSay=t=>{lgMsg.hidden=!t;lgMsg.textContent=t||''};
const lgSet=(v,u)=>{if(v==='dark')window.__userLogo=u||null;else window.__logoLight=u||null;try{u?localStorage.setItem(LGK[v],u):localStorage.removeItem(LGK[v])}catch(e){lgSay('圖片太大，未能儲存喺瀏覽器。')}lgPaint();if(typeof window.render==='function')window.render();window.WP&&WP.applyLogoV&&WP.applyLogoV()};
function lgPaint(){nameBox.querySelectorAll('.sb-lg').forEach(el=>{const v=el.dataset.lv,u=lgGet(v),shown=u||(v==='dark'?window.__logoDarkSrc:null);const bx=el.querySelector('.sb-lgbox'),nh=shown?'<img src="'+shown+'" alt="">':'<span>＋</span>';if(bx.dataset.s!==(shown||'')){bx.innerHTML=nh;bx.dataset.s=shown||''}el.querySelector('.sb-lgrm').hidden=!u;el.querySelector('.sb-lgup').textContent=u?'更換':'上載';el.classList.toggle('def',!u)})}
nameBox.querySelectorAll('.sb-lg').forEach(el=>{const v=el.dataset.lv,f=el.querySelector('input[type=file]');const pick=()=>{f.value='';f.click()};
 el.querySelector('.sb-lgbox').addEventListener('click',pick);el.querySelector('.sb-lgup').addEventListener('click',pick);el.querySelector('.sb-lgrm').addEventListener('click',()=>{lgSay('');lgSet(v,null)});
 f.addEventListener('change',()=>{const x=f.files[0];if(!x)return;const ext=(x.name.split('.').pop()||'').toLowerCase();const type=['image/svg+xml','image/png','image/jpeg'].includes(x.type)?x.type:ext==='svg'?'image/svg+xml':ext==='png'?'image/png':/^jpe?g$/.test(ext)?'image/jpeg':'';
  if(!type)return lgSay('請用 SVG、PNG 或者 JPG。');if(x.size>2e6)return lgSay('檔案大過 2MB，請用細啲嘅檔案。');const rd=new FileReader();rd.onload=()=>{lgSay('');lgSet(v,String(rd.result).replace(/^data:[^;,]*/,'data:'+type))};rd.readAsDataURL(x)})});
try{const u=localStorage.getItem(LGK.light);if(okLg(u))window.__logoLight=u}catch(e){}
if(window.WP){const _rn=WP.reloadName;WP.reloadName=()=>{try{const d=localStorage.getItem(LGK.dark),l=localStorage.getItem(LGK.light);window.__userLogo=okLg(d)?d:null;window.__logoLight=okLg(l)?l:null}catch(e){}lgPaint();_rn&&_rn()}}
setTimeout(lgPaint,0);setTimeout(()=>{lgPaint();window.WP&&WP.applyLogoV&&WP.applyLogoV()},700);

/* Apple Wallet card logo size */
const ALK='tce-wp-aplogo';
const alBox=document.createElement('div');alBox.className='am-panel sb-al sb-sep';
alBox.innerHTML='<span class="sb-sub">卡面 Logo 大小</span><label class="sb-rg"><input type="range" id="apLgS" min="50" max="140" step="1" aria-label="Card logo size"><output id="apLgSo"></output></label><p class="hint">只影響 Apple Wallet 卡面。</p>';
const alIn=alBox.querySelector('#apLgS'),alOut=alBox.querySelector('#apLgSo');
const alGet=()=>{let v=100;try{v=+localStorage.getItem(ALK)||100}catch(e){}return Math.max(50,Math.min(140,v))};
const alApply=v=>{document.documentElement.style.setProperty('--ap-lgs',String(v/100));alIn.value=v;alOut.textContent=v+'%'};
alIn.addEventListener('input',()=>{const v=+alIn.value;try{localStorage.setItem(ALK,String(v))}catch(e){}alApply(v)});
alApply(alGet());
if(window.WP){const _rn2=WP.reloadName;WP.reloadName=()=>{alApply(alGet());_rn2&&_rn2()}}

/* sections */
const SEC=[
 {k:'start',t:'快速開始',d:'由網站匯入顏色同圖片，或者揀 Preset',els:[imp,presetBox]},
 {k:'name',t:'商戶名稱同 Logo',d:'',els:[nameBox]},
 {k:'colour',t:'品牌顏色',d:'Brand、Card 顏色',els:[fields]},
 {k:'wallet',t:'Wallet Pass 設定',d:'',els:[wallet,wPair,cbImg,alBox]},
 {k:'stamp',t:'Stamp',d:'',els:[stamp]},
 {k:'landing',t:'Landing & Sign-in',d:'登入方式、背景相、Logo 同文字',els:[signBox,landing]}
].filter(s=>s.els.some(Boolean));
let open;try{open=localStorage.getItem(LSK)||'colour'}catch(e){open='colour'}
const anchor=sub||null;
SEC.forEach((s,i)=>{
 const box=document.createElement('section');box.className='sb'+(s.k===open?' open':'');box.dataset.sb=s.k;
 box.innerHTML=`<button type="button" class="sb-hd" aria-expanded="${s.k===open}"><span class="sb-n">${i+1}</span><span class="sb-t"><b>${s.t}</b><small class="sb-d">${s.d}</small></span><span class="sb-sum"></span><span class="sb-ch">${chev}</span></button><div class="sb-body"></div>`;
 const body=box.querySelector('.sb-body');s.els.filter(Boolean).forEach(e=>body.appendChild(e));
 rail.insertBefore(box,anchor);s.box=box;
 box.querySelector('.sb-hd').addEventListener('click',()=>{const was=box.classList.contains('open');rail.querySelectorAll(':scope>.sb').forEach(b=>{b.classList.remove('open');b.querySelector('.sb-hd').setAttribute('aria-expanded','false')});
  if(!was){box.classList.add('open');box.querySelector('.sb-hd').setAttribute('aria-expanded','true');try{localStorage.setItem(LSK,s.k)}catch(e){}setTimeout(()=>{const r=rail.getBoundingClientRect(),b=box.getBoundingClientRect();if(b.top<r.top||b.top>r.top+r.height*.6)box.scrollIntoView({block:'nearest',behavior:'smooth'})},30)}else{try{localStorage.setItem(LSK,'')}catch(e){}}});
});
rail.querySelectorAll(':scope>.divider').forEach(d=>d.remove());
if(checks){checks.hidden=true;checks.style.setProperty('display','none','important');rail.appendChild(checks)}

/* Undo + Brands -> top-right toolbar */
(function(){const mb=document.querySelector('.modebar'),un=document.getElementById('rlUndo'),pb=document.getElementById('rlPfBtn'),pf=document.getElementById('rlPf');if(!mb||!un||!pb)return;
 const w=document.createElement('div');w.className='tb-rl';w.appendChild(un);const pw=document.createElement('div');pw.className='tb-pfw';pw.appendChild(pb);if(pf)pw.appendChild(pf);w.appendChild(pw);
 const place=()=>{const ref=mb.querySelector(':scope>.mk-open')||mb.querySelector(':scope>.seg');if(w.nextElementSibling!==ref||w.parentElement!==mb)mb.insertBefore(w,ref)};place();setTimeout(place,600);
 const bar=rail.querySelector('.rl-bar');if(bar)bar.style.setProperty('display','none','important');
 document.addEventListener('click',e=>{if(pf&&!pf.hidden&&!pw.contains(e.target)){pf.hidden=true;pb.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pf&&!pf.hidden){pf.hidden=true;pb.setAttribute('aria-expanded','false');pb.focus()}});
})();

/* live summaries */
const sw=(...c)=>c.filter(Boolean).map(x=>`<i style="background:${x}"></i>`).join('');
const val=id=>{const e=document.getElementById(id);return e?e.value:''};
const segTxt=k=>{const b=rail.querySelector(`.am-seg[data-k="${k}"] [aria-pressed="true"]`);return b?b.textContent.trim():''};
const setSum=(k,html,desc)=>{const s=SEC.find(x=>x.k===k);if(!s)return;const el=s.box.querySelector('.sb-sum');if(el.innerHTML!==html)el.innerHTML=html;if(desc!=null){const d=s.box.querySelector('.sb-d');if(d.textContent!==desc)d.textContent=desc}};
function upd(){
 setSum('name','',window.__brandName||'RAW JUICY');
 setSum('colour',sw(val('c-brandBg'),val('c-headerBg')));
 setSum('wallet',sw(val('c-walletBg')),[segTxt('p'),segTxt('r')].filter(Boolean).join(' · '));
 const pb=rail.querySelector('#presets .chip[aria-pressed="true"]');setSum('start','',pb?pb.textContent.trim():'由網站匯入顏色同圖片，或者揀 Preset');
 if(window.WP){const c=WP.stampCfg||{};setSum('stamp','',c.mode==='build'?'自訂 Stamp':'上載圖片')}
 const CK=window.__lastChecks||[],fix=CK.filter(x=>x[1]==='FIX').length,warn=CK.filter(x=>x[1]==='WARN').length;
 if(0)setSum('check',fix?`<em class="bad">${fix} 項要改</em>`:warn?`<em class="warn">${warn} 項要留意</em>`:`<em class="ok">OK</em>`,'文字同背景嘅對比度');
}
const _r=window.render;if(typeof _r==='function'){window.render=function(){const x=_r.apply(this,arguments);try{upd();window.WP&&WP.applyLogoV&&WP.applyLogoV();lgPaint()}catch(e){}return x}}
rail.addEventListener('click',()=>setTimeout(upd,0));rail.addEventListener('input',()=>setTimeout(upd,0));
upd();setTimeout(upd,300);
})();
