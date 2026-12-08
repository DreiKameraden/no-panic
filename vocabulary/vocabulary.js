/* ============ ДАННЫЕ И СОСТОЯНИЕ ============ */
const KEY = 'uni_dict_v3';
const GOOGLE_SHEETS_URLS = {
  de: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSRdwhWe31KOf5NUhhaJLqBYXkySEHLgkDNocyvDrx9BXTo39AQxOFzk4lmsh4j-4cMXVSL74Xib9OB/pub?gid=2113924220&single=true&output=csv", 
  en: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSRdwhWe31KOf5NUhhaJLqBYXkySEHLgkDNocyvDrx9BXTo39AQxOFzk4lmsh4j-4cMXVSL74Xib9OB/pub?gid=2023051033&single=true&output=csv",
};

/* ===== ПРОКСИ (вставь свою ссылку из Apps Script) ===== */
const PROXY_URL = 'https://script.google.com/macros/s/AKfycby19XCG30_0ZkU_xo6ISdr-Qp_KMj3antXYI-W3H6yV9ugNHAuHyhsnwbmVXhlaCPU8/exec';

let currentLang = localStorage.getItem('ud_lang') || 'de';
let dictMode = localStorage.getItem('ud_mode') || 'base';

// "Мой словарь"
let myDicts = JSON.parse(localStorage.getItem(KEY)) || { de: [], en: [], it: [], fr: [], es: [], ru: [] };

// "Базовый словарь"
let baseDicts = { de: [], en: [], it: [], fr: [], es: [], ru: [] };

let learned = JSON.parse(localStorage.getItem('ud_learned') || '[]');
let streak = +localStorage.getItem('ud_streak') || 0;
let nCorrect = +localStorage.getItem('ud_correct') || 0;
let nTotal = +localStorage.getItem('ud_total') || 0;
let editingId = null;

// --- Миграция старых данных ---
if (!localStorage.getItem(KEY)) {
  const old = localStorage.getItem('uni_dict_v2');
  if (old) {
    try { myDicts = JSON.parse(old); localStorage.setItem(KEY, JSON.stringify(myDicts)); } catch(e) {}
  }
}

function getWords() {
  const source = dictMode === 'base' ? baseDicts : myDicts;
  return source[currentLang] || [];
}

function saveMyDict() {
  localStorage.setItem(KEY, JSON.stringify(myDicts));
  if (dictMode === 'my') refreshAll();
}

function slugify(s) {
  return (s || '').toString().toLowerCase().trim()
    .replace(/^(der|die|das|ein|eine|le|la|les|un|une|el|los|las|the|a|an|il|lo|la|i|gli|le)\s+/i, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/[\s-]+/g, '-').replace(/^-|-$/g, '');
}

function makeWord(o) {
  const arr = v => Array.isArray(v) ? v : (v ? String(v).split(',').map(s => s.trim()).filter(Boolean) : []);
  const secs = o.sections ? arr(o.sections) : (o.section ? [o.section] : ['Без темы']);
  return {
    id: o.id || slugify(o.word) || 'w' + Date.now(),
    word: o.word || '', tr: o.tr || '',
    sections: secs.length ? secs : ['Без темы'], subtheme: o.subtheme || '',
    tags: arr(o.tags),
    role: o.role || 'periphery', level: o.level || '',
    transcription: o.transcription || '', def: o.def || '', ex: o.ex || '',
    conjugation: o.conjugation || '', declension: o.declension || '',
    syn: arr(o.syn), ant: arr(o.ant), hypo: arr(o.hypo), deriv: arr(o.deriv), rel: arr(o.rel)
  };
}

function refreshAll() {
  renderSectionFilter();
  renderTagFilter();
  renderFieldSectionSelect();
  renderLibrary();
  updateStats();
  renderGraph();
}

function switchDictMode(mode) {
  dictMode = mode;
  localStorage.setItem('ud_mode', mode);
  
  document.getElementById('btnBaseDict').style.border = mode === 'base' ? '2px solid var(--accent)' : '2px solid transparent';
  document.getElementById('btnMyDict').style.border = mode === 'my' ? '2px solid var(--accent)' : '2px solid transparent';
  document.getElementById('btnClearMy').style.display = mode === 'my' ? 'inline-block' : 'none';
  
  refreshAll();
  nextCard();
  nextGame();
}

async function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('ud_lang', lang);
  document.getElementById('langSelect').value = lang;
  if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch(e) {} }
  
  await loadLanguageCSV(lang);
  loadVoices();
  refreshAll();
  nextCard();
  nextGame();
}

/* ============ РЕЧЬ ============ */
const langMap = { de:'de-DE', en:'en-US', it:'it-IT', fr:'fr-FR', es:'es-ES', ru:'ru-RU' };
let voicesCache = [];
function loadVoices() { if ('speechSynthesis' in window) try { voicesCache = speechSynthesis.getVoices() || []; } catch(e) {} }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function pickVoice(langCode) {
  if (!voicesCache.length) loadVoices();
  const base = langCode.slice(0, 2).toLowerCase();
  let v = voicesCache.find(x => x.lang.toLowerCase() === langCode.toLowerCase());
  if (!v) v = voicesCache.find(x => x.lang.toLowerCase().startsWith(base + '-'));
  if (!v) v = voicesCache.find(x => x.lang.toLowerCase().startsWith(base));
  return v || null;
}

function speak(t) {
  if (!t || !('speechSynthesis' in window)) return;
  try { speechSynthesis.cancel(); } catch(e) {}
  if (!voicesCache.length) loadVoices();
  const langCode = langMap[currentLang] || 'en-US';
  const u = new SpeechSynthesisUtterance(t);
  u.lang = langCode; u.rate = 0.9; u.pitch = 1;
  const v = pickVoice(langCode); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function speakField(id) { const el = document.getElementById(id); if (el) speak(el.value); }

/* ============ ВКЛАДКИ ============ */
document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(x => x.classList.add('hidden'));
  t.classList.add('active');
  document.getElementById(t.dataset.tab).classList.remove('hidden');
  if (t.dataset.tab === 'graph') setTimeout(renderGraph, 50);
});

/* ============ МОДАЛКИ ============ */
function fillAddForm(w) {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  set('f_word', w ? w.word : ''); set('f_tr', w ? w.tr : '');
  set('f_sections', w ? (w.sections || []).join(', ') : '');
  set('f_tags', w ? (w.tags || []).join(', ') : '');
  set('f_subtheme', w ? (w.subtheme || '') : '');
  set('f_role', w ? (w.role || 'periphery') : 'periphery');
  set('f_level', w ? w.level : ''); set('f_transcription', w ? (w.transcription || '') : '');
  set('f_def', w ? (w.def || '') : ''); set('f_ex', w ? w.ex : '');
  set('f_conjugation', w ? (w.conjugation || '') : ''); set('f_declension', w ? (w.declension || '') : '');
  set('f_syn', w ? (w.syn || []).join(', ') : ''); set('f_ant', w ? (w.ant || []).join(', ') : '');
  set('f_hypo', w ? (w.hypo || []).join(', ') : ''); set('f_deriv', w ? (w.deriv || []).join(', ') : '');
  set('f_rel', w ? (w.rel || []).join(', ') : '');
}

function openAddModal() {
  editingId = null; fillAddForm(null);
  document.getElementById('addModalTitle').textContent = '➕ Добавить новое слово (в "Мой словарь")';
  document.getElementById('addModal').classList.add('active');
}

function openEditModal(id) {
  const w = getWords().find(x => x.id === id);
  if (!w) return;
  editingId = id; fillAddForm(w);
  document.getElementById('addModalTitle').textContent = '✏️ Редактировать слово';
  document.getElementById('addModal').classList.add('active');
}

function closeAddModal() { document.getElementById('addModal').classList.remove('active'); editingId = null; }
function openImportModal() { document.getElementById('importModal').classList.add('active'); }
function closeImportModal() { document.getElementById('importModal').classList.remove('active'); document.getElementById('csvPaste').value = ''; }

/* ============ СЛОВАРЬ ============ */
function saveNewWord() {
  const word = document.getElementById('f_word').value.trim();
  const tr = document.getElementById('f_tr').value.trim();
  if (!word || !tr) { alert('Заполни слово и перевод!'); return; }

  const list = v => v.split(',').map(s => s.trim()).filter(Boolean);
  const data = {
    word, tr, sections: list(document.getElementById('f_sections').value),
    tags: list(document.getElementById('f_tags').value),
    subtheme: document.getElementById('f_subtheme').value.trim(),
    role: document.getElementById('f_role').value,
    level: document.getElementById('f_level').value.trim(),
    transcription: document.getElementById('f_transcription').value.trim(),
    def: document.getElementById('f_def').value.trim(), ex: document.getElementById('f_ex').value.trim(),
    conjugation: document.getElementById('f_conjugation').value.trim(),
    declension: document.getElementById('f_declension').value.trim(),
    syn: list(document.getElementById('f_syn').value), ant: list(document.getElementById('f_ant').value),
    hypo: list(document.getElementById('f_hypo').value), deriv: list(document.getElementById('f_deriv').value),
    rel: list(document.getElementById('f_rel').value)
  };

  if (!myDicts[currentLang]) myDicts[currentLang] = [];
  const words = myDicts[currentLang];
  
  if (editingId) {
    const i = words.findIndex(x => x.id === editingId);
    if (i >= 0) words[i] = makeWord({ ...data, id: editingId });
    else words.push(makeWord({ ...data, id: editingId }));
  } else {
    const w = makeWord(data);
    const i = words.findIndex(x => x.id === w.id);
    if (i >= 0) words[i] = w; else words.push(w);
  }
  saveMyDict();
  closeAddModal();
  if (dictMode === 'base') switchDictMode('my');
}

function delWord(id) {
  if (dictMode === 'base') { alert('Нельзя удалять слова из базового словаря.'); return; }
  if (!confirm('Удалить слово?')) return;
  myDicts[currentLang] = myDicts[currentLang].filter(w => w.id !== id);
  saveMyDict();
}

function clearMyDict() {
  if (dictMode !== 'my') return;
  if (!confirm('Очистить весь "Мой словарь" для этого языка?')) return;
  myDicts[currentLang] = [];
  saveMyDict();
}

function renderLibrary() {
  const q = (document.getElementById('searchLib').value || '').toLowerCase();
  const section = document.getElementById('sectionFilter').value;
  const tagEl = document.getElementById('tagFilter');
  const tag = tagEl ? tagEl.value : '';
  const list = document.getElementById('wordList');
  list.innerHTML = '';
  const words = getWords();

  if (words.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:40px;opacity:.5">${dictMode === 'base' ? 'В базовом словаре нет слов. Проверьте файл CSV.' : 'В "Моем словаре" пока пусто. Нажмите "Добавить слово" или "Импорт".'}</div>`;
    return;
  }

  const filtered = words.filter(w => {
    const matchQ = !q || w.word.toLowerCase().includes(q) || w.tr.toLowerCase().includes(q);
    const matchS = !section || (w.sections || []).includes(section);
    const matchT = !tag || (w.tags || []).includes(tag);
    return matchQ && matchS && matchT;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:40px;opacity:.5">Ничего не найдено.</div>';
    return;
  }

  const isBase = (dictMode === 'base');
  filtered.forEach(w => {
    const d = document.createElement('div');
    d.className = 'word-item';
    const secsStr = (w.sections || []).join(' / ');
    const tagsStr = (w.tags || []).length ? ' 🏷️ ' + w.tags.join(', ') : '';
    d.innerHTML = `
      <div>
        <span class="word-main">${w.word}</span>
        <span class="word-tr">— ${w.tr}</span>
        <span class="word-meta">[${secsStr}${w.subtheme ? ' / ' + w.subtheme : ''}] ${w.level}${tagsStr}</span>
      </div>
      <div>
        <button class="mini-btn" onclick="speak('${w.word.replace(/'/g, "\\'")}')">🔊</button>
        ${isBase ? '' : `<button class="mini-btn" onclick="openEditModal('${w.id}')">✏️</button>
        <button class="mini-btn del" onclick="delWord('${w.id}')">🗑</button>`}
      </div>`;
    list.appendChild(d);
  });
}

function renderSectionFilter() {
  const sel = document.getElementById('sectionFilter');
  const words = getWords();
  const counts = {};
  words.forEach(w => (w.sections || ['Без темы']).forEach(s => counts[s] = (counts[s] || 0) + 1));
  const sections = Object.keys(counts).sort();
  const current = sel.value;
  sel.innerHTML = '<option value="">📂 Все темы (' + words.length + ')</option>' +
    sections.map(s => `<option value="${s.replace(/"/g, '&quot;')}">${s} (${counts[s]})</option>`).join('');
  if (current && sections.includes(current)) sel.value = current;
}

function renderTagFilter() {
  const sel = document.getElementById('tagFilter');
  if (!sel) return;
  const words = getWords();
  const counts = {};
  words.forEach(w => (w.tags || []).forEach(t => counts[t] = (counts[t] || 0) + 1));
  const tags = Object.keys(counts).sort();
  const current = sel.value;
  sel.innerHTML = '<option value="">🏷️ Все теги (' + words.length + ')</option>' +
    tags.map(t => `<option value="${t.replace(/"/g, '&quot;')}">${t} (${counts[t]})</option>`).join('');
  if (current && tags.includes(current)) sel.value = current;
}

function renderFieldSectionSelect() {
  const sel = document.getElementById('fieldSectionSelect');
  const words = getWords();
  const counts = {};
  words.forEach(w => (w.sections || ['Без темы']).forEach(s => counts[s] = (counts[s] || 0) + 1));
  const sections = Object.keys(counts).sort();
  const current = sel.value;
  sel.innerHTML = '<option value="">🎯 Все темы (' + sections.length + ')</option>' +
    sections.map(s => `<option value="${s.replace(/"/g, '&quot;')}">${s} (${counts[s]})</option>`).join('');
  if (current && sections.includes(current)) sel.value = current;
}

/* ============ КАРТОЧКИ ============ */
let curCard = null;
function nextCard() {
  const words = getWords();
  if (!words.length) { document.getElementById('wordDisplay').textContent = '—'; return; }
  curCard = words[Math.floor(Math.random() * words.length)];
  const el = document.getElementById('wordDisplay');
  el.textContent = curCard.word;
  
  const badges = document.getElementById('cardBadges');
  const parts = [];
  (curCard.sections || []).forEach(s => parts.push(`<span class="badge">📂 ${s}</span>`));
  (curCard.tags || []).forEach(t => parts.push(`<span class="badge">🏷️ ${t}</span>`));
  if (curCard.subtheme) parts.push(`<span class="badge">${curCard.subtheme}</span>`);
  if (curCard.role === 'core') parts.push(`<span class="badge">⭐ Ядро</span>`);
  if (curCard.level) parts.push(`<span class="badge">${curCard.level}</span>`);
  badges.innerHTML = parts.join(' ');

  document.getElementById('transcriptionDisplay').textContent = curCard.transcription ? '[' + curCard.transcription + ']' : '';
  document.getElementById('defDisplay').textContent = curCard.def ? '💡 ' + curCard.def : '';
  document.getElementById('exampleDisplay').textContent = curCard.ex || '';
  document.getElementById('conjugationDisplay').textContent = curCard.conjugation ? '🔄 ' + curCard.conjugation : '';
  document.getElementById('declensionDisplay').textContent = curCard.declension ? '📐 ' + curCard.declension : '';
  document.getElementById('translationDisplay').textContent = '';
  document.getElementById('translationDisplay').classList.remove('show');
}

function showTranslation() {
  if (!curCard) return;
  const td = document.getElementById('translationDisplay');
  td.textContent = curCard.tr;
  td.classList.add('show');
  markLearned(curCard.word);
}
function speakCurrent() { speak(curCard && curCard.word); }

/* ============ ИГРЫ ============ */
let gameMode = 'findTranslation', gameCur = null, gameAnswered = false;
document.querySelectorAll('.btn-mode[data-mode]').forEach(b => b.onclick = () => {
  document.querySelectorAll('.btn-mode[data-mode]').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); gameMode = b.dataset.mode; nextGame();
});

function nextGame() {
  gameAnswered = false;
  const words = getWords();
  const promptEl = document.getElementById('gamePrompt');
  const opts = document.getElementById('gameOptions');
  if (!promptEl || !opts) return;

  if (words.length < 4) {
    promptEl.textContent = '⚠️ Нужно минимум 4 слова в словаре';
    opts.innerHTML = '';
    document.getElementById('gameInputArea').classList.add('hidden');
    return;
  }
  gameCur = words[Math.floor(Math.random() * words.length)];
  const listen = (gameMode === 'listenType' || gameMode === 'listenChoose');
  const showWord = (gameMode === 'findTranslation');
  const showTr = (gameMode === 'findWord' || gameMode === 'typeByTranslation');

  promptEl.textContent = listen ? '🎧 Слушай…' : (showWord ? gameCur.word : (showTr ? gameCur.tr : ''));
  document.getElementById('gameListenBtn').style.display = listen ? 'flex' : 'none';
  document.getElementById('gameFeedback').textContent = '';
  opts.innerHTML = '';

  const needInput = (gameMode === 'typeByTranslation' || gameMode === 'listenType');
  document.getElementById('gameInputArea').classList.toggle('hidden', !needInput);
  document.getElementById('gameInput').value = '';

  if (listen) speak(gameCur.word);

  if (gameMode === 'findTranslation' || gameMode === 'findWord' || gameMode === 'listenChoose') {
    const key = gameMode === 'findWord' ? 'word' : (gameMode === 'listenChoose' ? 'word' : 'tr');
    const pool = words.filter(w => w.id !== gameCur.id);
    const chosen = [gameCur];
    while (chosen.length < 4 && pool.length) chosen.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    chosen.sort(() => Math.random() - 0.5);
    chosen.forEach(w => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = w[key];
      btn.onclick = () => checkGame(btn, w[key] === gameCur[key]);
      opts.appendChild(btn);
    });
  }
}

function speakGame() { speak(gameCur && gameCur.word); }
function checkGame(btn, isCorrect) {
  if (gameAnswered) return;
  gameAnswered = true; nTotal++;
  const fb = document.getElementById('gameFeedback');
  if (isCorrect) {
    btn.classList.add('correct'); fb.innerHTML = '✅ Правильно!'; fb.style.color = '#2ecc71';
    nCorrect++; streak++; markLearned(gameCur.word);
  } else {
    btn.classList.add('wrong'); fb.innerHTML = '❌ Правильно: <b>' + gameCur.word + ' — ' + gameCur.tr + '</b>'; fb.style.color = '#e74c3c';
    streak = 0;
    document.querySelectorAll('.quiz-option').forEach(b => { if (b.textContent === gameCur.word || b.textContent === gameCur.tr) b.classList.add('correct'); });
  }
  localStorage.setItem('ud_streak', streak); localStorage.setItem('ud_correct', nCorrect); localStorage.setItem('ud_total', nTotal);
  updateStats();
}

function checkGameInput() {
  if (gameAnswered || !gameCur) return;
  const inp = document.getElementById('gameInput').value.trim().toLowerCase();
  const target = gameCur.word.toLowerCase();
  const norm = s => s.replace(/^(der|die|das|ein|eine|le|la|les|un|une|el|los|las|the|a|an|il|lo|i|gli|le)\s+/i, '');
  gameAnswered = true; nTotal++;
  const fb = document.getElementById('gameFeedback');
  if (norm(inp) === norm(target)) {
    fb.innerHTML = '✅ Верно!'; fb.style.color = '#2ecc71';
    nCorrect++; streak++; markLearned(gameCur.word);
  } else {
    fb.innerHTML = '❌ Правильно: <b>' + gameCur.word + '</b>'; fb.style.color = '#e74c3c';
    streak = 0;
  }
  localStorage.setItem('ud_streak', streak); localStorage.setItem('ud_correct', nCorrect); localStorage.setItem('ud_total', nTotal);
  updateStats();
}

function markLearned(w) {
  if (!w || learned.includes(w)) return;
  learned.push(w); localStorage.setItem('ud_learned', JSON.stringify(learned)); updateStats();
}

/* ============ ИМПОРТ / ЭКСПОРТ ============ */
function parseCSVLine(line, sep) {
  const out = []; let cur = ''; let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQuotes = false; }
      else cur += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === sep) { out.push(cur); cur = ''; }
      else cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseTable(text) {
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  text = text.replace(/^\uFEFF/, '').replace(/^(\s*\r?\n)+/, '');
  const first = text.split(/\r?\n/)[0] || '';
  const sep = first.includes('\t') ? '\t' : (first.includes(';') ? ';' : ',');
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  const headers = parseCSVLine(lines[0], sep).map(h => h.trim().toLowerCase().replace(/^"|"$/g, '').replace(/^\uFEFF/, ''));
  return lines.slice(1).map(l => {
    const v = parseCSVLine(l, sep);
    const o = {};
    headers.forEach((h, i) => { o[h] = (v[i] || '').trim().replace(/^"|"$/g, ''); });
    return o;
  });
}

function importRows(rows, targetDicts) {
  if (!rows.length) return 0;
  const aliases = {
    word: ['word', 'слово', 'term', 'термин'], tr: ['tr', 'translation', 'перевод', 'значение'],
    sections: ['sections', 'темы', 'тема', 'раздел', 'topic'], subtheme: ['subtheme', 'подтема', 'под темой', 'под-тема', 'subtopic'],
    tags: ['tags', 'теги', 'тег', 'метки', 'labels'],
    role: ['role', 'роль', 'роль в теме'], level: ['level', 'уровень', 'тег', 'tag', 'тег (уровень)'],
    transcription: ['transcription', 'транскрипция', 'ipa'], def: ['def', 'definition', 'толкование', 'определение', 'описание'],
    ex: ['ex', 'example', 'пример', 'примеры'], conjugation: ['conjugation', 'спряжение'],
    declension: ['declension', 'склонение'], syn: ['syn', 'synonyms', 'синонимы'],
    ant: ['ant', 'antonyms', 'антонимы'], hypo: ['hypo', 'род-вид', 'род–вид', 'hypernym', 'hypernyms'],
    deriv: ['deriv', 'derivation', 'словообразование', 'однокоренные'], rel: ['rel', 'related', 'связанные', 'связи']
  };
  const hs = Object.keys(rows[0]);
  const map = {};
  for (const key in aliases) {
    const found = hs.find(h => aliases[key].includes(h) || aliases[key].some(x => h.includes(x)));
    if (found) map[key] = found;
  }
  if (!map.word || !map.tr) { alert('Не найдены колонки "word" и "tr"!'); return 0; }

  const list = v => (v || '').split(/[,;|]/).map(s => s.trim()).filter(Boolean);
  let count = 0;
  const words = targetDicts[currentLang] || [];

  rows.forEach(r => {
    if (!r[map.word]) return;
    const w = makeWord({
      word: r[map.word], tr: r[map.tr], sections: list(r[map.sections]),
      tags: list(r[map.tags]),
      subtheme: r[map.subtheme] || '', role: r[map.role] || 'periphery', level: r[map.level] || '',
      transcription: r[map.transcription] || '', def: r[map.def] || '', ex: r[map.ex] || '',
      conjugation: r[map.conjugation] || '', declension: r[map.declension] || '',
      syn: list(r[map.syn]), ant: list(r[map.ant]), hypo: list(r[map.hypo]),
      deriv: list(r[map.deriv]), rel: list(r[map.rel])
    });
    const i = words.findIndex(x => x.id === w.id);
    if (i >= 0) words[i] = w; else words.push(w);
    count++;
  });
  targetDicts[currentLang] = words;
  return count;
}

function importPasted() {
  const t = document.getElementById('csvPaste').value;
  if (!t.trim()) { alert('Нечего импортировать'); return; }
  const n = importRows(parseTable(t), myDicts);
  document.getElementById('csvPaste').value = '';
  saveMyDict(); closeImportModal();
  if (dictMode === 'base') switchDictMode('my');
  alert('Импортировано в "Мой словарь": ' + n + ' слов.');
}

function importFile(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    const n = importRows(parseTable(ev.target.result), myDicts);
    saveMyDict(); closeImportModal();
    if (dictMode === 'base') switchDictMode('my');
    alert('Импортировано в "Мой словарь": ' + n + ' слов.');
    e.target.value = '';
  };
  r.readAsText(f, 'UTF-8');
}

function exportCSV() {
  const words = getWords();
  if (!words.length) { alert('Словарь пуст'); return; }
  const head = 'word,tr,sections,tags,subtheme,role,level,transcription,def,ex,conjugation,declension,syn,ant,hypo,deriv,rel';
  const rows = words.map(w => [
    w.word, w.tr, (w.sections||[]).join('|'), (w.tags||[]).join('|'), w.subtheme || '', w.role || '', w.level || '',
    w.transcription || '', w.def || '', w.ex || '', w.conjugation || '', w.declension || '',
    (w.syn||[]).join(', '), (w.ant||[]).join(', '), (w.hypo||[]).join(', '), (w.deriv||[]).join(', '), (w.rel||[]).join(', ')
  ].map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','));
  download('\ufeff' + [head, ...rows].join('\n'), `dictionary_${currentLang}.csv`, 'text/csv');
}

function exportJSON() {
  download(JSON.stringify(myDicts, null, 2), 'my_dictionaries_backup.json', 'application/json');
}

function download(content, name, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click();
}

/* ============ ГРАФ ============ */
const lvlColor = { A1: '#43e97b', A2: '#4facfe', B1: '#fa709a', B2: '#f093fb', C1: '#667eea', C2: '#455a64' };
let network = null;

function expandWordsWithStubs(words) {
  const existing = new Map(); words.forEach(w => existing.set(slugify(w.word), w));
  const stubs = [];
  const addRef = (ref, parentSections, parentSubtheme) => {
    if (!ref) return;
    const s = slugify(ref); if (!s || existing.has(s)) return;
    const secs = parentSections && parentSections.length ? parentSections : ['Без темы'];
    secs.forEach(sec => {
      const stubId = `stub_${slugify(sec)}_${s}`;
      if (stubs.some(x => x.id === stubId)) return;
      stubs.push(makeWord({ id: stubId, word: ref, tr: '—', sections: [sec], subtheme: parentSubtheme || '', role: 'periphery', __stub: true }));
    });
  };
  words.forEach(w => {
    (w.syn || []).forEach(ref => addRef(ref, w.sections, w.subtheme));
    (w.ant || []).forEach(ref => addRef(ref, w.sections, w.subtheme));
    (w.hypo || []).forEach(ref => addRef(ref, w.sections, w.subtheme));
    (w.deriv || []).forEach(ref => addRef(ref, w.sections, w.subtheme));
    (w.rel || []).forEach(ref => addRef(ref, w.sections, w.subtheme));
  });
  return words.concat(stubs);
}

function buildGraphData(words, opts) {
  const nodes = [], edges = [], byNorm = {};
  const onSec = opts.sec, onSyn = opts.syn, onAnt = opts.ant, onHypo = opts.hypo, onDeriv = opts.deriv, onRel = opts.rel;
  words.forEach(w => {
    byNorm[slugify(w.word)] = w.id;
    const isStub = !!w.__stub;
    nodes.push({
      id: w.id, label: w.word, shape: 'dot', size: isStub ? 10 : 16,
      color: isStub ? { background: 'rgba(149,165,166,.35)', border: 'rgba(149,165,166,.8)' } : { background: lvlColor[w.level] || '#95a5a6', border: '#fff' },
      font: { size: isStub ? 12 : 14, color: isStub ? 'rgba(255,255,255,.55)' : '#fff', italic: isStub ? { enabled: true } : undefined },
      title: isStub ? `${w.word} — нет карточки` : w.tr
    });
  });
  const secs = {};
  if (onSec) {
    words.forEach(w => {
      if (w.__stub) return;
      (w.sections || ['Без темы']).forEach(s => {
        if (!secs[s]) {
          secs[s] = 'sec_' + slugify(s);
          nodes.push({ id: secs[s], label: '📂 ' + s, shape: 'diamond', size: 14, color: { background: '#ffd700', border: '#fff' }, font: { size: 13, color: '#ffd700' } });
        }
        edges.push({ from: w.id, to: secs[s], color: { color: 'rgba(255,215,0,.2)' }, width: 1 });
      });
    });
  }
  const link = (from, arr, color, label, dashes) => (arr || []).forEach(t => {
    const to = byNorm[slugify(t)];
    if (to && to !== from) edges.push({ from, to, label, arrows: 'to', color: { color }, dashes, width: 2, font: { size: 10, color } });
  });
  words.forEach(w => {
    if (w.__stub) return;
    if (onSyn) link(w.id, w.syn, '#2ecc71', 'син', [5, 5]);
    if (onAnt) link(w.id, w.ant, '#e74c3c', 'ант', [8, 4]);
    if (onHypo) link(w.id, w.hypo, '#f39c12', 'род-вид', [2, 4]);
    if (onDeriv) link(w.id, w.deriv, '#9b59b6', 'словообр', [4, 2]);
    if (onRel) link(w.id, w.rel, '#4ecdc4', 'связ', false);
  });
  return { nodes, edges };
}

function renderGraph() {
  const graphTab = document.getElementById('graph');
  const container = document.getElementById('graphContainer');
  if (!graphTab || graphTab.classList.contains('hidden') || !container) return;
  if (typeof vis === 'undefined') { document.getElementById('graphInfo').innerHTML = '<p style="text-align:center;padding:20px;opacity:.7">⚠️ Библиотека vis-network не загрузилась.</p>'; return; }

  let words = getWords();
  if (!words.length) {
    document.getElementById('graphInfo').innerHTML = '<p style="text-align:center;padding:40px;opacity:.5">Добавьте слова, чтобы построить граф.</p>';
    if (network) { network.destroy(); network = null; }
    return;
  }
  words = expandWordsWithStubs(words);
  const chk = id => { const el = document.getElementById(id); return el ? el.checked : true; };
  const opts = { syn: chk('chkSyn'), ant: chk('chkAnt'), hypo: chk('chkHypo'), deriv: chk('chkDeriv'), rel: chk('chkRel'), sec: chk('chkSec') };
  const { nodes, edges } = buildGraphData(words, opts);

  if (network) network.destroy();
  network = new vis.Network(container, { nodes: new vis.DataSet(nodes), edges: new vis.DataSet(edges) }, {
    physics: { barnesHut: { gravitationalConstant: -12000, springLength: 220, springConstant: 0.04, avoidOverlap: 1 }, stabilization: { iterations: 300 } },
    interaction: { hover: true }
  });
  network.on('click', p => {
    if (p.nodes.length && !String(p.nodes[0]).startsWith('sec_') && !String(p.nodes[0]).startsWith('theme_')) showGraphCard(p.nodes[0]);
  });
}

function renderFieldGraph() {
  let words = getWords();
  const info = document.getElementById('graphInfo');
  const container = document.getElementById('graphContainer');
  if (!container || typeof vis === 'undefined') return;
  if (!words.length) {
    info.innerHTML = '<p style="text-align:center;padding:40px;opacity:.5">Добавьте слова.</p>';
    if (network) { network.destroy(); network = null; }
    return;
  }
  words = expandWordsWithStubs(words);
  const chosen = document.getElementById('fieldSectionSelect').value;

  const groups = {};
  words.forEach(w => (w.sections || ['Без темы']).forEach(s => { if (!groups[s]) groups[s] = []; groups[s].push(w); }));
  const sections = Object.keys(groups).sort();
  const visibleSections = chosen ? [chosen].filter(s => groups[s]) : sections;

  const nodes = [], edges = [], byNorm = {};
  words.forEach(w => { byNorm[slugify(w.word)] = w.id; });

  visibleSections.forEach(sec => {
    const themeId = 'theme_' + slugify(sec);
    nodes.push({ id: themeId, label: '🎯 ' + sec, shape: 'hexagon', size: 30, color: { background: '#667eea', border: '#fff' }, font: { size: 18, color: '#fff' } });

    groups[sec].forEach(w => {
      const isStub = !!w.__stub;
      if (!nodes.some(n => n.id === w.id)) {
        nodes.push({
          id: w.id, label: w.word, shape: 'dot', size: isStub ? 11 : (w.role === 'core' ? 26 : 15),
          color: isStub ? { background: 'rgba(149,165,166,.35)', border: 'rgba(149,165,166,.8)' } : (w.role === 'core' ? { background: '#ffd700', border: '#fff' } : { background: lvlColor[w.level] || '#95a5a6', border: '#fff' }),
          font: { size: isStub ? 12 : (w.role === 'core' ? 16 : 13), color: isStub ? 'rgba(255,255,255,.55)' : '#fff', italic: isStub ? { enabled: true } : undefined },
          title: isStub ? `${w.word} — нет карточки` : (w.tr + (w.role === 'core' ? ' ⭐ ядро' : ''))
        });
      }
      edges.push({ from: themeId, to: w.id, color: { color: w.role === 'core' ? '#ffd700' : 'rgba(255,255,255,.25)' }, width: w.role === 'core' ? 3 : 1, dashes: w.role === 'core' ? false : [4, 4] });
    });
  });

  const visibleIds = new Set(nodes.map(n => n.id));
  const explicitPairs = new Set();

  const link = (from, arr, color, label, dashes) => (arr || []).forEach(t => {
    const to = byNorm[slugify(t)];
    if (to && to !== from && visibleIds.has(from) && visibleIds.has(to)) {
      const actualTo = nodes.find(n => n.id === to)?.id;
      if (!actualTo) return;
      edges.push({ from, to: actualTo, label, arrows: 'to', color: { color }, dashes, width: 2, font: { size: 10, color } });
      explicitPairs.add(from + '|' + actualTo); explicitPairs.add(actualTo + '|' + from);
    }
  });

  visibleSections.forEach(sec => {
    groups[sec].forEach(w => {
      if (w.__stub) return;
      link(w.id, w.syn, '#2ecc71', 'син', [5, 5]); link(w.id, w.ant, '#e74c3c', 'ант', [8, 4]);
      link(w.id, w.hypo, '#f39c12', 'род-вид', [2, 4]); link(w.id, w.deriv, '#9b59b6', 'словообр', [4, 2]);
      link(w.id, w.rel, '#4ecdc4', 'связ', false);
    });
  });

  const addStruct = (a, b, color, width, dashes, label) => {
    if (!a || !b || a === b) return;
    const key = a + '|' + b;
    if (explicitPairs.has(key)) return;
    explicitPairs.add(key); explicitPairs.add(b + '|' + a);
    edges.push({ from: a, to: b, color: { color }, width, dashes, label: label || undefined, font: label ? { size: 10, color } : undefined, arrows: '' });
  };

  visibleSections.forEach(sec => {
    const list = groups[sec].filter(w => !w.__stub);
    const cores = list.filter(w => w.role === 'core');
    const periph = list.filter(w => w.role !== 'core');
    for (let i = 0; i < cores.length; i++) for (let j = i + 1; j < cores.length; j++) addStruct(cores[i].id, cores[j].id, 'rgba(255,215,0,.55)', 2, false);
    periph.forEach(p => {
      let target = cores.find(c => c.subtheme && p.subtheme && c.subtheme === p.subtheme) || cores[0];
      if (target) addStruct(target.id, p.id, 'rgba(255,215,0,.35)', 1.5, [3, 5]);
      else addStruct('theme_' + slugify(sec), p.id, 'rgba(255,255,255,.15)', 1, [2, 6]);
    });
    const bySub = {};
    periph.forEach(p => { const st = p.subtheme || '__none__'; if (!bySub[st]) bySub[st] = []; bySub[st].push(p); });
    Object.values(bySub).forEach(arr => {
      for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) addStruct(arr[i].id, arr[j].id, 'rgba(255,255,255,.18)', 1, [2, 6]);
    });
  });

  if (network) network.destroy();
  network = new vis.Network(container, { nodes: new vis.DataSet(nodes), edges: new vis.DataSet(edges) }, {
    physics: { barnesHut: { gravitationalConstant: -12000, springLength: 220, springConstant: 0.04, avoidOverlap: 1 }, stabilization: { iterations: 300 } },
    interaction: { hover: true }
  });
  network.on('click', p => { if (p.nodes.length && !String(p.nodes[0]).startsWith('theme_')) showGraphCard(p.nodes[0]); });
  info.innerHTML = `<h3>🎯 Тематическое поле${chosen ? ': ' + chosen : ' (все темы)'}</h3><p style="opacity:.75">Ядро (⭐) — крупные жёлтые узлы. Пунктир — периферия. Связи между словами показаны цветными стрелками.</p>`;
}

function showGraphCard(id) {
  const words = getWords();
  let w = words.find(x => x.id === id);
  let isStub = false;
  if (!w) { const all = expandWordsWithStubs(words); w = all.find(x => x.id === id); if (w && w.__stub) isStub = true; }
  if (!w) return;
  const info = document.getElementById('graphInfo');

  if (isStub) {
    info.innerHTML = `<h3>${w.word}</h3><p style="opacity:.7">Слово упомянуто в связях, но карточки пока нет.</p><div class="btn-group" style="justify-content:flex-start"><button class="btn btn-speak" onclick="speak('${w.word.replace(/'/g, "\\'")}')">🔊 Произнести</button><button class="btn btn-mode" onclick="prefillNewWordFromStub('${w.word.replace(/'/g, "\\'")}', '${(w.sections||[]).join(', ').replace(/'/g, "\\'")}')">➕ Создать карточку</button></div>`;
    return;
  }

  const tag = (arr, cls) => (arr && arr.length) ? `<div><b>${cls === 'syn' ? 'Синонимы' : cls === 'ant' ? 'Антонимы' : cls === 'hypo' ? 'Род–вид' : cls === 'deriv' ? 'Словообразование' : 'Связанные'}:</b> ${arr.map(t => `<span class="tag ${cls}">${t}</span>`).join('')}</div>` : '';
  info.innerHTML = `
    <h3>${w.word} — ${w.tr}</h3>
    ${w.transcription ? `<div style="opacity:.7;font-family:monospace">[${w.transcription}]</div>` : ''}
    ${w.def ? `<p style="margin:6px 0">💡 ${w.def}</p>` : ''}
    ${(w.sections || []).map(s => `<span class="badge">📂 ${s}</span>`).join(' ')}
    ${(w.tags || []).map(t => `<span class="badge">🏷️ ${t}</span>`).join(' ')}
    ${w.subtheme ? `<span class="badge">${w.subtheme}</span>` : ''}
    <span class="badge">${w.role === 'core' ? '⭐ ядро' : (w.role === 'periphery' ? '🔹 периферия' : '—')}</span>
    <span class="badge">${w.level || '—'}</span>
    ${w.ex ? `<p style="margin-top:8px;font-style:italic">«${w.ex}»</p>` : ''}
    ${w.conjugation ? `<p>🔄 ${w.conjugation}</p>` : ''}
    ${w.declension ? `<p>📐 ${w.declension}</p>` : ''}
    ${tag(w.syn, 'syn')}${tag(w.ant, 'ant')}${tag(w.hypo, 'hypo')}${tag(w.deriv, 'deriv')}${tag(w.rel, 'rel')}
    <div class="btn-group" style="justify-content:flex-start">
      <button class="btn btn-speak" onclick="speak('${w.word.replace(/'/g, "\\'")}')">🔊 Произнести</button>
      ${dictMode === 'my' ? `<button class="btn btn-mode" onclick="openEditModal('${w.id}')">✏️ Редактировать</button>` : ''}
    </div>`;
}

function prefillNewWordFromStub(word, sectionsStr) {
  openAddModal();
  document.getElementById('f_word').value = word;
  document.getElementById('f_sections').value = sectionsStr || '';
}

/* ============ СТАТИСТИКА ============ */
function updateStats() {
  const words = getWords();
  document.getElementById('totalWords').textContent = words.length;
  document.getElementById('learnedCount').textContent = learned.length;
  document.getElementById('streakCount').textContent = streak;
  document.getElementById('accuracy').textContent = (nTotal ? Math.round(nCorrect / nTotal * 100) : 0) + '%';
  document.getElementById('progressFill').style.width = (words.length ? Math.min(100, Math.round(learned.length / words.length * 100)) : 0) + '%';
}

async function loadLanguageCSV(lang) {
  try {
    const url = PROXY_URL + '?lang=' + lang + '&v=' + Date.now();
    console.log('Загружаю через прокси:', url);
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ошибка: ' + res.status);
    const text = await res.text();
    if (!text || text.trim() === '') throw new Error('Пустой ответ');
    const rows = parseTable(text);
    console.log('Строк получено:', rows.length);
    if (rows.length === 0) throw new Error('Не удалось распарсить строки');

    const tempDict = { [lang]: [] };
    const prevLang = currentLang;
    currentLang = lang;
    importRows(rows, tempDict);
    currentLang = prevLang;

    baseDicts[lang] = tempDict[lang];
    console.log('✅ Словарь ' + lang + ' загружен. Слов: ' + baseDicts[lang].length);
  } catch (err) {
    console.error('❌ Ошибка загрузки ' + lang + ':', err.message);
    if (!baseDicts[lang]) baseDicts[lang] = [];
  }
}

/* ============ СТАРТ ============ */
async function initApp() {
  document.getElementById('langSelect').value = currentLang;
  document.getElementById('searchLib').oninput = renderLibrary;
  document.getElementById('gameInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkGameInput(); });

  const tagSel = document.getElementById('tagFilter');
  if (tagSel) tagSel.onchange = renderLibrary;
  const secSel = document.getElementById('sectionFilter');
  if (secSel) secSel.onchange = renderLibrary;

  document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('active'); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
  });

  if ('speechSynthesis' in window) { loadVoices(); if (!voicesCache.length) speechSynthesis.onvoiceschanged = loadVoices; }
  
  switchDictMode(dictMode);
  await loadLanguageCSV(currentLang);
  
  refreshAll();
  nextCard();
  nextGame();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}