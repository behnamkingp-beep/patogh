(() => {
const R = n => Math.random()*n|0, pick = a => a[R(a.length)], mix = a => [...a].sort(()=>Math.random()-.5);
const btn = (t,f) => el('button',t,f);
const row = (cls='grid') => { const d = el('div'); d.className = cls; return d; };
function rounds(g,key,gen){
  let n = 0, score = 0;
  const q = el('h2'), a = row(), info = el('small'); q.dir = 'auto'; g.append(q,a,info);
  (function next(){
    if (!a.isConnected) return;
    if (n===10){ a.textContent = ''; return best(key,score); }
    const [text,opts,ans,color] = gen(); n++;
    q.textContent = text; q.style.color = color || ''; a.textContent = ''; info.textContent = n+'/10  امتیاز '+score;
    opts.forEach(o => a.append(btn(o,() => { if (o===ans) score++; next(); })));
  })();
}
const num = (text,ans) => [text, mix([ans,ans+1,ans-1,ans+R(8)+2].map(String)), String(ans)];
const quiz = make => (g,key) => rounds(g,key,make);
const colors = {'قرمز':'#f55','آبی':'#59f','سبز':'#3d8','زرد':'#fd4'};
const list = {
  '➕ جمع': quiz(()=>{ const a=R(90)+9,b=R(90)+9; return num(a+' + '+b,a+b); }),
  '➖ تفریق': quiz(()=>{ const a=R(90)+50,b=R(49)+1; return num(a+' − '+b,a-b); }),
  '➗ تقسیم': quiz(()=>{ const a=R(11)+2,b=R(11)+2; return num(a*b+' ÷ '+a,b); }),
  '🔢 زوج یا فرد': quiz(()=>{ const x=R(999); return [String(x),['زوج','فرد'],x%2?'فرد':'زوج']; }),
  '📏 بزرگ‌تر': quiz(()=>{ const a=R(900),b=a+R(30)+1; return ['کدام بزرگ‌تر است؟',mix([String(a),String(b)]),String(b)]; }),
  '🎨 رنگ کلمه': quiz(()=>{ const n=Object.keys(colors), w=pick(n), c=pick(n); return [w,n,c,colors[c]]; }),
  '👀 ایموجی متفاوت': quiz(()=>{ const [a,b]=pick([['😀','😃'],['🐶','🐺'],['🌕','🌝'],['🍊','🍑']]); return ['متفاوت را بزن',mix([...Array(11).fill(a),b]),b]; }),
  '🧮 بشمار': quiz(()=>{ const n=R(9)+4; return num('🍕'.repeat(n),n); }),
  '🔁 دنباله': quiz(()=>{ const s=R(9)+1,d=R(9)+2; return num([0,1,2,3].map(i=>s+i*d).join(' , ')+' , ?',s+4*d); }),
  '🌍 پایتخت': quiz(()=>{ const c=[['ژاپن','توکیو'],['فرانسه','پاریس'],['کانادا','اتاوا'],['استرالیا','کانبرا'],['ترکیه','آنکارا'],['برزیل','برازیلیا'],['مصر','قاهره'],['اسپانیا','مادرید'],['نروژ','اسلو']]; const [k,v]=pick(c); return ['پایتخت '+k,mix([v,...mix(c.map(x=>x[1]).filter(x=>x!==v)).slice(0,3)]),v]; }),
  '⬅️ برعکس فلش': quiz(()=>{ const d=['⬆️','⬇️','⬅️','➡️'], i=R(4); return ['برعکسِ '+d[i],d,d[i^1]]; }),
  '🔤 کلمه‌ی درهم': quiz(()=>{ const w=['game','chat','voice','mouse','screen','friend','team','winner','keyboard'], x=pick(w); return [mix([...x]).join(' '),mix([x,...mix(w.filter(y=>y!==x)).slice(0,3)]),x]; }),
  '✅ درست یا غلط': quiz(()=>{ const a=R(9)+2,b=R(9)+2,ok=R(2); return [a+' × '+b+' = '+(a*b+(ok?0:a)),['درست','غلط'],ok?'درست':'غلط']; }),
  '🎯 حدس عدد'(g,key){
    const x = R(100)+1; let n = 0;
    const i = el('input'), m = el('p','عدد بین ۱ تا ۱۰۰ (انگلیسی)');
    g.append(m,i,btn('حدس',()=>{ const v = +i.value; if (!v) return; n++; i.value = '';
      if (v===x){ i.disabled = true; m.textContent = 'درست!'; best(key,n,true); } else m.textContent = v<x ? '⬆️ بزرگ‌تر' : '⬇️ کوچک‌تر'; }));
  },
  '✊ سنگ کاغذ قیچی'(g,key){
    let s = 0; const m = el('p'), h = ['✊','✋','✌️'], a = row('grid three'); g.append(a,m);
    h.forEach((x,i) => a.append(btn(x,() => {
      const c = R(3), r = (i-c+3)%3; if (r===1) s++;
      m.textContent = 'کامپیوتر: '+h[c]+'  پشت هم بردی: '+s;
      if (r===2){ if (s) best(key,s); s = 0; m.textContent += ' — باختی، از اول'; }
    })));
  },
  '🪙 شیر یا خط'(g,key){
    let s = 0; const m = el('p'), a = row(); g.append(a,m);
    ['شیر','خط'].forEach(x => a.append(btn(x,() => {
      if (R(2)){ s++; m.textContent = 'درست! '+s; } else { if (s) best(key,s); m.textContent = 'غلط، از اول'; s = 0; }
    })));
  },
  '🚦 سایمون'(g,key){
    const seq = [], a = row(); let at = 0, lock = true;
    const pads = ['🔴','🔵','🟢','🟡'].map((c,i) => btn(c,() => {
      if (lock) return; flash(i);
      if (i!==seq[at]){ lock = true; return best(key,seq.length-1); }
      if (++at===seq.length){ lock = true; setTimeout(step,700); }
    }));
    function flash(i){ pads[i].style.background = '#fff'; setTimeout(()=>pads[i].style.background = '',300); }
    function step(){ if (!a.isConnected) return; seq.push(R(4)); at = 0; seq.forEach((v,k)=>setTimeout(()=>a.isConnected && flash(v),k*500)); setTimeout(()=>lock=false,seq.length*500); }
    a.append(...pads); g.append(a); setTimeout(step,500);
  },
  '🔐 رمز عدد'(g,key){
    let len = 3; const m = el('h2'), i = el('input'); let code = '';
    const show = () => { code = Array.from({length:len},()=>R(10)).join(''); m.textContent = code; i.value = ''; i.disabled = true;
      setTimeout(()=>{ m.textContent = '؟'; i.disabled = false; i.focus(); },600+len*300); };
    g.append(m,i,btn('تأیید',()=>{ if (i.disabled) return; if (i.value===code){ len++; show(); } else { i.disabled = true; m.textContent = code; best(key,len-1); } })); show();
  },
  '🔨 موش‌کور'(g,key){
    let s = 0, t = 0; const a = row(), cells = Array.from({length:16},()=>btn('',function(){ if (this.textContent){ s++; this.textContent = ''; } }));
    a.append(...cells); g.append(a);
    box.t = setInterval(()=>{ cells.forEach(c=>c.textContent=''); if (++t>30){ clearInterval(box.t); return best(key,s); } pick(cells).textContent = '🐹'; },700);
  },
  '⏱ ۱ تا ۱۶'(g,key){
    let next = 1, start = 0; const a = row(); g.append(a);
    mix(Array.from({length:16},(_,i)=>i+1)).forEach(n => a.append(btn(String(n),function(){
      if (n!==next) return; start ||= Date.now(); this.disabled = true; this.style.opacity = .2;
      if (next++===16) best(key,Math.round((Date.now()-start)/100)/10,true);
    })));
  },
};
Object.entries(list).forEach(([n,f]) => $('menu').append(btn(n,()=>f(box(),n))));
})();
