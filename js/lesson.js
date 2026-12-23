/* =========================================
   lesson.js — Метаданные + Вкладки по H1 + Оглавление
   ========================================= */

const urlParams = new URLSearchParams(window.location.search);
const filePath = urlParams.get('file');
const section = urlParams.get('section');
const backUrl = urlParams.get('back') || (section ? `${section}/${section}.html` : 'index.html');

if (!filePath || !section) {
  document.getElementById('lessonContent').innerHTML = `<div class="error-box">❌ Ошибка: не указан файл или раздел в URL.</div>`;
  document.getElementById('lessonTitle').textContent = 'Ошибка';
} else {
  fetch(`${section}/manifest.json`)
    .then(res => {
      if (!res.ok) throw new Error(`Не найден файл ${section}/manifest.json`);
      return res.json();
    })
    .then(manifest => {
      const relPath = filePath.replace(`${section}/`, '');
      let found = null;

      for (const item of manifest.items || []) {
        if (item.material?.file === relPath) {
          found = { material: item.material, audio: item.audio || null };
          break;
        }
      }

      if (!found) throw new Error(`Материал "${relPath}" не найден в manifest.json`);
      const material = found.material;

      return fetch(filePath).then(res => {
        if (!res.ok) throw new Error(`Файл урока не найден: ${filePath}`);
        return res.text().then(text => ({ material, text, audio: found.audio }));
      });
    })
    .then(({ material, text, audio }) => {
      document.getElementById('lessonTitle').textContent = material.title || 'Урок';
      document.getElementById('lessonSubtitle').textContent = material.description || '';
      document.title = (material.title || 'Урок');

      const metaHtml = [];
      if (material.time) metaHtml.push(`<span class="meta-tag">⏱️ ${material.time} мин</span>`);
      if (material.type) metaHtml.push(`<span class="meta-tag">📂 ${material.type}</span>`);
      document.getElementById('lessonMeta').innerHTML = metaHtml.join(' ');

      const isJson = filePath.toLowerCase().endsWith('.json');
      if (isJson) {
        // JSON-урок — рендерим через lesson-render.js
        try {
          const data = JSON.parse(text);
          window.renderJsonLesson(data, document.getElementById('lessonContent'));
          buildTocTree();
        } catch (e) {
          document.getElementById('lessonContent').innerHTML =
            `<div class="error-box">❌ Ошибка в JSON: ${e.message}</div>`;
        }
      } else {
        // Markdown — с поддержкой вкладок по H1
        const cleanText = text.replace(/^---[\s\S]*?---\n/, '');
        const sections = splitMarkdownByH1(cleanText);
        const tabsEl = document.getElementById('lessonTabs');

        const renderSection = (sec) => {
          document.getElementById('lessonContent').innerHTML = marked.parse(sec.content || '');
          buildTocTree();
          initInteractiveQuiz();
        };

        if (sections.length > 1) {
          tabsEl.hidden = false;
          tabsEl.innerHTML = '';
          sections.forEach((sec, i) => {
            const btn = document.createElement('button');
            btn.className = 'lesson-tab' + (i === 0 ? ' active' : '');
            btn.textContent = sec.title || `Часть ${i + 1}`;
            btn.addEventListener('click', () => {
              tabsEl.querySelectorAll('.lesson-tab').forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              renderSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            tabsEl.appendChild(btn);
          });
          renderSection(sections[0]);
        } else {
          tabsEl.hidden = true;
          const textNoH1 = sections.length === 1
            ? sections[0].content
            : cleanText.replace(/^#\s+.+\n?/, '');
          document.getElementById('lessonContent').innerHTML = marked.parse(textNoH1);
          buildTocTree();
          initInteractiveQuiz();
        }
      }

      // 🎵 Аудио-док
      renderAudioDock(audio);

      const backLink = document.getElementById('backLink');
      const backBtn2 = document.getElementById('backBtn2');
      if (backLink) backLink.href = backUrl;
      if (backBtn2) backBtn2.href = backUrl;
    })
    .catch(err => {
      console.error(err);
      document.getElementById('lessonContent').innerHTML = `<div class="error-box">❌ ${err.message}</div>`;
      document.getElementById('lessonTitle').textContent = 'Ошибка загрузки';
    });
}

/* ===== ПОСТРОЕНИЕ ДЕРЕВА ОГЛАВЛЕНИЯ ===== */
function buildTocTree() {
  const content = document.getElementById('lessonContent');
  const listContainer = document.getElementById('tocList');
  if (!content || !listContainer) return;

  const headings = Array.from(content.querySelectorAll('h2, h3'));
  if (headings.length === 0) return;

  listContainer.innerHTML = '';

  let currentLi = null;
  let currentUl = null;

  headings.forEach((h, i) => {
    const id = slugifyHeading(h.textContent) || `heading-${i}`;
    h.id = id;

    const link = document.createElement('a');
    link.textContent = h.textContent;
    link.href = `#${id}`;

    if (h.tagName === 'H2') {
      currentLi = document.createElement('li');
      currentLi.appendChild(link);
      currentUl = document.createElement('ul');
      currentLi.appendChild(currentUl);
      listContainer.appendChild(currentLi);
    }
    else if (h.tagName === 'H3' && currentLi) {
      const subLi = document.createElement('li');
      subLi.appendChild(link);
      currentUl.appendChild(subLi);
    }
  });

  listContainer.querySelectorAll('ul').forEach(ul => {
    if (ul.children.length === 0) ul.remove();
  });

  const allLinks = Array.from(listContainer.querySelectorAll('a'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allLinks.forEach(a => {
          if (a.getAttribute('href') === `#${id}`) a.classList.add('active');
          else a.classList.remove('active');
        });
      }
    });
  }, { rootMargin: '-100px 0px -70% 0px' });

  headings.forEach(h => observer.observe(h));
}

function slugifyHeading(s) {
  const map = {
    а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ё:'yo', ж:'zh', з:'z', и:'i',
    й:'y', к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t',
    у:'u', ф:'f', х:'h', ц:'ts', ч:'ch', ш:'sh', щ:'sch', ъ:'', ы:'y', ь:'',
    э:'e', ю:'yu', я:'ya'
  };
  return (s || '').toString().toLowerCase().trim()
    .split('').map(ch => map[ch] !== undefined ? map[ch] : ch).join('')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');
}

/* ===== ИНТЕРАКТИВНЫЙ КВИЗ ===== */
function initInteractiveQuiz() {
  window.checkQuizBlock = function(btn) {
    const block = btn.closest('.quiz-block');
    const inputs = block.querySelectorAll('.quiz-input, .quiz-select');
    let correct = 0;
    let total = inputs.length;

    inputs.forEach(input => {
      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = input.dataset.answer.trim().toLowerCase();
      input.classList.remove('correct', 'incorrect');
      if (userAnswer === correctAnswer) {
        input.classList.add('correct');
        correct++;
      } else if (userAnswer !== '') {
        input.classList.add('incorrect');
      }
    });

    const statsSpan = block.querySelector('.quiz-stats');
    const wrong = total - correct;
    statsSpan.innerHTML = `<span class="ok">✓ ${correct}</span> <span class="err">✗ ${wrong}</span>`;

    if (correct === total && total > 0) {
      block.style.borderColor = 'rgba(34,197,94,0.5)';
      block.style.background = 'rgba(34,197,94,0.03)';
    }
  };
}

/* ===== АУДИО-ДОК ===== */
function renderAudioDock(audioMeta) {
  const dock = document.getElementById('audioDock');
  const player = document.getElementById('audioDockPlayer');
  const titleEl = document.getElementById('audioDockTitle');
  const artistEl = document.getElementById('audioDockArtist');
  const closeBtn = document.getElementById('audioDockClose');

  if (!dock || !player) return;

  if (!audioMeta || !audioMeta.src) {
    dock.hidden = true;
    document.body.classList.remove('audio-dock-open');
    return;
  }

  const finalSrc = audioMeta.src;
  const finalType = audioMeta.type || 'audio/mpeg';

  titleEl.textContent = audioMeta.title || 'Аудио';
  artistEl.textContent = audioMeta.artist || '';

  player.innerHTML = '';
  const source = document.createElement('source');
  source.src = finalSrc;
  source.type = finalType;
  player.appendChild(source);
  player.appendChild(document.createTextNode('Твой браузер не поддерживает аудио.'));

  dock.hidden = false;
  document.body.classList.add('audio-dock-open');
  player.load();

  if (closeBtn && !closeBtn.dataset.bound) {
    closeBtn.dataset.bound = '1';
    closeBtn.addEventListener('click', () => {
      player.pause();
      dock.hidden = true;
      document.body.classList.remove('audio-dock-open');
    });
  }
}

/* ===== РАЗБИВКА MD НА СЕКЦИИ ПО H1 ===== */
function splitMarkdownByH1(mdText) {
  const lines = mdText.split(/\r?\n/);
  const sections = [];
  let currentTitle = null;
  let currentLines = [];
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (/^```/.test(line.trim())) inCodeBlock = !inCodeBlock;

    const m = !inCodeBlock && line.match(/^#\s+(.+?)\s*#*\s*$/);

    if (m) {
      if (currentTitle !== null || currentLines.join('\n').trim()) {
        sections.push({
          title: currentTitle || 'Без названия',
          content: currentLines.join('\n').trim()
        });
      }
      currentTitle = m[1].trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }

  if (currentTitle !== null || currentLines.join('\n').trim()) {
    sections.push({
      title: currentTitle || 'Без названия',
      content: currentLines.join('\n').trim()
    });
  }

  if (sections.length === 0) return [{ title: null, content: mdText }];
  return sections;
}