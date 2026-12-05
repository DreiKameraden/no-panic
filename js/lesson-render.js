/* =========================================================
   lesson-renderer.js — рендер JSON-уроков в #lessonContent
   Использует ТОЛЬКО существующие классы (.q, .q-num, .qt, .opt, .quiz-block, .quiz-btn, .quiz-stats)
   ========================================================= */

window.renderJsonLesson = function(data, container) {
  const root = document.createElement('div');
  root.className = 'json-lesson';

  // Шапка (если есть подзаголовок)
  if (data.subtitle) {
    const sub = document.createElement('p');
    sub.style.cssText = 'color: var(--muted); font-size: 15px; margin-bottom: 30px;';
    sub.textContent = data.subtitle;
    root.appendChild(sub);
  }

  // Поддержка плоского формата (если нет blocks, но есть questions)
  const blocks = data.blocks || (data.questions ? [{ 
    title: data.name || 'Вопросы', 
    theory: data.subtitle || '', 
    questions: data.questions 
  }] : []);

  let globalTotal = 0;

  blocks.forEach((block, bi) => {
    // Заголовок блока (h2, чтобы TOC его видел)
    const h2 = document.createElement('h2');
    h2.textContent = block.title || `Блок ${bi + 1}`;
    h2.id = 'block-' + bi;
    // Отступы как у заголовков в уроках
    h2.style.cssText = 'font-size: 24px; color: var(--accent); margin: 40px 0 15px; padding-bottom: 8px; border-bottom: 1px solid var(--border);';
    root.appendChild(h2);

    // Теория
    if (block.theory) {
      const theory = document.createElement('div');
      theory.style.cssText = 'background: var(--card-bg); border-left: 3px solid var(--accent); border-radius: 0 10px 10px 0; padding: 14px 18px; margin: 15px 0 20px; font-size: 15px; line-height: 1.7;';
      theory.innerHTML = block.theory;
      root.appendChild(theory);
    }

    // Контейнер блока (твой класс)
    const blockEl = document.createElement('div');
    blockEl.className = 'quiz-block';

    block.questions.forEach((q, qi) => {
      blockEl.appendChild(renderQuestion(q, bi, qi));
    });

    // Кнопка и статистика (твои классы)
    const footer = document.createElement('div');
    footer.style.cssText = 'display: flex; align-items: center; gap: 15px; margin-top: 20px;';
    
    const btn = document.createElement('button');
    btn.className = 'quiz-btn';
    btn.textContent = 'Проверить блок';
    btn.onclick = () => checkBlock(blockEl);
    
    const stats = document.createElement('span');
    stats.className = 'quiz-stats';
    
    footer.appendChild(btn);
    footer.appendChild(stats);
    blockEl.appendChild(footer);

    root.appendChild(blockEl);
    globalTotal += block.questions.length;
  });

  container.innerHTML = '';
  container.appendChild(root);

  // Глобальный счётчик внизу
  const globalStats = document.createElement('div');
  globalStats.id = 'jsonGlobalStats';
  globalStats.style.cssText = 'margin-top: 30px; padding: 16px; background: var(--card-bg); border: 1px solid var(--border); border-radius: 10px; text-align: center; font-weight: 600; color: var(--accent);';
  globalStats.textContent = `Всего вопросов: ${globalTotal}`;
  container.appendChild(globalStats);
};

/* ---------- Рендер одного вопроса (твои классы: .q, .q-num, .qt, .opt) ---------- */
function renderQuestion(q, bi, qi) {
  const wrap = document.createElement('div');
  wrap.className = 'q'; // Твой класс карточки
  wrap.dataset.type = q.type;
  wrap.dataset.qi = qi;

  // Номер вопроса
  const num = document.createElement('div');
  num.className = 'q-num';
  num.textContent = `Вопрос ${qi + 1}`;
  wrap.appendChild(num);

  // Текст вопроса
  const title = document.createElement('div');
  title.className = 'qt';
  title.innerHTML = q.q;
  wrap.appendChild(title);

  // Варианты ответов
  if (q.type === 'multiple_choice' || q.type === 'true_false') {
    const opts = document.createElement('div');
    opts.className = 'opts';
    
    const list = q.type === 'true_false'
      ? [{ text: '✅ Richtig', value: true }, { text: '❌ Falsch', value: false }]
      : q.opts.map((t, i) => ({ text: t, value: i }));

    const correctVal = q.type === 'true_false' ? q.answer : q.c;

    list.forEach(item => {
      const b = document.createElement('div'); // Твой класс .opt
      b.className = 'opt';
      b.textContent = item.text;
      b.dataset.correct = String(item.value === correctVal);
      b.onclick = () => pickOption(b);
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
  }

  else if (q.type === 'fill_blank') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'quiz-input';
    input.placeholder = 'Ваш ответ';
    input.style.cssText = 'background: rgba(0,0,0,0.3); border: 1.5px solid var(--border, #444); color: var(--text, #e5e5e5); padding: 8px 12px; border-radius: 8px; font-size: 15px; width: 100%; max-width: 300px; outline: none;';
    input.dataset.answer = (q.answer || '').toLowerCase();
    input.dataset.accept = JSON.stringify((q.accept || []).map(s => s.toLowerCase()));
    wrap.appendChild(input);
  }

  else if (q.type === 'multiple_select') {
    const opts = document.createElement('div');
    opts.className = 'opts';
    q.opts.forEach((text, i) => {
      const b = document.createElement('div');
      b.className = 'opt';
      b.textContent = text;
      b.dataset.value = String(i);
      b.onclick = () => toggleMulti(b);
      opts.appendChild(b);
    });
    wrap.dataset.correct = JSON.stringify(q.correct);
    wrap.appendChild(opts);
  }

  // Пояснение (появляется после ответа)
  if (q.explanation) {
    const expl = document.createElement('div');
    expl.className = 'explanation';
    expl.textContent = q.explanation;
    expl.style.cssText = 'display: none; margin-top: 12px; padding: 10px 14px; background: rgba(56,189,248,.08); border-left: 2px solid #38bdf8; border-radius: 0 8px 8px 0; font-size: 14px; color: #bae6fd; line-height: 1.6;';
    wrap.appendChild(expl);
  }

  return wrap;
}

/* ---------- Клик по варианту ---------- */
function pickOption(btn) {
  const q = btn.closest('.q');
  if (q.dataset.done) return;
  q.dataset.done = '1';

  const all = q.querySelectorAll('.opt');
  all.forEach(o => {
    o.style.pointerEvents = 'none';
    // Принудительная подсветка через inline-стили (не зависит от CSS)
    if (o.dataset.correct === 'true') {
      o.classList.add('ok');
      o.style.background = 'rgba(52, 211, 153, 0.20)';
      o.style.borderColor = '#34d399';
      o.style.color = '#bbf7d0';
    } else if (o === btn) {
      o.classList.add('no');
      o.style.background = 'rgba(239, 68, 68, 0.20)';
      o.style.borderColor = '#ef4444';
      o.style.color = '#fecaca';
    }
  });

  if (btn.dataset.correct === 'true') q.dataset.result = 'ok';
  else q.dataset.result = 'no';

  showExpl(q);
}

/* ---------- Мультивыбор ---------- */
function toggleMulti(btn) {
  const q = btn.closest('.q');
  if (q.dataset.done) return;
  btn.classList.toggle('selected');
  
  if (btn.classList.contains('selected')) {
    btn.style.background = 'rgba(56, 189, 248, 0.15)';
    btn.style.borderColor = '#38bdf8';
  } else {
    btn.style.background = '';
    btn.style.borderColor = '';
  }
}

/* ---------- Проверка блока ---------- */
function checkBlock(blockEl) {
  const questions = blockEl.querySelectorAll('.q');
  let correct = 0;
  let total = questions.length;

  questions.forEach(q => {
    const type = q.dataset.type;

    if (type === 'fill_blank') {
      const input = q.querySelector('.quiz-input');
      if (!input || q.dataset.done) {
        if (q.dataset.result === 'ok') correct++;
        return;
      }
      const user = input.value.trim().toLowerCase();
      const answer = input.dataset.answer;
      const accept = JSON.parse(input.dataset.accept || '[]');
      const ok = user === answer || accept.includes(user);
      input.disabled = true;
      // Используем твои классы для инпута
      input.classList.add(ok ? 'correct' : 'incorrect');
      q.dataset.done = '1';
      q.dataset.result = ok ? 'ok' : 'no';
      if (ok) correct++;
      showExpl(q);
    }

    else if (type === 'multiple_select') {
      const selected = Array.from(q.querySelectorAll('.opt.selected'));
      const correctArr = JSON.parse(q.dataset.correct || '[]');
      
      const selectedIndices = selected.map(o => parseInt(o.dataset.value));
      const ok = selectedIndices.length === correctArr.length &&
                 correctArr.every(c => selectedIndices.includes(c));
      
      q.querySelectorAll('.opt').forEach(o => {
        o.style.pointerEvents = 'none';
        const v = parseInt(o.dataset.value);
        
        if (correctArr.includes(v)) {
          o.classList.add('ok');
          o.style.background = 'rgba(52, 211, 153, 0.20)';
          o.style.borderColor = '#34d399';
          o.style.color = '#bbf7d0';
        } else if (selectedIndices.includes(v)) {
          o.classList.add('no');
          o.style.background = 'rgba(239, 68, 68, 0.20)';
          o.style.borderColor = '#ef4444';
          o.style.color = '#fecaca';
        }
      });
      
      q.dataset.done = '1';
      q.dataset.result = ok ? 'ok' : 'no';
      if (ok) correct++;
      showExpl(q);
    }

    else {
      if (q.dataset.result === 'ok') correct++;
    }
  });

  // Статистика блока (твой класс quiz-stats с span ok/err)
  const stats = blockEl.querySelector('.quiz-stats');
  const wrong = total - correct;
  stats.innerHTML = `<span class="ok">✓ ${correct}</span> <span class="err">✗ ${wrong}</span>`;

  if (correct === total && total > 0) {
    blockEl.style.borderColor = 'rgba(34,197,94,0.5)';
    blockEl.style.background = 'rgba(34,197,94,0.03)';
  }

  updateGlobalStats();
}

function showExpl(q) {
  const expl = q.querySelector('.explanation');
  if (expl) expl.style.display = 'block';
}

function updateGlobalStats() {
  const all = document.querySelectorAll('.q');
  let done = 0, ok = 0;
  all.forEach(q => {
    if (q.dataset.done) {
      done++;
      if (q.dataset.result === 'ok') ok++;
    }
  });
  const el = document.getElementById('jsonGlobalStats');
  if (el) el.textContent = `Отвечено: ${done} из ${all.length} · Правильно: ${ok}`;
}