// ===================== WordWise (Sunny Peach) - single-file web app =====================
// Everything is saved in this browser (localStorage). AI features are optional and use
// only a Google Gemini key that the user types in Settings. No other key is used.

const LEVELS = [
  { id: 'fresher', name: 'Fresher', desc: 'Everyday words for clear, simple English' },
  { id: 'intermediate', name: 'Intermediate', desc: 'Office and interview words to sound professional' },
  { id: 'fluent', name: 'Very Fluent', desc: 'Advanced words to sound polished and confident' }
];
const PLANS = [10, 15, 30];
const TILES = [
  ['words', "Today's Words", 'book', '#FED7AA', '#C2410C'],
  ['pronounce', 'Pronunciation', 'speaker', '#FEF08A', '#A16207'],
  ['quiz', 'Quiz', 'quiz', '#FECDD3', '#BE123C'],
  ['flash', 'Flash Cards', 'cards', '#BBF7D0', '#15803D'],
  ['grammar', 'Grammar Tips', 'bulb', '#BFDBFE', '#1D4ED8'],
  ['game', 'Guess the Word', 'game', '#E9D5FF', '#7E22CE'],
  ['speak', 'Speak & Check', 'mic', '#FBCFE8', '#BE185D'],
  ['chat', 'AI Chat', 'chat', '#CFFAFE', '#0E7490'],
  ['progress', 'My Progress', 'chart', '#D9F99D', '#4D7C0F'],
  ['favorites', 'Favorites', 'heart', '#FFE4E6', '#E11D48']
];
const ICONS = {
  book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5"/><path d="M8 7h8"/>',
  speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><path d="M15.5 12h.01M18 14h.01"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
  heart: '<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
  flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 .8 1.5 2 2 2 2 0-3 0-5 1-7z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  slow: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2 2"/><path d="M10 3h4"/>'
};
const ic = (k, c = '#431407', s = 20, fill = 'none') =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${fill}" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

function girl(size = 122, o = {}) {
  const skin = o.skin || '#E9B48F', hair = o.hair || '#2E1B12', shirt = o.shirt || '#FFFFFF',
    pants = o.pants || '#7C2D12', shoes = o.shoes || '#F43F5E';
  return `<svg viewBox="0 0 200 320" width="${size}" height="${Math.round(size * 1.6)}" role="img" aria-label="Girl learning on her phone" style="display:block;flex-shrink:0">
<path d="M58 72 C52 22 148 22 142 72 L148 150 C128 162 72 162 52 150 Z" fill="${hair}"/>
<rect x="91" y="96" width="18" height="20" rx="6" fill="${skin}"/><ellipse cx="100" cy="70" rx="31" ry="35" fill="${skin}"/>
<path d="M68 66 C68 34 132 32 133 64 C118 52 92 46 68 66 Z" fill="${hair}"/>
<circle cx="89" cy="74" r="3.2" fill="#2B2233"/><circle cx="111" cy="74" r="3.2" fill="#2B2233"/>
<circle cx="83" cy="85" r="5" fill="#F59E9E" opacity="0.55"/><circle cx="117" cy="85" r="5" fill="#F59E9E" opacity="0.55"/>
<path d="M92 89 Q100 96 108 89" stroke="#7A2E2E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M64 122 Q100 108 136 122 L142 204 L58 204 Z" fill="${shirt}"/>
<path d="M70 128 L52 192" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
<path d="M130 128 L148 164 L122 164" stroke="${skin}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<circle cx="68" cy="126" r="11" fill="${shirt}"/><circle cx="132" cy="126" r="11" fill="${shirt}"/>
<rect x="106" y="138" width="22" height="36" rx="5" fill="#1F2937"/><rect x="109" y="142" width="16" height="26" rx="2" fill="#93C5FD"/>
<path d="M60 202 L140 202 L134 300 L108 300 L100 226 L92 300 L66 300 Z" fill="${pants}"/>
<ellipse cx="79" cy="304" rx="17" ry="8" fill="${shoes}"/><ellipse cx="121" cy="304" rx="17" ry="8" fill="${shoes}"/></svg>`;
}

// ------------------------------------------------------------------ install as app
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (typeof render === 'function') render(); });
window.addEventListener('appinstalled', () => { installEvt = null; if (typeof render === 'function') render(); });
const isStandalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
function installBanner() {
  if (isStandalone()) return '';
  if (installEvt) return `<button class="btn primary wide" data-act="install">📲 Install WordWise app</button>`;
  if (isIOS()) return `<div class="info">📲 To install: tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</div>`;
  return '';
}

// ------------------------------------------------------------------ data & storage
const WORDS = {}, LK = {};
for (const lvl in DATA.words) {
  WORDS[lvl] = DATA.words[lvl].map(r => ({ word: r[0], pos: r[1], meaning: r[2], example: r[3], level: lvl }));
  LK[lvl] = Object.fromEntries(WORDS[lvl].map(w => [w.word, w]));
}
const ALL = Object.fromEntries(Object.values(WORDS).flat().map(w => [w.word, w]));
const EXTRAS = DATA.extras, TIPS = DATA.tips;

const KEY = 'wordwise_v1';
const blank = () => ({ user: null, daily: {}, learned: {}, quiz: [], game: [], practice: [], favWords: [], favTips: [], apiKey: '', model: '' });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

const ui = { page: 'home', pick: null, quiz: null, game: null, fc: { i: 0, order: null, flip: false, lvl: null },
  chat: [], tipTab: 'all', out: '', busy: false, listening: false, speakText: '', guess: '', chatInput: '',
  welcome: { level: 'fresher', plan: 10 }, notice: '' };

// ------------------------------------------------------------------ helpers
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => fmt(new Date());
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return fmt(d); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const highlight = (text, word) => esc(text).replace(new RegExp('\\b(' + reEsc(word) + '\\w*)', 'i'), '<mark>$1</mark>');
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const levelName = id => LEVELS.find(l => l.id === id).name;

function wordsForDay(plan, i) { const d = i % 7; return Math.floor(plan * (d + 1) / 7) - Math.floor(plan * d / 7); }
function todaysWords() {
  const { level, plan, started } = S.user;
  const daily = S.daily[level] || (S.daily[level] = {});
  let t = Object.keys(daily).filter(w => daily[w] === today());
  if (!t.length) {
    const n = wordsForDay(plan, Math.max(0, dayDiff(started, today())));
    t = WORDS[level].map(w => w.word).filter(w => !(w in daily)).slice(0, n);
    t.forEach(w => daily[w] = today());
    if (t.length) save();
  }
  return t.map(w => LK[level][w]).filter(Boolean);
}
function addExtra() {
  const { level } = S.user, daily = S.daily[level] || (S.daily[level] = {});
  const next = WORDS[level].find(w => !(w.word in daily));
  if (next) { daily[next.word] = today(); save(); }
  return !!next;
}
const learnedMap = lvl => S.learned[lvl] || (S.learned[lvl] = {});
const isLearned = (lvl, w) => w in learnedMap(lvl);
function markLearned(lvl, w) { if (!isLearned(lvl, w)) { learnedMap(lvl)[w] = today(); save(); } }
const allLearned = () => Object.entries(S.learned).flatMap(([lvl, m]) => Object.entries(m).map(([w, d]) => ({ lvl, w, d })));
function activeDays() {
  return new Set([...allLearned().map(x => x.d), ...S.quiz.map(q => q.day), ...S.game.map(g => g.day), ...S.practice.map(p => p.day)]);
}
function streak() {
  const days = activeDays(); let n = 0, k = days.has(today()) ? 0 : 1;
  while (days.has(daysAgo(k))) { n++; k++; }
  return n;
}
const points = () => allLearned().length * 10 + S.quiz.reduce((a, q) => a + q.score, 0) * 5 + S.game.filter(g => g.won).length * 15;
function reviewDue() {
  const due = new Set([1, 3, 7].map(daysAgo)), m = learnedMap(S.user.level);
  return Object.keys(m).filter(w => due.has(m[w])).map(w => LK[S.user.level][w]).filter(Boolean);
}
function practicePool() {
  const lvl = S.user.level;
  const list = [...todaysWords().map(w => w.word), ...Object.keys(learnedMap(lvl)).sort()];
  const uniq = [...new Set(list)];
  return uniq.length ? uniq : WORDS[lvl].map(w => w.word);
}
const toggle = (arr, x) => { const i = arr.indexOf(x); i >= 0 ? arr.splice(i, 1) : arr.push(x); save(); };

function speak(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = rate;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function hear(onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { ui.out = '<div class="warn">Voice input works in Chrome or Edge. Please open this file there.</div>'; render(); return; }
  const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
  r.onresult = e => onText([...e.results[0]].map(a => a.transcript.trim()));
  r.onerror = e => { ui.out = `<div class="warn">${e.error === 'not-allowed' ? 'Please allow microphone access in your browser.' : 'I could not hear you clearly. Please try again.'}</div>`; };
  r.onend = () => { ui.listening = false; render(); };
  ui.listening = true; ui.out = ''; render();
  try { r.start(); } catch (e) { ui.listening = false; render(); }
}
function lev(a, b) {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}

// ------------------------------------------------------------------ Gemini (optional)
const MODELS = ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
async function gemini(prompt) {
  if (!S.apiKey) return null;
  const models = [S.model, ...MODELS].filter((m, i, a) => m && a.indexOf(m) === i);
  let busy = false, last = '';
  for (const m of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(S.apiKey)}`,
          { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
      } catch (e) { return '⚠️ Could not reach Google AI. Please check your internet connection.'; }
      if (r.ok) {
        const d = await r.json();
        S.model = m; save();
        return (d.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('') || '(no reply)';
      }
      last = r.status + ' ' + (await r.text()).slice(0, 160);
      if (r.status === 503 || r.status === 429) { busy = true; if (attempt === 0) { await sleep(2000); continue; } break; }
      if (r.status === 404 || /not found|not supported/i.test(last)) break;
      if (r.status === 400 || r.status === 403) return '⚠️ Your Gemini key was not accepted. Please check it in Settings.';
      return '⚠️ AI error: ' + last;
    }
  }
  return busy ? "⏳ Google's AI is very busy right now. Please try again in a minute. Everything else still works."
    : '⚠️ AI is unavailable right now. Everything else still works.';
}
const COACH = (w, said) => `You are a warm, encouraging English speaking coach. The learner's level is ${levelName(S.user.level)}.
Target word: "${w.word}" (${w.pos}) - ${w.meaning}
The learner said: "${said}"
Reply in this exact format, in short and simple English:
**Word usage:** <was the target word used correctly? one line>
**Corrections:** <grammar fixes, or "None - well done!">
**More natural way:** <one improved sentence>
**Score:** <x>/10
**Tip:** <one short tip>`;
function basicFeedback(word, s) {
  s = s.trim(); const tips = []; let score = 10;
  const stem = word.toLowerCase().slice(0, Math.max(4, word.length - 3));
  if (new RegExp('\\b' + reEsc(stem)).test(s.toLowerCase())) tips.push(`✅ You used <b>${esc(word)}</b>.`);
  else { tips.push(`❌ I couldn't find <b>${esc(word)}</b> in your sentence.`); score -= 5; }
  if (s.split(/\s+/).length < 6) { tips.push('✏️ Try a longer sentence (at least 6 words).'); score -= 2; }
  if (s && s[0] !== s[0].toUpperCase()) { tips.push('✏️ Start with a capital letter.'); score -= 1; }
  if (s && !/[.!?]$/.test(s)) { tips.push('✏️ End with . ! or ?'); score -= 1; }
  tips.push(`<b>Score: ${Math.max(score, 0)}/10</b>`);
  tips.push('💡 Add a free Gemini key in Settings for grammar corrections.');
  return tips.join('<br>');
}

// ------------------------------------------------------------------ shared UI pieces
const listenRow = (w, withSentence = true) => `<div class="listen">
  <button class="chip" data-act="say" data-text="${esc(w.word)}">${ic('speaker', 'currentColor', 16)}Listen</button>
  <button class="chip" data-act="say" data-text="${esc(w.word)}" data-rate="0.5">${ic('slow', 'currentColor', 16)}Slow</button>
  ${withSentence ? `<button class="chip" data-act="say" data-text="${esc(w.example)}">${ic('chat', 'currentColor', 16)}Sentence</button>` : ''}</div>`;
const header = (title, sub = '') => `<button class="back" data-act="go" data-page="home">← Home</button>
  <div class="top"><div class="t">${title}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div>`;
const heartBtn = (kind, id) => {
  const on = (kind === 'word' ? S.favWords : S.favTips).includes(id);
  return `<button class="heart" data-act="fav" data-kind="${kind}" data-id="${esc(id)}" aria-label="${on ? 'Remove from' : 'Add to'} favorites">${ic('heart', '#E11D48', 24, on ? '#E11D48' : 'none')}</button>`;
};
function wordCard(w, showLearn = true) {
  const [syn, ant] = EXTRAS[w.word] || [[], []];
  const learned = isLearned(w.level, w.word);
  return `<section class="card">
    <div class="row"><span class="pos">${esc(w.pos)}</span>${heartBtn('word', w.word)}</div>
    <div class="word">${esc(cap(w.word))}</div>
    <p class="mean">${esc(w.meaning)}</p>
    ${listenRow(w)}
    <p class="ex">${highlight(w.example, w.word)}</p>
    <p class="syn"><i>Synonyms:</i> ${esc(syn.join(', ') || '—')}<br><i>Antonyms:</i> ${esc(ant.join(', ') || '—')}</p>
    ${showLearn ? (learned ? '<div class="ok">✅ Learned</div>' : `<button class="btn primary" data-act="learn" data-word="${esc(w.word)}">✔ Mark as learned</button>`) : ''}
  </section>`;
}
const wordSelect = (current) => `<label class="small" for="pick">Pick a word</label>
  <select id="pick" data-bind="pick">${practicePool().map(w => `<option ${w === current ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select>`;
function currentPick() {
  const pool = practicePool();
  if (!ui.pick || !pool.includes(ui.pick)) ui.pick = pool[0];
  return LK[S.user.level][ui.pick];
}

// ------------------------------------------------------------------ pages
const PAGES = {
  welcome() {
    const w = ui.welcome;
    return `<div class="center">${girl(110)}</div>
    <p class="brand" style="text-align:center">WordWise <small>by Varsh</small></p>
    <h1 class="hero-title">Learn English<br>One Word A Day</h1>
    <p class="small" style="text-align:center">Daily words · Pronunciation · Quizzes · Games · AI speaking coach</p>
    <section class="card">
      <label class="label" for="name">What's your name?</label>
      <input type="text" id="name" placeholder="e.g. Varshitha" autocomplete="given-name">
      <span class="label" style="margin-top:6px">Choose your level</span>
      <div class="choice">${LEVELS.map(l => `<button class="${w.level === l.id ? 'on' : ''}" data-act="wlevel" data-id="${l.id}"><b>${l.name}</b><span>${l.desc}</span></button>`).join('')}</div>
      <span class="label" style="margin-top:6px">Weekly plan</span>
      <div class="listen">${PLANS.map(p => `<button class="chip ${w.plan === p ? 'on' : ''}" data-act="wplan" data-n="${p}">${p} words / week</button>`).join('')}</div>
      ${ui.notice}
      <button class="btn primary" style="margin-top:8px" data-act="start">Let's start</button>
    </section>`;
  },

  home() {
    const tw = todaysWords(), lvl = S.user.level;
    const waiting = tw.filter(w => !isLearned(lvl, w.word));
    const big = waiting.length ? `${waiting.length} new word${waiting.length > 1 ? 's are' : ' is'} waiting` : "You're done for today. Great job!";
    const wotd = tw[0] || WORDS[lvl][Math.floor(Date.now() / 864e5) % WORDS[lvl].length];
    const [syn] = EXTRAS[wotd.word] || [[]];
    return `<header class="head"><span class="brand">WordWise <small>by Varsh</small></span><span class="pills">
      <span class="pill" style="background:#FFEDD5;color:#9A3412" title="Day streak">${ic('flame', '#EA580C', 16)}${streak()}</span>
      <span class="pill" style="background:#FEF9C3;color:#854D0E" title="Points">${ic('star', '#CA8A04', 16)}${points()}</span></span></header>
    <section class="hero">${girl(122)}<div class="txt"><span class="hi">Hi ${esc(S.user.name)}!</span><span class="big">${big}</span>
      <button class="btn dark" data-act="go" data-page="words">${waiting.length ? 'Start lesson' : 'Review words'}</button></div></section>
    <section class="card">
      <div class="row"><span class="label">Word of the day</span><span class="pos">${esc(wotd.pos)}</span></div>
      <div class="row"><span class="word">${esc(cap(wotd.word))}</span>
        <button class="round" data-act="say" data-text="${esc(wotd.word)}" aria-label="Play pronunciation">${ic('speaker', '#FFFFFF', 20)}</button></div>
      <p class="mean">${esc(wotd.meaning)}</p>
      <p class="ex">${highlight(wotd.example, wotd.word)}</p>
      <p class="syn"><i>Synonyms:</i> ${esc(syn.join(', ') || '—')}</p>
    </section>
    <div class="lvl">${levelName(lvl)} · ${S.user.plan} words/week</div>
    <nav class="tiles">${TILES.map(([k, label, icon, bg, fg]) =>
      `<button class="tile" style="background:${bg}" data-act="go" data-page="${k}"><span class="ti">${ic(icon, fg, 20)}</span>${label}</button>`).join('')}</nav>
    ${installBanner()}
    <button class="btn wide" data-act="go" data-page="settings">Settings</button>`;
  },

  words() {
    const tw = todaysWords(), lvl = S.user.level, due = reviewDue();
    const done = Object.keys(learnedMap(lvl)).length >= WORDS[lvl].length;
    return header("Today's Words", `${tw.length} new word${tw.length === 1 ? '' : 's'} today`)
      + (tw.length ? '' : `<div class="info">${done ? '🎉 You finished every word in this level! Try the next level in Settings.' : 'No new words for today.'}</div>`)
      + tw.map(w => wordCard(w)).join('')
      + `<button class="btn wide" data-act="extra">➕ Give me one more word</button>`
      + (due.length ? `<section class="card"><span class="label">Review time</span>${due.map(w => `<p class="ex"><b>${esc(w.word)}</b> - ${esc(w.meaning)}</p>`).join('')}</section>` : '');
  },

  pronounce() {
    const w = currentPick();
    return header('Pronunciation', 'Listen, repeat, and check your voice') + wordSelect(w.word)
      + `<section class="card"><span class="pos" style="align-self:flex-start">${esc(w.pos)}</span><div class="word">${esc(cap(w.word))}</div><p class="mean">${esc(w.meaning)}</p>${listenRow(w)}</section>
      <p class="small"><b>Your turn:</b> listen to the slow version, then press the button and say the word.</p>
      <button class="btn primary" data-act="pron" ${ui.listening ? 'disabled' : ''}>${ui.listening ? 'Listening… speak now' : '🎤 Say the word'}</button>${ui.out}`;
  },

  speak() {
    const w = currentPick();
    return header('Speak & Check', 'Use the word in your own sentence') + wordSelect(w.word)
      + `<section class="card"><p class="ex"><b>${esc(w.word)}</b> <i>(${esc(w.pos)})</i> - ${esc(w.meaning)}</p></section>
      <textarea id="said" data-bind="speakText" placeholder="Type a sentence using '${esc(w.word)}', or press Speak">${esc(ui.speakText)}</textarea>
      <div class="row"><button class="btn" style="flex:1" data-act="dictate" ${ui.listening ? 'disabled' : ''}>${ui.listening ? 'Listening…' : '🎤 Speak'}</button>
      <button class="btn primary" style="flex:1" data-act="check" ${ui.busy ? 'disabled' : ''}>${ui.busy ? 'Checking…' : 'Check my sentence'}</button></div>${ui.out}`;
  },

  quiz() {
    const lvl = S.user.level;
    if (!ui.quiz || ui.quiz.lvl !== lvl) buildQuiz();
    const q = ui.quiz, done = q.submitted;
    const score = q.qs.filter((x, i) => q.ans[i] === x.answer).length;
    return header('Quiz', '5 quick questions')
      + q.qs.map((x, i) => `<section class="card"><p class="mean">Q${i + 1}. ${x.prompt}</p><div class="qs">${x.options.map(o => {
        let cls = 'opt';
        if (done) cls += o === x.answer ? ' right' : (q.ans[i] === o ? ' wrong' : '');
        else if (q.ans[i] === o) cls += ' sel';
        return `<button class="${cls}" data-act="answer" data-q="${i}" data-o="${esc(o)}">${esc(o)}</button>`;
      }).join('')}</div></section>`).join('')
      + (done ? `<div class="ok">Score: ${score} / ${q.qs.length}</div>` : '')
      + `<div class="row"><button class="btn" style="flex:1" data-act="newquiz">🎲 New quiz</button>
         ${done ? '' : `<button class="btn primary" style="flex:1" data-act="submitquiz" ${q.ans.filter(a => a != null).length < q.qs.length ? 'disabled' : ''}>Submit</button>`}</div>`;
  },

  flash() {
    const lvl = S.user.level, daily = S.daily[lvl] || {};
    let deck = Object.keys(daily).map(w => LK[lvl][w]).filter(Boolean);
    if (!deck.length) deck = WORDS[lvl];
    const f = ui.fc;
    if (f.lvl !== lvl || !f.order || f.order.length !== deck.length) { f.order = deck.map((_, i) => i); f.i = 0; f.lvl = lvl; }
    const i = ((f.i % deck.length) + deck.length) % deck.length, w = deck[f.order[i]];
    const [syn] = EXTRAS[w.word] || [[]];
    return header('Flash Cards', 'Tap the card to flip it') + `<p class="small">Card ${i + 1} of ${deck.length}</p>
      <div class="scene ${f.flip ? 'flip' : ''}" data-act="flip" role="button" tabindex="0" aria-label="Flip card"><div class="fc">
        <div class="face front"><div class="w">${esc(cap(w.word))}</div><div>${esc(w.pos)}</div><div class="h">👆 Tap to flip</div></div>
        <div class="face backf"><p class="mean" style="color:#C2410C">${esc(w.meaning)}</p><p class="ex" style="margin-top:10px">“${esc(w.example)}”</p><p class="syn" style="margin-top:8px">≈ ${esc(syn.join(', '))}</p></div>
      </div></div>${listenRow(w, false)}
      <div class="row"><button class="btn" style="flex:1" data-act="fc" data-d="-1">⬅ Prev</button><button class="btn" style="flex:1" data-act="fcshuffle">🔀 Shuffle</button><button class="btn" style="flex:1" data-act="fc" data-d="1">Next ➡</button></div>
      ${isLearned(lvl, w.word) ? '<div class="ok">✅ You know this word</div>' : `<button class="btn primary" data-act="fcknow" data-word="${esc(w.word)}">✔ I know this word</button>`}`;
  },

  grammar() {
    const start = Math.floor(Date.now() / 864e5) % TIPS.length;
    let list = [...TIPS.slice(start), ...TIPS.slice(0, start)];
    if (ui.tipTab === 'fav') list = TIPS.filter(t => S.favTips.includes(t.title));
    return header('Daily Grammar Tips', 'Idioms and common mistakes')
      + `<div class="tabs"><button class="tab ${ui.tipTab === 'all' ? 'on' : ''}" data-act="tab" data-t="all">ALL TIPS</button><button class="tab ${ui.tipTab === 'fav' ? 'on' : ''}" data-act="tab" data-t="fav">FAVORITE</button></div>`
      + (list.length ? '' : '<div class="info">Tap the heart on a tip to save it here.</div>')
      + list.map(t => `<section class="card"><div class="row"><span class="mean">${esc(t.title)}<span class="tag">${t.type}</span></span>${heartBtn('tip', t.title)}</div>
        <p class="ex">${esc(t.meaning)}</p><p class="ex"><b>Example</b><br>${t.examples.map(esc).join('<br>')}</p></section>`).join('');
  },

  game() {
    if (!ui.game || ui.game.lvl !== S.user.level) newRound();
    const g = ui.game, w = LK[g.lvl][g.word];
    const score = S.game.filter(x => x.won).length * 15;
    let body = '';
    if (g.hint) body += `<div class="info">💡 Starts with <b>${w.word[0].toUpperCase()}</b> · ${esc(w.example.replace(new RegExp('\\b' + reEsc(w.word) + '\\w*', 'i'), '_____'))}</div>`;
    if (!g.done) {
      body += `<input type="text" id="guess" data-bind="guess" placeholder="Type the word…" value="${esc(ui.guess)}" autocomplete="off">
        <div class="row"><button class="btn primary" style="flex:1" data-act="guess">Check</button><button class="btn" style="flex:1" data-act="hint">💡 Hint</button><button class="btn" style="flex:1" data-act="skip">Skip</button></div>`
        + (g.tries ? '<div class="warn">Not quite, try again!</div>' : '');
    } else {
      body += `<div class="${g.won ? 'ok' : 'bad'}">${g.won ? '🎉 Correct!' : '😅 Out of tries!'} The word is <b>${esc(w.word)}</b></div>${listenRow(w)}
        <button class="btn primary" data-act="skip">Next word ➡</button>`;
    }
    return header('Guess the Word', 'Unscramble the letters!')
      + `<div class="stats"><div class="stat"><div class="n">${score}</div><div class="l">⭐ Game points</div></div><div class="stat"><div class="n">${3 - g.tries}</div><div class="l">❤️ Tries left</div></div></div>
      <section class="card"><span class="label">Meaning</span><p class="mean">${esc(w.meaning)}</p><div class="letters">${g.letters.map(c => `<div class="letter">${esc(c)}</div>`).join('')}</div></section>` + body;
  },

  chat() {
    if (!S.apiKey) return header('AI Chat', 'Practise real conversation with Wise') + `<div class="info">Add your free Gemini key in Settings to chat with the AI partner.</div><button class="btn primary" data-act="go" data-page="settings">Open Settings</button>`;
    const words = todaysWords().map(w => w.word);
    const msgs = ui.chat.length ? ui.chat : [{ role: 'ai', text: `Hi! I'm Wise 😊 Tell me about your day, and try to use today's words: **${words.join('**, **') || 'any'}**` }];
    return header('AI Chat', 'Practise real conversation with Wise')
      + `<div class="chatbox">${msgs.map(m => `<div class="msg ${m.role}">${md(m.text)}</div>`).join('')}${ui.busy ? '<div class="msg ai">…</div>' : ''}</div>
      <div class="row"><input type="text" id="chatin" data-bind="chatInput" placeholder="Type in English…" value="${esc(ui.chatInput)}" autocomplete="off">
      <button class="btn primary" data-act="send" ${ui.busy ? 'disabled' : ''}>Send</button></div>
      <button class="btn" data-act="newchat">🧹 New conversation</button>`;
  },

  progress() {
    const lvl = S.user.level, all = allLearned(), week = all.filter(x => x.d >= daysAgo(6)).length;
    const lvlCount = Object.keys(learnedMap(lvl)).length;
    const qTot = S.quiz.reduce((a, q) => a + q.total, 0), avg = qTot ? Math.round(S.quiz.reduce((a, q) => a + q.score, 0) / qTot * 100) + '%' : '—';
    const days = [...Array(7)].map((_, i) => daysAgo(6 - i)), counts = days.map(d => all.filter(x => x.d === d).length), mx = Math.max(1, ...counts);
    return header('My Progress')
      + `<div class="stats"><div class="stat"><div class="n">🔥 ${streak()}</div><div class="l">Day streak</div></div><div class="stat"><div class="n">${all.length}</div><div class="l">Words learned</div></div>
      <div class="stat"><div class="n">${avg}</div><div class="l">Quiz average</div></div><div class="stat"><div class="n">${points()}</div><div class="l">Points</div></div></div>
      <section class="card"><span class="label">This week: ${week} / ${S.user.plan} words</span><div class="bar"><div style="width:${Math.min(100, week / S.user.plan * 100)}%"></div></div>
      <span class="label" style="margin-top:8px">${levelName(lvl)}: ${lvlCount} / ${WORDS[lvl].length} words</span><div class="bar"><div style="width:${lvlCount / WORDS[lvl].length * 100}%"></div></div></section>
      <section class="card"><span class="label">Words learned, last 7 days</span><div class="chart">${days.map((d, i) => `<div class="c"><span>${counts[i] || ''}</span><div class="b" style="height:${counts[i] / mx * 80 + 2}px"></div>${new Date(d + 'T00:00').toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)}</div>`).join('')}</div></section>`
      + (all.length ? `<section class="card"><table><tr><th>Word</th><th>Level</th><th>Learned</th></tr>${all.slice().sort((a, b) => b.d.localeCompare(a.d)).map(x => `<tr><td><b>${esc(x.w)}</b></td><td>${levelName(x.lvl)}</td><td>${x.d}</td></tr>`).join('')}</table></section>` : '<div class="info">Mark words as learned to see them here.</div>');
  },

  favorites() {
    const ws = S.favWords.map(w => ALL[w]).filter(Boolean);
    return header('Favorites', 'Your saved words')
      + (ws.length ? ws.map(w => wordCard(w, false)).join('') : '<div class="info">Tap the heart on any word to save it here.</div>')
      + `<button class="btn wide" data-act="go" data-page="grammar">See grammar tips</button>`;
  },

  settings() {
    const u = S.user;
    return header('Settings')
      + `<section class="card"><span class="label">Level</span>
      <div class="choice">${LEVELS.map(l => `<button class="${u.level === l.id ? 'on' : ''}" data-act="setlevel" data-id="${l.id}"><b>${l.name}</b><span>${l.desc}</span></button>`).join('')}</div>
      <span class="label" style="margin-top:6px">Weekly plan</span>
      <div class="listen">${PLANS.map(p => `<button class="chip ${u.plan === p ? 'on' : ''}" data-act="setplan" data-n="${p}">${p} words / week</button>`).join('')}</div></section>
      <section class="card"><span class="label">AI features (optional)</span>
      <p class="small">Paste a free Google Gemini key (from aistudio.google.com/apikey) to unlock AI sentence checking and AI Chat. It is saved only in this browser.</p>
      <input type="password" id="apikey" placeholder="Gemini API key" value="${esc(S.apiKey)}" autocomplete="off">
      <button class="btn primary" data-act="savekey">Save key</button>${ui.notice}
      ${S.model ? `<p class="small">Model in use: ${esc(S.model)}</p>` : ''}</section>
      <button class="btn wide" data-act="logout">Switch user (keeps nothing)</button>`;
  }
};

// ------------------------------------------------------------------ actions
function buildQuiz() {
  const lvl = S.user.level;
  let pool = Object.keys(learnedMap(lvl)).map(w => LK[lvl][w]).filter(Boolean);
  if (pool.length < 3) pool = [...new Map([...pool, ...todaysWords()].map(w => [w.word, w])).values()];
  if (!pool.length) pool = WORDS[lvl].slice(0, 5);
  const qs = sample(pool, Math.min(5, pool.length)).map(w => {
    const others = sample(WORDS[lvl].filter(x => x.word !== w.word), 3);
    const re = new RegExp('\\b' + reEsc(w.word) + '\\b', 'i');
    if (Math.random() < 0.5 && re.test(w.example))
      return { prompt: 'Fill in the blank: ' + esc(w.example.replace(re, '_____')), answer: w.word, options: shuffle([w.word, ...others.map(o => o.word)]) };
    return { prompt: `What does <b>${esc(w.word)}</b> mean?`, answer: w.meaning, options: shuffle([w.meaning, ...others.map(o => o.meaning)]) };
  });
  ui.quiz = { lvl, qs, ans: qs.map(() => null), submitted: false };
}
function newRound() {
  const lvl = S.user.level, w = WORDS[lvl][Math.floor(Math.random() * WORDS[lvl].length)];
  let letters = w.word.split('');
  for (let k = 0; k < 10 && letters.join('') === w.word; k++) letters = shuffle(letters);
  ui.game = { lvl, word: w.word, letters, tries: 0, hint: false, done: false, won: false };
  ui.guess = '';
}
async function sendChat() {
  const text = ui.chatInput.trim(); if (!text || ui.busy) return;
  ui.chat.push({ role: 'me', text }); ui.chatInput = ''; ui.busy = true; render();
  const words = todaysWords().map(w => w.word).join(', ') || 'any';
  const history = ui.chat.map(m => (m.role === 'me' ? 'Learner: ' : 'Wise: ') + m.text).join('\n');
  const reply = await gemini(`You are "Wise", a friendly English conversation partner for a ${levelName(S.user.level)} learner.
Today's practice words: ${words}.
Rules: keep replies to 2-4 short sentences; ask one question at a time so the learner keeps talking; gently encourage them to use today's words; if they make a grammar mistake, show the correct sentence in one line starting with "✏️ Better:" and then continue naturally.

Conversation so far:
${history}
Wise:`);
  ui.chat.push({ role: 'ai', text: reply || "Sorry, I couldn't reply." }); ui.busy = false; render();
}

const ACTIONS = {
  go: el => { ui.page = el.dataset.page; ui.out = ''; ui.notice = ''; window.scrollTo(0, 0); },
  say: el => { speak(el.dataset.text, +(el.dataset.rate || 0.9)); return false; },
  learn: el => markLearned(S.user.level, el.dataset.word),
  extra: () => { if (!addExtra()) ui.notice = ''; },
  fav: el => toggle(el.dataset.kind === 'word' ? S.favWords : S.favTips, el.dataset.id),
  wlevel: el => { ui.welcome.level = el.dataset.id; },
  wplan: el => { ui.welcome.plan = +el.dataset.n; },
  start: () => {
    const name = document.getElementById('name').value.trim();
    if (!name) { ui.notice = '<div class="warn">Please enter your name.</div>'; return; }
    S.user = { name, level: ui.welcome.level, plan: ui.welcome.plan, started: today() }; ui.notice = ''; ui.page = 'home'; save();
  },
  setlevel: el => { S.user.level = el.dataset.id; ui.quiz = null; ui.game = null; ui.pick = null; save(); },
  setplan: el => { S.user.plan = +el.dataset.n; save(); },
  savekey: () => { S.apiKey = document.getElementById('apikey').value.trim(); S.model = ''; save(); ui.notice = `<div class="ok">${S.apiKey ? 'Key saved. AI features are on.' : 'Key removed.'}</div>`; },
  logout: () => { if (confirm('This deletes all progress saved in this browser. Continue?')) { localStorage.removeItem(KEY); S = blank(); ui.page = 'home'; } },
  pron: () => {
    const w = currentPick();
    hear(alts => {
      const heard = alts[0] || '', target = w.word.toLowerCase();
      const best = alts.map(a => a.toLowerCase().replace(/[^a-z ]/g, '')).reduce((b, a) => {
        const d = a.split(' ').includes(target) ? 0 : lev(a, target); return d < b.d ? { a, d } : b;
      }, { a: '', d: 99 });
      const score = Math.max(0, 10 - best.d * 2);
      S.practice.push({ day: today(), word: w.word, kind: 'pron', score }); save();
      ui.out = `<section class="card"><p class="ex"><b>I heard:</b> “${esc(heard)}”</p><p class="mean">Pronunciation score: ${score}/10</p>
        <p class="ex">${score >= 8 ? '🎉 Great! That sounded clear.' : score >= 5 ? 'Close! Listen to the slow version again and copy the stress.' : 'Let\'s try again. Press Slow, repeat each part, then say the whole word.'}</p></section>`;
    });
  },
  dictate: () => hear(alts => { ui.speakText = alts[0] || ''; }),
  check: async () => {
    const w = currentPick(), s = (ui.speakText || '').trim();
    if (!s) { ui.out = '<div class="warn">Type or say a sentence first.</div>'; return; }
    S.practice.push({ day: today(), word: w.word, kind: 'sentence' }); save();
    if (!S.apiKey) { ui.out = `<section class="card"><p class="ex">${basicFeedback(w.word, s)}</p></section>`; return; }
    ui.busy = true; render();
    const fb = await gemini(COACH(w, s));
    ui.busy = false; ui.out = `<section class="card"><p class="ex">${md(fb)}</p></section>`; render();
    return false;
  },
  answer: el => { const q = ui.quiz; if (!q.submitted) q.ans[+el.dataset.q] = el.dataset.o; },
  submitquiz: () => {
    const q = ui.quiz; q.submitted = true;
    const score = q.qs.filter((x, i) => q.ans[i] === x.answer).length;
    S.quiz.push({ day: today(), score, total: q.qs.length }); save();
  },
  newquiz: () => buildQuiz(),
  flip: () => { ui.fc.flip = !ui.fc.flip; },
  fc: el => { ui.fc.i += +el.dataset.d; ui.fc.flip = false; },
  fcshuffle: () => { ui.fc.order = shuffle(ui.fc.order); ui.fc.i = 0; ui.fc.flip = false; },
  fcknow: el => { markLearned(S.user.level, el.dataset.word); ui.fc.i++; ui.fc.flip = false; },
  tab: el => { ui.tipTab = el.dataset.t; },
  guess: () => {
    const g = ui.game, guess = (ui.guess || '').trim().toLowerCase();
    if (!guess) return;
    if (guess === g.word.toLowerCase()) { g.done = true; g.won = true; S.game.push({ day: today(), won: true }); save(); }
    else { g.tries++; ui.guess = ''; if (g.tries >= 3) { g.done = true; S.game.push({ day: today(), won: false }); save(); } }
  },
  hint: () => { ui.game.hint = true; },
  skip: () => newRound(),
  send: () => { sendChat(); return false; },
  newchat: () => { ui.chat = []; },
  install: () => { if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; render(); }); } return false; }
};

// ------------------------------------------------------------------ render & events
const app = document.getElementById('app');
function render() {
  const page = S.user ? (PAGES[ui.page] ? ui.page : 'home') : 'welcome';
  app.innerHTML = PAGES[page]();
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const fn = ACTIONS[el.dataset.act]; if (!fn) return;
  const r = fn(el);
  if (r instanceof Promise) { r.then(v => { if (v !== false) render(); }); return; }
  if (r !== false) render();
});
document.addEventListener('input', e => { const b = e.target.dataset.bind; if (b && b !== 'pick') ui[b] = e.target.value; });
document.addEventListener('change', e => { if (e.target.dataset.bind === 'pick') { ui.pick = e.target.value; ui.out = ''; ui.speakText = ''; render(); } });
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'chatin') { e.preventDefault(); sendChat(); }
  else if (e.target.id === 'guess') { e.preventDefault(); ACTIONS.guess(); render(); }
  else if (e.target.classList.contains('scene')) { ACTIONS.flip(); render(); }
});
render();
