(() => {
// نام، پس‌زمینه، پنل، کارت، متن، رنگ اصلی
const themes = `نیمه‌شب #0c0d12 #13151d #1b1e29 #e6e8ef #8b7cff
دیسکورد #313338 #2b2d31 #3a3c43 #f2f3f5 #949cf7
اقیانوس #06141f #0a2231 #103247 #e3f6ff #35c6f4
جنگل #0b1710 #122419 #1b3324 #e8f6ec #5fd98a
خون‌آشام #120608 #1f0a0f #32111a #ffe9ec #ff5c70
غروب #1d0f1f #2d1730 #41223f #fff0e8 #ff9e64
ماتریکس #000000 #041104 #0a1f0a #b6ffb6 #39ff14
سایبرپانک #0d0221 #190b3a #2a1458 #fdf6ff #ff2bd6
طلایی #12100a #1f1b10 #302a18 #fff6d9 #ffcc33
یخی #0e141b #172230 #223347 #f0f8ff #a5e8ff
شکلاتی #1a120d #261b14 #38281d #f8ece0 #e0a46e
ارغوانی #140c1f #211333 #321d4d #f3eaff #c38bff
آب‌نبات #2a1030 #3b1844 #52225e #fff0fb #ff8fd8
خاکستری #111111 #1b1b1b #292929 #eeeeee #cccccc
نعنایی #08201d #0e302b #16453e #e6fffa #4fffd0
فضا #05060f #0d1026 #171c40 #e8eaff #6ea8ff
روز #f4f6fb #ffffff #e6e9f2 #171a24 #8f7dff
کاغذ #f5efe0 #fffaf0 #ebe2cc #3a3226 #e0a84e
صورتی روشن #fff0f5 #ffffff #ffe0ec #3d1f2c #ff85ad
آسمان #eaf6ff #ffffff #d8edff #10283d #5ab8ff`.split('\n').map(l=>{ const p = l.split(' '), c = p.splice(-5); return [p.join(' '),...c]; });

for (let i=0;i<80;i++){
  const h = (i*137)%360, light = i%4===3, f = (s,l) => { const k = n => (n+h/30)%12, a = s*Math.min(l,1-l); return '#'+[0,8,4].map(n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1)))).toString(16).padStart(2,'0')).join(''); };
  themes.push(['تم '+(i+21), f(.4,light?.95:.06), f(.4,light?.99:.11), f(.4,light?.89:.17), f(.3,light?.14:.94), f(.85,.65)]);
}
const M = '#log>div';
const groups = {
  'شکل پیام': [['حبابی',`${M}{border-radius:22px 22px 6px 22px}`],['مربعی',`${M}{border-radius:0}`],['شیشه‌ای',`${M}{background:#8882;border:1px solid #8885}`],['خط‌دار',`${M}{border-inline-start:4px solid var(--hi)}`],['ساده',`${M}{background:none;padding:2px}`],['کارت سایه‌دار',`${M}{box-shadow:0 6px 16px #0007}`]],
  'جای پیام': [['وسط',`${M}{margin-inline:auto}`],['تمام‌عرض',`${M}{width:auto;max-width:100%}`],['فشرده',`${M}{margin-bottom:3px;padding:2px 10px;line-height:1.4}`]],
  'اندازه‌ی متن': [['ریز','body{font-size:13px}'],['درشت','body{font-size:18px}'],['خیلی درشت','body{font-size:21px}']],
  'فونت': [['لاله‌زار','body{font-family:Lalezar}'],['نستعلیق',"body{font-family:'Noto Nastaliq Urdu';line-height:2.3}"],['دست‌نویس',"body{font-family:Pacifico,Vazirmatn}"],['تاهوما','body{font-family:Tahoma}']],
  'اسم‌ها': [['رنگین‌کمان','#log b,.who{background:linear-gradient(90deg,#f55,#fd4,#3d8,#59f,#d6f);-webkit-background-clip:text;background-clip:text;color:transparent!important}'],['نئون','#log b,.who{text-shadow:0 0 8px currentColor}'],['بزرگ','#log b,.who{font-size:23px}']],
  'عکس پروفایل': [['مربع گرد','.av img,.av em,.av::before,.av::after{border-radius:10px!important}'],['بزرگ','.av{width:48px;height:48px}'],['بدون قاب','.av::before,.av::after{display:none}']],
  'چیدمان': [['منو سمت چپ','#app{direction:ltr}#app>*{direction:rtl}'],['منوی باریک','#app{grid-template-columns:210px 1fr}'],['منوی پهن','#app{grid-template-columns:340px 1fr}'],['دکمه‌های گرد','button,input,select{border-radius:30px}']],
  'افکت': [['پیام متحرک',`${M}{animation:in .35s}@keyframes in{from{opacity:0;transform:translateY(12px)}}`],['دکمه‌ی جهنده','button{transition:transform .15s}button:hover{transform:scale(1.07)}'],['نقطه‌ای','#log{background-image:radial-gradient(#8883 1px,transparent 1px);background-size:18px 18px}'],['شطرنجی','#log{background-image:linear-gradient(#8881 1px,transparent 1px),linear-gradient(90deg,#8881 1px,transparent 1px);background-size:28px 28px}']],
};

let st = {t:0,o:{}};
try { st = JSON.parse(localStorage.look) || st; } catch {}
const style = el('style'); document.head.append(style);
document.head.append(Object.assign(el('link'),{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu&display=swap'}));
function apply(){
  const [,bg,panel,card,text,hi] = themes[st.t] || themes[0], r = document.documentElement.style;
  Object.entries({'--bg':bg,'--panel':panel,'--card':card,'--text':text,'--hi':hi,'--muted':text+'99'}).forEach(([k,v])=>r.setProperty(k,v));
  r.colorScheme = parseInt(bg.slice(1,3),16) > 128 ? 'light' : 'dark';
  style.textContent = Object.entries(groups).map(([g,list]) => list.find(x=>x[0]===st.o[g])?.[1] || '').join('');
}
const save = () => { try { localStorage.look = JSON.stringify(st); } catch {} };
apply();
try { if (localStorage.theme) accent(localStorage.theme); } catch {}

const d = el('dialog'), body = el('div'); d.style.width = '440px';
d.append(body,el('button','بستن',()=>d.close())); document.body.append(d);
function draw(){
  body.textContent = ''; body.append(el('h3','۱۰۰ تم'));
  themes.forEach(([n,bg,,,text,hi],i) => {
    const b = el('button',(i===st.t?'✓ ':'')+n,() => { st.t = i; document.body.style.background = ''; try { localStorage.removeItem('theme'); localStorage.removeItem('bg'); } catch {} save(); apply(); draw(); });
    b.style.cssText = `background:${bg};color:${text};border:2px solid ${hi};margin:3px`; body.append(b);
  });
  Object.entries(groups).forEach(([g,list]) => {
    body.append(el('h3',g));
    list.forEach(([n]) => {
      const b = el('button',n,() => { st.o[g] = st.o[g]===n ? null : n; save(); apply(); draw(); });
      b.style.margin = '3px'; if (st.o[g]===n) b.className = 'on'; body.append(b);
    });
  });
  body.append(el('hr'),el('button','↺ برگشت به حالت اول',() => { st = {t:0,o:{}}; save(); apply(); draw(); }));
}
$('gbtn').before(el('button','🎨 ظاهر سایت من',() => { draw(); d.showModal(); }));
})();
