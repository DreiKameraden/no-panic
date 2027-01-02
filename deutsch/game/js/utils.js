/* ============================================================
   UTILS.JS — универсальный движок ZEITSCHLEIFE
   v7.1: Подсказки после 3 ошибок, чистые подсказки
   ============================================================ */

/* ---------- СОСТОЯНИЕ ---------- */
const state = {
    phase: 'boot',
    collectedInfo: {},
    robotExplained: false,
    freezes: 0,
    score: 0,
    testsPassed: 0,
    totalAttempts: 0,
    errors: 0,
    hintUsed: false,
    timeFrozen: false,
    timerSeconds: 3600,
    activeTab: 'chat',
    robotUnread: 0,
    chatUnread: 0,
    currentTestFirstTry: true,
    currentInputFirstTry: true,
    pendingLesson: null,
    currentNPC: null,
    currentStepId: null,
    currentStepErrors: 0 // <-- СЧЕТЧИК ОШИБОК НА ТЕКУЩЕМ ШАГЕ
};

/* ---------- КОНФИГ ДНЯ ---------- */
let CONFIG = {
    dayTag: 'TAG 1',
    chatHeader: '◈ КАНАЛ СВЯЗИ',
    bootMessages: ['ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ...'],
    npcs: {},
    maxScore: 0,
    threshold: 0,
    thresholdPercent: 0.7,
    nextUrl: null,
    nextLabel: '▶ ПЕРЕХОД',
    finalTitle: null,
    finalRows: () => [],
    pointsPerTest: 20,
    awardAlways: false,
    _allSteps: [],
    _lessons: {},
    _onFinal: null,
    onAskRobot: null
};

/* ============================================================
   ПРОГРЕСС ДНЕЙ
   ============================================================ */
const COMPLETED_KEY = 'zeitschleife_completed';
const TOTAL_DAYS = 10;

function getCompletedDays() {
    try { return JSON.parse(localStorage.getItem(COMPLETED_KEY) || '[]'); }
    catch { return []; }
}

function markDayCompleted(tag) {
    const days = getCompletedDays();
    const n = parseInt(tag, 10);
    if (n && !days.includes(n)) {
        days.push(n);
        days.sort((a, b) => a - b);
        localStorage.setItem(COMPLETED_KEY, JSON.stringify(days));
    }
}

function isDayUnlocked(tag) {
    const n = parseInt(tag, 10);
    if (n <= 1) return true;
    return getCompletedDays().includes(n - 1);
}

function resetProgress() { localStorage.removeItem(COMPLETED_KEY); }

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */
function initGame(config) {
    CONFIG = { ...CONFIG, ...config };

    if (CONFIG._lessons && Object.keys(CONFIG._lessons).length) {
        const totalTests = Object.values(CONFIG._lessons).reduce((sum, l) => sum + l.tests.length, 0);
        CONFIG.maxScore = totalTests * CONFIG.pointsPerTest;
    }

    if (!CONFIG.threshold && CONFIG.maxScore) {
        CONFIG.threshold = Math.floor(CONFIG.maxScore * CONFIG.thresholdPercent);
    }

    CONFIG._allSteps = config.allSteps || CONFIG._allSteps || [];

    document.title = `ZEITSCHLEIFE // ${CONFIG.dayTag}`;
    const dayTagEl = document.getElementById('day-tag');
    if (dayTagEl) dayTagEl.innerText = `// ${CONFIG.dayTag}`;
    const chatHeaderEl = document.getElementById('main-chat-header');
    if (chatHeaderEl) chatHeaderEl.innerText = CONFIG.chatHeader;

    bindGlobalEvents();
    bootSequence();
}

/* ============================================================
   ПРОКРУТКА
   ============================================================ */
function scrollToBottom(container, force = false) {
    if (!container) return;
    if (!force && container.scrollHeight - container.scrollTop - container.clientHeight >= 100) return;
    
    const doScroll = () => { container.scrollTop = container.scrollHeight; };
    doScroll();
    requestAnimationFrame(doScroll);
    setTimeout(doScroll, 50);
    setTimeout(doScroll, 150);
}

/* ============================================================
   СООБЩЕНИЯ
   ============================================================ */
function addMainMessage(type, text, translation) {
    const container = document.getElementById('main-messages');
    if (!container) return;
    const msg = document.createElement('div');
    msg.className = `msg ${type}`;

    const entity = CONFIG.npcs?.[type] || (type === 'npc' ? CONFIG.npcs?.[state.currentNPC] : null);

    if (entity) {
        msg.setAttribute('data-npc', type === 'npc' ? state.currentNPC : type);
        if (entity.color) msg.style.setProperty('--npc-color', entity.color);
        if (entity.bg) msg.style.setProperty('--npc-bg', entity.bg);
        if (entity.bgLight) msg.style.setProperty('--npc-bg-light', entity.bgLight);
    }

    const avatar = entity?.emoji || '👤';
    const displayName = entity?.name || '';
    const senderHtml = displayName ? `<div class="msg-sender">${displayName}</div>` : '';

    let translateHtml = '';
    if (translation) {
        const safe = String(translation).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
        translateHtml = `<button class="translate-btn" onclick="showTranslation(this, '${safe}')">🌐</button>`;
    }

    msg.innerHTML = `
        <div class="msg-avatar">${avatar}</div>
        <div class="msg-body">
            ${senderHtml}
            <div class="msg-text">${text}</div>
            ${translateHtml}
        </div>
    `;
    container.appendChild(msg);
    scrollToBottom(container);

    if (type !== 'user' && state.activeTab !== 'chat') {
        state.chatUnread++;
        updateChatBadge();
    }
}

function showTranslation(btn, translation) {
    const body = btn.parentElement;
    const box = document.createElement('div');
    box.className = 'translation-box';
    box.innerHTML = translation;
    body.appendChild(box);
    btn.style.display = 'none';
}

function addRobotMessage(text, showBadge = true) {
    const container = document.getElementById('robot-messages');
    if (!container) return;
    const msg = document.createElement('div');
    msg.className = 'msg robot';
    msg.innerHTML = `
        <div class="msg-avatar">🤖</div>
        <div class="msg-body">
            <div class="msg-sender">ASSISTENT-404</div>
            <div class="msg-text">${text}</div>
        </div>
    `;
    container.appendChild(msg);
    scrollToBottom(container);

    if (showBadge && state.activeTab !== 'robot') {
        state.robotUnread++;
        updateRobotBadge();
    }
}

function updateRobotBadge() {
    const badge = document.getElementById('robot-badge');
    if (!badge) return;
    if (state.robotUnread > 0) {
        badge.innerText = state.robotUnread > 9 ? '9+' : state.robotUnread;
        badge.classList.add('show');
    } else {
        badge.classList.remove('show');
    }
}

function updateChatBadge() {
    const badge = document.getElementById('chat-badge');
    if (!badge) return;
    if (state.chatUnread > 0) {
        badge.innerText = state.chatUnread > 9 ? '9+' : state.chatUnread;
        badge.classList.add('show');
    } else {
        badge.classList.remove('show');
    }
}

/* ============================================================
   ПОДСКАЗКА (ручная, по кнопке 💡)
   ============================================================ */
function showHint() {
    if (state.phase !== 'dialogue') return;
    const step = (CONFIG._allSteps || []).find(s => s.id === state.currentStepId);
    if (!step) return;
    addRobotMessage(`💡 Подсказка: <strong>${step.hint || '—'}</strong>`);
    state.hintUsed = true;
    state.currentInputFirstTry = false;
    state.currentStepErrors = 0; // Сбрасываем счетчик после ручной подсказки
}

/* ============================================================
   УРОКИ
   ============================================================ */
async function runLesson(lessonData, onDone) {
    if (lessonData.header) {
        addRobotMessage(lessonData.header);
        await sleep(500);
    }
    if (lessonData.grammar) {
        addRobotMessage(lessonData.grammar);
        await sleep(500);
    }
    const total = lessonData.tests.length;
    for (let i = 0; i < total; i++) {
        const test = lessonData.tests[i];
        await new Promise(resolve => addTestToRobot(test.q, test.options, resolve, i + 1, total));
        await sleep(400);
    }
    await sleep(500);
    finishLesson(lessonData.num, lessonData.title, onDone);
}

function finishLesson(lessonNum, topicName, onDone) {
    if (state.robotExplained) state.robotExplained[lessonNum] = true;
    
    const lessonData = CONFIG._lessons[lessonNum];
    if (lessonData && lessonData.grammar) {
        const currentDay = parseInt(String(CONFIG.dayTag).replace(/[^0-9]/g, '')) || 1;
        saveGrammarToNotebook(currentDay, lessonNum, lessonData.title || topicName, lessonData.grammar);
    }
    
    addRobotMessage(`✅ <strong>Часть ${lessonNum} изучена: ${topicName}!</strong> Теперь общайся с собеседником.<br><br>💡 Если забудешь — нажми 💡 ПОДСКАЗКА.`);
    enableAskRobot(true, 'МОЖЕТЕ ОБЩАТЬСЯ');

    setTimeout(() => { if (typeof onDone === 'function') onDone(); }, 800);
}

/* ============================================================
   ТАБЫ
   ============================================================ */
function switchTab(tab) {
    state.activeTab = tab;
    const chatPanel = document.getElementById('main-chat');
    const robotPanel = document.getElementById('robot-panel');
    const inputPanel = document.getElementById('input-panel');
    const robotFooter = document.getElementById('robot-footer');

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    if (tab === 'chat') {
        chatPanel.classList.remove('hidden-mobile');
        robotPanel.classList.remove('active-mobile');
        inputPanel.style.display = 'flex';
        robotFooter.classList.remove('active-mobile');
        state.chatUnread = 0;
        updateChatBadge();
        scrollToBottom(document.getElementById('main-messages'), true);
    } else {
        chatPanel.classList.add('hidden-mobile');
        robotPanel.classList.add('active-mobile');
        inputPanel.style.display = 'none';
        robotFooter.classList.add('active-mobile');
        state.robotUnread = 0;
        updateRobotBadge();
        scrollToBottom(document.getElementById('robot-messages'), true);
    }
}

/* ============================================================
   НОРМАЛИЗАЦИЯ И ПРОВЕРКА
   ============================================================ */
function normalizeText(text) {
    return text.toLowerCase().replace(/[.,!?;:«»"()]/g, '').replace(/ß/g, 'ss').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').trim();
}

function matchesKeywords(text, keywords) {
    if (!keywords || !keywords.length) return false;
    const normalized = normalizeText(text);
    return keywords.some(kw => normalized.includes(normalizeText(kw)));
}

function checkAnswer(text, step) {
    const normalized = normalizeText(text);

    if (!step.check) {
        return {
            ok: matchesKeywords(text, step.keywords),
            npcReply: '??? Ich verstehe nicht. Kannst du das wiederholen?',
            robotReply: null // <-- УБРАНА ПОДСКАЗКА
        };
    }

    const { type, target, hint, keywords } = step.check;

    if (type === 'search' || type === 'sentence') {
        const allWordsPresent = target.every(word => normalized.includes(normalizeText(word)));
        if (!allWordsPresent) {
            const missingCount = target.filter(word => !normalized.includes(normalizeText(word))).length;
            return { 
                ok: false, 
                npcReply: 'Nicht ganz. Achte auf alle notwendigen Wörter.', 
                robotReply: null, // <-- УБРАНА ПОДСКАЗКА
                missingCount: missingCount // <-- ДОБАВЛЕНО ДЛЯ СЧЕТЧИКА
            };
        }
        return { ok: true };
    }

    if (type === 'fixError') {
        return { 
            ok: keywords.some(c => normalized.includes(normalizeText(c))), 
            npcReply: 'Nein, das ist nicht die Korrektur. Versuch es noch einmal.', 
            robotReply: null // <-- УБРАНА ПОДСКАЗКА
        };
    }

    if (type === 'translate') {
        return { 
            ok: matchesKeywords(text, keywords), 
            npcReply: 'Nicht ganz. Versuch es noch einmal.', 
            robotReply: null // <-- УБРАНА ПОДСКАЗКА
        };
    }

    return { ok: false, npcReply: '???', robotReply: null };
}

/* ============================================================
   ПОКАЗ СООБЩЕНИЙ ШАГА
   ============================================================ */
async function showStepMessages(step) {
    if (!step.messages || !step.messages.length) {
        await sleep(800);
        return;
    }

    const container = document.getElementById('main-messages');
    if (!container) return;

    for (const msg of step.messages) {
        if (msg.type === 'system' || msg.type === 'verter' || msg.type === 'verter_glitch' || msg.type === 'verter_unknown') {
            if (msg.crackScreen) {
                document.body.classList.add('screen-cracked');
                setTimeout(() => document.body.classList.remove('screen-cracked'), 4000);
            }
            addMainMessage(msg.type, msg.text, msg.text_tr);
            await sleep(1200);
            continue;
        }

        const entity = CONFIG.npcs?.[msg.type] || (msg.type === 'npc' ? CONFIG.npcs?.[state.currentNPC] : null);
        const avatar = entity?.emoji || '👤';

        const typing = document.createElement('div');
        typing.className = `msg ${msg.type} typing-indicator`;
        typing.innerHTML = `<div class="msg-avatar">${avatar}</div><div class="msg-body"><div class="msg-text">печатает...</div></div>`;
        container.appendChild(typing);
        scrollToBottom(container, true);

        const textLength = (msg.text || '').replace(/<[^>]*>/g, '').length;
        const typingDelay = Math.min(3000, Math.max(1000, textLength * 30));
        await sleep(typingDelay);

        typing.remove();
        addMainMessage(msg.type, msg.text, msg.text_tr);
        await sleep(400);
    }
}

/* ============================================================
   ИНТЕРПРЕТАТОР СЦЕНАРИЯ
   ============================================================ */
function resolveNext(step) {
    if (!step) return null;
    if (step.next) {
        const explicit = CONFIG._allSteps.find(s => s.id === step.next);
        if (explicit) return explicit;
    }
    const idx = CONFIG._allSteps.findIndex(s => s.id === step.id);
    if (idx === -1) return null;
    for (let i = idx + 1; i < CONFIG._allSteps.length; i++) {
        if (CONFIG._allSteps[i]) return CONFIG._allSteps[i];
    }
    return null;
}

async function goNext(step, onFinal) {
    const next = resolveNext(step);
    if (!next) {
        if (onFinal) await onFinal();
        return;
    }

    if (typeof next.onEnter === 'function') next.onEnter();

    state.currentStepId = next.id;
    state.currentStepErrors = 0; // <-- СБРОС СЧЕТЧИКА ОШИБОК
    if (next.npc) state.currentNPC = next.npc;

    if (next.lesson) {
        state.phase = 'await_robot';
        state.pendingLesson = next.lesson;
        addMainMessage('verter', 'Обнаружен пробел в знаниях. Обратитесь к ассистенту.');
        addRobotMessage('🤖 <strong>Обнаружен пробел в знаниях.</strong> Нажмите «ОБУЧЕНИЕ», чтобы начать урок.');
        await sleep(800);
        enableAskRobot(true, 'НАЖМИТЕ ДЛЯ ОБУЧЕНИЯ');
        return;
    }

    if (next.choices) {
        await showStepMessages(next);
        showChoices(next, null, onFinal);
        return;
    }

    await showStepMessages(next);

    const hasCheck = !!next.check;
    const hasKeywords = next.keywords && next.keywords.length > 0;

    if (hasCheck || hasKeywords) {
        state.phase = 'dialogue';
        enableInput(next.context || '📝 Продолжай');
        return;
    }

    await sleep(800);
    await goNext(next, onFinal);
}

/* ============================================================
   CHOICES И ТЕСТЫ
   ============================================================ */
async function showChoices(step, onChoice, onFinal) {
    const container = document.getElementById('main-messages');
    if (!container) return;
    const block = document.createElement('div');
    block.className = 'msg system';
    const npcEmoji = CONFIG.npcs?.[step.npc]?.emoji || '🎭';
    
    block.innerHTML = `
        <div class="msg-avatar">${npcEmoji}</div>
        <div class="msg-body">
            <div class="test-block">
                <div class="test-q">${step.question || 'Выбери ответ:'}</div>
                <div class="test-opts">
                    ${step.choices.map((c, i) => `<button class="test-opt" data-idx="${i}">${c.text}</button>`).join('')}
                </div>
            </div>
        </div>
    `;
    container.appendChild(block);
    scrollToBottom(container, true);

    block.querySelectorAll('.test-opt').forEach(btn => {
        btn.onclick = async () => {
            const idx = parseInt(btn.dataset.idx);
            const choice = step.choices[idx];

            block.querySelectorAll('.test-opt').forEach(b => b.classList.add('locked'));
            block.style.transition = 'opacity 0.4s ease';
            block.style.opacity = '0';
            setTimeout(() => block.remove(), 400);

            addMainMessage('user', choice.text);
            await sleep(800);

            if (step.freezeOnChoice && choice.correct === false) {
                freezeTime();
                await sleep(3200);
            }

            if (onChoice) await onChoice(choice);
            await goNext({ id: step.id, next: choice.next }, onFinal);
        };
    });
}

function showTest(opts) {
    state.currentTestFirstTry = true;
    const container = document.getElementById(opts.container || 'robot-messages');
    if (!container) return;
    const block = document.createElement('div');

    let inner;
    if (opts.container === 'main-messages') {
        block.className = 'msg system';
        inner = `
            <div class="msg-avatar">${opts.avatar || '⚠'}</div>
            <div class="msg-body">
                <div class="test-block">
                    <div class="test-q">${opts.question}</div>
                    <div class="test-opts">
                        ${opts.options.map((opt, i) => `<button class="test-opt" data-idx="${i}">${opt.text}</button>`).join('')}
                    </div>
                </div>
            </div>
        `;
    } else {
        block.className = 'test-block';
        inner = `
            <div class="test-progress">ТЕСТ ${opts.testIdx} / ${opts.totalTests}</div>
            <div class="test-q">${opts.question}</div>
            <div class="test-opts">
                ${opts.options.map((opt, i) => `<button class="test-opt" data-idx="${i}">${opt.text}</button>`).join('')}
            </div>
        `;
    }

    block.innerHTML = inner;
    container.appendChild(block);
    scrollToBottom(container, true);

    block.querySelectorAll('.test-opt').forEach(btn => {
        btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx);
            const isCorrect = opts.options[idx].correct;
            const buttons = block.querySelectorAll('.test-opt');
            state.totalAttempts++;

            if (isCorrect) {
                buttons[idx].classList.add('correct');
                buttons.forEach(b => b.classList.add('locked'));
                state.testsPassed++;
                if (opts.points && (CONFIG.awardAlways || state.currentTestFirstTry)) state.score += opts.points;
                updateStats();
                if (opts.onCorrect) opts.onCorrect();
                setTimeout(() => {
                    block.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    block.style.opacity = '0';
                    block.style.transform = 'scale(0.95)';
                    setTimeout(() => block.remove(), 400);
                }, 600);
            } else {
                buttons[idx].classList.add('wrong');
                buttons[idx].classList.add('locked');
                state.errors++;
                state.currentTestFirstTry = false;
                updateStats();
                if (opts.freezeOnWrong) freezeTime();
                if (opts.onWrong) opts.onWrong();
            }
        };
    });
}

function addTestToRobot(question, options, callback, testIdx, totalTests) {
    showTest({
        container: 'robot-messages',
        avatar: '🤖',
        question, options,
        points: CONFIG.pointsPerTest,
        testIdx, totalTests,
        onCorrect: () => {
            const award = CONFIG.awardAlways || state.currentTestFirstTry;
            addRobotMessage(award ? `✅ Верно! <strong>+${CONFIG.pointsPerTest} очков</strong>` : '✅ Верно! (Очки не начислены — были ошибки)');
            if (callback) setTimeout(callback, 600);
        },
        onWrong: () => addRobotMessage('❌ Неверно. Попробуйте другой вариант.')
    });
}

/* ============================================================
   СТАТИСТИКА / INPUT / ASK / ТАЙМЕР
   ============================================================ */
function updateStats() {
    const scoreEl = document.getElementById('score');
    if (scoreEl) scoreEl.innerText = state.score;
    const freezesEl = document.getElementById('freezes');
    if (freezesEl) freezesEl.innerText = state.freezes;
    const errorsEl = document.getElementById('errors');
    if (errorsEl) {
        errorsEl.innerText = state.errors;
        errorsEl.classList.toggle('danger', state.errors > 0);
    }
}

function setInputContext(text) {
    const ctx = document.getElementById('input-context');
    if (!ctx) return;
    if (text) { ctx.innerHTML = text; ctx.style.display = 'block'; }
    else { ctx.style.display = 'none'; }
}

function enableInput(context) {
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const hintBtn = document.getElementById('hint-btn');
    if (!input || !sendBtn || !hintBtn) return;
    input.disabled = false;
    input.placeholder = 'Напишите на немецком...';
    input.value = '';
    sendBtn.disabled = false;
    hintBtn.disabled = false;
    setInputContext(context);
    if (window.innerWidth > 900) setTimeout(() => input.focus(), 100);
}

function disableInput() {
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const hintBtn = document.getElementById('hint-btn');
    if (input) input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;
    if (hintBtn) hintBtn.disabled = true;
    setInputContext(null);
}

function enableAskRobot(enabled, statusText) {
    const btn = document.getElementById('robot-ask-btn');
    if (btn) btn.disabled = !enabled;
    if (statusText) {
        const status = document.getElementById('robot-status');
        if (status) status.innerText = statusText;
    }
}

function startTimer() {
    setInterval(() => {
        if (state.timeFrozen || state.timerSeconds <= 0) return;
        state.timerSeconds--;
        const min = Math.floor(state.timerSeconds / 60);
        const sec = state.timerSeconds % 60;
        const timerEl = document.getElementById('timer');
        if (timerEl) timerEl.innerText = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }, 1000);
}

function freezeTime() {
    if (state.timeFrozen) return;
    state.freezes++;
    updateStats();
    state.timeFrozen = true;
    const overlay = document.getElementById('freeze-overlay');
    if (overlay) overlay.classList.add('active');
    setTimeout(() => {
        if (overlay) overlay.classList.remove('active');
        state.timeFrozen = false;
    }, 3000);
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/* ============================================================
   BOOT И ФИНАЛ
   ============================================================ */
async function bootSequence() {
    const bootText = document.getElementById('boot-text');
    for (const msg of CONFIG.bootMessages) {
        if (bootText) bootText.innerText = msg;
        await sleep(700);
    }
    await sleep(500);
    const bootScreen = document.getElementById('boot-screen');
    if (bootScreen) bootScreen.style.display = 'none';
    const mainContainer = document.getElementById('main-container');
    if (mainContainer) mainContainer.classList.add('active');
    startTimer();
    if (typeof CONFIG.onBoot === 'function') CONFIG.onBoot();
}

function showFinalStats() {
    const fsTitle = document.getElementById('fs-title');
    if (fsTitle) fsTitle.innerText = CONFIG.finalTitle || `◢ ${CONFIG.dayTag} ABGESCHLOSSEN ◣`;

    const fsRows = document.getElementById('fs-rows');
    if (fsRows) {
        fsRows.innerHTML = CONFIG.finalRows().map(r => `<div class="final-row"><span class="final-label">${r.label}</span><span class="final-value">${r.value}</span></div>`).join('');
    }

    const condThreshold = document.getElementById('cond-threshold');
    if (condThreshold) condThreshold.innerText = CONFIG.threshold;

    const scoreOk = CONFIG.maxScore === 0 || state.score >= CONFIG.threshold;
    const maxFreezesAllowed = CONFIG.maxFreezes !== undefined ? CONFIG.maxFreezes : 0;
    const freezesOk = state.freezes <= maxFreezesAllowed;
    const canProceed = scoreOk && freezesOk && CONFIG.nextUrl;

    const condScore = document.getElementById('cond-score');
    const condFreezes = document.getElementById('cond-freezes');
    const lockReason = document.getElementById('lock-reason');
    const nextBtn = document.getElementById('next-btn');

    if (condScore) {
        condScore.innerText = scoreOk ? `✓ (${state.score}/${CONFIG.threshold})` : `✗ (${state.score}/${CONFIG.threshold})`;
        condScore.className = scoreOk ? 'status-ok' : 'status-fail';
    }
    if (condFreezes) {
        condFreezes.innerText = freezesOk ? '✓ (0)' : `✗ (${state.freezes})`;
        condFreezes.className = freezesOk ? 'status-ok' : 'status-fail';
    }

    if (nextBtn) {
        if (canProceed) {
            nextBtn.classList.remove('locked');
            nextBtn.onclick = null;
            nextBtn.setAttribute('href', CONFIG.nextUrl);
            nextBtn.innerText = CONFIG.nextLabel;
            if (lockReason) lockReason.style.display = 'none';
            const currentTag = new URLSearchParams(location.search).get('tag');
            if (currentTag) markDayCompleted(currentTag);
        } else {
            nextBtn.classList.add('locked');
            nextBtn.onclick = (e) => e.preventDefault();
            nextBtn.removeAttribute('href');
            nextBtn.innerText = CONFIG.nextUrl ? CONFIG.nextLabel : '◼ КОНЕЦ';
            const reasons = [];
            if (!scoreOk) reasons.push(`Недостаточно очков: ${state.score} из ${CONFIG.threshold}`);
            if (!freezesOk) reasons.push(`Заморозок: ${state.freezes} (максимум: ${maxFreezesAllowed})`);
            if (lockReason) {
                lockReason.innerHTML = reasons.length ? '🔒 <strong>Переход заблокирован:</strong><br>• ' + reasons.join('<br>• ') : '';
                lockReason.style.display = reasons.length ? 'block' : 'none';
            }
        }
    }

    const reloadDayBtn = document.getElementById('reload-day-btn');
    if (reloadDayBtn) reloadDayBtn.onclick = reloadDay;

    const reloadSystemBtn = document.getElementById('reload-system-btn');
    if (reloadSystemBtn) {
        if (!canProceed) {
            reloadSystemBtn.classList.remove('hidden');
            reloadSystemBtn.onclick = reloadSystem;
        } else {
            reloadSystemBtn.classList.add('hidden');
            reloadSystemBtn.onclick = null;
        }
    }

    document.getElementById('final-stats')?.classList.add('active');
}

function reloadDay() {
    const currentTag = new URLSearchParams(location.search).get('tag') || '1';
    const days = getCompletedDays().filter(d => d !== parseInt(currentTag, 10));
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(days));
    location.href = `tags.html?tag=${currentTag}`;
}

function reloadSystem() {
    if (!confirm('Перезагрузить систему? Весь прогресс будет потерян.')) return;
    resetProgress();
    location.href = 'index.html';
}

/* ============================================================
   ЗАПУСК СЦЕНАРИЯ
   ============================================================ */
function askRobot() { if (CONFIG.onAskRobot) CONFIG.onAskRobot(); }

function submitInput() {
    const input = document.getElementById('user-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text || state.phase !== 'dialogue') return;
    if (CONFIG.onSubmitInput) CONFIG.onSubmitInput(text);
}

function bindGlobalEvents() {
    const input = document.getElementById('user-input');
    if (input) {
        input.addEventListener('keypress', e => {
            if (e.key === 'Enter' && !document.getElementById('send-btn')?.disabled) submitInput();
        });
    }
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            document.getElementById('main-chat')?.classList.remove('hidden-mobile');
            document.getElementById('robot-panel')?.classList.remove('active-mobile');
            document.getElementById('input-panel') && (document.getElementById('input-panel').style.display = 'flex');
            document.getElementById('robot-footer')?.classList.remove('active-mobile');
        }
    });
    let lastTouchEnd = 0;
    document.addEventListener('touchend', e => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) e.preventDefault();
        lastTouchEnd = now;
    }, false);
}

function startScenario(options) {
    const { scenario, lessons, onFinal, config } = options;
    CONFIG._allSteps = scenario;
    CONFIG._lessons = lessons || {};
    CONFIG._onFinal = onFinal;

    CONFIG.onAskRobot = () => {
        if (state.phase !== 'await_robot' || !state.pendingLesson) return;
        const lessonNum = state.pendingLesson;
        state.pendingLesson = null;
        enableAskRobot(false, 'ОБУЧЕНИЕ В ПРОЦЕССЕ...');
        const lesson = CONFIG._lessons[lessonNum];
        if (!lesson) { console.warn(`⚠ Урок ${lessonNum} не найден.`); enableAskRobot(true, 'МОЖЕТЕ ОБЩАТЬСЯ'); return; }
        const lessonStep = scenario.find(s => s.lesson === lessonNum);
        if (!lessonStep) { console.warn(`⚠ Шаг с уроком ${lessonNum} не найден.`); enableAskRobot(true, 'МОЖЕТЕ ОБЩАТЬСЯ'); return; }
        runLesson(lesson, () => goNext(lessonStep, onFinal));
    };

    CONFIG.onSubmitInput = async (text) => {
        addMainMessage('user', text);
        document.getElementById('user-input').value = '';
        disableInput();
        const step = (CONFIG._allSteps || []).find(s => s.id === state.currentStepId);
        if (!step) return;
        if (step.choices) { showChoices(step, null, onFinal); return; }
        const result = checkAnswer(text, step);
        if (!result.ok) {
            state.currentStepErrors++; // <-- УВЕЛИЧИВАЕМ СЧЕТЧИК ОШИБОК
            
            addMainMessage('npc', result.npcReply);
            
            // ПОДСКАЗКА ПОСЛЕ 3 ОШИБОК
            if (state.currentStepErrors >= 3 && step.hint) {
                addRobotMessage(`💡 <strong>Подсказка:</strong> ${step.hint}`);
                state.hintUsed = true;
                state.currentStepErrors = 0; // Сбрасываем, чтобы не спамить
            } else if (state.currentStepErrors < 3) {
                addRobotMessage(`❌ Неверно. Попытка ${state.currentStepErrors} из 3. Попробуй ещё раз.`);
            }
            
            state.phase = 'dialogue';
            enableInput(step.context);
            return;
        }
        // Если ответ верный — сбрасываем счетчик
        state.currentStepErrors = 0;
        await goNext(step, onFinal);
    };

    CONFIG.onBoot = async () => {
        state.phase = 'intro';
        state.collectedInfo = {};
        state.robotExplained = { 1: false, 2: false, 3: false };
        const firstStep = scenario && scenario.length ? scenario[0] : null;
        if (!firstStep) { console.warn('⚠ Сценарий пуст.'); return; }
        state.currentStepId = firstStep.id;
        state.currentStepErrors = 0;
        if (firstStep.npc) state.currentNPC = firstStep.npc;
        await sleep(500);
        if (config.bootIntro) {
            for (const msg of config.bootIntro) {
                if (msg.type === 'system') addMainMessage('system', msg.text, msg.text_tr);
                else addMainMessage(msg.type, msg.text, msg.text_tr);
                await sleep(1200);
            }
        }
        if (firstStep.choices) {
            await showStepMessages(firstStep);
            showChoices(firstStep, null, onFinal);
        } else {
            await showStepMessages(firstStep);
            if (firstStep.check || (firstStep.keywords && firstStep.keywords.length > 0)) {
                state.phase = 'dialogue';
                enableInput(firstStep.context || '📝 Продолжай');
            } else {
                await goNext(firstStep, onFinal);
            }
        }
        if (window.innerWidth <= 900) switchTab('chat');
    };

    initGame(config);
}

/* ============================================================
   📷 LIGHTBOX И 🎧 АУДИО-ПЛЕЕР
   ============================================================ */
document.addEventListener('click', (e) => {
    const wrapper = e.target.closest('.scene-photo-wrapper');
    if (!wrapper) return;
    const img = wrapper.querySelector('.scene-photo');
    if (!img) return;
    const lightbox = document.createElement('div');
    lightbox.className = 'photo-lightbox';
    const caption = wrapper.getAttribute('data-caption') || '';
    lightbox.innerHTML = `<div class="photo-lightbox-content"><div class="photo-lightbox-close">✕</div><img src="${img.src}" alt="${img.alt || ''}">${caption ? `<div class="photo-lightbox-caption">${caption}</div>` : ''}</div>`;
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (ev) => { if (ev.target === lightbox || ev.target.classList.contains('photo-lightbox-close')) lightbox.remove(); });
    const escHandler = (ev) => { if (ev.key === 'Escape') { lightbox.remove(); document.removeEventListener('keydown', escHandler); } };
    document.addEventListener('keydown', escHandler);
});

function initAudioPlayers() {
    document.querySelectorAll('.voice-message').forEach(voiceMsg => {
        const audio = voiceMsg.querySelector('audio');
        if (!audio || voiceMsg.querySelector('.custom-player')) return;
        const player = document.createElement('div');
        player.className = 'custom-player';
        player.innerHTML = `<button class="play-btn" aria-label="Play">▶</button><div class="progress-container"><div class="progress-bar"></div></div><div class="time-display">0:00</div>`;
        voiceMsg.querySelector('.voice-content').appendChild(player);
        const playBtn = player.querySelector('.play-btn');
        const progressContainer = player.querySelector('.progress-container');
        const progressBar = player.querySelector('.progress-bar');
        const timeDisplay = player.querySelector('.time-display');
        
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                document.querySelectorAll('.voice-message audio').forEach(a => {
                    if (a !== audio && !a.paused) {
                        a.pause();
                        const otherMsg = a.closest('.voice-message');
                        if (otherMsg) { otherMsg.classList.remove('playing'); const b = otherMsg.querySelector('.play-btn'); if (b) b.textContent = '▶'; }
                    }
                });
                audio.play(); playBtn.textContent = '⏸'; voiceMsg.classList.add('playing');
            } else { audio.pause(); playBtn.textContent = '▶'; voiceMsg.classList.remove('playing'); }
        });
        audio.addEventListener('timeupdate', () => { if (audio.duration) { progressBar.style.width = (audio.currentTime / audio.duration) * 100 + '%'; timeDisplay.textContent = formatTime(audio.currentTime); } });
        progressContainer.addEventListener('click', (e) => { audio.currentTime = ((e.clientX - progressContainer.getBoundingClientRect().left) / progressContainer.getBoundingClientRect().width) * audio.duration; });
        audio.addEventListener('ended', () => { playBtn.textContent = '▶'; voiceMsg.classList.remove('playing'); progressBar.style.width = '0%'; timeDisplay.textContent = '0:00'; });
        audio.addEventListener('error', () => { timeDisplay.textContent = 'ERR'; playBtn.disabled = true; playBtn.style.opacity = '0.4'; });
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`;
}

const originalAddMainMessage = window.addMainMessage;
if (originalAddMainMessage) {
    window.addMainMessage = function(...args) {
        const result = originalAddMainMessage.apply(this, args);
        setTimeout(initAudioPlayers, 100);
        return result;
    };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAudioPlayers);
else initAudioPlayers();

const originalGoNext = window.goNext;
if (originalGoNext) {
    window.goNext = function(...args) {
        const result = originalGoNext.apply(this, args);
        setTimeout(initAudioPlayers, 200);
        return result;
    };
}

/* ============================================================
   🗄️ УМНЫЙ АРХИВ (АВТОМАТИЧЕСКИЙ)
   ============================================================ */
const ARTIFACTS_KEY = 'zeitschleife_artifacts';
const NOTEBOOK_KEY = 'zs_grammar_notebook';

function getSavedArtifacts() {
    try { return JSON.parse(localStorage.getItem(ARTIFACTS_KEY) || '{}'); }
    catch { return {}; }
}

function collectArtifact(artifactData) {
    let id, name, image, description, day;
    if (typeof artifactData === 'string') {
        id = artifactData; name = 'Неизвестный артефакт'; image = ''; description = 'Данные не указаны';
        day = parseInt(String(CONFIG.dayTag).replace(/[^0-9]/g, '')) || 0;
    } else {
        id = artifactData.id; name = artifactData.name || 'Артефакт'; image = artifactData.image || '';
        description = artifactData.description || 'Найдено в игре';
        day = artifactData.day || parseInt(String(CONFIG.dayTag).replace(/[^0-9]/g, '')) || 0;
    }
    const saved = getSavedArtifacts();
    if (!saved[id]) {
        saved[id] = { id, name, image, description, day };
        localStorage.setItem(ARTIFACTS_KEY, JSON.stringify(saved));
        if (typeof addRobotMessage === 'function') addRobotMessage(`🔓 <strong>АРТЕФАКТ НАЙДЕН:</strong> ${name}`);
    }
}

function hasArtifact(artifactId) { return !!getSavedArtifacts()[artifactId]; }

function saveGrammarToNotebook(dayNum, lessonNum, title, htmlContent) {
    let notebook = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || '[]');
    if (!notebook.find(item => item.day === dayNum && item.lesson === lessonNum)) {
        notebook.push({ day: dayNum, lesson: lessonNum, title: title, html: htmlContent });
        localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(notebook));
        if (typeof addRobotMessage === 'function') addRobotMessage(`📓 <strong>Правило сохранено в архив:</strong> ${title}`);
    }
}

function renderArchivePhotos() {
    const grid = document.getElementById('archive-grid');
    if (!grid) return;
    const saved = getSavedArtifacts();
    grid.innerHTML = '';
    const artifactsArray = Object.values(saved).sort((a, b) => a.day - b.day);
    if (artifactsArray.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #8b949e; padding: 40px;">Архив пуст. Ищите артефакты в игре.</p>';
        return;
    }
    artifactsArray.forEach(artifact => {
        const card = document.createElement('div');
        card.className = 'archive-card';
        if (artifact.image) {
            card.innerHTML = `<div class="scene-photo-wrapper" data-caption="${artifact.name}"><img src="${artifact.image}" alt="${artifact.name}" class="scene-photo"><span class="zoom-hint">🔍 КЛИК</span></div><div class="archive-info"><div class="archive-name">${artifact.name}</div><div class="archive-desc">День ${artifact.day}: ${artifact.description}</div></div>`;
        } else {
            card.innerHTML = `<div class="archive-placeholder"><div class="archive-question">?</div></div><div class="archive-info"><div class="archive-name">${artifact.name}</div><div class="archive-desc">День ${artifact.day}: Данные повреждены</div></div>`;
        }
        grid.appendChild(card);
    });
}

function renderArchiveGrammar() {
    const grid = document.getElementById('notebook-grid');
    if (!grid) return;
    let notebook = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || '[]');
    grid.innerHTML = '';
    if (notebook.length === 0) {
        grid.innerHTML = '<p class="notebook-empty">Пусто. Пройдите урок, чтобы сохранить правило.</p>';
        return;
    }
    notebook.sort((a, b) => (a.day - b.day) || (a.lesson - b.lesson));
    notebook.forEach(item => {
        const card = document.createElement('div');
        card.className = 'notebook-card';
        card.innerHTML = `<div class="notebook-card-header"><span class="notebook-day">День ${item.day}</span><span class="notebook-lesson">Урок ${item.lesson}</span></div><h3 class="notebook-title">${item.title}</h3><div class="notebook-text">${item.html}</div>`;
        grid.appendChild(card);
    });
}

function switchArchiveTab(tabName) {
    document.querySelectorAll('.archive-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabName));
    document.querySelectorAll('.archive-tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`archive-${tabName}`).classList.add('active');
    if (tabName === 'photos') renderArchivePhotos();
    else if (tabName === 'grammar') renderArchiveGrammar();
}

function openArchive() {
    const modal = document.getElementById('archive-modal');
    if (!modal) return;
    switchArchiveTab('photos');
    modal.classList.add('active');
}

function closeArchive() {
    const modal = document.getElementById('archive-modal');
    if (modal) modal.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('archive-btn')?.addEventListener('click', openArchive);
    document.getElementById('archive-close')?.addEventListener('click', closeArchive);
    const modal = document.getElementById('archive-modal');
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeArchive(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeArchive(); });
});