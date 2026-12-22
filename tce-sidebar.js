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
function lgPaint(){nameBox.querySelectorAll('.sb-lg').forEach(el=>{const v=el.dataset.lv,u=lgGet(v),dk=window.__userLogo||window.__logoDarkSrc||null,shown=u||dk,auto=!u&&v==='light'&&!!dk;const bx=el.querySelector('.sb-lgbox');bx.classList.toggle('auto',auto);let ac=el.querySelector('.sb-lgauto');if(!ac){ac=document.createElement('small');ac.className='sb-lgauto';ac.textContent='自動由 Logo Dark 轉白色';bx.after(ac)}ac.hidden=!auto;const nh=shown?'<img src="'+shown+'" alt="">':'<span>＋</span>';if(bx.dataset.s!==(shown||'')+auto){bx.innerHTML=nh;bx.dataset.s=(shown||'')+auto}el.querySelector('.sb-lgrm').hidden=!u;el.querySelector('.sb-lgup').textContent=u?'更換':'上載';el.classList.toggle('def',!u)})}
nameBox.querySelectorAll('.sb-lg').forEach(el=>{const v=el.dataset.lv,f=el.querySelector('input[type=file]');const pick=()=>{f.value='';f.click()};
 el.querySelector('.sb-lgbox').addEventListener('click',pick);el.querySelector('.sb-lgup').addEventListener('click',pick);el.querySelector('.sb-lgrm').addEventListener('click',()=>{lgSay('');lgSet(v,null)});
 f.addEventListener('change',()=>{const x=f.files[0];if(!x)return;const ext=(x.name.split('.').pop()||'').toLowerCase();const type=['image/svg+xml','image/png','image/jpeg'].includes(x.type)?x.type:ext==='svg'?'image/svg+xml':ext==='png'?'image/png':/^jpe?g$/.test(ext)?'image/jpeg':'';
  if(!type)return lgSay('請用 SVG、PNG 或者 JPG。');if(x.size>2e6)return lgSay('檔案大過 2MB，請用細啲嘅檔案。');const rd=new FileReader();rd.onload=()=>{lgSay('');lgSet(v,String(rd.result).replace(/^data:[^;,]*/,'data:'+type))};rd.readAsDataURL(x)})});
try{const u=localStorage.getItem(LGK.light);if(okLg(u))window.__logoLight=u}catch(e){}
if(window.WP){const _rn=WP.reloadName;WP.reloadName=()=>{try{const d=localStorage.getItem(LGK.dark),l=localStorage.getItem(LGK.light);window.__userLogo=okLg(d)?d:null;window.__logoLight=okLg(l)?l:null}catch(e){}lgPaint();_rn&&_rn()}}
setTimeout(lgPaint,0);setTimeout(()=>{lgPaint();window.WP&&WP.applyLogoV&&WP.applyLogoV()},700);
/* Logo · auto background removal (自動去底) */
(function(){
const RK='tce-logo-rmbg';let on=false;try{on=localStorage.getItem(RK)==='1'}catch(e){}
const cache=new Map(),pend=new Set();
const raw={u:window.__userLogo||null,l:window.__logoLight||null,i:window.__logo||null};
let rt=0;const refresh=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(typeof window.render==='function')window.render();lgPaint();window.WP&&WP.applyLogoV&&WP.applyLogoV()},30)};
function strip(im){let w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;if(!w||!h)return im.src;const k=Math.min(1,1200/Math.max(w,h));w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0,w,h);const D=g.getImageData(0,0,w,h),d=D.data;
 const B=[];for(let x=0;x<w;x++)B.push(x,(h-1)*w+x);for(let y=0;y<h;y++)B.push(y*w,y*w+w-1);
 let tr=0;const cols=[];B.forEach(i=>{if(d[i*4+3]<16)tr++;else cols.push([d[i*4],d[i*4+1],d[i*4+2]])});
 if(tr>B.length*.5||!cols.length)return im.src;
 const med=j=>{const a=cols.map(c=>c[j]).sort((p,q)=>p-q);return a[a.length>>1]};const bg=[med(0),med(1),med(2)];
 const T=40,dc=c=>Math.max(Math.abs(c[0]-bg[0]),Math.abs(c[1]-bg[1]),Math.abs(c[2]-bg[2]));
 if(cols.filter(c=>dc(c)<T).length<cols.length*.6)return im.src;
 for(let i=0;i<w*h;i++){const p=i*4,a=d[p+3];if(!a)continue;const e=dc([d[p],d[p+1],d[p+2]]);
  if(e<T*.6)d[p+3]=0;else if(e<T*1.6){const f=(e-T*.6)/T;d[p+3]=Math.round(a*f);for(let j=0;j<3;j++)d[p+j]=Math.max(0,Math.min(255,Math.round((d[p+j]-bg[j]*(1-f))/f)))}}
 g.putImageData(D,0,0);return c.toDataURL('image/png')}
function proc(src){if(!src||cache.has(src)||pend.has(src))return;pend.add(src);const im=new Image();
 im.onload=()=>{let r=src;try{r=strip(im)}catch(e){}cache.set(src,r);pend.delete(src);refresh()};im.onerror=()=>{cache.set(src,src);pend.delete(src)};im.src=src}
const view=s=>on&&s?(cache.get(s)||(proc(s),s)):s;
[['__userLogo','u'],['__logoLight','l'],['__logo','i']].forEach(([n,k])=>{try{Object.defineProperty(window,n,{configurable:true,get(){return view(raw[k])},set(v){raw[k]=v||null;if(on&&v)proc(v)}})}catch(e){}});
const row=document.createElement('div');row.className='sb-rmbg';
row.innerHTML='<label class="sb-chk"><input type="checkbox" id="sbRmBg"><span>自動去底</span></label><p class="hint">將 Logo 嘅單色背景（例如白底、灰底）變透明。原圖會保留，熄咗就還原。</p>';
const lg=nameBox.querySelector('.sb-logos');if(lg)lg.after(row);else nameBox.appendChild(row);
const cb=row.querySelector('input');cb.checked=on;
const apply=()=>{if(on)Object.values(raw).forEach(proc);refresh()};
cb.addEventListener('change',()=>{on=cb.checked;try{on?localStorage.setItem(RK,'1'):localStorage.removeItem(RK)}catch(e){}apply()});
if(window.WP){const _rn=WP.reloadName;WP.reloadName=()=>{try{on=localStorage.getItem(RK)==='1'}catch(e){}cb.checked=on;_rn&&_rn();apply()}}
const st=document.createElement('style');st.textContent='.sb-lgbox.auto img{filter:brightness(0) invert(1)}.sb-lgbox.auto{position:relative}.sb-lgbox.auto img{opacity:1!important}.sb-lg .sb-lgauto{display:block;margin:4px 0 0;font-size:11px;color:var(--muted)}.sb-lg .sb-lgauto[hidden]{display:none}.sb-rmbg{margin-top:10px}.sb-rmbg .sb-chk{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer}.sb-rmbg .sb-chk input{width:16px;height:16px;margin:0;accent-color:var(--accent,#FD762D)}.sb-rmbg .hint{margin:4px 0 0 24px}';document.head.appendChild(st);
if(on)apply();
})();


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
/* Apple Wallet card: logo version + text colours */
(function(){
const K='tce-wp-aptx';
const lang=()=>{try{return localStorage.getItem('tce-lang')==='zh'?'zh':'en'}catch(e){return 'en'}};
const T={en:{lg:'Card logo',dk:'Dark',lt:'Light',lh:'Light uses Logo Light, or a white version of Logo Dark.',tx:'Card text colour',fg:'Colour',lb:'Labels',auto:'Auto',ah:'Applies to all text on the card, labels included. Auto follows Brand colours.'},
 zh:{lg:'卡面 Logo',dk:'Dark',lt:'Light',lh:'Light 會用 Logo Light；未上載就用 Logo Dark 嘅白色版。',tx:'卡面文字顏色',fg:'顏色',lb:'標籤',auto:'自動',ah:'套用到卡面所有文字，包括標籤。自動 = 跟品牌顏色。'}};
const box=document.createElement('div');box.className='ap-tx';box.setAttribute('data-noi18n','');
box.innerHTML='<span class="ap-h" data-t="lg"></span><div class="ap-seg" role="group"><button type="button" data-lv="dark" data-t="dk"></button><button type="button" data-lv="light" data-t="lt"></button></div><p class="hint" data-t="lh"></p>'+
 '<span class="ap-h" data-t="tx"></span>'+['fg'].map(k=>'<div class="ap-row" data-k="'+k+'"><span class="ap-l" data-t="'+k+'"></span><input type="color" aria-label="'+k+'"><input type="text" class="ap-hex" maxlength="7" spellcheck="false"><button type="button" class="ap-auto" data-t="auto"></button></div>').join('')+'<p class="hint" data-t="ah"></p>';
alBox.appendChild(box);
const get=()=>{let o={};try{o=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}return Object.assign({lv:'dark',fg:null,lb:null},o)};
const save=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
const okHex=v=>/^#[0-9a-f]{6}$/i.test(v||'');
const tok=k=>{const w=document.querySelector('#sx-ai2 .wp')||document.querySelector('.wp');if(!w)return '#000000';const v=getComputedStyle(w).getPropertyValue(k==='fg'?'--c-wallet-apple-fg':'--c-wallet-apple-label').trim();const m=v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!m)return '#000000';return m[1].length===3?'#'+m[1].split('').map(c=>c+c).join(''):v};
function tx(){const L=T[lang()];box.querySelectorAll('[data-t]').forEach(e=>e.textContent=L[e.dataset.t])}
function paint(){const o=get();box.querySelectorAll('[data-lv]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lv===o.lv)));
 box.querySelectorAll('.ap-row').forEach(r=>{const k=r.dataset.k,v=o[k]||tok(k);r.querySelector('input[type=color]').value=v.toLowerCase();const h=r.querySelector('.ap-hex');if(document.activeElement!==h)h.value=v.toUpperCase();r.classList.toggle('is-auto',!o[k])})}
function apply(){const o=get(),d=document.documentElement.style;o.fg?d.setProperty('--ap-fg',o.fg):d.removeProperty('--ap-fg');o.fg?d.setProperty('--ap-lb',o.fg):d.removeProperty('--ap-lb');
 const lt=window.__logoLight||null,dk=window.__logoDarkSrc||window.__userLogo||null,light=o.lv==='light';
 document.querySelectorAll('.wp-ap').forEach(ap=>{ap.classList.toggle('ap-lgw',light&&!lt);const img=ap.querySelector('.wp-ap-lg img');if(!img)return;const want=light&&lt?lt:dk;if(!want)return;const cur=img.dataset.trimOf||img.getAttribute('src');if(cur!==want){delete img.dataset.trimmed;img.setAttribute('src',want)}})}
let at=0;const later=()=>{clearTimeout(at);at=setTimeout(()=>{apply();paint()},60)};
box.querySelectorAll('[data-lv]').forEach(b=>b.addEventListener('click',()=>{const o=get();o.lv=b.dataset.lv;save(o);apply();paint()}));
box.querySelectorAll('.ap-row').forEach(r=>{const k=r.dataset.k,c=r.querySelector('input[type=color]'),h=r.querySelector('.ap-hex');
 c.addEventListener('input',()=>{const o=get();o[k]=c.value;save(o);apply();paint()});
 h.addEventListener('input',()=>{let v=h.value.trim();if(v&&v[0]!=='#')v='#'+v;if(okHex(v)){const o=get();o[k]=v;save(o);apply();paint()}});
 h.addEventListener('blur',paint);
 r.querySelector('.ap-auto').addEventListener('click',()=>{const o=get();o[k]=null;save(o);apply();paint()})});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='langSel')setTimeout(tx,0)});
if(typeof window.render==='function'){const _r=window.render;window.render=function(){const x=_r.apply(this,arguments);try{later()}catch(e){}return x}}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1&&(n.matches('.wp-ap,.wp-ap-lg img,.screen')||n.querySelector&&n.querySelector('.wp-ap'))){later();return}}}).observe(document.body,{childList:true,subtree:true});
if(window.WP){const _rn3=WP.reloadName;WP.reloadName=()=>{_rn3&&_rn3();later()}}
const st=document.createElement('style');st.textContent=`
.ap-tx{margin-top:16px;display:flex;flex-direction:column;gap:8px}
.ap-tx .ap-h{font-size:13px;font-weight:600;color:var(--fg);margin-top:6px}
.ap-tx .hint{margin:0}
.ap-seg{display:inline-flex;align-self:flex-start;gap:2px;padding:3px;border:1px solid var(--line);border-radius:999px;background:var(--panel)}
.ap-seg button{font:inherit;font-size:12.5px;font-weight:500;min-height:30px;padding:0 16px;border:0;border-radius:999px;background:none;color:var(--muted);cursor:pointer}
.ap-seg button[aria-pressed="true"]{background:var(--fg);color:var(--panel)}
.ap-row{display:grid;grid-template-columns:52px 34px 1fr auto;align-items:center;gap:8px}
.ap-row .ap-l{font-size:12.5px;color:var(--fg)}
.ap-row input[type=color]{width:34px;height:34px;padding:2px;border:1px solid var(--line);border-radius:8px;background:var(--panel);cursor:pointer}
.ap-row .ap-hex{font:13px var(--f-mono,monospace);min-height:34px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--soft,#f4f3ef);color:var(--fg);min-width:0;width:100%}
.ap-row .ap-auto{font:inherit;font-size:12px;min-height:30px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--fg);cursor:pointer}
.ap-row.is-auto .ap-auto{background:var(--fg);color:var(--panel);border-color:var(--fg)}
.ap-row.is-auto .ap-hex{color:var(--muted)}
.wp .wp-ap{color:var(--ap-fg,var(--c-wallet-apple-fg))}
.wp .wp-ap .wp-ap-f small{color:var(--ap-lb,var(--c-wallet-apple-label))}
.wp .wp-ap.ap-lgw .wp-ap-lg img{filter:brightness(0) invert(1)}
`;document.head.appendChild(st);
tx();later();setTimeout(later,800);
})();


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

/* ---------- Reset to default (toolbar) ---------- */
(function(){
const mk=()=>{const w=document.querySelector('.tb-rl');if(!w)return false;if(document.getElementById('rlReset'))return true;
 const b=document.createElement('button');b.type='button';b.className='rl-ic';b.id='rlReset';
 b.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><span data-rs-t="btn"></span>';
 w.appendChild(b);b.setAttribute('data-noi18n','');b.addEventListener('click',open);tx();return true};
const dlg=document.createElement('dialog');dlg.className='rs-dlg';dlg.id='rsDlg';
dlg.innerHTML='<form method="dialog"><h3><span data-rs-t="h"></span></h3><p data-rs-t="p"></p><p class="rs-note" data-rs-t="n"></p><div class="rs-act"><button type="button" class="btn" data-rs="no" data-rs-t="no"></button><button type="button" class="btn rs-go" data-rs="yes" data-rs-t="btn"></button></div></form>';dlg.setAttribute('data-noi18n','');
const TX={en:{btn:'Reset',h:'Reset everything to default?',p:'All images, text, logos, colours and settings will go back to default — including the merchant name, card image, landing photo and imported images.',n:'Brands you saved are not affected. This can’t be undone.',no:'Cancel'},
 zh:{btn:'重設',h:'確定要重設所有內容？',p:'所有圖片、文字、Logo、顏色同設定都會還原做預設，包括 Merchant name、Card image、Landing 相同 Import 返嚟嘅圖片。',n:'已儲存喺 Brands 嘅品牌唔會受影響。呢個動作冇得 Undo。',no:'取消'}};
const lang=()=>{try{return localStorage.getItem('tce-lang')==='zh'?'zh':'en'}catch(e){return 'en'}};
const tx=()=>{const T=TX[lang()];document.querySelectorAll('[data-rs-t]').forEach(e=>{e.textContent=T[e.dataset.rsT]})};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='langSel')setTimeout(tx,0)});
document.body.appendChild(dlg);
function open(){tx();try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}setTimeout(()=>{const n=dlg.querySelector('[data-rs="no"]');n&&n.focus()},0)}
dlg.addEventListener('click',e=>{const t=e.target.closest('[data-rs]');if(e.target===dlg){dlg.close();return}if(!t)return;
 if(t.dataset.rs==='no'){dlg.close();return}
 const keep=new Set(['tce-wp-profiles','tce-lang','tce-mode','tce-scan-api','tce-api']);
 try{Object.keys(localStorage).filter(k=>k.startsWith('tce-')&&!keep.has(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}
 try{history.scrollRestoration='manual'}catch(e){}window.scrollTo(0,0);location.reload()});
const st=document.createElement('style');st.textContent=`
.rs-dlg{border:0;border-radius:16px;padding:0;width:min(420px,calc(100vw - 32px));box-shadow:0 24px 64px rgba(0,0,0,.22);background:var(--panel);color:var(--fg)}
.rs-dlg::backdrop{background:rgba(20,20,20,.45)}
.rs-dlg form{padding:22px 22px 18px;margin:0}
.rs-dlg h3{margin:0 0 10px;font-size:17px;line-height:1.35}
.rs-dlg p{margin:0 0 8px;font-size:13.5px;line-height:1.55;color:var(--fg)}
.rs-dlg .rs-note{color:var(--muted);font-size:12.5px}
.rs-dlg .rs-act{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
.rs-dlg .btn{min-height:38px;padding:0 18px;border-radius:999px;font-size:13.5px}
.rs-dlg .rs-go{background:#C2362B;border-color:#C2362B;color:#fff}
.rs-dlg .rs-go:hover{background:#A62C22}
`;document.head.appendChild(st);
if(!mk()){let n=0;const t=setInterval(()=>{if(mk()||++n>20)clearInterval(t)},150)}
})();

/* ---------- Mobile: hamburger + off-canvas side menu ---------- */
(function(){
const rail=document.querySelector('aside.rail'),wrap=document.querySelector('.wrap');if(!rail||!wrap)return;
const bar=document.createElement('div');bar.className='mb-top';
bar.innerHTML='<button type="button" class="mb-ham" aria-label="Open settings" aria-expanded="false" aria-controls="mbRail"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><b class="mb-tt">LoyalKit</b>';
wrap.insertBefore(bar,wrap.firstChild);
const dim=document.createElement('div');dim.className='mb-dim';document.body.appendChild(dim);
const hd=document.createElement('div');hd.className='mb-rh';hd.innerHTML='<b>設定</b><button type="button" class="mb-x" aria-label="Close settings"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
rail.insertBefore(hd,rail.firstChild);rail.id=rail.id||'mbRail';
const mq=window.matchMedia('(max-width:900px)');
/* no pinch / double-tap zoom on phones */
(function(){let m=document.querySelector('meta[name="viewport"]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m)}m.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');
 ['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});})();const ham=bar.querySelector('.mb-ham');
const set=o=>{document.documentElement.classList.toggle('mb-open',o);ham.setAttribute('aria-expanded',String(o));if(o){rail.scrollTop=0;setTimeout(()=>hd.querySelector('.mb-x').focus(),50)}};
ham.addEventListener('click',()=>set(true));
hd.querySelector('.mb-x').addEventListener('click',()=>set(false));dim.addEventListener('click',()=>set(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('mb-open')&&!document.querySelector('dialog[open]'))set(false)});
mq.addEventListener&&mq.addEventListener('change',()=>{if(!mq.matches)set(false)});
const st=document.createElement('style');st.textContent=`
.mb-top,.mb-dim,.mb-rh{display:none}
html{touch-action:manipulation}
@media (max-width:900px){aside.rail input,aside.rail select,aside.rail textarea,.modebar select,dialog input,dialog select,dialog textarea{font-size:16px!important}}
@media (max-width:900px){
 .mb-top{display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:900;margin:0 -20px 14px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:color-mix(in srgb,var(--bg,#F4F3EF) 92%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
 .mb-ham{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--fg);cursor:pointer}
 .mb-tt{font-size:17px;letter-spacing:-.01em}
 .pg-top .eyebrow,.pg-top h1,.pg-top .lede{display:none}
 .pg-top{gap:8px}
 .modebar{gap:6px}
 .tb-rl{flex-wrap:wrap}
 .tb-rl .rl-ic{min-height:36px!important;padding:0 12px;font-size:12.5px}
 .bench{margin-top:12px}
 aside.rail{position:fixed!important;top:0;left:0;bottom:0;width:min(88vw,400px);max-width:none;margin:0;border-radius:0 16px 16px 0!important;z-index:1000;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;transform:translateX(-104%);transition:transform .28s cubic-bezier(.2,.8,.2,1);box-shadow:none;padding:0 14px 28px!important;gap:12px}
 html.mb-open aside.rail{transform:none;box-shadow:12px 0 40px rgba(0,0,0,.18)}
 .mb-rh{display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:2;margin:0 -14px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 12px;background:var(--panel);border-bottom:1px solid var(--line)}
 .mb-rh b{font-size:16px}
 .mb-x{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--fg);cursor:pointer}
 .mb-dim{display:block;position:fixed;inset:0;z-index:999;background:rgba(20,20,20,.4);opacity:0;pointer-events:none;transition:opacity .2s}
 html.mb-open .mb-dim{opacity:1;pointer-events:auto}
 html.mb-open,html.mb-open body{overflow:hidden}
 [data-mode="merchant"] .maincol .rb-nav{position:sticky!important;top:calc(env(safe-area-inset-top,0px) + 66px)!important;z-index:850!important;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;max-width:100%}
 [data-mode="merchant"] .rb-nav::-webkit-scrollbar{display:none}
 [data-mode="merchant"] .rb-group{scroll-margin-top:130px!important}
 [data-mode="merchant"] .rb-nav .chip{white-space:nowrap;flex-shrink:0}
}
@media (prefers-reduced-motion:reduce){aside.rail{transition:none!important}}
`;document.head.appendChild(st);
})();
/* mobile: keep the active group chip visible in the sticky nav */
(function(){const nav=document.querySelector('.rb-nav');if(!nav)return;new MutationObserver(()=>{if(!window.matchMedia('(max-width:900px)').matches)return;const c=nav.querySelector('[aria-current="true"]');if(c){const l=c.offsetLeft-nav.clientWidth/2+c.offsetWidth/2;nav.scrollTo({left:l,behavior:'smooth'})}}).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']})})();
