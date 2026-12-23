(() => {
const R = n => Math.random()*n|0, pick = a => a[R(a.length)];
document.head.append(el('style',`#fxl{position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden}#fxl i{position:absolute;font-style:normal;font-size:28px}
.shake{animation:sh .1s 12}@keyframes sh{50%{transform:translateX(14px)}}#xd{width:420px}#xd .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.focus aside{display:none}.focus#app{grid-template-columns:1fr}#log img:not(.av img){cursor:zoom-in}`));
const layer = el('div'); layer.id = 'fxl';
const d = el('dialog'); d.id = 'xd';
const menu = el('div'), out = el('div'); menu.className = 'g';
d.append(menu,out,el('button','بستن',()=>d.close())); document.body.append(d,layer);
const open = () => { out.textContent = ''; if (!d.open) d.showModal(); };
$('gbtn').before(el('button','✨ امکانات ویژه',open));
const add = (t,f) => menu.append(el('button',t,()=>{ out.textContent = ''; f(); }));

function fall(chars,up){
  for (let i=0;i<40;i++){
    const e = el('i',pick(chars)); e.style.left = R(100)+'%'; e.style.top = up?'100%':'-8%'; layer.append(e);
    e.animate([{transform:'none'},{transform:`translate(${R(200)-100}px,${up?-110:115}vh) rotate(${R(720)}deg)`}],{duration:2000+R(2000),delay:R(800),fill:'forwards'}).onfinish = () => e.remove();
  }
}
let last = 0;
const boardCv = el('canvas'); boardCv.width = 360; boardCv.height = 260; boardCv.style.cssText = 'background:#fff;border-radius:8px;touch-action:none';
const bx = boardCv.getContext('2d');
function line([a,b,c,e,col]){ bx.strokeStyle = col; bx.lineWidth = col==='#ffffff'?18:3; bx.lineCap = 'round'; bx.beginPath(); bx.moveTo(a,b); bx.lineTo(c,e); bx.stroke(); }
window.onFx = x => {
  if (x.k==='fall') fall(x.c,x.up);
  if (x.k==='nudge' && x.to===me){ $('app').classList.add('shake'); setTimeout(()=>$('app').classList.remove('shake'),1300); tones([200,160,200,160]); notify({user_id:x.from,body:'👋 تکونت داد!',room:0}); }
  if (x.k==='line') line(x.l);
  if (x.k==='clear') bx.clearRect(0,0,360,260);
};
const fx = x => { room.send({type:'broadcast',event:'fx',payload:x}); window.onFx(x); };
const effect = (c,up) => { if (Date.now()-last<3000) return; last = Date.now(); d.close(); fx({k:'fall',c,up}); };

// 1-4
add('🎉 جشن برای همه',()=>effect(['🎉','🎊','✨','🟡','🔵']));
add('🌧 باران ایموجی',()=>effect([...'😂🔥💀👑🍕'.match(/./gu)]));
add('🎈 بادکنک',()=>effect(['🎈'],true));
add('👋 تکان دادن دوست',()=>Object.keys(prof).filter(id=>id!==me).forEach(id=>out.append(el('button',nameOf(id),()=>{ if (Date.now()-last<3000) return; last = Date.now(); fx({k:'nudge',to:id,from:me}); }))));
// 5
add('🎨 تخته‌ی نقاشی زنده',()=>{
  let p = null, col = '#000000';
  const xy = e => { const r = boardCv.getBoundingClientRect(); return [Math.round((e.clientX-r.left)*360/r.width),Math.round((e.clientY-r.top)*260/r.height)]; };
  boardCv.onpointerdown = e => p = xy(e); boardCv.onpointerup = boardCv.onpointerleave = () => p = null;
  let t = 0;
  boardCv.onpointermove = e => { if (!p || Date.now()-t<40) return; t = Date.now(); const q = xy(e); fx({k:'line',l:[...p,...q,col]}); p = q; };
  out.append(boardCv);
  [['⚫','#000000'],['🔴','#ee2222'],['🔵','#2266ee'],['🟢','#22aa55'],['🧽','#ffffff']].forEach(([n,c])=>out.append(el('button',n,()=>col=c)));
  out.append(el('button','پاک کردن همه',()=>fx({k:'clear'})));
});
// 6
add('🏆 جدول همه‌ی رکوردها',async()=>{
  await loadShared(); const low = ['react','memory','🎯 حدس عدد','⏱ ۱ تا ۱۶'];
  Object.entries(shared).filter(([k])=>k.startsWith('hs_')).forEach(([k,v])=>{
    const n = k.slice(3), top = Object.entries(v).sort((a,b)=>low.includes(n)?a[1]-b[1]:b[1]-a[1])[0];
    if (top) out.append(el('p',({react:'⚡ واکنش',click:'🖱 کلیک',memory:'🧠 حافظه',math:'➗ ریاضی',snake:'🐍 مار'}[n]||n)+' — 👑 '+nameOf(top[0])+': '+top[1]));
  });
  if (!out.children.length) out.append(el('p','هنوز رکوردی نیست.'));
});
// 7
add('📅 امشب کی هست؟',async function show(){
  await loadShared(); out.textContent = '';
  const day = new Date().toDateString(), v = shared.rsvp?.day===day ? shared.rsvp.v : {};
  Object.entries(v).forEach(([id,a])=>out.append(el('p',nameOf(id)+': '+a)));
  ['✅ هستم','❌ نیستم','🤔 شاید'].forEach(a=>out.append(el('button',a,async()=>{ await setShared('rsvp',{day,v:{...v,[me]:a}}); show(); })));
});
// 8
add('📒 دفترچه‌ی سرور',async()=>{
  await loadShared(); const t = el('textarea'); t.rows = 7; t.style.width = '100%'; t.dir = 'auto'; t.value = shared.notes || '';
  out.append(t,el('button','ذخیره',()=>setShared('notes',t.value)));
});
// 9
add('🔍 جستجوی پیام',()=>{
  const i = el('input'), r = el('div'); i.placeholder = 'بنویس...';
  i.oninput = () => { r.textContent = ''; if (i.value) [...seen.values()].filter(m=>m.isConnected && m.room===cur && m.t.textContent.includes(i.value)).forEach(m=>r.append(el('button',m.t.textContent.slice(0,50),()=>{ d.close(); m.scrollIntoView({block:'center'}); }))); };
  out.append(i,r);
});
// 10-14
const say = body => { d.close(); post({body}); };
add('🎲 تاس',()=>say('🎲 تاس انداختم: '+(R(6)+1)));
add('🔮 گوی پیشگو',()=>{ const q = prompt('سؤال بله/نه‌ات؟'); if (q) say('🔮 '+q+'\n'+pick(['قطعاً!','نه بابا','شاید...','بعداً بپرس','صد درصد','بعید می‌دونم'])); });
add('🎡 چی بازی کنیم؟',()=>{ const s = prompt('اسم بازی‌ها با ویرگول'); const a = s?.split(/[,،]/).filter(x=>x.trim()); if (a?.length) say('🎡 قرعه افتاد به: '+pick(a).trim()); });
add('👑 کی کاپیتانه؟',()=>say('👑 کاپیتان امشب: '+nameOf(pick(Object.keys(room.presenceState())))));
add('🥠 فال امروز',()=>say('🥠 '+pick(['امروز همه‌ی تیرهات می‌خوره','مراقب لگ باش','یه برد بزرگ تو راهه','امروز هم‌تیمی‌هات نجاتت می‌دن','قبل بازی یه چای بخور'])));
// 15-18
const save = (k,v) => { try { localStorage[k] = v; } catch {} };
const load = k => { try { return localStorage[k]; } catch {} };
const bgs = ['','linear-gradient(135deg,#0c0d12,#2a1550)','linear-gradient(135deg,#06141f,#0b4a52)','linear-gradient(135deg,#1a0b0b,#4a1c28)','radial-gradient(circle at top,#1d2b64,#05060a)'];
let bg = +load('bg') || 0; document.body.style.background = bgs[bg];
add('🌌 عوض کردن پس‌زمینه',()=>{ bg = (bg+1)%bgs.length; document.body.style.background = bgs[bg]; save('bg',bg); });
let snow;
add('❄️ برف روشن/خاموش',()=>{ if (snow){ clearInterval(snow); snow = null; } else snow = setInterval(()=>{ const e = el('i','❄'); e.style.cssText = `left:${R(100)}%;top:-5%;font-size:${10+R(14)}px`; layer.append(e); e.animate([{transform:'none'},{transform:`translate(${R(120)-60}px,110vh)`}],6000).onfinish = ()=>e.remove(); },250); });
add('🎯 حالت تمرکز',()=>{ $('app').classList.toggle('focus'); d.close(); });
add('😀 ایموجی',()=>'😀😂🤣😎😍🤔😴😡😭👍👎🔥💀🎮🏆❤️'.match(/\p{Emoji_Presentation}|❤️/gu).forEach(x=>out.append(el('button',x,()=>{ $('text').value += x; }))));
// 19: کلیک روی عکس
$('log').addEventListener('click',e=>{ if (e.target.tagName!=='IMG' || e.target.closest('.av')) return; open(); const i = el('img'); i.src = e.target.src; i.style.width = '100%'; out.append(i); });
// 20: کلیدهای میانبر و دکمه‌ی فوکوس
document.addEventListener('keydown',e=>{
  if (!e.ctrlKey) return;
  if (e.code==='KeyM' && mic){ e.preventDefault(); $('mute').click(); }
  if (e.code==='KeyK'){ e.preventDefault(); open(); }
});
const back = el('button','↩',()=>$('app').classList.remove('focus')); back.title = 'خروج از تمرکز';
$('send').after(back);
})();
