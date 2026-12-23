let shared = {};
async function loadShared(){
  const {data} = await db.from('shared').select(); if (!data) return;
  shared = Object.fromEntries(data.map(r=>[r.k,r.v]));
}
async function setShared(k,v){
  const {error} = await db.from('shared').upsert({k,v}); if (error) return alert(error.message);
  shared[k] = v; room.send({type:'broadcast',event:'shared',payload:{}});
}
setInterval(() => me && loadShared(), 15000);
setTimeout(loadShared, 2000);
let rang = 0;
setInterval(() => {
  const c = shared.count; if (!c?.at){ $('cd').hidden = true; return; }
  const s = Math.round((c.at-Date.now())/1000);
  $('cd').hidden = s < -600;
  $('cd').textContent = s>0 ? '⏰ '+c.title+' تا '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0') : '🔥 وقت «'+c.title+'» رسید!';
  $('cd').textContent += '   ✕ خاموش';
  if (s<=0 && s>-20 && rang!==c.at){ rang = c.at; notify({user_id:c.by,body:'⏰ '+c.title,room:0}); }
},1000);
$('cd').onclick = () => { if (confirm('تایمر برای همه خاموش شود؟')) { setShared('count',{}); $('cd').hidden = true; } };
$('newcd').onclick = () => {
  const title = prompt('عنوان؟ (مثلاً بازی)'); if (!title) return;
  const min = Number(prompt('چند دقیقه دیگه؟ (عدد انگلیسی)'));
  if (min>0) setShared('count',{title,at:Date.now()+min*60000,by:me});
};

const accent = c => document.documentElement.style.setProperty('--hi',c);
try { const c = localStorage.theme; if (c) accent(c); } catch {}
$('theme').oninput = e => { accent(e.target.value); try { localStorage.theme = e.target.value; } catch {} };

const box = () => { const g = $('game'); g.textContent = ''; clearInterval(box.t); clearTimeout(box.t); document.onkeyup = null; return g; };
async function best(game,score,low){
  await loadShared();
  const all = {...shared['hs_'+game]};
  if (all[me]==null || (low ? score<all[me] : score>all[me])){ all[me] = score; await setShared('hs_'+game,all);
    const label = {react:'⚡ واکنش (میلی‌ثانیه)',click:'🖱 سرعت کلیک',memory:'🧠 حافظه (تعداد حرکت)',math:'➗ ریاضی',snake:'🐍 مار'}[game] || game;
    const {error} = await db.from('messages').insert({name:nameOf(me),body:'🏆 رکورد تازه\nبازی: '+label+'\nبازیکن: '+nameOf(me)+'\nامتیاز: '+score});
    if (!error) fetchNew();
  }
  const list = Object.entries(all).sort((a,b)=>low?a[1]-b[1]:b[1]-a[1]).map(([id,v])=>nameOf(id)+': '+v).join(' | ');
  $('game').append(el('p','امتیاز تو: '+score+'  🏆 '+list));
}
const games = {
  '⚡ واکنش'(g){
    let start = 0;
    const b = el('button','صبر کن تا سبز شود...',() => {
      if (!start){ clearTimeout(box.t); b.textContent = 'زود زدی! دوباره بازی را بزن'; b.onclick = null; return; }
      b.onclick = null; best('react',Math.round(performance.now()-start),true);
    });
    b.style.cssText = 'width:100%;height:160px'; g.append(b);
    box.t = setTimeout(()=>{ start = performance.now(); b.style.background = '#3ee08f'; b.textContent = 'بزن!'; },1500+Math.random()*3000);
  },
  '🖱 سرعت کلیک'(g){
    let n = 0, on = false;
    const b = el('button','۵ ثانیه تند کلیک کن',() => {
      b.textContent = ++n;
      if (!on){ on = true; box.t = setTimeout(()=>{ b.disabled = true; best('click',n); },5000); }
    });
    b.style.cssText = 'width:100%;height:160px'; g.append(b);
  },
  '🧠 حافظه'(g){
    const cards = [...'🍎🍌🍇🍉🍒🥝'.match(/./gu)].flatMap(x=>[x,x]).sort(()=>Math.random()-.5);
    let open = [], moves = 0, done = 0;
    const grid = el('div'); grid.className = 'grid'; g.append(grid);
    cards.forEach(c => {
      const b = el('button','?',() => {
        if (open.length===2 || b.textContent!=='?') return;
        b.textContent = c; open.push(b);
        if (open.length<2) return;
        moves++;
        if (open[0].textContent===c){ open = []; if (++done===6) best('memory',moves,true); }
        else setTimeout(()=>{ open.forEach(x=>x.textContent='?'); open = []; },700);
      });
      grid.append(b);
    });
  },
  '➗ ریاضی'(g){
    let score = 0, ans, left = 30;
    const q = el('h2'), i = el('input'), t = el('small');
    const next = () => { const a = 2+Math.random()*11|0, b = 2+Math.random()*11|0; ans = a*b; q.textContent = a+' × '+b; q.dir = 'ltr'; i.value = ''; };
    i.inputMode = 'numeric'; i.oninput = () => { if (+i.value===ans){ score++; next(); } };
    g.append(q,i,t); next(); i.focus();
    box.t = setInterval(()=>{ t.textContent = ' '+(--left)+' ثانیه'; if (!left){ clearInterval(box.t); i.disabled = true; best('math',score); } },1000);
  },
  '🐍 مار'(g){
    const c = el('canvas'); c.width = c.height = 300; g.append(c, el('p','با دکمه‌های جهت'));
    const x = c.getContext('2d'); let body = [[7,7]], d = [1,0], nd = d, food = [11,7];
    document.onkeydown = e => {
      const k = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
      if (k && c.isConnected && $('gdlg').open){ e.preventDefault(); if (k[0]!==-d[0] || k[1]!==-d[1]) nd = k; }
    };
    box.t = setInterval(()=>{
      d = nd; const h = [body[0][0]+d[0], body[0][1]+d[1]];
      if (h[0]<0||h[1]<0||h[0]>14||h[1]>14||body.some(p=>p+''===h+'')){ clearInterval(box.t); return best('snake',body.length-1); }
      body.unshift(h);
      if (h+''===food+'') do food = [Math.random()*15|0,Math.random()*15|0]; while (body.some(p=>p+''===food+''));
      else body.pop();
      x.fillStyle = '#0c0d12'; x.fillRect(0,0,300,300);
      x.fillStyle = '#3ee08f'; body.forEach(p=>x.fillRect(p[0]*20,p[1]*20,18,18));
      x.fillStyle = '#f4a'; x.fillRect(food[0]*20,food[1]*20,18,18);
    },140);
  },
  '❌ دوز'(g){
    const cells = [], msg = el('p'), grid = el('div'); grid.className = 'grid three';
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const won = s => lines.some(l=>l.every(i=>cells[i].textContent===s));
    let over = false;
    for (let i=0;i<9;i++){
      const b = el('button','',() => {
        if (over || b.textContent) return;
        b.textContent = 'X';
        if (won('X')){ over = true; return msg.textContent = 'بردی!'; }
        const free = cells.filter(c=>!c.textContent);
        if (!free.length){ over = true; return msg.textContent = 'مساوی'; }
        const find = s => free.find(c=>{ c.textContent = s; const w = won(s); c.textContent = ''; return w; });
        (find('O') || find('X') || free[Math.random()*free.length|0]).textContent = 'O';
        if (won('O')){ over = true; msg.textContent = 'کامپیوتر برد'; }
      });
      cells.push(b); grid.append(b);
    }
    g.append(grid,msg);
  },
};
function scores(){
  const g = box(), all = shared.score || {};
  Object.keys(prof).forEach(id => {
    const [w,l] = all[id] || [0,0], row = el('p',nameOf(id)+' — برد '+w+' / باخت '+l+' ');
    const add = async (a,b) => { await loadShared(); const s = {...shared.score}, [x,y] = s[id]||[0,0]; s[id] = [x+a,y+b]; await setShared('score',s); scores(); };
    row.append(el('button','+برد',()=>add(1,0)), el('button','+باخت',()=>add(0,1))); g.append(row);
  });
}
Object.entries(games).forEach(([n,f]) => $('menu').append(el('button',n,()=>f(box()))));
$('menu').append(el('button','📋 جدول برد و باخت',scores));
$('gbtn').onclick = () => { box(); $('gdlg').showModal(); };
$('gclose').onclick = () => { box(); $('gdlg').close(); };
$('gdlg').oncancel = () => box();
