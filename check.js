// lessons.js 검사: node check.js
const fs = require('fs');
const win = {};
new Function('window', fs.readFileSync(__dirname + '/lessons.js', 'utf8'))(win);
const L = win.LESSONS, err = [];
if (!Array.isArray(L) || !L.length) err.push('LESSONS가 비어 있음');
const dates = new Set(), words = new Map();
for (const D of L || []) {
  const at = D.date || '(날짜 없음)';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(D.date || '')) err.push(at + ': 날짜 형식');
  if (dates.has(D.date)) err.push(at + ': 같은 날짜가 두 번');
  dates.add(D.date);
  if (!D.title) err.push(at + ': title 없음');
  if (!Array.isArray(D.sentences) || D.sentences.length < 3) err.push(at + ': sentences 3개 미만');
  for (const s of D.sentences || []) if (!s.en || !s.ko) err.push(at + ': 문장 en/ko 빠짐');
  if (!Array.isArray(D.words) || D.words.length < 3) err.push(at + ': words 3개 미만');
  for (const w of D.words || []) {
    if (!w.w || !w.mean || !w.say) err.push(at + ': 단어 칸 빠짐 ' + (w.w || ''));
    if (!Array.isArray(w.ex) || w.ex.length !== 2 || w.ex.some(e => !e[0] || !e[1])) err.push(at + ': 예문 2개 아님 ' + w.w);
    const k = (w.w || '').toLowerCase();
    if (words.has(k)) err.push(at + ': 단어 중복 ' + w.w + ' (' + words.get(k) + ')');
    words.set(k, D.date);
  }
  if (!Array.isArray(D.dialogues) || !D.dialogues.length) err.push(at + ': dialogues 없음');
  for (const g of D.dialogues || []) {
    if (!g.name || !Array.isArray(g.lines) || g.lines.length < 4) err.push(at + ': 대화 줄 부족 ' + (g.name || ''));
    if (!(g.lines || []).some(l => l[0] === 'Kay')) err.push(at + ': Kay 줄 없음 ' + g.name);
    for (const l of g.lines || []) if (l.length !== 3 || !l[1] || !l[2]) err.push(at + ': 대화 줄 형식 ' + g.name);
  }
}
if (err.length) { console.log('FAIL\n' + err.join('\n')); process.exit(1); }
const d = new Date(), today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const missing = [];
for (let i = 0; i < 7; i++) { const x = new Date(today + 'T12:00:00'); x.setDate(x.getDate() + i); const s = x.toISOString().slice(0, 10); if (!dates.has(s)) missing.push(s); }
console.log('OK · ' + L.length + '일 · 단어 ' + words.size + '개 · 가장 늦은 날 ' + [...dates].sort().pop() +
  (missing.length ? ' · 앞으로 7일 중 빠진 날: ' + missing.join(', ') : ' · 앞으로 7일 모두 있음'));
