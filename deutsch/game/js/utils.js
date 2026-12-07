/* ============================================================
   UTILS.JS — общий движок ZEITSCHLEIFE
   v3: универсальный goNext / showChoices / runLesson / checkSearchAnswer
   ============================================================ */

/* ---------- СОСТОЯНИЕ ---------- */
const state = {
    phase: 'boot',
    dialogueStep: 0,
    subPhase: 'ask_both',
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
    currentTestFirstTry: true,
    currentInputFirstTry: true,
    pendingLesson: null
};

/* ---------- КОНФИГ ДНЯ ---------- */
let CONFIG = {
    dayTag: 'TAG 1',
    chatHeader: '◈ КАНАЛ СВЯЗИ',
    bootMessages: ['ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ...'],
    avatars: {},
    npcColors: {},
    npcAvatar: null,
    maxScore: 0,
    threshold: 0,
    nextUrl: null,
    nextLabel: '▶ ПЕРЕХОД',
    finalTitle: null,
    finalRows: () => [],
    pointsPerTest: 20,
    awardAlways: false,
    _allSteps: [],
    onBoot: null,
    onAskRobot: null,
    onSubmitInput: null
};

/* ============================================================
   ПРОГРЕСС ДНЕЙ
   ============================================================ */
const COMPLETED_KEY = 'zeitschleife_completed';
const TOTAL_DAYS = 3;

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

    // 🆕 1. Сначала — автоматический maxScore из уроков
    if (CONFIG.lessons && CONFIG.lessons.length) {
        const totalTests = CONFIG.lessons.reduce((sum, l) => sum + l.tests.length, 0);
        CONFIG.maxScore = totalTests * CONFIG.pointsPerTest;
    }

    // 🆕 2. Потом — порог от maxScore
    if (!CONFIG.threshold && CONFIG.maxScore) {
        CONFIG.threshold = Math.floor(CONFIG.maxScore * (CONFIG.thresholdPercent || 0.7));
    }

    CONFIG._allSteps = config.allSteps || [];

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
function isNearBottom(container, threshold = 100) {
    if (!container) return false;
    return container.scrollHeight - container.scrollTop - container.clientHeight < threshold;
}

function smartScroll(container) {
    if (!container) return;
    if (!isNearBottom(container)) return;
    const doScroll = () => { container.scrollTop = container.scrollHeight; };
    doScroll();
    requestAnimationFrame(doScroll);
    setTimeout(doScroll, 50);
    setTimeout(doScroll, 150);
}

function forceScrollBottom(container) {
    if (!container) return;
    const doScroll = () => { container.scrollTop = container.scrollHeight; };
    doScroll();
    requestAnimationFrame(doScroll);
    setTimeout(doScroll, 50);
    setTimeout(doScroll, 150);
}

/* ============================================================
   СООБЩЕНИЯ
   ============================================================ */
function addMainMessage(type, text, sender, translation) {
    const container = document.getElementById('main-messages');
    const msg = document.createElement('div');
    msg.className = `msg ${type}`;

    const colorKey = (type === 'npc') ? state.currentNPC : type;
    const npcColor = CONFIG.npcColors?.[colorKey];
    if (npcColor) {
        msg.setAttribute('data-npc', colorKey);
        msg.style.setProperty('--npc-color', npcColor.color);
        msg.style.setProperty('--npc-bg', npcColor.bg);
        msg.style.setProperty('--npc-bg-light', npcColor.bgLight);
    }

    let avatar = '';
    if (type === 'user') avatar = '👤';
    else if (type === 'system') avatar = '⚠';
    else if (type === 'npc' && CONFIG.npcAvatar) avatar = CONFIG.npcAvatar();
    else if (CONFIG.npcs?.[type]?.emoji) avatar = CONFIG.npcs[type].emoji;
    else if (CONFIG.avatars[type]) avatar = CONFIG.avatars[type];

    const senderHtml = sender ? `<div class="msg-sender">${sender}</div>` : '';

    let translateHtml = '';
    if (translation) {
        translateHtml = `<button class="translate-btn" onclick="showTranslation(this, '${translation.replace(/'/g, "\\'")}')">🌐</button>`;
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
    smartScroll(container);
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
    smartScroll(container);

    if (showBadge && window.innerWidth <= 900 && state.activeTab !== 'robot') {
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

/* ============================================================
   ПОДСКАЗКА
   ============================================================ */
function showHint() {
    if (state.phase !== 'dialogue') return;
    const step = (CONFIG._allSteps || []).find(s => s.id === state.currentStepId)
              || CONFIG.npcs?.[state.currentNPC]?.steps?.find(s => s.id === state.currentStepId);
    if (!step) return;
    addRobotMessage(`💡 Подсказка: <strong>${step.hint}</strong>`);
    state.hintUsed = true;
    state.currentInputFirstTry = false;
}

/* ============================================================
   УРОКИ — универсальный запуск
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
        await new Promise(resolve =>
            addTestToRobot(test.q, test.options, resolve, i + 1, total)
        );
        await sleep(400);
    }
    await sleep(500);
    finishLesson(lessonData.num, lessonData.title, onDone);
}

function finishLesson(lessonNum, topicName, onDone) {
    if (state.robotExplained) state.robotExplained[lessonNum] = true;
    addRobotMessage(`✅ <strong>Часть ${lessonNum} изучена: ${topicName}!</strong> Теперь общайся с собеседником.<br><br>💡 Если забудешь — нажми 💡 ПОДСКАЗКА.`);
    enableAskRobot(true, 'МОЖЕТЕ ОБЩАТЬСЯ');

    setTimeout(() => {
        if (typeof onDone === 'function') onDone();
        else if (typeof startDialogue === 'function') startDialogue();
    }, 800);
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
        forceScrollBottom(document.getElementById('main-messages'));
    } else {
        chatPanel.classList.add('hidden-mobile');
        robotPanel.classList.add('active-mobile');
        inputPanel.style.display = 'none';
        robotFooter.classList.add('active-mobile');
        state.robotUnread = 0;
        updateRobotBadge();
        forceScrollBottom(document.getElementById('robot-messages'));
    }
}

/* ============================================================
   НОРМАЛИЗАЦИЯ
   ============================================================ */
function normalizeText(text) {
    return text.toLowerCase().replace(/[.,!?]/g, '').replace(/ß/g, 'ss')
        .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').trim();
}

function matchesKeywords(text, keywords) {
    if (!keywords || !keywords.length) return false;
    const normalized = normalizeText(text);
    return keywords.some(kw => normalized.includes(normalizeText(kw)));
}

/* ============================================================
   УНИВЕРСАЛЬНЫЕ ФУНКЦИИ ДИАЛОГА
   ============================================================ */

/* Проверка поиска: правильный ли предлог + место */
function checkSearchAnswer(text, step) {
    if (!step.search || !step.target) return null;
    const normalized = normalizeText(text);
    const hasPreposition = normalized.includes(normalizeText(step.target[0]));
    const hasPlace = normalized.includes(normalizeText(step.target[1]));
    return hasPreposition && hasPlace;
}

/* Показ сообщений шага */
async function showStepMessages(step) {
    if (!step.messages || !step.messages.length) {
        await sleep(800);
        return;
    }

    const container = document.getElementById('main-messages');

    for (const msg of step.messages) {
        // 🆕 Система и Вертер — без индикатора «печатает...»
        if (msg.type === 'system' || msg.type === 'verter') {
            if (msg.type === 'system') addMainMessage('system', msg.text);
            else addMainMessage(msg.type, msg.text, msg.sender, msg.text_tr);
            await sleep(1200);
            continue;
        }

        // NPC — с индикатором
        let avatar = '👤';
        if (msg.type === 'npc' && CONFIG.npcAvatar) avatar = CONFIG.npcAvatar();
        else if (CONFIG.npcs?.[msg.type]?.emoji) avatar = CONFIG.npcs[msg.type].emoji;
        else if (CONFIG.avatars?.[msg.type]) avatar = CONFIG.avatars[msg.type];

        const typing = document.createElement('div');
        typing.className = `msg ${msg.type} typing-indicator`;
        typing.innerHTML = `
            <div class="msg-avatar">${avatar}</div>
            <div class="msg-body">
                <div class="msg-text">печатает...</div>
            </div>
        `;
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;

        const textLength = (msg.text || '').replace(/<[^>]*>/g, '').length;
        const typingDelay = Math.min(3000, Math.max(1000, textLength * 30));

        await sleep(typingDelay);

        typing.remove();
        addMainMessage(msg.type, msg.text, msg.sender, msg.text_tr);
        await sleep(400);
    }
}

/* Переход к следующему шагу */
async function goNext(step, onFinal) {
    if (!step || step.next === null || step.next === undefined) {
        if (onFinal) await onFinal();
        return;
    }

    state.currentStepId = step.next;
    const next = (CONFIG._allSteps || []).find(s => s.id === step.next);
    if (!next) { if (onFinal) await onFinal(); return; }

    if (next.npc) state.currentNPC = next.npc;

    // Урок
    if (next.lesson) {
        state.phase = 'await_robot';
        state.pendingLesson = next.lesson;
        addMainMessage('verter', 'Обнаружен пробел в знаниях. Обратитесь к ассистенту.', 'VERTER [неизвестный]');
        await sleep(800);
        enableAskRobot(true, 'НАЖМИТЕ ДЛЯ ОБУЧЕНИЯ');
        return;
    }

    // Choices
    if (next.choices) {
        await showStepMessages(next);
        showChoices(next, null, onFinal);
        return;
    }

    // Обычный шаг
    await showStepMessages(next);

    // ✅ НОВОЕ: если нет keywords и нет choices — не ждём ввода, идём дальше
    const hasKeywords = next.keywords && next.keywords.length > 0;
    const hasChoices = next.choices && next.choices.length > 0;

    if (!hasKeywords && !hasChoices) {
        // Автоматический переход
        await sleep(800);
        await goNext(next, onFinal);
        return;
    }

    state.phase = 'dialogue';
    enableInput(next.context || '📝 Продолжай');
}

/* Показ кнопок выбора */
async function showChoices(step, onChoice, onFinal) {
    const container = document.getElementById('main-messages');
    const block = document.createElement('div');
    block.className = 'msg system';
    block.innerHTML = `
        <div class="msg-avatar">${CONFIG.npcs?.[step.npc]?.emoji || '🎭'}</div>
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
    forceScrollBottom(container);

    block.querySelectorAll('.test-opt').forEach(btn => {
        btn.onclick = async () => {
            const idx = parseInt(btn.dataset.idx);
            const choice = step.choices[idx];

            block.querySelectorAll('.test-opt').forEach(b => b.classList.add('locked'));
            block.style.transition = 'opacity 0.4s ease';
            block.style.opacity = '0';
            setTimeout(() => block.remove(), 400);

            addMainMessage('user', choice.text, 'ВЫ');
            await sleep(800);

            // 🆕 Заморозка при неправильном ответе
            if (step.freezeOnChoice && choice.correct === false) {
                freezeTime();
                await sleep(3200);
            }

            if (onChoice) await onChoice(choice);

            await goNext({ next: choice.next }, onFinal);
        };
    });
}

/* ============================================================
   УНИВЕРСАЛЬНЫЙ ТЕСТ
   ============================================================ */
function showTest(opts) {
    state.currentTestFirstTry = true;

    const container = document.getElementById(opts.container || 'robot-messages');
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
    forceScrollBottom(container);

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

                if (opts.points && (CONFIG.awardAlways || state.currentTestFirstTry)) {
                    state.score += opts.points;
                }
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
        question,
        options,
        points: CONFIG.pointsPerTest,
        testIdx,
        totalTests,
        onCorrect: () => {
            const award = CONFIG.awardAlways || state.currentTestFirstTry;
            if (award) {
                addRobotMessage(`✅ Верно! <strong>+${CONFIG.pointsPerTest} очков</strong>`);
            } else {
                addRobotMessage('✅ Верно! (Очки не начислены — были ошибки)');
            }
            if (callback) setTimeout(callback, 600);
        },
        onWrong: () => {
            addRobotMessage('❌ Неверно. Попробуйте другой вариант.');
        }
    });
}

function showVerterTest(question, options, onCorrect, onWrong) {
    showTest({
        container: 'main-messages',
        avatar: '⚠',
        question,
        options,
        points: 50,
        freezeOnWrong: true,
        onCorrect,
        onWrong
    });
}

/* ============================================================
   СТАТИСТИКА / INPUT / ASK
   ============================================================ */
function updateStats() {
    const scoreEl = document.getElementById('score');
    if (scoreEl) scoreEl.innerText = state.score;
    const freezesEl = document.getElementById('freezes');
    if (freezesEl) freezesEl.innerText = state.freezes;
    const errorsEl = document.getElementById('errors');
    if (errorsEl) {
        errorsEl.innerText = state.errors;
        if (state.errors > 0) errorsEl.classList.add('danger');
        else errorsEl.classList.remove('danger');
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

    input.disabled = false;
    input.placeholder = 'Напишите на немецком...';
    input.value = '';
    sendBtn.disabled = false;
    hintBtn.disabled = false;

    setInputContext(context);
    if (window.innerWidth > 900) setTimeout(() => input.focus(), 100);
}

function disableInput() {
    document.getElementById('user-input').disabled = true;
    document.getElementById('send-btn').disabled = true;
    document.getElementById('hint-btn').disabled = true;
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

/* ============================================================
   ТАЙМЕР / FREEZE
   ============================================================ */
function startTimer() {
    setInterval(() => {
        if (state.timeFrozen) return;
        if (state.timerSeconds > 0) {
            state.timerSeconds--;
            const min = Math.floor(state.timerSeconds / 60);
            const sec = state.timerSeconds % 60;
            const timerEl = document.getElementById('timer');
            if (timerEl) {
                timerEl.innerText = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
            }
        }
    }, 1000);
}

function freezeTime() {
    state.freezes++;
    state.timeFrozen = true;
    updateStats();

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
   BOOT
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
    if (CONFIG.onBoot) CONFIG.onBoot();
}

/* ============================================================
   ФИНАЛ
   ============================================================ */
function showFinalStats() {
    const fsTitle = document.getElementById('fs-title');
    if (fsTitle) {
        fsTitle.innerText = CONFIG.finalTitle || `◢ ${CONFIG.dayTag} ABGESCHLOSSEN ◣`;
    }

    const fsRows = document.getElementById('fs-rows');
    if (fsRows) {
        fsRows.innerHTML = CONFIG.finalRows()
            .map(r => `<div class="final-row"><span class="final-label">${r.label}</span><span class="final-value">${r.value}</span></div>`)
            .join('');
    }

    const condThreshold = document.getElementById('cond-threshold');
    if (condThreshold) condThreshold.innerText = CONFIG.threshold;

    const scoreOk = CONFIG.maxScore === 0 || state.score >= CONFIG.threshold;
    const freezesOk = state.freezes === 0;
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
            if (!freezesOk) reasons.push(`Заморозок: ${state.freezes} (нужно 0)`);

            if (lockReason) {
                if (reasons.length) {
                    lockReason.innerHTML = '🔒 <strong>Переход заблокирован:</strong><br>• ' + reasons.join('<br>• ');
                    lockReason.style.display = 'block';
                } else {
                    lockReason.style.display = 'none';
                }
            }
        }
    }

    // Кнопки перезагрузки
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

    const finalStats = document.getElementById('final-stats');
    if (finalStats) finalStats.classList.add('active');
}

/* ============================================================
   ПЕРЕЗАГРУЗКА
   ============================================================ */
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
   ДЕЛЕГАТЫ
   ============================================================ */
function askRobot() { if (CONFIG.onAskRobot) CONFIG.onAskRobot(); }

function submitInput() {
    const input = document.getElementById('user-input');
    const text = input.value.trim();
    if (!text) return;
    if (state.phase !== 'dialogue') return;
    if (CONFIG.onSubmitInput) CONFIG.onSubmitInput(text);
}

/* ============================================================
   ГЛОБАЛЬНЫЕ ОБРАБОТЧИКИ
   ============================================================ */
function bindGlobalEvents() {
    const input = document.getElementById('user-input');
    if (input) {
        input.addEventListener('keypress', e => {
            if (e.key === 'Enter' && !document.getElementById('send-btn').disabled) {
                submitInput();
            }
        });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            const mainChat = document.getElementById('main-chat');
            const robotPanel = document.getElementById('robot-panel');
            const inputPanel = document.getElementById('input-panel');
            const robotFooter = document.getElementById('robot-footer');
            if (mainChat) mainChat.classList.remove('hidden-mobile');
            if (robotPanel) robotPanel.classList.remove('active-mobile');
            if (inputPanel) inputPanel.style.display = 'flex';
            if (robotFooter) robotFooter.classList.remove('active-mobile');
        }
    });

    let lastTouchEnd = 0;
    document.addEventListener('touchend', e => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) e.preventDefault();
        lastTouchEnd = now;
    }, false);
}