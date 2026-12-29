/* ============================================================
   TAG3.JS — день 3 «Расшифровка»
   Грамматика: спряжение глаголов (слабые, сильные, отделяемые приставки)
   Сюжет: Марк открыл флешку, но она зашифрована. Игрок помогает расшифровать.
   ============================================================ */

const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
};

const scenarioSteps = [

/* ============================================================
   WARMUP — VERTER (нейтральный)
   ============================================================ */
{
    id: 'warmup_day3',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #3: РАСШИФРОВКА' },
        { type: 'verter', text: 'Wo ist der USB-Stick? Wo?', sender: 'VERTER [неизвестный]' }
    ],
    choices: [
        { text: 'Der USB-Stick ist in der Tasche.', correct: true },
        { text: 'Der USB-Stick ist in den Tasche.', correct: false },
        { text: 'Der USB-Stick ist in dem Tasche.', correct: false }
    ],
    question: 'Где флешка? (Wo? + Dativ, повторение TAG 2)',
    freezeOnChoice: false // ← Разминка не должна наказывать
},
{
    id: 'warmup_day3_1',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #3: РАСШИФРОВКА' },
        { type: 'verter', text: 'Was machst du? Was machst du?', sender: 'VERTER [неизвестный]' }
    ],
    choices: [
        { text: 'Ich mache die Datei auf.', correct: true, next: 'mark_decrypt_start' }, // "auf" здесь просто наречие, не проверяем приставку
        { text: 'Ich machst die Datei auf.', correct: false, next: 'mark_decrypt_start' },
        { text: 'Ich macht die Datei auf.', correct: false, next: 'mark_decrypt_start' }
    ],
    question: 'Что ты делаешь? (ich + machen, повторение TAG 1)',
    freezeOnChoice: false
},

/* ============================================================
   СЦЕНА 1: МАРК ОТКРЫВАЕТ ФЛЕШКУ
   ============================================================ */
{
    id: 'mark_decrypt_start',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ СОЗДАНИЕ ГРУППОВОГО КАНАЛА: MARK, LISA, MIA' },
        { type: 'mark', text: 'Ich habe die Datei «Projekt_Schleife.exe» geöffnet. Aber... sie ist verschlüsselt.', text_tr: 'Я открыл файл «Projekt_Schleife.exe». Но... он зашифрован.', sender: 'Mark' },
        { type: 'lisa', text: 'Verschlüsselt? Was bedeutet das?', text_tr: 'Зашифрован? Что это значит?', sender: 'Lisa' },
        { type: 'mark', text: 'Ich brauche Hilfe. Um die Datei zu entschlüsseln, muss ich grammatische Rätsel lösen.', text_tr: 'Мне нужна помощь. Чтобы расшифровать файл, нужно решить грамматические загадки.', sender: 'Mark' },
        { type: 'mia', text: 'Grammatische Rätsel? Onkel Jonas liebte Rätsel!', text_tr: 'Грамматические загадки? Дядя Йонас любил загадки!', sender: 'Mia' }
    ],
    choices: [
        { text: 'Ich helfe dir. Zeig mir das erste Rätsel.', correct: true, next: 'trigger_lesson_1' },
        { text: 'Das klingt kompliziert.', correct: false, next: 'trigger_lesson_1' }
    ],
    question: 'Готов помочь?',
    freezeOnChoice: false
},

/* ============================================================
   УРОК 1: СЛАБЫЕ ГЛАГОЛЫ
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1
},

/* ============================================================
   ГОЛОВОЛОМКА 1: СЛАБЫЕ ГЛАГОЛЫ
   ============================================================ */
{
    id: 'puzzle_1_intro',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das erste Rätsel ist anders. Jonas zitiert hier jemanden. Einen berühmten Deutschen.', text_tr: 'Первая загадка другая. Йонас здесь кого-то цитирует. Известного немца.', sender: 'Mark' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #1:' },
        { type: 'mark', text: '«Ich ___ (nachdenken) über die Zeit. Ich ___ (wissen), dass die Zeit relativ ist. Ich ___ (kommen) aus Ulm, aber ich ___ (leben) lange in Berlin.»', text_tr: '«Я ___ о времени. Я ___, что время относительно. Я ___ из Ульма, но я ___ долго в Берлине».', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['denke', 'nach', 'weiß', 'komme', 'lebe'],
        article: null
    },
    context: '📝 Расшифруй цитату. Вставь глаголы в форме ich: nachdenken, wissen, kommen, leben.',
    hint: 'denke nach, weiß, komme, lebe'
},

{
    id: 'puzzle_1_solved',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Geschafft! Der Text ist entschlüsselt.', text_tr: 'Справился! Текст расшифрован.', sender: 'Mark' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'mark', text: '«Ich denke über die Zeit nach. Ich weiß, dass die Zeit relativ ist. Ich komme aus Ulm, aber ich lebe lange in Berlin. — A.E.»', text_tr: '«Я думаю о времени. Я знаю, что время относительно. Я родом из Ульма, но долго жил в Берлине. — А.Э.»', sender: 'Mark' },
        { type: 'lisa', text: 'A.E.? Albert Einstein? Jonas war besessen von seiner Relativitätstheorie!', text_tr: 'А.Э.? Альберт Эйнштейн? Йонас был одержим его теорией относительности!', sender: 'Lisa' },
        { type: 'mia', text: 'Das bedeutet... Jonas dachte, man kann die Zeit stoppen? Wie in einem Märchen?', text_tr: 'Это значит... Йонас думал, что можно остановить время? Как в сказке?', sender: 'Mia' }
    ],
    choices: [
        { text: 'Nicht stoppen. Sondern... wiederholen.', correct: true, next: 'trigger_lesson_2' },
        { text: 'Vielleicht war er einfach verrückt.', correct: false, next: 'trigger_lesson_2' }
    ],
    question: 'Что ответить Мие?',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 2: СИЛЬНЫЕ ГЛАГОЛЫ
   ============================================================ */
{
    id: 'trigger_lesson_2',
    npc: 'mark',
    lesson: 2
},

/* ============================================================
   ГОЛОВОЛОМКА 2: СИЛЬНЫЕ ГЛАГОЛЫ
   ============================================================ */
{
    id: 'puzzle_2',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das zweite Rätsel. Jonas liebte philosophische Rätsel.', text_tr: 'Вторая загадка. Йонас любил философские загадки.', sender: 'Mark' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #1:' },
        { type: 'mark', text: '«Ich ___ (laufen) den ganzen Tag, aber ich habe keine Beine. Ich ___ (aufhören) nie. Ich ___ (machen) alles älter.»', text_tr: '«Я ___ весь день, но у меня нет ног. Я никогда не ___. Я ___ всё старее».', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['laufe', 'höre', 'auf', 'mache'],
        article: null
    },
    context: '📝 Вставь глаголы в форме ich: laufen, aufhören, machen.',
    hint: 'laufe, höre auf, mache'
},

{
    id: 'puzzle_2_riddle',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Gut! Jetzt die Frage: Was ist das?', text_tr: 'Хорошо! Теперь вопрос: Что это такое?', sender: 'Mark' },
        { type: 'lisa', text: 'Hmm... eine interessante Frage.', text_tr: 'Хм... интересный вопрос.', sender: 'Lisa' },
        { type: 'mia', text: 'Ich weiß es nicht. Ein Tier? Ein Geist?', text_tr: 'Я не знаю. Животное? Призрак?', sender: 'Mia' }
    ],
    choices: [
        { text: 'Die Zeit.', correct: true, next: 'puzzle_2_solved' },
        { text: 'Der Wind.', correct: false, next: 'puzzle_2_wrong' },
        { text: 'Das Leben.', correct: false, next: 'puzzle_2_wrong' }
    ],
    question: 'Что это такое?',
    freezeOnChoice: true
},

{
    id: 'puzzle_2_wrong',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Nein, das passt nicht. Denk nochmal nach: "Ich mache alles älter".', text_tr: 'Нет, это не подходит. Подумай ещё: "Я делаю всё старше".', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Die Zeit.', correct: true, next: 'puzzle_2_solved' }
    ],
    question: 'Попробуй ещё раз.',
    freezeOnChoice: false
},

{
    id: 'puzzle_2_solved',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Richtig! Es ist die Zeit!', text_tr: 'Правильно! Это время!', sender: 'Mark' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'mark', text: '«Ich laufe den ganzen Tag, aber ich habe keine Beine. Ich höre nie auf. Ich mache alles älter. — Die Zeit.»', text_tr: '«Я бегу весь день, но у меня нет ног. Я никогда не останавливаюсь. Я делаю всё старше. — Время».', sender: 'Mark' },
        { type: 'lisa', text: 'Die Zeit... Jonas war besessen von diesem Thema. Er sagte immer: "Die Zeit ist nicht linear."', text_tr: 'Время... Йонас был одержим этой темой. Он всегда говорил: "Время не линейно".', sender: 'Lisa' },
        { type: 'mia', text: 'Das bedeutet... er dachte, man kann die Zeit kontrollieren?', text_tr: 'Это значит... он думал, что можно контролировать время?', sender: 'Mia' }
    ],
    choices: [
        { text: 'Nicht kontrollieren. Sondern... wiederholen.', correct: true, next: 'trigger_lesson_3' },
        { text: 'Vielleicht war er einfach verrückt.', correct: false, next: 'trigger_lesson_3' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 3: ГЛАГОЛЫ С ОТДЕЛЯЕМОЙ ПРИСТАВКОЙ
   ============================================================ */
{
    id: 'trigger_lesson_3',
    npc: 'mark',
    lesson: 3
},

/* ============================================================
   ГОЛОВОЛОМКА 3: ОТДЕЛЯЕМЫЕ ПРИСТАВКИ (Философская загадка)
   ============================================================ */
{
    id: 'puzzle_3_intro',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das letzte Rätsel. Es ist fast... philosophisch.', text_tr: 'Последняя загадка. Она почти... философская.', sender: 'Mark' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #3:' },
        { type: 'mark', text: '«Ich ___ (anfangen) da, wo ich ___ (aufhören). Ich ___ (zurückkommen) immer, aber ich ___ (weggehen) nie. Was bin ich?»', text_tr: '«Я ___ там, где я ___. Я всегда ___, но никогда не ___. Что я такое?»', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['fange', 'an', 'höre', 'auf', 'komme', 'zurück', 'gehe', 'weg'],
        article: null
    },
    context: '📝 Расшифруй послание. Вставь глаголы в форме ich: anfangen, aufhören, zurückkommen, weggehen.',
    hint: 'fange an, höre auf, komme zurück, gehe weg'
},

{
    id: 'puzzle_3_riddle',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Der Text ist entschlüsselt! Aber was bedeutet das?', text_tr: 'Текст расшифрован! Но что это значит?', sender: 'Mark' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'mark', text: '«Ich fange an, wo ich aufhöre. Ich komme immer zurück, aber ich gehe nie weg. Was bin ich?»', text_tr: '«Я начинаюсь там, где я заканчиваюсь. Я всегда возвращаюсь, но никогда не ухожу. Что я такое?»', sender: 'Mark' },
        { type: 'lisa', text: 'Das klingt wie ein Rätsel. Ein Kreis? Ein Schatten?', text_tr: 'Это похоже на загадку. Круг? Тень?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Die Schleife. (Петля)', correct: true, next: 'puzzle_3_success' },
        { text: 'Der Schatten. (Тень)', correct: false, next: 'puzzle_3_fail' },
        { text: 'Das Echo. (Эхо)', correct: false, next: 'puzzle_3_fail' }
    ],
    question: 'Что это такое?',
    freezeOnChoice: true
},

/* --- ВЕТКА: ПРАВИЛЬНЫЙ ОТВЕТ (Фотография) --- */
{
    id: 'puzzle_3_success',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ja! Die Schleife! Jonas hat eine Zeitschleife gebaut!', text_tr: 'Да! Петля! Йонас создал временную петлю!', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/jonas_diagram.jpeg" class="scene-photo" alt="Чертеж петли">' },
        { type: 'lisa', text: 'Mein Gott... Das ist seine Handschrift. Er hat das alles geplant.', text_tr: 'Боже мой... Это его почерк. Он всё это спланировал.', sender: 'Lisa' },
        { type: 'mia', text: 'Er wollte nicht weggehen. Er wollte zurückkommen.', text_tr: 'Он не хотел уходить. Он хотел вернуться.', sender: 'Mia' }
    ],
    onEnter: () => collectArtifact('jonas_diagram'), // <-- ДОБАВЛЯЕМ ЭТО
    choices: [
        { text: 'Wir müssen zum See.', correct: true, next: 'final_assembly' }
    ],
    question: 'Что делать?',
    freezeOnChoice: true
},

/* --- ВЕТКА: НЕПРАВИЛЬНЫЙ ОТВЕТ (Вмешательство VERTER) --- */
{
    id: 'puzzle_3_fail',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКАЯ ОШИБКА: ДОСТУП ЗАПРЕЩЕН',
            crackScreen: true 
        },
        { type: 'verter', text: 'Ты попал во временную петлю', sender: 'VERTER [неизвестный]',
            crackScreen: true 
        },
        { type: 'verter', text: 'Система не стабильна', sender: 'VERTER [неизвестный]'},
        { type: 'system', text: '⚠ СОЕДИНЕНИЕ ПРЕРВАНО' }
    ],
    choices: [
        { text: '...', correct: true, next: 'final_assembly' }
    ],
    freezeOnChoice: true
},

/* ============================================================
   ФИНАЛ ДНЯ (Сборка)
   ============================================================ */
{
    id: 'final_assembly',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Alle Fragmente sind da. Aber es fehlt noch eine Videodatei.', text_tr: 'Все фрагменты на месте. Но не хватает видеофайла.', sender: 'Mark' },
        { type: 'mark', text: 'Ich kann es nicht hier öffnen. Ich brauche den alten Computer am Waldsee.', text_tr: 'Я не могу открыть его здесь. Мне нужен старый компьютер у лесного озера.', sender: 'Mark' },
        { type: 'lisa', text: 'Dann fahren wir dorthin. Sofort.', text_tr: 'Тогда едем туда. Немедленно.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Ich bin bereit.', correct: true, next: 'verter_final' }
    ],
    question: 'Готов к поездке?',
    freezeOnChoice: true
},

{
    id: 'verter_final',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #3: РАСШИФРОВКА — ЗАВЕРШЁН' },
        { type: 'verter', text: 'День пройден. Наблюдай и помни, что все относительно.', sender: 'VERTER [неизвестный]' },
        { type: 'system', text: '⚠ СЛЕДУЮЩАЯ ЦЕЛЬ: ЛЕСНОЕ ОЗЕРО.' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 4...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
        title: 'СЛАБЫЕ ГЛАГОЛЫ (правильные)',
        header: '🔍 <strong>Тема: слабые глаголы</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Слабые глаголы — правильные</h4>
                <p class="rule">Основа + окончания: -e, -st, -t, -en, -t, -en</p>
                <ul>
                    <li><strong>ich</strong> mach<strong>e</strong></li>
                    <li><strong>du</strong> mach<strong>st</strong></li>
                    <li><strong>er/sie/es</strong> mach<strong>t</strong></li>
                    <li><strong>wir</strong> mach<strong>en</strong></li>
                    <li><strong>ihr</strong> mach<strong>t</strong></li>
                    <li><strong>sie/Sie</strong> mach<strong>en</strong></li>
                </ul>
                <div class="example">Ich <strong>öffne</strong> die Tür. — Я открываю дверь.</div>
                <div class="example">Er <strong>repariert</strong> den Computer. — Он ремонтирует компьютер.</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ die Tür.» (öffnen)', options: [ { text: 'öffne', correct: true }, { text: 'öffnest', correct: false }, { text: 'öffnet', correct: false }, { text: 'öffnen', correct: false } ] },
            { q: '«Er ___ den Computer.» (reparieren)', options: [ { text: 'repariere', correct: false }, { text: 'reparierst', correct: false }, { text: 'repariert', correct: true }, { text: 'reparieren', correct: false } ] },
            { q: '«Wir ___ zusammen.» (arbeiten)', options: [ { text: 'arbeite', correct: false }, { text: 'arbeitest', correct: false }, { text: 'arbeitet', correct: false }, { text: 'arbeiten', correct: true } ] }
        ]
    },
    2: {
        num: 2,
        title: 'СИЛЬНЫЕ ГЛАГОЛЫ (неправильные)',
        header: '🔍 <strong>Тема: сильные глаголы</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Сильные глаголы — меняют корневую гласную</h4>
                <p class="rule">Только в du и er/sie/es!</p>
                <ul>
                    <li><strong>fahren</strong>: ich fahre, du <strong>fährst</strong>, er <strong>fährt</strong></li>
                    <li><strong>lesen</strong>: ich lese, du <strong>liest</strong>, er <strong>liest</strong></li>
                    <li><strong>sehen</strong>: ich sehe, du <strong>siehst</strong>, er <strong>sieht</strong></li>
                    <li><strong>nehmen</strong>: ich nehme, du <strong>nimmst</strong>, er <strong>nimmt</strong></li>
                </ul>
                <div class="example">Ich <strong>fahre</strong> zum See. — Я еду к озеру.</div>
                <div class="example">Er <strong>liest</strong> das Buch. — Он читает книгу.</div>
            </div>
        `,
        tests: [
            { q: '«Er ___ zum See.» (fahren)', options: [ { text: 'fahre', correct: false }, { text: 'fährst', correct: false }, { text: 'fährt', correct: true }, { text: 'fahren', correct: false } ] },
            { q: '«Du ___ das Buch.» (lesen)', options: [ { text: 'lese', correct: false }, { text: 'liest', correct: true }, { text: 'lest', correct: false }, { text: 'lesen', correct: false } ] },
            { q: '«Er ___ das Notizbuch.» (nehmen)', options: [ { text: 'nehme', correct: false }, { text: 'nimmst', correct: false }, { text: 'nimmt', correct: true }, { text: 'nehmen', correct: false } ] }
        ]
    },
    3: {
        num: 3,
        title: 'ГЛАГОЛЫ С ОТДЕЛЯЕМОЙ ПРИСТАВКОЙ',
        header: '🔍 <strong>Тема: trennbare Verben</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Глаголы с отделяемой приставкой</h4>
                <p class="rule">Приставка уходит в конец предложения!</p>
                <ul>
                    <li><strong>aufmachen</strong>: ich mache <strong>auf</strong></li>
                    <li><strong>anrufen</strong>: ich rufe <strong>an</strong></li>
                    <li><strong>aussehen</strong>: es sieht <strong>aus</strong></li>
                    <li><strong>mitkommen</strong>: ich komme <strong>mit</strong></li>
                </ul>
                <div class="example">Ich <strong>mache</strong> die Tür <strong>auf</strong>. — Я открываю дверь.</div>
                <div class="example">Er <strong>ruft</strong> mich <strong>an</strong>. — Он звонит мне.</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ die Tür ___.» (aufmachen)', options: [ { text: 'mache, auf', correct: true }, { text: 'aufmache', correct: false }, { text: 'mache auf', correct: false }, { text: 'auf mache', correct: false } ] },
            { q: '«Er ___ mich ___.» (anrufen)', options: [ { text: 'rufe, an', correct: false }, { text: 'rufst, an', correct: false }, { text: 'ruft, an', correct: true }, { text: 'anruft', correct: false } ] },
            { q: '«Es ___ müde ___.» (aussehen)', options: [ { text: 'sehe, aus', correct: false }, { text: 'siehst, aus', correct: false }, { text: 'sieht, aus', correct: true }, { text: 'aussieht', correct: false } ] }
        ]
    }
};

/* ---------- ЗАПУСК ---------- */
startScenario({
    scenario: scenarioSteps,
    lessons: lessons,
    onFinal: () => {
        state.phase = 'finale';
        updateStats();
        setTimeout(() => showFinalStats(), 800);
    },
    config: {
        npcs: npcs,
        allSteps: scenarioSteps,
        npcColors: {
            lisa:   { color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.15)', bgLight: 'rgba(255, 123, 114, 0.05)' },
            mark:   { color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.15)',   bgLight: 'rgba(121, 192, 255, 0.05)' },
            mia:    { color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.15)',   bgLight: 'rgba(210, 168, 255, 0.05)' },
            verter: { color: '#f0883e', bg: 'rgba(240, 136, 62, 0.15)',   bgLight: 'rgba(240, 136, 62, 0.05)' }
        },
        dayTag: 'TAG 3',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 3: РАСШИФРОВКА',
        bootMessages: [
            'ПРОВЕРКА ЦЕЛОСТНОСТИ ПАМЯТИ...',
            'ОБНАРУЖЕН ЗАШИФРОВАННЫЙ ФАЙЛ...',
            'ЗАПУСК ПРОЦЕДУРЫ РАСШИФРОВКИ...'
        ],
        avatars: { verter: '🎭', system: '⚠' },
        npcAvatar: () => npcs[state.currentNPC]?.emoji || '👤',
        nextUrl: 'tags.html?tag=4',
        nextLabel: '▶ ПЕРЕХОД К TAG 4',
        pointsPerTest: 20,
        awardAlways: false,
        thresholdPercent: 0.7,
        maxFreezes: 1,
        finalTitle: '◢ ФРАГМЕНТ 3 ВОССТАНОВЛЕН ◣',
        finalRows: () => [
            { label: 'Тестов пройдено:', value: state.testsPassed },
            { label: 'Всего попыток:',   value: state.totalAttempts },
            { label: 'Ошибок:',          value: state.errors },
            { label: 'Заморозок:',       value: state.freezes },
            { label: 'Счёт:',            value: state.score },
            { label: 'Макс. счёт:',      value: CONFIG.maxScore },
            { label: 'Процент:',         value: Math.round((state.score / CONFIG.maxScore) * 100) + '%' }
        ],
        bootIntro: [
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #3: РАСШИФРОВКА' },
            { type: 'verter', text: 'machen... machen...', sender: 'VERTER [неизвестный]' }
        ]
    }
});