/* Template Color Engine — Import from website (merchant wizard) */
(()=>{
const dlg=document.getElementById('wzDlg');if(!dlg)return;
const $=s=>dlg.querySelector(s);
const hx=n=>n.toString(16).padStart(2,'0');
const rgbHex=(r,g,b)=>('#'+hx(r)+hx(g)+hx(b)).toUpperCase();
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function hsl(h,s,l){const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return rgbHex(...[f(0),f(8),f(4)].map(v=>Math.round(v*255)))}
function sat(h){const [r,g,b]=hexRgb(h).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;return mx===mn?0:(mx-mn)/(1-Math.abs(2*l-1))}
const dist=(a,b)=>{const x=hexRgb(a),y=hexRgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
const on=(c,dark)=>contrast(c,'#FFFFFF')>=contrast(c,dark)?'#FFFFFF':dark;

const SLOTS=[['Logo',[['logo','Logo']]],['Landing',[['hero','Landing background']]],['Membership card',[['strip','Card image']]],['Redeem Rewards',[['r1','Reward 1'],['r2','Reward 2'],['r3','Reward 3']]],["What's New",[['n1','News 1'],['n2','News 2']]],['Packages',[['pkt','Upgrade Tier'],['pkv','Buy Voucher Set'],['pkc','Top Up Now']]]];
const W={src:'url',pal:null,logo:null,imgs:[],schemes:[],pick:0,slots:{},sel:null,domain:'',step:1,orig:new Map(),site:null,skipSave:false,saved:false};
const CONSENT='I confirm we own these images or have permission to use them in our app.';
const API=window.TCE_API=window.TCE_API||{auto:'',storage:{}};
function probe(base){if(!base)return Promise.resolve(false);if(base in API.storage)return Promise.resolve(API.storage[base]);return fetch(base+'/health').then(r=>r.ok?r.json():null).then(j=>{API.storage[base]=!!(j&&j.ok&&j.storage);if(j&&j.ok&&base==='/api')API.auto='/api';return API.storage[base]}).catch(()=>(API.storage[base]=false))}
if(/^https?:$/.test(location.protocol))probe('/api').then(()=>{if(dlg.open)setSrc(W.src);document.dispatchEvent(new Event('tce-api'))});
function canSave(){const a=scanApi();return !!(a&&API.storage[a])}
function updSave(){const cs=canSave()&&Object.keys(W.slots).length>0;$('#wzConsent').hidden=!cs;$('#wzSaveNote').hidden=!cs;$('#wzApply').textContent=!cs?'Apply to app':W.skipSave?'Apply without saving':'Save and apply'}
const shrink=u=>new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight));if(k===1&&u.length<3e6)return res(u);const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/webp',.86))};im.onerror=()=>res(u);im.src=u});

function show(step){{const bk=document.getElementById('wzBack3');if(bk)bk.hidden=!!W.imgOnly;const sp=document.querySelector('#wzDlg .wz-steps, .wz-steps');if(sp)sp.style.visibility=W.imgOnly?'hidden':''}W.step=step;dlg.querySelectorAll('[data-wz]').forEach(el=>el.hidden=+el.dataset.wz!==step);dlg.querySelectorAll('.wz-steps span').forEach((s,i)=>s.classList.toggle('on',i+1===Math.min(step,3)));}
function setSrc(s){const live=!!scanApi();$('#wzSim').hidden=live;$('#wzLive').hidden=!live;$('#wzErr2').hidden=true;W.src=s;dlg.querySelectorAll('[data-src]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.src===s)));$('#wzUrlBox').hidden=s!=='url';$('#wzShotBox').hidden=s!=='shot';$('#wzErr').hidden=true;;try{shotReady()}catch(e){}}
dlg.querySelectorAll('[data-src]').forEach(b=>b.addEventListener('click',()=>setSrc(b.dataset.src)));

function demoImages(){return [IMG2.about,IMG2.faq,IMG2.storetile,IMG2.n1,IMG2.n2,IMG2.n3,IMG2.n4,IMG.mthumb].filter(Boolean)}
function simulate(domain){
  if(/illy/i.test(domain))return {brand:'#D12420',accent:'#512C1F',bg:'#F6F0EC',text:'#2F170F',list:['#D12420','#512C1F','#F6F0EC','#2F170F','#FFFFFF','#C8A27A']};
  let h=0;for(const c of domain)h=(h*31+c.charCodeAt(0))%360;
  const brand=hsl(h,.68,.47),accent=hsl((h+190)%360,.45,.3),bg=hsl(h,.3,.96),text=hsl(h,.25,.14);
  return {brand,accent,bg,text,list:[brand,accent,bg,text,'#FFFFFF',hsl(h,.5,.75)]};
}
function analyse(img){
  // Only flat UI areas count (buttons, bars, backgrounds). Photos / product shots have texture and are skipped,
  // so a red product never becomes the Brand Color.
  const w=240,h=Math.max(1,Math.round(img.naturalHeight*w/img.naturalWidth));const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data,S=4;
  const tally=flatOnly=>{const B=new Map();let n=0;
    for(let by=0;by+S<=h;by+=S)for(let bx=0;bx+S<=w;bx+=S){
      let mn=[255,255,255],mx=[0,0,0],ok=true;
      for(let yy=by;yy<by+S&&ok;yy++)for(let xx=bx;xx<bx+S;xx++){const i=(yy*w+xx)*4;if(d[i+3]<128){ok=false;break}for(let k=0;k<3;k++){if(d[i+k]<mn[k])mn[k]=d[i+k];if(d[i+k]>mx[k])mx[k]=d[i+k]}}
      if(!ok||(flatOnly&&Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])>20))continue;
      for(let yy=by;yy<by+S;yy++)for(let xx=bx;xx<bx+S;xx++){const i=(yy*w+xx)*4;n++;const k=(d[i]>>4)<<8|(d[i+1]>>4)<<4|(d[i+2]>>4);const e=B.get(k)||[0,0,0,0];e[0]+=d[i];e[1]+=d[i+1];e[2]+=d[i+2];e[3]++;B.set(k,e)}
    }
    return {B,n}};
  let {B,n}=tally(true);if(n<w*h*.05)({B,n}=tally(false));
  const bins=[...B.values()].sort((a,b)=>b[3]-a[3]).map(e=>({hex:rgbHex(Math.round(e[0]/e[3]),Math.round(e[1]/e[3]),Math.round(e[2]/e[3])),n:e[3]}));
  const cl=[];for(const b of bins){const t=cl.find(c=>dist(c.hex,b.hex)<42);if(t)t.n+=b.n;else if(cl.length<12)cl.push({...b})}
  cl.sort((a,b)=>b.n-a.n);cl.forEach(c=>{c.share=c.n/n;c.l=lum(c.hex);c.s=sat(c.hex)});
  const bg=(cl.find(c=>c.l>.7)||cl[0]).hex;
  const sig=cl.filter(c=>c.share>.003);
  const text=sig.slice().sort((a,b)=>a.l-b.l)[0].hex;
  const score=c=>c.s*Math.sqrt(c.share);
  const cand=sig.filter(c=>c.s>.3&&c.l>.02&&c.l<.8&&c.hex!==bg).sort((a,b)=>score(b)-score(a));
  const brand=(cand[0]||{hex:text}).hex;
  const acc=cand.slice(1).find(c=>dist(c.hex,brand)>70);
  const accent=acc?acc.hex:text;
  const list=[...new Set([brand,accent,bg,text,...cl.slice(0,8).map(c=>c.hex)])].slice(0,6);
  return {brand,accent,accentSrc:'guess',bg,text,list};
}
function schemes(p){
  const dark=lum(p.text)<.2?p.text:'#1F1F1F';
  const white=lum(p.bg)>.85;
  const C=(br,o)=>({brandBg:br,brandFg:on(br,dark),accentAuto:true,accentBg:br,accentFg:on(br,dark),contentAuto:true,contentBg:'#F1F2F7',contentText:'#4A4A4A',headerAuto:true,headerBg:br,headerFg:on(br,dark),...o});
  const list=[
    {name:'Brand-led',desc:'Buttons, highlights and the membership card use your brand colour.',c:C(p.brand)},
  ];
  if(p.accentSrc==='button'&&p.accent&&p.accent.toLowerCase()!==p.brand.toLowerCase())list.push({name:'Button colour',desc:'Uses your website’s button colour as the brand colour.',c:C(p.accent)});
  return list;
}
function mini(c){const hb=c.headerAuto?'#FFFFFF':c.headerBg,hf=c.headerAuto?c.contentText:c.headerFg;
  return `<div class="wz-mini" style="background:${c.contentBg}"><div class="h" style="background:${hb};color:${hf}">Home<span style="margin-left:auto;width:8px;height:8px;border-radius:50%;background:${c.brandBg}"></span></div><div class="b"><span class="t" style="color:${c.contentText}">Welcome</span><span class="t" style="color:${c.brandBg}">1,280 pts</span><span class="btnx" style="background:${c.brandBg};color:${c.brandFg}">Redeem</span></div></div>`}
function renderColours(){
  $('#wzPal').innerHTML=W.pal.list.map(h=>`<span><i style="background:${h}"></i>${h}</span>`).join('');
  const an=$('#wzAccNote');if(an){const src=W.pal.accentSrc;an.hidden=true;an.className='wz-accnote'+(src==='button'?'':' warn');an.innerHTML=src==='button'?`<i style="background:${W.pal.accent}"></i><span>Accent Color comes from your website&#39;s buttons</span> <code>${W.pal.accent}</code>${(W.pal.why&&W.pal.why.length)?` <small class="hint" title="${W.pal.why.join('\n').replace(/"/g,'&quot;')}">· CSS: <code>${W.pal.why[0].replace(/</g,'&lt;')}</code></small>`:''}`:`<i style="background:${W.pal.accent}"></i><span>No buttons found on your website. The Accent Color is a best guess — check it before you apply.</span>`}
  $('#wzLogo').innerHTML=W.logo?`<img src="${W.logo}" alt=""><span>Logo found</span>`:`<span class="hint">No logo found</span>`;
  $('#wzSchemes').innerHTML=W.schemes.map((s,i)=>`<button type="button" class="wz-sc" data-i="${i}" aria-pressed="${i===W.pick}">${mini(s.c)}<div class="wz-sw4">${[s.c.brandBg,s.c.brandFg,s.c.contentBg,s.c.contentText].map(h=>`<i style="background:${h}"></i>`).join('')}</div><b>${s.name}</b><small>${s.desc}</small></button>`).join('');
  $('#wzSchemes').querySelectorAll('.wz-sc').forEach(b=>b.addEventListener('click',()=>{W.pick=+b.dataset.i;$('#wzSchemes').querySelectorAll('.wz-sc').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));
}
function renderImages(){
  $('#wzTray').innerHTML=W.imgs.map((s,i)=>`<img src="${s}" alt="" draggable="true" data-i="${i}" class="${W.sel===i?'sel':''}">`).join('');
  $('#wzTray').querySelectorAll('img').forEach(im=>{
    im.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',im.dataset.i);e.dataTransfer.effectAllowed='copy'});
    im.addEventListener('click',()=>{W.sel=W.sel===+im.dataset.i?null:+im.dataset.i;renderImages()});
  });
  $('#wzSlots').innerHTML=SLOTS.map(([g,items])=>`<div class="wz-g"><h5>${g}</h5><div class="wz-row">${items.map(([k,n])=>{const v=W.slots[k];return `<div class="wz-slot${v?' has':''}${k==='logo'?' lg':''}" data-k="${k}" role="button" tabindex="0" aria-label="${n}">${v?`<img src="${v}" alt=""><button type="button" class="wz-x" data-x="${k}" aria-label="Remove">×</button><span class="wz-tools"><button type="button" data-crop="${k}">Crop</button><button type="button" data-rep="${k}">Replace</button></span><small>${n}</small>`:`<span>${n}</span>`}</div>`}).join('')}</div></div>`).join('');
  $('#wzSlots').querySelectorAll('.wz-slot').forEach(sl=>{
    const k=sl.dataset.k;
    sl.addEventListener('dragover',e=>{e.preventDefault();sl.classList.add('over')});
    sl.addEventListener('dragleave',()=>sl.classList.remove('over'));
    sl.addEventListener('drop',e=>{e.preventDefault();sl.classList.remove('over');const f=e.dataTransfer.files&&e.dataTransfer.files[0];
      if(f&&f.type.startsWith('image/')){readFile(f).then(u=>{W.imgs.push(u);W.slots[k]=u;renderImages()});return}
      const i=e.dataTransfer.getData('text/plain');if(i!==''&&W.imgs[+i]){W.slots[k]=k==='logo'?(W.full.get(W.imgs[+i])||W.imgs[+i]):W.imgs[+i];renderImages()}});
    const pick=()=>{if(W.sel!=null){W.slots[k]=k==='logo'?(W.full.get(W.imgs[W.sel])||W.imgs[W.sel]):W.imgs[W.sel];W.sel=null;renderImages()}};
    sl.addEventListener('click',e=>{if(e.target.closest('[data-x],[data-crop],[data-rep]'))return;pick()});
    sl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}});
  });
  $('#wzSlots').querySelectorAll('[data-x]').forEach(b=>b.addEventListener('click',()=>{delete W.slots[b.dataset.x];renderImages()}));
  updSave();
}
const readFile=f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});

function scanning(lines,done){show(4);const st=$('#wzStat'),bar=$('#wzBar');bar.style.width='0%';let i=0;
  const tick=()=>{if(i<lines.length){st.textContent=lines[i];i++;bar.style.width=Math.round(i/lines.length*100)+'%';setTimeout(tick,650)}else setTimeout(done,250)};tick();}
function afterScan(){W.imgOnly=false;W.seed=null;W.schemes=schemes(W.pal);W.pick=0;W.slots={};W.sel=null;if(W.logo)W.slots.logo=W.logo;renderColours();show(2)}

$('#wzScan').addEventListener('click',()=>{
  const v=$('#wzUrl').value.trim();let host='';
  try{host=new URL(/^https?:\/\//i.test(v)?v:'https://'+v).hostname}catch(e){}
  if(!host||!host.includes('.')){$('#wzErr').hidden=false;return}
  $('#wzErr').hidden=true;$('#wzErr2').hidden=true;W.domain=host.replace(/^www\./,'');W.orig=new Map();W.site={url:/^https?:\/\//i.test(v)?v:'https://'+v,name:''};
  const api=scanApi();
  if(!api){scanning(['Opening page…','Collecting colours…','Finding logo and images…'],()=>{W.pal=simulate(W.domain);W.logo=/illy/i.test(W.domain)?IMG.logo:null;W.imgs=demoImages();afterScan()});return}
  let res=null,err=null;const target=/^https?:\/\//i.test(v)?v:'https://'+v;
  fetch(api+'/scan?url='+encodeURIComponent(target)).then(r=>r.json().then(j=>{if(!r.ok){const e=new Error(j.error||r.status);e.code=j.code||(r.status===429?'rate':'');throw e}res=j})).catch(e=>{err=e});
  const lines=['Opening page…','Collecting colours…','Finding logo and images…'];
  scanning(lines,function wait(){
    if(!res&&!err){$('#wzStat').textContent='Finishing scan…';return setTimeout(wait,300)}
    if(err){show(1);const m={blocked:"This website blocks automated scanning (bot protection), so it can't be read. Use a screenshot instead.",timeout:"The website took too long to respond. Try again, or use a screenshot instead.",rate:"Too many scans in a short time. Wait a minute and try again."};$('#wzErr2').textContent=m[err.code]||"Couldn't scan this website. Try again, or use a screenshot instead.";$('#wzErr2').hidden=false;return}
    const px=u=>api+'/img?u='+encodeURIComponent(u),c=res.colors;
    W.pal={brand:c.brand,accent:c.accent,accentOn:c.accentOn,accentSrc:c.accentSource||'guess',why:c.accentWhy||[],bg:c.background,text:c.text,list:[...new Set([c.brand,c.accent,c.background,c.text,...(c.palette||[]).map(p=>p.hex)])].slice(0,6)};
    const keep=u=>{const p=px(u);W.orig.set(p,u);return p};W.logo=res.logo?keep(res.logo.url):null;W.imgs=(res.images||[]).map(i=>keep(i.url));W.site={url:res.finalUrl||target,name:res.siteName||''};
    if(res.siteName)W.domain=res.siteName.toLowerCase().replace(/\s+/g,'')+'.x';
    afterScan();
  });
});
function scanApi(){let v='';try{v=(localStorage.getItem('tce-scan-api')||'').trim().replace(/\/+$/,'')}catch(e){}return v||API.auto}
$('#wzUrl').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#wzScan').click()}});
const drop=$('#wzDrop'),fin=$('#wzFile');
W.pre=W.pre||[];W.full=W.full||new Map();
const square=u=>new Promise(r=>{const im=new Image();im.onload=()=>{const s=Math.min(im.naturalWidth,im.naturalHeight),o=Math.min(s,1080),c=document.createElement('canvas');c.width=c.height=o;c.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,o,o);const q=c.toDataURL('image/jpeg',.88);W.full.set(q,u);r(q)};im.onerror=()=>r(u);im.src=u});
const shotReady=()=>{const go=$('#wzShotGo');go.hidden=W.src!=='shot';go.disabled=!W.shot;$('#wzDrop').classList.toggle('done',!!W.shot);$('#wzShotTxt').textContent=W.shot?'Screenshot ready ✓ — drop another to replace, or':'Drop a screenshot of your homepage here, or'};
const renderPre=()=>{const p=$('#wzPre');p.hidden=!W.pre.length;p.innerHTML=W.pre.map((u,i)=>`<span><img src="${u}" alt=""><button type="button" data-rm="${i}" aria-label="Remove image">✕</button></span>`).join('');p.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();W.pre.splice(+b.dataset.rm,1);renderPre()}))};
const addPre=fs=>Promise.all([...fs].filter(f=>f.type.startsWith('image/')).map(f=>readFile(f).then(square))).then(us=>{W.pre.push(...us);renderPre()});
const takeShot=f=>{if(!f||!f.type.startsWith('image/'))return;readFile(f).then(u=>{W.shot=u;shotReady()})};
const runShot=()=>{if(!W.shot)return;W.orig=new Map(W.preOrig);W.site=null;const im=new Image();im.onload=()=>{scanning(['Analysing screenshot…','Collecting colours…'],()=>{W.pal=analyse(im);W.logo=W.preLogo||null;W.imgs=W.pre.slice();W.domain='';afterScan()})};im.src=W.shot};
$('#wzShotGo').addEventListener('click',runShot);
const fin2=$('#wzFile2');fin2.addEventListener('change',()=>{addPre(fin2.files);fin2.value=''});
W.preOrig=W.preOrig||new Map();
const findImgs=()=>{const v=$('#wzImgUrl').value.trim(),err=$('#wzImgErr'),st=$('#wzImgStat');let host='';
  try{host=new URL(/^https?:\/\//i.test(v)?v:'https://'+v).hostname}catch(e){}
  err.hidden=true;if(!host||!host.includes('.')){err.textContent='Enter a valid website link';err.hidden=false;return}
  const target=/^https?:\/\//i.test(v)?v:'https://'+v,api=scanApi(),btn=$('#wzImgScan');
  if(!api){W.preLogo=/illy/i.test(host)?IMG.logo:W.preLogo;W.pre.push(...demoImages());renderPre();st.textContent='Found '+demoImages().length+' images (simulated in this prototype).';st.hidden=false;return}
  btn.disabled=true;st.textContent='Looking for images…';st.hidden=false;
  fetch(api+'/scan?url='+encodeURIComponent(target)).then(r=>r.json().then(j=>{if(!r.ok){const e=new Error(j.error||r.status);e.code=j.code||'';throw e}return j})).then(res=>{
    const px=u=>{const p=api+'/img?u='+encodeURIComponent(u);W.preOrig.set(p,u);return p};
    const imgs=(res.images||[]).map(i=>px(i.url)).filter(u=>!W.pre.includes(u));
    if(res.logo){W.preLogo=px(res.logo.url);if(!W.pre.includes(W.preLogo))imgs.unshift(W.preLogo)}
    W.pre.push(...imgs);renderPre();
    st.textContent=imgs.length?('Found '+imgs.length+' images'+(res.logo?' (including the logo)':'')+'.'):'No images found on this page. Try another page, or upload images instead.';
  }).catch(e=>{st.hidden=true;err.textContent=e.code==='blocked'?"This website blocks automated scanning (bot protection), so it can't be read. Upload images instead.":e.code==='timeout'?'The website took too long to respond. Try again, or upload images instead.':"Couldn't read images from this website. Try again, or upload images instead.";err.hidden=false}).finally(()=>{btn.disabled=false});
};
$('#wzImgScan').addEventListener('click',findImgs);
$('#wzImgUrl').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();findImgs()}});
drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('over')});
drop.addEventListener('dragleave',()=>drop.classList.remove('over'));
drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('over');takeShot(e.dataTransfer.files[0])});
fin.addEventListener('change',()=>{takeShot(fin.files[0]);fin.value=''});
$('#wzAdd').addEventListener('change',e=>{Promise.all([...e.target.files].filter(f=>f.type.startsWith('image/')).map(f=>readFile(f).then(square))).then(us=>{W.imgs.push(...us);renderImages()});e.target.value=''});

$('#wzNext').addEventListener('click',()=>{W.skipSave=false;W.saved=false;$('#wzOk').checked=false;$('#wzConsent').classList.remove('err');$('#wzSaveErr').hidden=true;renderImages();show(3)});
$('#wzOk').addEventListener('change',()=>$('#wzConsent').classList.remove('err'));
$('#wzBack2').addEventListener('click',()=>show(1));
$('#wzBack3').addEventListener('click',()=>show(2));
async function saveAll(){
  const api=scanApi(),site=(W.site&&W.site.url)||W.domain||'brand';
  const post=(p,b)=>fetch(api+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok)throw new Error(j.error||r.status);return j}));
  const out={},done={};
  for(const k of Object.keys(W.slots)){
    const u=W.slots[k];if(done[u]){out[k]=done[u];continue}
    if(/^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\//i.test(u)){out[k]=u;continue}
    const body={slot:k,site};
    if(W.orig.has(u))body.url=W.orig.get(u);else if(u.startsWith('data:'))body.dataUrl=await shrink(u);else body.url=new URL(u,location.href).href;
    $('#wzApply').textContent='Saving images…';
    const j=await post('/asset',body);out[k]=done[u]=j.url;
  }
  const s=W.schemes[W.pick].c,R=derive({...cfg,...s}).res;
  const colors={brand:{bg:R.brandBg,on:R.brandFg},content:s.contentAuto?null:{bg:R.contentBg,text:R.contentText},home_header:s.headerAuto?null:{bg:R.headerBg,on:R.headerFg}};
  const rec=await post('/brand',{site,siteName:(W.site&&W.site.name)||'',colors,assets:out,consent:{agreed:true,text:CONSENT}});
  Object.assign(W.slots,out);
  try{localStorage.setItem('tce-last-brand',JSON.stringify({id:rec.id,url:rec.url,at:new Date().toISOString()}))}catch(e){}
  W.saved=true;
}
$('#wzApply').addEventListener('click',async()=>{
  const btn=$('#wzApply');if(btn.disabled)return;
  if(canSave()&&Object.keys(W.slots).length&&!W.skipSave){
    if(!$('#wzOk').checked){$('#wzConsent').classList.add('err');$('#wzOk').focus();return}
    btn.disabled=true;$('#wzSaveErr').hidden=true;btn.textContent='Saving images…';
    try{await saveAll()}catch(e){console.warn('[TCE] save failed',e);btn.disabled=false;W.skipSave=true;$('#wzSaveErr').hidden=false;updSave();return}
    btn.disabled=false;
  }
  doApply();
});
window.TCE_IMG={get:()=>({slots:{...W.slots},domain:W.domain}),set:o=>{W.slots={...((o&&o.slots)||{})};W.domain=(o&&o.domain)||'';const sc=W.schemes,pk=W.pick,c0=JSON.stringify(cfg),cl=dlg.close;W.schemes=[{c:{}}];W.pick=0;try{dlg.close=()=>{};doApply()}finally{dlg.close=cl;W.schemes=sc;W.pick=pk;cfg=JSON.parse(c0);const t=document.getElementById('wzToast');if(t)t.hidden=true}}};
function doApply(){
  const s=W.schemes[W.pick];if(!W.imgOnly)cfg={...cfg,...s.c,base:'web'};
  const S=W.slots,set=(k,fn)=>{if(S[k]&&!(W.imgOnly&&W.seed&&W.seed[k]===S[k]))fn(S[k])};
  set('p1',u=>{IMG.promo1=u;IMG2.promoA=u});set('p2',u=>{IMG.promo2=u;IMG2.promoB=u});set('p3',u=>{IMG.promo3=u;IMG2.promoC=u});set('m1',u=>IMG.mthumb=u);set('m2',u=>IMG.mthumb2=u);set('ab',u=>{(window.__infoImg=window.__infoImg||{}).about=u});set('fq',u=>{(window.__infoImg=window.__infoImg||{}).faq=u});
  set('hero',u=>{IMG.hero=u;if(window.WP){WP.heroOverride=null;try{localStorage.removeItem('tce-wp-hero')}catch(e){}WP.loadHeroDims&&WP.loadHeroDims()}});set('strip',u=>{IMG.strip=u;if(window.WP){WP.stripOverride=null;try{localStorage.removeItem('tce-wp-strip')}catch(e){}WP._cbAfterSet&&WP._cbAfterSet();setTimeout(()=>{WP.reloadStrip&&WP.reloadStrip()},0)}});set('n1',u=>IMG.news1=u);set('n2',u=>IMG.news2=u);set('n3',u=>IMG.news3=u);
  set('pk',u=>{IMG2.vthumb=u;IMG2.voucher=u});['pkv','pkt','pkc'].forEach(k=>set(k,u=>{(window.__pkImg=window.__pkImg||{})[k.slice(2)]=u}));window.__egImg=S.eg||null;
  ['r1','r2','r3','r4'].forEach((k,i)=>set(k,u=>IMG2['t'+(i+1)]=u));
  window.__logo=S.logo||null;if(S.logo&&window.__userLogo)document.dispatchEvent(new Event('tce-logo-clear'));
  {const sn=((W.site&&W.site.name)||'').split(/\s+[|–—·:-]\s+|\s*\|\s*/)[0].trim();const n=(W.domain||'').replace(/^www\./,'').split('.')[0];const nm=(sn&&sn.length<=40)?sn:(n?n.charAt(0).toUpperCase()+n.slice(1):'');if(nm){window.__brandName=nm;if(window.WP&&WP.setName)WP.setName(nm)}}
  WP.stage();
  document.querySelectorAll('.screen[id^="sx-"]').forEach(el=>{const k=el.id.slice(3);if(SX[k])el.innerHTML=SX[k]()});WP.fit();
  syncInputs();render();
  if(!W.imgOnly)document.querySelectorAll('#presets .chip').forEach(b=>b.setAttribute('aria-pressed','false'));W.imgOnly=false;
  dlg.close();
  const t=document.getElementById('wzToast');t.textContent=W.saved?'Saved. Your colours and images are stored and applied.':'Your colours and images are applied. Check the readability tips on the left.';W.saved=false;t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,4200);
}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-wzclose]'))dlg.close()});
document.getElementById('wzOpen').addEventListener('click',()=>{W.imgOnly=false;W.seed=null;probe(scanApi()).then(()=>{if(dlg.open){setSrc(W.src);if(W.step===3)updSave()}});setSrc('url');show(1);dlg.showModal();setTimeout(()=>$('#wzUrl').focus(),50)});
document.querySelectorAll('#presets .chip').forEach(b=>b.addEventListener('click',()=>{window.__logo=null;render()}));

/* ---- re-open images step from Home preview ---- */
(function(){
const op=document.getElementById('wzOpen');if(!op)return;
const b=document.createElement('button');b.type='button';b.className='btn wz-reedit';b.id='wzEditImgs';b.dataset.aud='merchant';b.hidden=false;
b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>Edit images';
const st=document.createElement('style');st.textContent='.wz-reedit{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;white-space:nowrap}.wz-reedit[hidden]{display:none}';document.head.appendChild(st);
op.after(b);
$('#wzApply').addEventListener('click',()=>{W.pendingApply=true});
dlg.addEventListener('close',()=>{if(W.pendingApply&&Object.keys(W.slots||{}).length){W.applied=true;b.hidden=false}W.pendingApply=false});
b.addEventListener('click',()=>{if(!W.applied){W.imgOnly=true;W.schemes=[{c:{}}];W.pick=0;const cur={};try{cur.hero=WP.heroOverride||IMG.hero;if(window.__pkImg){cur.pkv=window.__pkImg.v;cur.pkt=window.__pkImg.t;cur.pkc=window.__pkImg.c}cur.strip=WP.stripSrc();cur.n1=IMG.news1;cur.n2=IMG.news2;cur.r1=IMG2.t1;cur.r2=IMG2.t2;cur.r3=IMG2.t3;if(window.__logo)cur.logo=window.__logo}catch(e){}Object.keys(cur).forEach(k=>{if(cur[k]&&!W.slots[k])W.slots[k]=cur[k]});W.seed={...W.slots};W.imgs=[...new Set([...W.imgs,...Object.values(W.slots)])];}W.sel=null;renderImages();try{updSave()}catch(e){}show(3);dlg.showModal()});
})();

/* ---- slot edit: crop / replace ---- */
(function(){
const st=document.createElement('style');st.textContent=`
.wz-slot .wz-tools{position:absolute;left:4px;right:4px;bottom:22px;display:none;gap:4px;justify-content:center}
.wz-slot.has:hover .wz-tools,.wz-slot.has:focus-within .wz-tools{display:flex}
.wz-tools button{font:inherit;font-size:11px;font-weight:600;border:0;border-radius:999px;padding:3px 8px;background:rgba(20,20,19,.82);color:#fff;cursor:pointer}
.wz-tools button:hover{background:#141413}
.wz-crop{position:fixed;inset:0;z-index:10050;background:rgba(20,20,19,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.wz-crop .pn{background:#fff;border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:12px;max-width:100%;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.wz-crop h4{margin:0;font-size:15px}
.wz-crop p{margin:0;font-size:12.5px;color:#66645E}
.wz-crop canvas{display:block;max-width:100%;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/16px 16px;border-radius:8px;cursor:grab;touch-action:none}
.wz-crop canvas:active{cursor:grabbing}
.wz-crop .zr{display:flex;gap:10px;align-items:center;font-size:12.5px;color:#66645E}
.wz-crop input[type=range]{flex:1}
.wz-crop .bt{display:flex;gap:8px;justify-content:flex-end}
.wz-crop .bt button{font:inherit;font-size:13px;font-weight:500;padding:8px 16px;border-radius:999px;border:1px solid #E2E0DA;background:#fff;cursor:pointer}
.wz-crop .bt button.pri{background:#141413;color:#fff;border-color:#141413}`;document.head.appendChild(st);
W.src0=W.src0||{};
const file=document.createElement('input');file.type='file';file.accept='image/*';file.hidden=true;dlg.appendChild(file);let repK=null;
file.addEventListener('change',()=>{const f=file.files[0];file.value='';if(!f||!repK)return;readFile(f).then(u=>{W.imgs.push(u);W.slots[repK]=u;W.src0[repK]=u;const k=repK;repK=null;renderImages();crop(k)})});
$('#wzSlots').addEventListener('click',e=>{const c=e.target.closest('[data-crop]'),r=e.target.closest('[data-rep]');
 if(c){e.stopPropagation();crop(c.dataset.crop)}if(r){e.stopPropagation();repK=r.dataset.rep;file.click()}},true);
function crop(k){const src=W.src0[k]||W.slots[k];if(!src)return;W.src0[k]=src;const img=new Image();img.crossOrigin='anonymous';img.onload=()=>open(img);img.onerror=()=>alert('This image can’t be edited (blocked by the website). Use Replace to upload your own copy.');img.src=src;
 function open(img){const logo=k==='logo';const ar=logo?156/32:/^n\d$/.test(k)?327/217:k==='eg'?58/40:1;const CW=ar>=1?360:Math.round(360*ar),CH=ar>=1?Math.round(360/ar):360;
  const ov=document.createElement('div');ov.className='wz-crop';ov.innerHTML='<div class="pn" role="dialog" aria-label="Crop image"><h4>Crop image</h4><p>Drag to move · use the slider to zoom</p><canvas width="'+CW*2+'" height="'+CH*2+'" style="width:'+CW+'px;height:'+CH+'px"></canvas><div class="zr">Zoom<input type="range" min="1" max="4" step="0.01" value="1"></div><div class="bt"><button type="button" data-a="reset">Reset</button><button type="button" data-a="no">Cancel</button><button type="button" class="pri" data-a="ok">Apply</button></div></div>';
  dlg.appendChild(ov);const cv=ov.querySelector('canvas'),ctx=cv.getContext('2d'),zr=ov.querySelector('input');
  const base=(logo?Math.min:Math.max)(cv.width/img.naturalWidth,cv.height/img.naturalHeight);let z=1,x=0,y=0;
  const clamp=()=>{const w=img.naturalWidth*base*z,h=img.naturalHeight*base*z;const lx=Math.min(0,cv.width-w),hx=Math.max(0,cv.width-w),ly=Math.min(0,cv.height-h),hy=Math.max(0,cv.height-h);x=Math.min(hx,Math.max(lx,x));y=Math.min(hy,Math.max(ly,y))};
  const center=()=>{x=(cv.width-img.naturalWidth*base*z)/2;y=(cv.height-img.naturalHeight*base*z)/2};
  const draw=()=>{clamp();ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(img,x,y,img.naturalWidth*base*z,img.naturalHeight*base*z)};
  center();draw();
  zr.oninput=()=>{const cx=cv.width/2,cy=cv.height/2,nz=+zr.value;x=cx-(cx-x)*nz/z;y=cy-(cy-y)*nz/z;z=nz;draw()};
  let d=null;cv.onpointerdown=e=>{d={px:e.clientX,py:e.clientY,x,y};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!d)return;const r=cv.width/cv.clientWidth;x=d.x+(e.clientX-d.px)*r;y=d.y+(e.clientY-d.py)*r;draw()};
  cv.onpointerup=()=>d=null;
  cv.onwheel=e=>{e.preventDefault();zr.value=Math.min(4,Math.max(1,z*(e.deltaY<0?1.06:1/1.06)));zr.oninput()};
  const close=()=>ov.remove();
  ov.querySelector('[data-a="no"]').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
  ov.querySelector('[data-a="reset"]').onclick=()=>{z=1;zr.value=1;center();draw()};
  ov.querySelector('[data-a="ok"]').onclick=()=>{const L=900,ow=ar>=1?L:Math.round(L*ar),oh=ar>=1?Math.round(L/ar):L;const o=document.createElement('canvas');o.width=ow;o.height=oh;const oc=o.getContext('2d');const f=ow/cv.width;
   if(!logo){oc.fillStyle='#fff';oc.fillRect(0,0,ow,oh)}oc.drawImage(img,x*f,y*f,img.naturalWidth*base*z*f,img.naturalHeight*base*z*f);
   let u;try{u=logo?o.toDataURL('image/png'):o.toDataURL('image/jpeg',.9)}catch(e){alert('This image can’t be edited (blocked by the website). Use Replace to upload your own copy.');close();return}
   W.slots[k]=u;close();renderImages()};}}
})();
/* auto-scroll the dialog while dragging an image near its top/bottom edge */
(function(){const sl=$('#wzSlots');if(!sl)return;let sc=sl.parentElement;while(sc&&sc!==document.body){const o=getComputedStyle(sc).overflowY;if((o==='auto'||o==='scroll')&&sc.scrollHeight>sc.clientHeight+2)break;sc=sc.parentElement}
 let v=0,raf=0;const tick=()=>{if(!v){raf=0;return}const el=findSc();el&&el.scrollBy(0,v);raf=requestAnimationFrame(tick)};
 function findSc(){let e=sl.parentElement;while(e&&e!==document.body){const o=getComputedStyle(e).overflowY;if((o==='auto'||o==='scroll')&&e.scrollHeight>e.clientHeight+2)return e;e=e.parentElement}return document.scrollingElement}
 dlg.addEventListener('dragover',e=>{const el=findSc();if(!el)return;const r=el===document.scrollingElement?{top:0,bottom:innerHeight}:el.getBoundingClientRect();const E=70;
  v=e.clientY<r.top+E?-Math.ceil((r.top+E-e.clientY)/5):e.clientY>r.bottom-E?Math.ceil((e.clientY-(r.bottom-E))/5):0;if(v&&!raf)raf=requestAnimationFrame(tick)});
 const stop=()=>{v=0};dlg.addEventListener('drop',stop);dlg.addEventListener('dragend',stop);dlg.addEventListener('dragleave',e=>{if(!dlg.contains(e.relatedTarget))stop()});})();
})();

(()=>{const inp=document.getElementById('scanApi'),st=document.getElementById('scanApiSt');if(!inp)return;
 const get=()=>{try{return localStorage.getItem('tce-scan-api')||''}catch(e){return ''}};
 const msg=(k)=>{st.dataset.k=k;st.textContent=k==='ok'?'Connected':k==='bad'?'Could not connect':k==='saved'?'Saved':k==='auto'?'Connected automatically on this server':k==='off'?'Not set — the wizard uses the demo scan':'Testing…';st.className='scan-st '+(k==='auto'?'ok':k)};
 const idle=()=>msg(get()?'saved':(window.TCE_API&&window.TCE_API.auto)?'auto':'off');
 inp.value=get();idle();document.addEventListener('tce-api',()=>{if(st.dataset.k==='off')idle()});
 document.getElementById('scanApiSave').addEventListener('click',()=>{const v=inp.value.trim().replace(/\/+$/,'');try{v?localStorage.setItem('tce-scan-api',v):localStorage.removeItem('tce-scan-api')}catch(e){}idle()});
 document.getElementById('scanApiTest').addEventListener('click',()=>{const v=inp.value.trim().replace(/\/+$/,'')||(window.TCE_API&&window.TCE_API.auto)||'';if(!v)return msg('off');msg('wait');fetch(v+'/health').then(r=>r.json()).then(j=>msg(j&&j.ok?'ok':'bad')).catch(()=>msg('bad'))});

})();
