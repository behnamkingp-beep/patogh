(() => {
document.head.append(el('style',`#tray{display:flex;flex-wrap:wrap;gap:4px;padding:6px 14px;max-height:190px;overflow:auto}#tray button{padding:4px 10px}
.tools{display:flex;gap:6px;padding:0 14px}.tools button{font-size:13px;padding:3px 10px}#log span.big{font-size:52px;line-height:1.3}
details{background:var(--card);border-radius:10px;padding:4px 10px}details button{background:var(--panel);margin:2px;padding:2px 8px;font-size:13px}`));
const chars = s => [...new Intl.Segmenter().segment(s.replace(/\s/g,''))].map(x=>x.segment);
const E = {
  '😀 شکلک': chars('😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😗😚😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬🤥😌😔😪🤤😴😷🤒🤕🤢🤮🥵🥶🥴😵🤯🤠🥳😎🤓🧐😕😟🙁😮😯😲😳🥺😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀💩🤡👻👽🤖😺👋🤚✋🖖👌🤏🤞🤟🤘🤙👈👉👆👇👍👎✊👊👏🙌👐🤲🤝🙏💪🧠👀❤🧡💛💚💙💜🖤🤍💔💯💢💥💫💦🔥✨⭐🌟⚡🎮🕹🎯🎲🏆🥇🥈🥉⚽🏀🚗🚀✈🍕🍔🍟🌭🍿🥤☕🍵🍉🍓🍒🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🦄🐝🦋🐢🐍🐙'),
  '🧸 استیکر': '😂😂😂 🔥🔥🔥 💀💀 👑 🏆🎉 🤝 🫡 🐐 🤡 😎✌️ 🥶🥶 🤯 😭😭 🫵😂 👀👀 🍿 ☕😌 🚀🌕 💩 🐔 🐢💨 🎯 💣💥 🧠⚡ 🫠 🥱💤 😤💪 🙏🙏 ❤️‍🔥 👻 🤖 🦆 🐸☕ 🦁👑 🐒 🎮🔥 🕹️😎 ⚔️🛡️ 🔫😎 🏃💨 🪦 🎂🎉 🌚 🌝 🤌 🤷 🤦 💅 🫶 🧂 🗿 🐌 🦖 🍕😍 🌮 🧃 📢 ⏰😱 🛌 💸'.split(' '),
  '💬 جمله': 'salam bacheha|bia game|man omadam|alan miam|5 min dige|afk|brb|gg|gg wp|damet garm|eyval|che khafan|nice shot|wow|lag daram|ping balast|net ghat shod|voice bia|screen share kon|kojaei|bedo bedo|komak|cover bede|hamle|aghab neshini|sabr kon|amade am|amade nistam|berim|ye dast dige|akharin dast|man raftam|shab bekheir|sobh bekheir|cheghad noobi|shansi bood|taghsire lag bood|bordim|bakhtim|mvp man boodam|to mvp boodi|ghahr nakon|shoukhi kardam|bikhial|hatman|na baba|shayad|bashe'.split('|'),
  '🎲 سؤال': 'بهترین بازی عمرت؟|بدترین باختت؟|اگر یک میلیارد داشتی؟|غذای محبوبت؟|خنده‌دارترین خاطره‌ات؟|کدام‌مان بیشتر غر می‌زند؟|کی بیشتر دیر می‌آید؟|کی بهترین هم‌تیمی است؟|یک ابرقدرت انتخاب کن|سفر رؤیایی‌ات؟|آهنگی که گیر کرده تو سرت؟|عجیب‌ترین ترست؟|فیلم محبوبت؟|بچگی می‌خواستی چه‌کاره شوی؟|صبح‌خیزی یا شب‌بیدار؟|پیتزا یا همبرگر؟|تابستان یا زمستان؟|سگ یا گربه؟|آخرین چیزی که خریدی؟|اگر نامرئی می‌شدی؟|بهترین هدیه‌ای که گرفتی؟|یک استعداد مخفی‌ات را بگو|کدام شخصیت بازی هستی؟|امسال چه چیزی یاد گرفتی؟|جرئت: با صدای ربات حرف بزن|جرئت: یک جوک بگو|جرئت: ۱۰ ثانیه آواز بخوان|جرئت: اسمت را یک ساعت عوض کن|جرئت: از هر کس تعریف کن|جرئت: صدای یک حیوان دربیاور|جرئت: فقط با ایموجی جواب بده|جرئت: یک دست بدون غر زدن بازی کن'.split('|'),
};
const tray = el('div'), bar = el('div'); tray.id = 'tray'; tray.hidden = true; bar.className = 'tools';
document.querySelector('footer').before(tray,bar);
let cur_ = '';
Object.entries(E).forEach(([name,list]) => bar.append(el('button',name,() => {
  tray.textContent = ''; tray.hidden = cur_===name; cur_ = tray.hidden ? '' : name;
  if (tray.hidden) return;
  list.forEach(x => tray.append(el('button',x,() => {
    if (name.startsWith('😀')) return void ($('text').value += x);
    tray.hidden = true; cur_ = ''; post({body:name.startsWith('🎲') ? '🎲 '+x : x});
  })));
})));
const big = () => seen.forEach(d => d.t.classList.toggle('big',/^[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f]{1,12}$/u.test(d.t.textContent)));
new MutationObserver(big).observe($('log'),{childList:true});

// ۴۰ صدای تازه برای ویس
const names = 'دینگ دونگ زنگ پیروزی شکست سکه پرش لیزر آلارم سوت طبل هشدار جادو قدرت سقوط صعود تلفن ربات فضایی قطره پاپ کلیک بوم ویز جیک قورباغه آژیر ناقوس تشویق غمگین شاد مرموز ترسناک خنده بیدارباش شروع پایان کمبو امتیاز اسرار'.split(' ');
const scale = [196,220,262,294,330,392,440,523,587,659,784,880,1047];
const det = el('details'); det.append(el('summary','🔊 ۴۰ صدای تازه'));
names.forEach((n,i) => det.append(el('button',n,() => {
  if (!mic) return alert('اول وارد ویس شوید.');
  const notes = Array.from({length:3+i%4},(_,j)=>scale[(i*3+j*(1+i%5)*(i%2?1:-1)+130)%scale.length]);
  room.send({type:'broadcast',event:'fx',payload:{k:'snd',notes,v:vroom}}); window.onFx({k:'snd',notes,v:vroom});
})));
$('board').after(det);
const old = window.onFx;
window.onFx = x => {
  if (x.k!=='snd') return old(x);
  if (mic && x.v===vroom && !deaf && Array.isArray(x.notes)) tones(x.notes.slice(0,8));
};

// ۴۰ قاب تازه برای عکس
const css = [];
for (let i=11;i<=50;i++){
  const h = (i*47)%360, c = `hsl(${h} 95% 60%)`, c2 = `hsl(${(h+90+i*7)%360} 95% 60%)`, s = 1+(i%5)*.6;
  css.push([
    `.r${i}::before{background:conic-gradient(${c},${c2},${c});animation:spin ${s}s linear infinite}`,
    `.r${i}::before{border:3px dashed ${c};animation:spin ${s*2}s linear infinite reverse}`,
    `.r${i}::before{box-shadow:0 0 9px 3px ${c},inset 0 0 7px ${c2};animation:pulse ${s}s infinite}`,
    `.r${i}::before,.r${i}::after{border:2px solid ${c};animation:wave ${s}s ease-out infinite}.r${i}::after{border-color:${c2};animation-delay:${s/2}s}`,
  ][i%4]);
}
document.head.append(el('style',css.join('')));
})();
