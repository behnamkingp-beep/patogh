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

// زبان سایت (۲۰ زبان)
(() => {
const keys = 'ورود به ویس|خروج از ویس|قطع میکروفون|وصل میکروفون|اشتراک صفحه|بفرست|عکس|پیام بنویس|دوستان|بازی‌ها و امتیاز|ظاهر سایت من|عکس و قاب من|بستن|حذف|پاسخ'.split('|');
const L = {
fa:['فارسی',''],
en:['English','Join voice|Leave voice|Mute mic|Unmute mic|Share screen|Send|Photo|Write a message|Friends|Games & scores|My site look|My photo & frame|Close|Delete|Reply'],
ar:['العربية','انضم للصوت|غادر الصوت|كتم المايك|تشغيل المايك|مشاركة الشاشة|إرسال|صورة|اكتب رسالة|الأصدقاء|الألعاب والنقاط|مظهر الموقع|صورتي وإطاري|إغلاق|حذف|رد'],
tr:['Türkçe','Sese katıl|Sesten ayrıl|Mikrofonu kapat|Mikrofonu aç|Ekran paylaş|Gönder|Fotoğraf|Mesaj yaz|Arkadaşlar|Oyunlar ve skor|Site görünümü|Fotoğrafım|Kapat|Sil|Yanıtla'],
az:['Azərbaycanca','Səsə qoşul|Səsdən çıx|Mikrofonu bağla|Mikrofonu aç|Ekranı paylaş|Göndər|Şəkil|Mesaj yaz|Dostlar|Oyunlar və xal|Sayt görünüşü|Şəklim|Bağla|Sil|Cavab'],
fr:['Français','Rejoindre le vocal|Quitter le vocal|Couper le micro|Activer le micro|Partager l’écran|Envoyer|Photo|Écrire un message|Amis|Jeux et scores|Apparence|Ma photo et cadre|Fermer|Supprimer|Répondre'],
de:['Deutsch','Sprachchat beitreten|Sprachchat verlassen|Mikro stumm|Mikro an|Bildschirm teilen|Senden|Foto|Nachricht schreiben|Freunde|Spiele & Punkte|Aussehen|Mein Foto & Rahmen|Schließen|Löschen|Antworten'],
es:['Español','Entrar a voz|Salir de voz|Silenciar micro|Activar micro|Compartir pantalla|Enviar|Foto|Escribe un mensaje|Amigos|Juegos y puntos|Apariencia|Mi foto y marco|Cerrar|Borrar|Responder'],
it:['Italiano','Entra in vocale|Esci dal vocale|Disattiva micro|Attiva micro|Condividi schermo|Invia|Foto|Scrivi un messaggio|Amici|Giochi e punti|Aspetto|La mia foto|Chiudi|Elimina|Rispondi'],
pt:['Português','Entrar na voz|Sair da voz|Silenciar micro|Ativar micro|Partilhar ecrã|Enviar|Foto|Escreve uma mensagem|Amigos|Jogos e pontos|Aparência|A minha foto|Fechar|Apagar|Responder'],
nl:['Nederlands','Voice joinen|Voice verlaten|Micro uit|Micro aan|Scherm delen|Versturen|Foto|Typ een bericht|Vrienden|Games & scores|Uiterlijk|Mijn foto & rand|Sluiten|Verwijderen|Antwoorden'],
sv:['Svenska','Gå med i röst|Lämna röst|Stäng av mick|Sätt på mick|Dela skärm|Skicka|Foto|Skriv ett meddelande|Vänner|Spel och poäng|Utseende|Mitt foto och ram|Stäng|Ta bort|Svara'],
pl:['Polski','Dołącz do głosu|Opuść głos|Wycisz mikrofon|Włącz mikrofon|Udostępnij ekran|Wyślij|Zdjęcie|Napisz wiadomość|Znajomi|Gry i wyniki|Wygląd|Moje zdjęcie i ramka|Zamknij|Usuń|Odpowiedz'],
ru:['Русский','Войти в голос|Выйти из голоса|Выключить микрофон|Включить микрофон|Показать экран|Отправить|Фото|Напишите сообщение|Друзья|Игры и очки|Внешний вид|Моё фото и рамка|Закрыть|Удалить|Ответить'],
hi:['हिन्दी','वॉइस में आएँ|वॉइस छोड़ें|माइक बंद|माइक चालू|स्क्रीन साझा करें|भेजें|फ़ोटो|संदेश लिखें|दोस्त|गेम और स्कोर|साइट का रूप|मेरी फ़ोटो|बंद करें|हटाएँ|जवाब'],
ur:['اردو','وائس میں آئیں|وائس چھوڑیں|مائیک بند|مائیک آن|اسکرین شیئر|بھیجیں|تصویر|پیغام لکھیں|دوست|گیمز اور اسکور|سائٹ کا انداز|میری تصویر|بند کریں|حذف|جواب'],
zh:['中文','加入语音|退出语音|静音|取消静音|共享屏幕|发送|图片|输入消息|好友|游戏与积分|网站外观|头像和边框|关闭|删除|回复'],
ja:['日本語','ボイスに参加|ボイスを退出|ミュート|ミュート解除|画面共有|送信|写真|メッセージを入力|フレンド|ゲームとスコア|見た目|写真とフレーム|閉じる|削除|返信'],
ko:['한국어','음성 참여|음성 나가기|마이크 끄기|마이크 켜기|화면 공유|보내기|사진|메시지 입력|친구|게임과 점수|화면 꾸미기|내 사진과 테두리|닫기|삭제|답장'],
id:['Indonesia','Gabung suara|Keluar suara|Matikan mik|Nyalakan mik|Bagikan layar|Kirim|Foto|Tulis pesan|Teman|Game & skor|Tampilan|Foto & bingkai|Tutup|Hapus|Balas'],
};
let lang = 'fa';
try { if (L[localStorage.lang]) lang = localStorage.lang; } catch {}
const tr = fa => { const i = keys.indexOf(fa); return i<0 || lang==='fa' ? fa : L[lang][1].split('|')[i]; };
function node(n){
  if (n.parentElement?.closest('#log') && !n.parentElement.closest('.acts')) return;
  if (n.nodeValue!==n._out) n._fa = n.nodeValue;
  const [,pre,word] = n._fa.match(/^([^\p{L}]*)(.*)$/su), out = pre+tr(word);
  n._out = out; if (n.nodeValue!==out) n.nodeValue = out;
}
function walk(root){
  if (root.nodeType===3) return node(root);
  const w = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while (w.nextNode()) node(w.currentNode);
}
function apply(){
  document.documentElement.dir = ['fa','ar','ur'].includes(lang) ? 'rtl' : 'ltr';
  $('text').placeholder = tr('پیام بنویس');
  walk(document.body);
}
const s = el('select'); s.title = 'Language';
Object.entries(L).forEach(([k,[n]]) => { const o = el('option',n); o.value = k; s.append(o); });
s.value = lang;
s.onchange = () => { lang = s.value; try { localStorage.lang = lang; } catch {} apply(); };
$('gbtn').before(el('label','🌐'),s);
new MutationObserver(list => list.forEach(m => m.type==='characterData' ? node(m.target) : m.addedNodes.forEach(walk)))
  .observe(document.body,{childList:true,subtree:true,characterData:true});
apply();
$('ver').textContent = 'Version : 10.1';
})();
