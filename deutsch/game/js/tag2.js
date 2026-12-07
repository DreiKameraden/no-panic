/* ============================================================
   TAG2.JS — день 2 «Поиск»
   Лиза → Марк → Мия → Вертер. Грамматика: Dativ + предлоги.
   ============================================================ */

const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩', steps: [] },
    mark:   { name: 'Mark',   emoji: '🧑‍💻', steps: [] },
    mia:    { name: 'Mia',    emoji: '👧', steps: [] },
    verter: { name: 'VERTER', emoji: '🎭', steps: [] }
};

const scenarioSteps = [

/* ============================================================
   СЦЕНА 1: ЛИЗА
   ============================================================ */
{
    id: 'trigger_lesson_1',
    lesson: 1,
},
{
    id: 'lisa_call',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '⚠ ВХОДЯЩИЙ ЗВОНОК: LISA // 02:47' },
        { type: 'lisa', text: 'Bist du wach? Entschuldige die Zeit...', text_tr: 'Ты не спишь? Извини за позднее время...', sender: 'Lisa' }
    ],
    keywords: ['hallo', 'lisa', 'was', 'ist', 'passiert', 'warum', 'rufst', 'helfen', 'wie'],
    context: '📝 Лиза звонит ночью. Спроси, что случилось.',
    hint: 'Hallo Lisa. Was ist passiert? / Wie kann ich helfen?',
    next: 'lisa_weiter'
},
{
    id: 'lisa_weiter',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich konnte nicht schlafen...', text_tr: 'Я не могла уснуть...', sender: 'Lisa' },
        { type: 'lisa', text: 'Und jetzt suche ich Notizbuch von Jonas', text_tr: 'И теперь я ищу его блокнот.', sender: 'Lisa' },
        { type: 'lisa', text: 'Aber ich finde es nicht. Kannst du mir helfen?', text_tr: 'Но не нахожу. Ты можешь помочь?', sender: 'Lisa' }
    ],
    keywords: ['was', 'siehst', 'wo', 'zimmer', 'raum', 'möbel', 'beschreib', 'erzähl'],
    context: '📝 Спроси, что она видит в комнате.',
    hint: 'Was siehst du? / Beschreib das Zimmer.',
    next: 'lisa_room'
},
{
    id: 'lisa_room',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich beschreibe dir das Zimmer. Hör zu.', text_tr: 'Я опишу тебе комнату. Слушай.', sender: 'Lisa' },
        { type: 'lisa', text: 'In der Mitte ist ein großer Tisch. Auf dem Tisch ist eine Lampe. Unter dem Tisch ist eine Kiste.', text_tr: 'В центре большой стол. На столе лампа. Под столом коробка.', sender: 'Lisa' },
        { type: 'lisa', text: 'Links ist ein Schrank. Neben dem Schrank ist ein Bett. Hinter dem Bett ist ein Fenster.', text_tr: 'Слева шкаф. Рядом со шкафом кровать. За кроватью окно.', sender: 'Lisa' },
        { type: 'lisa', text: 'Zwischen dem Schrank und dem Tisch ist ein Stuhl. Und im Regal sind viele Bücher.', text_tr: 'Между шкафом и столом стул. А на полке много книг.', sender: 'Lisa' },
        { type: 'lisa', text: 'Wo soll ich suchen? Sag mir genau.', text_tr: 'Где мне искать? Скажи точно.', sender: 'Lisa' }
    ],
    search: true,
    target: ['unter', 'bett'],
    keywords: ['unter', 'neben', 'auf', 'hinter', 'zwischen', 'in', 'vor', 'tisch', 'schrank', 'bett', 'regal', 'stuhl', 'kiste'],
    context: '📝 Скажи, где искать (unter/neben/auf/hinter + Dativ).',
    hint: 'Попробуй поискать под кроватью',
    next: 'lisa_search'
},

{
    id: 'lisa_search',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Moment... Ich schaue nach.', text_tr: 'Момент... Я посмотрю.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ja! Das Notizbuch! Es war unter dem Bett! Danke!', text_tr: 'Да! Блокнот! Он был под кроватью! Спасибо!', sender: 'Lisa' },
        { type: 'system', text: '⚠ ПОЛУЧЕНО ВЛОЖЕНИЕ:' },
        { type: 'system', text: `
            <div style="text-align:center; margin-top:8px;">
                <svg width="220" height="160" viewBox="0 0 220 160" style="border-radius:4px; border:1px solid #ffd700; background:#1a1a1a;">
                    <rect x="10" y="10" width="200" height="140" fill="#f5f0e0" rx="2"/>
                    <text x="20" y="32" font-family="Courier New, monospace" font-size="11" fill="#333" font-weight="bold">NOTIZBUCH</text>
                    <line x1="20" y1="38" x2="200" y2="38" stroke="#999" stroke-width="0.5"/>
                    <text x="20" y="55" font-family="Courier New, monospace" font-size="10" fill="#444">14 8 22 9 1 17 3 11</text>
                    <text x="20" y="70" font-family="Courier New, monospace" font-size="10" fill="#444">5 19 2 8 14 22 9 1</text>
                    <text x="20" y="90" font-family="Courier New, monospace" font-size="10" fill="#444">«Wenn ich nicht</text>
                    <text x="20" y="105" font-family="Courier New, monospace" font-size="10" fill="#444">zurückkomme...»</text>
                    <text x="20" y="130" font-family="Courier New, monospace" font-size="9" fill="#888" font-style="italic">— J.</text>
                </svg>
            </div>
        ` },
        { type: 'lisa', text: 'Da ist ein Code drin. Und ein Satz: «Wenn ich nicht zurückkomme...»', text_tr: 'Там код. И фраза: «Если я не вернусь...»', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich verstehe es nicht. Mark könnte helfen. Er und Jonas haben an etwas gearbeitet.', text_tr: 'Я не понимаю. Марк мог бы помочь. Он и Йонас над чем-то работали.', sender: 'Lisa' }
    ],
    next: 'mark_call'
},

/* ============================================================
   СЦЕНА 2: МАРК
   ============================================================ */

{
    id: 'mark_call',
    npc: 'mark',
    messages: [
        { type: 'lisa', text: 'Gute Idee. Ich rufe ihn gleich an!', text_tr: 'Хорошая идея! Я сейчас позвоню ему!', sender: 'Lisa' },
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ К СУБЪЕКТУ #2: MARK' },
        { type: 'mark', text: 'Hallo. Du hast das Foto vom Code? Lisa hat es mir geschickt.', text_tr: 'Привет. У тебя фото кода? Лиза прислала мне его.', sender: 'Mark' },
        { type: 'mark', text: 'Ich bin in meiner Werkstatt. Ich suche eine alte Festplatte. Kannst du mir helfen?', text_tr: 'Я в своей мастерской. Ищу старый жёсткий диск. Ты можешь помочь?', sender: 'Mark' }
    ],
    keywords: ['zeig', 'mark', 'ruf', 'an', 'ja', 'okay', 'gut'],
    context: '📝 Предложи показать фото Марку.',
    hint: 'Zeig es Mark. / Ruf Mark an.',
    next: 'mark_room'
},
{
    id: 'mark_room',
    npc: 'mark',
    keywords: ['was', 'siehst', 'wo', 'werkstatt', 'raum', 'möbel', 'beschreib', 'erzähl'],
    context: '📝 Спроси, что он видит в мастерской.',
    hint: 'Was siehst du? / Beschreib den Raum.',
    messages: [
        { type: 'mark', text: 'Ich beschreibe dir den Raum. Hör zu.', text_tr: 'Я опишу тебе помещение. Слушай.', sender: 'Mark' },
        { type: 'mark', text: 'An der Wand sind viele Regale. Auf den Regalen sind alte Computer und Kisten.', text_tr: 'У стены много полок. На полках старые компьютеры и коробки.', sender: 'Mark' },
        { type: 'mark', text: 'In der Mitte ist ein großer Tisch. Unter dem Tisch sind Kabel. Auf dem Tisch ist ein Joystick.', text_tr: 'В центре большой стол. Под столом кабели. На столе джойстик.', sender: 'Mark' },
        { type: 'mark', text: 'Neben dem Tisch ist eine Kiste. Hinter der Kiste ist ein Schrank. Zwischen dem Schrank und dem Regal ist ein Stuhl.', text_tr: 'Рядом со столом коробка. За коробкой шкаф. Между шкафом и полкой стул.', sender: 'Mark' },
        { type: 'mark', text: 'Wo soll ich suchen? Sag mir genau.', text_tr: 'Где искать? Скажи точно.', sender: 'Mark' }
    ],
    next: 'trigger_lesson_2'
},
{
    id: 'trigger_lesson_2',
    npc: 'mark',
    lesson: 2,
    keywords: [],
    context: '',
    messages: [],
    next: 'mark_search'
},
{
    id: 'mark_search',
    npc: 'mark',
    search: true,
    target: ['hinter', 'regal'],
    keywords: ['unter', 'neben', 'auf', 'hinter', 'zwischen', 'in', 'vor', 'regal', 'tisch', 'kiste', 'schrank', 'stuhl'],
    context: '📝 Скажи, где искать (Dativ).',
    hint: 'Schau hinter dem Regal.',
    messages: [
        { type: 'mark', text: 'Moment... Ich schaue nach.', text_tr: 'Момент... Я посмотрю.', sender: 'Mark' },
        { type: 'mark', text: 'Ja! Die Festplatte! Sie war hinter dem Regal.', text_tr: 'Да! Диск! Он был за полкой.', sender: 'Mark' },
        { type: 'mark', text: 'Und da ist noch etwas. Ein alter USB-Stick. Das ist das Programm von Jonas.', text_tr: 'И там ещё что-то. Старая флешка. Это программа Йонаса.', sender: 'Mark' },
        { type: 'mark', text: 'Wenn es noch funktioniert... dann ist er vielleicht noch da. In der Software.', text_tr: 'Если она ещё работает... тогда он, может быть, ещё там. В программе.', sender: 'Mark' }
    ],
    next: 'mark_software'
},
{
    id: 'mark_software',
    npc: 'mark',
    keywords: ['was', 'meinst', 'software', 'er', 'jonas', 'programm', 'erklär'],
    context: '📝 Спроси, что он имеет в виду.',
    hint: 'Was meinst du? / Wer ist «er»?',
    messages: [
        { type: 'mark', text: 'Jonas. Ich glaube, er ist in der Software. Ich muss den Code entschlüsseln.', text_tr: 'Йонас. Я думаю, он в программе. Мне нужно расшифровать код.', sender: 'Mark' },
        { type: 'mark', text: 'Aber das dauert. Ich rufe dich später an. Danke.', text_tr: 'Но это займёт время. Я позвоню тебе позже. Спасибо.', sender: 'Mark' },
        { type: 'system', text: '⚠ МАРК ОТКЛЮЧИЛСЯ' }
    ],
    next: 'mia_call'
},

/* ============================================================
   СЦЕНА 3: МИЯ
   ============================================================ */

{
    id: 'mia_call',
    npc: 'mia',
    keywords: ['hallo', 'mia', 'was', 'ist', 'warum', 'rufst', 'essen', 'komme', 'spät'],
    context: '📝 Мия звонит. Спроси, что случилось.',
    hint: 'Hallo Mia. Was ist passiert? / Warum rufst du an?',
    messages: [
        { type: 'system', text: '⚠ ВХОДЯЩИЙ ЗВОНОК: MIA // 04:05' },
        { type: 'mia', text: 'Hallo! Ich bin es, Mia. Jonas\' Nichte.', text_tr: 'Привет! Это я, Мия. Племянница Йонаса.', sender: 'Mia' },
        { type: 'mia', text: 'Ich mache Abendessen. Nudeln mit Käse! Aber ich finde den Kuchen nicht.', text_tr: 'Я готовлю ужин. Макароны с сыром! Но не нахожу пирог.', sender: 'Mia' },
        { type: 'mia', text: 'Ich beschreibe dir die Küche. Hör zu.', text_tr: 'Я опишу тебе кухню. Слушай.', sender: 'Mia' },
        { type: 'mia', text: 'In der Küche ist ein großer Tisch. Auf dem Tisch sind Teller und Gabeln.', text_tr: 'На кухне большой стол. На столе тарелки и вилки.', sender: 'Mia' },
        { type: 'mia', text: 'Links ist der Kühlschrank. Im Kühlschrank sind Milch und Saft.', text_tr: 'Слева холодильник. В холодильнике молоко и сок.', sender: 'Mia' },
        { type: 'mia', text: 'Rechts ist ein Regal. Auf dem Regal sind Gläser. Unter dem Regal ist eine Schublade.', text_tr: 'Справа полка. На полке стаканы. Под полкой ящик.', sender: 'Mia' },
        { type: 'mia', text: 'Wo ist der Kuchen?', text_tr: 'Где пирог?', sender: 'Mia' }
    ],
    next: 'trigger_lesson_3'
},
{
    id: 'trigger_lesson_3',
    npc: 'mia',
    lesson: 3,
    keywords: [],
    context: '',
    messages: [],
    next: 'mia_search'
},
{
    id: 'mia_search',
    npc: 'mia',
    search: true,
    target: ['im', 'kühlschrank'],
    keywords: ['im', 'in', 'kühlschrank', 'auf', 'neben', 'unter', 'tisch', 'regal', 'milch', 'saft'],
    context: '📝 Скажи, где пирог (Dativ: im / auf dem / neben dem).',
    hint: 'Der Kuchen ist im Kühlschrank.',
    messages: [
        { type: 'mia', text: 'Moment... Ja! Der Kuchen ist im Kühlschrank! Danke!', text_tr: 'Момент... Да! Пирог в холодильнике! Спасибо!', sender: 'Mia' },
        { type: 'mia', text: 'Kommst du zum Abendessen? Ich muss dir etwas sagen.', text_tr: 'Ты придёшь на ужин? Я должна тебе кое-что сказать.', sender: 'Mia' }
    ],
    next: 'mia_talk'
},
{
    id: 'mia_talk',
    npc: 'mia',
    keywords: ['was', 'ist', 'erzähl', 'jonas', 'warum', 'kommt', 'nicht', 'spiel'],
    context: '📝 Спроси Мию о Йонасе.',
    hint: 'Was ist passiert? / Warum kommt Jonas nicht?',
    messages: [
        { type: 'mia', text: 'Jonas hat immer mit mir gespielt. Ein Spiel über eine Zeitmaschine.', text_tr: 'Йонас всегда играл со мной. В игру про машину времени.', sender: 'Mia' },
        { type: 'mia', text: 'Er sagte: «Wenn du jemals einen Ort siehst, der "Zeitschleife" heißt — dann bin ich dort». Aber das ist Quatsch, oder?', text_tr: 'Он говорил: «Если увидишь место под названием "Временная петля" — значит, я там». Но это же глупость, да?', sender: 'Mia' }
    ],
    next: 'mia_antwort'
},
{
    id: 'mia_antwort',
    npc: 'mia',
    keywords: ['nein', 'ja', 'vielleicht', 'weiß', 'nicht', 'glaube', 'zeitschleife'],
    context: '📝 Ответь Мие — веришь ли ты в это.',
    hint: 'Ich weiß nicht. / Vielleicht ist es wahr.',
    messages: [
        { type: 'mia', text: 'Ich glaube, er hat mich einfach vergessen. Er ist weggegangen und hat nicht mal Tschüss gesagt.', text_tr: 'Я думаю, он просто меня забыл. Он ушёл и даже не попрощался.', sender: 'Mia' },
        { type: 'mia', text: 'Ich muss jetzt auflegen. Mama wird wach. Aber komm zum Abendessen. Bitte.', text_tr: 'Мне нужно положить трубку. Мама просыпается. Но приходи на ужин. Пожалуйста.', sender: 'Mia' },
        { type: 'system', text: '⚠ МИЯ ОТКЛЮЧИЛАСЬ' }
    ],
    next: 'verter_final_1'
},

/* ============================================================
   ФИНАЛ
   ============================================================ */

{
    id: 'verter_final_1',
    npc: 'verter',
    keywords: ['wer', 'bist', 'du', 'was', 'willst', 'warum', 'hallo', 'verter'],
    context: '📝 Вертер выходит на связь. Спроси, кто он.',
    hint: 'Wer bist du? / Was willst du?',
    messages: [
        { type: 'system', text: '⚠ НЕИЗВЕСТНОЕ ПОДКЛЮЧЕНИЕ // VERTER' },
        { type: 'verter', text: 'Ты говорил с ними. Со всеми тремя.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Я... наблюдал. Я не должен был. Но не смог отвернуться.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Скажи мне честно. Ответь на один вопрос.', sender: 'VERTER [неизвестный]' }
    ],
    next: 'verter_question'
},
{
    id: 'verter_question',
    npc: 'verter',
    choices: [
        { text: 'Да, она мне нравится.', value: 'yes', next: 'verter_yes' },
        { text: 'Нет, я не знаю.', value: 'no', next: 'verter_no' }
    ],
    question: 'Тебе нравится Лиза?',
    keywords: [],
    context: '',
    messages: [],
    next: null
},
{
    id: 'verter_yes',
    npc: 'verter',
    keywords: [],
    context: '',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКАЯ ОШИБКА. НЕСТАБИЛЬНОСТЬ СИСТЕМЫ.' },
        { type: 'verter', text: 'Что... что это было? Я... не понимаю.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Это не входит в протокол. Я... я должен идти.', sender: 'VERTER [неизвестный]' },
        { type: 'system', text: '⚠ VERTER ОТКЛЮЧИЛСЯ' }
    ],
    next: 'final'
},
{
    id: 'verter_no',
    npc: 'verter',
    keywords: [],
    context: '',
    messages: [
        { type: 'verter', text: 'Понятно. Это... разумно. Не привязывайся.', sender: 'VERTER [неизвестный]' }
    ],
    next: 'final'
},
{
    id: 'final',
    npc: 'verter',
    keywords: [],
    context: '',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКОЕ СООБЩЕНИЕ ОТ VERTER' },
        { type: 'verter', text: 'День 2 завершён. Фрагменты собраны.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Ты узнал больше, чем я. Это... тревожит.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Отдыхай. Петля ждёт.', sender: 'VERTER [неизвестный]' }
    ],
    next: null
}
];

npcs.lisa.steps   = scenarioSteps;
npcs.mark.steps   = scenarioSteps;
npcs.mia.steps    = scenarioSteps;
npcs.verter.steps = scenarioSteps;

/* ============================================================
   ВВОДНАЯ СЦЕНА
   ============================================================ */

async function tag2Intro() {
    state.phase = 'intro';
    state.collectedInfo = {};
    state.robotExplained = { 1: false, 2: false, 3: false };
    state.currentNPC = 'lisa';
    state.currentStepId = 'trigger_lesson_1';

    await sleep(500);
    addMainMessage('system', '⚠ ЗАГРУЗКА ФРАГМЕНТА #2: ПОИСК');
    await sleep(1500);
    addMainMessage('verter', 'Связь нестабильна. Субъекты активны. Действуй осторожно.', 'VERTER [неизвестный]');
    await sleep(1000);

    // 🆕 Запуск урока
    state.phase = 'await_robot';
    state.pendingLesson = 1;
    addMainMessage('verter', 'Обнаружен пробел в знаниях. Обратитесь к ассистенту.', 'VERTER [неизвестный]');
    await sleep(800);
    enableAskRobot(true, 'НАЖМИТЕ ДЛЯ ОБУЧЕНИЯ');
    disableInput();

    if (window.innerWidth <= 900) switchTab('chat');
}

/* ============================================================
   УРОКИ
   ============================================================ */

function tag2AskRobot() {
    if (state.phase !== 'await_robot' || !state.pendingLesson) return;
    const lesson = state.pendingLesson;
    state.pendingLesson = null;
    enableAskRobot(false, 'ОБУЧЕНИЕ В ПРОЦЕССЕ...');
    if (lesson === 1) runLesson(lesson1_Dativ, () => goNext({ next: 'lisa_call' }, dayTwoFinal));
    else if (lesson === 2) runLesson(lesson2_Dativ2, () => goNext({ next: 'mark_search' }, dayTwoFinal));
    else if (lesson === 3) runLesson(lesson3_Food, () => goNext({ next: 'mia_search' }, dayTwoFinal));
}

const lesson1_Dativ = {
    num: 1,
    title: 'ДАТИВ И ПРЕДЛОГИ',
    header: '🔍 <strong>Тема: Dativ и предлоги места</strong>',
    grammar: `
        <div class="grammar-block">
            <h4>📖 DATIV — «Wo?» (где?)</h4>
            <p class="rule">Артикль меняется:</p>
            <ul>
                <li>der → <strong>dem</strong></li>
                <li>das → <strong>dem</strong></li>
                <li>die → <strong>der</strong></li>
                <li>Plural → <strong>den</strong> (+n)</li>
            </ul>
            <h4>📖 ПРЕДЛОГИ МЕСТА</h4>
            <ul>
                <li><strong>unter</strong> — под</li>
                <li><strong>neben</strong> — рядом с</li>
                <li><strong>auf</strong> — на</li>
                <li><strong>hinter</strong> — за</li>
                <li><strong>zwischen</strong> — между</li>
                <li><strong>in</strong> — в</li>
                <li><strong>vor</strong> — перед</li>
            </ul>
            <div class="example">Das Buch liegt <strong>unter dem</strong> Bett.</div>
            <div class="example">Die Tasche steht <strong>neben der</strong> Tür.</div>
        </div>
    `,
    tests: [
        {
            q: 'Das Buch liegt ___ Bett. (под)',
            options: [
                { text: 'unter dem', correct: true },
                { text: 'unter den', correct: false },
                { text: 'unter der', correct: false },
                { text: 'unter das', correct: false }
            ]
        },
        {
            q: 'Die Tasche steht ___ Schrank. (рядом с)',
            options: [
                { text: 'neben dem', correct: true },
                { text: 'neben den', correct: false },
                { text: 'neben der', correct: false },
                { text: 'neben das', correct: false }
            ]
        },
        {
            q: 'Die Kiste ist ___ Büchern. (за)',
            options: [
                { text: 'hinter den', correct: true },
                { text: 'hinter dem', correct: false },
                { text: 'hinter der', correct: false },
                { text: 'hinter das', correct: false }
            ]
        }
    ]
};

const lesson2_Dativ2 = {
    num: 2,
    title: 'ДАТИВ — ЗАКРЕПЛЕНИЕ',
    header: '🔍 <strong>Тема: Dativ — закрепление</strong>',
    grammar: `
        <div class="grammar-block">
            <p class="rule">«Wo?» → Dativ:</p>
            <ul>
                <li>der → <strong>dem</strong></li>
                <li>das → <strong>dem</strong></li>
                <li>die → <strong>der</strong></li>
                <li>Plural → <strong>den</strong></li>
            </ul>
            <div class="example">Die Festplatte ist <strong>hinter dem</strong> Regal.</div>
            <div class="example">Der USB-Stick ist <strong>in der</strong> Kiste.</div>
        </div>
    `,
    tests: [
        {
            q: 'Die Festplatte ist ___ Regal. (за)',
            options: [
                { text: 'hinter dem', correct: true },
                { text: 'hinter den', correct: false },
                { text: 'hinter der', correct: false },
                { text: 'hinter das', correct: false }
            ]
        },
        {
            q: 'Der Stick ist ___ Kiste. (в)',
            options: [
                { text: 'in der', correct: true },
                { text: 'in dem', correct: false },
                { text: 'in den', correct: false },
                { text: 'in das', correct: false }
            ]
        },
        {
            q: 'Die Teller sind ___ Tisch. (на)',
            options: [
                { text: 'auf dem', correct: true },
                { text: 'auf den', correct: false },
                { text: 'auf der', correct: false },
                { text: 'auf das', correct: false }
            ]
        }
    ]
};

const lesson3_Food = {
    num: 3,
    title: 'ЕДА И DATIV',
    header: '🔍 <strong>Тема: еда и Dativ</strong>',
    grammar: `
        <div class="grammar-block">
            <h4>📖 ЕДА</h4>
            <ul>
                <li><strong>der Kuchen</strong> — пирог</li>
                <li><strong>die Milch</strong> — молоко</li>
                <li><strong>der Saft</strong> — сок</li>
                <li><strong>der Kühlschrank</strong> — холодильник</li>
            </ul>
            <p class="rule">«in» + dem = <strong>im</strong>:</p>
            <div class="example">Der Kuchen ist <strong>im</strong> Kühlschrank.</div>
        </div>
    `,
    tests: [
        {
            q: 'Der Kuchen ist ___ Kühlschrank. (в)',
            options: [
                { text: 'im', correct: true },
                { text: 'in der', correct: false },
                { text: 'in den', correct: false },
                { text: 'in das', correct: false }
            ]
        },
        {
            q: 'Die Milch ist ___ Saft. (рядом с)',
            options: [
                { text: 'neben dem', correct: true },
                { text: 'neben den', correct: false },
                { text: 'neben der', correct: false },
                { text: 'neben das', correct: false }
            ]
        },
        {
            q: 'Jonas ___ Nudeln. (любил)',
            options: [
                { text: 'mochte', correct: true },
                { text: 'mag', correct: false },
                { text: 'möchte', correct: false }
            ]
        }
    ]
};

/* ============================================================
   ДИАЛОГ — только то, что нужно TAG2
   ============================================================ */

async function handleDialogueInput(text) {
    addMainMessage('user', text, 'ВЫ');
    document.getElementById('user-input').value = '';
    disableInput();

    const step = scenarioSteps.find(s => s.id === state.currentStepId);
    if (!step) return;

    // Choices
    if (step.choices) {
        showChoices(step, glitchOnYes, dayTwoFinal);
        return;
    }

    // Поиск
    if (step.search) {
        if (!checkSearchAnswer(text, step)) {
            addMainMessage('npc', 'Nein, hier ist nichts. Nur Staub. Versuch es woanders.', npcs[state.currentNPC]?.name || 'NPC');
            addRobotMessage('💬 Не то место. Попробуй: unter / neben / auf / hinter / zwischen / in.');
            state.phase = 'dialogue';
            enableInput(step.context);
            return;
        }
        await showStepMessages(step);
        await goNext(step, dayTwoFinal);
        return;
    }

    // Ключевые слова
    if (!matchesKeywords(text, step.keywords)) {
        addMainMessage('npc', '??? Ich verstehe nicht. Kannst du das wiederholen?', npcs[state.currentNPC]?.name || 'NPC');
        addRobotMessage(`💬 NPC не понял(а). Нажми 💡 для подсказки.`);
        state.phase = 'dialogue';
        enableInput(step.context);
        return;
    }

    // Обычный шаг: messages уже показаны, goNext покажет next.messages
    await goNext(step, dayTwoFinal);
}

async function glitchOnYes(choice) {
    if (choice.value !== 'yes') return;
    document.getElementById('main-container').classList.add('screen-cracked');
    document.body.classList.add('screen-cracked');
    await sleep(3000);
    document.getElementById('main-container').classList.remove('screen-cracked');
    document.body.classList.remove('screen-cracked');
    await sleep(800);
}

async function dayTwoFinal() {
    state.phase = 'finale';
    await sleep(1000);
    showFinalStats();
}

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */

initGame({
    npcs: npcs,
    allSteps: scenarioSteps,
    npcColors: {
        lisa:   { color: '#ff66ff', bg: 'rgba(255, 102, 255, 0.2)', bgLight: 'rgba(255, 102, 255, 0.08)' },
        mark:   { color: '#00c8ff', bg: 'rgba(0, 200, 255, 0.2)',   bgLight: 'rgba(0, 200, 255, 0.08)' },
        mia:    { color: '#ffd700', bg: 'rgba(255, 215, 0, 0.2)',   bgLight: 'rgba(255, 215, 0, 0.08)' },
        verter: { color: '#ff4444', bg: 'rgba(255, 68, 68, 0.2)',   bgLight: 'rgba(255, 68, 68, 0.08)' }
    },
    dayTag: 'TAG 2',
    chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 2: ПОИСК',
    bootMessages: [
        'ПРОВЕРКА ЦЕЛОСТНОСТИ ПАМЯТИ...',
        'ОБНАРУЖЕНЫ НОВЫЕ СУБЪЕКТЫ...',
        'ЗАГРУЗКА ДАННЫХ ДНЯ 2...'
    ],
    avatars: { verter: '🎭', system: '⚠' },
    npcAvatar: () => npcs[state.currentNPC]?.emoji || '👤',
    maxScore: 200,
    nextUrl: 'tags.html?tag=3',
    nextLabel: '▶ ПЕРЕХОД К TAG 3',
    pointsPerTest: 20,
    awardAlways: false,
    finalTitle: '◢ ФРАГМЕНТ 2 ВОССТАНОВЛЕН ◣',
    finalRows: () => [
        { label: 'Тестов пройдено:', value: state.testsPassed },
        { label: 'Всего попыток:',   value: state.totalAttempts },
        { label: 'Ошибок:',          value: state.errors },
        { label: 'Заморозок:',       value: state.freezes },
        { label: 'Счёт:',            value: state.score },
        { label: 'Макс. счёт:', value: CONFIG.maxScore },
        { label: 'Процент:', value: Math.round((state.score / CONFIG.maxScore) * 100) + '%' }
    ],
    onBoot: tag2Intro,
    onAskRobot: tag2AskRobot,
    onSubmitInput: handleDialogueInput
});