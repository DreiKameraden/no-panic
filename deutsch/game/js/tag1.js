/* ============================================================
   TAG1.JS — день 1 «Знакомство»
   Логика: messages = реплика NPC до ввода, keywords = ответ игрока,
   next.messages = реакция NPC.
   ============================================================ */

const npcs = {
    mark:   { name: 'Mark',   emoji: '🧑‍💻', steps: [] },
    lisa:   { name: 'Lisa',   emoji: '👩', steps: [] },
    mia:    { name: 'Mia',    emoji: '👧', steps: [] },
    verter: { name: 'VERTER', emoji: '🎭', steps: [] }
};

const scenarioSteps = [

/* ============================================================
   МАРК
   ============================================================ */

{
    id: 'mark_intro',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ К СУБЪЕКТУ #1: MARK' },
        { type: 'mark', text: 'Jonas? Jonas, bist du das?', text_tr: 'Йонас? Йонас, это ты?', sender: 'Mark' }
    ],
    keywords: ['bin', 'heiße', 'heisse', 'name', 'jonas', 'nein', 'hi', 'hallo', 'tag', 'guten'],
    context: '📝 Ответь Марку (ты не Йонас).',
    hint: 'Ich bin [имя]. / Nein, ich bin nicht Jonas.',
    next: 'trigger_lesson_1'
},
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1
},
{
    id: 'mark_reaction',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Oh. Entschuldigung. Ich habe dich mit jemandem verwechselt.', text_tr: 'О. Извини. Я тебя с кем-то перепутал.', sender: 'Mark' },
        { type: 'mark', text: 'Freut mich. Ich bin Mark.', text_tr: 'Приятно познакомиться. Я Марк.', sender: 'Mark' }
    ],
    keywords: ['freut mich', 'hallo', 'hi', 'ja', 'okay', 'danke', 'guten'],
    context: '📝 Ответь на знакомство (Freut mich / Hallo Mark).',
    hint: 'Freut mich auch. / Hallo Mark.',
    next: 'mark_ask_from'
},
{
    id: 'mark_ask_from',
    npc: 'mark',
    messages: [
        { type: 'mark', text: ':)', text_tr: ':)', sender: 'Mark' }
    ],
    keywords: ['woher', 'kommst'],
    context: '📝 Спроси, откуда он.',
    hint: 'Woher kommst du?',
    next: 'mark_ask_job'
},
{
    id: 'mark_ask_job',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich komme aus Leipzig. Aber jetzt wohne ich in Berlin. Schon seit zehn Jahren.', text_tr: 'Я из Лейпцига. Но сейчас живу в Берлине. Уже десять лет.', sender: 'Mark' }
    ],
    keywords: ['arbeit', 'beruf', 'machst', 'studier'],
    context: '📝 Спроси, чем он занимается.',
    hint: 'Was machst du? / Was bist du von Beruf?',
    next: 'mark_ask_hobby'
},
{
    id: 'mark_ask_hobby',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich arbeite als Programmierer. Ich repariere alte Computer. Klingt langweilig, oder?', text_tr: 'Я работаю программистом. Ремонтирую старые компьютеры. Звучит скучно, да?', sender: 'Mark' }
    ],
    keywords: ['hobby', 'hobbys', 'freizeit', 'gern', 'kaffee'],
    context: '📝 Спроси о хобби.',
    hint: 'Was machst du gern? / Was ist dein Hobby?',
    next: 'mark_ask_jonas'
},
{
    id: 'mark_ask_jonas',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich repariere gern alte Computer. Und ich trinke gern Kaffee. Viel Kaffee. Ohne Kaffee kein Code.', text_tr: 'Люблю ремонтировать старые компьютеры. И люблю кофе. Много кофе. Без кофе нет кода.', sender: 'Mark' }
    ],
    keywords: ['jonas', 'wer', 'kennst'],
    context: '📝 Спроси: «Кто такой Йонас?»',
    hint: 'Wer ist Jonas?',
    next: 'mark_end'
},
{
    id: 'mark_end',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Jonas… Er war mein Freund. Wir haben zusammen gearbeitet. Er wollte immer alles reparieren. Auch wenn es kaputt war. Er sagte: «Ich gebe nicht auf». Und dann…', text_tr: 'Йонас… Он был моим другом. Мы вместе работали. Он всегда хотел всё починить. Даже когда это было сломано. Он говорил: «Я не сдаюсь». А потом…', sender: 'Mark' },
        { type: 'mark', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.', sender: 'Mark' },
        { type: 'system', text: '⚠ МАРК ОТКЛЮЧИЛСЯ' }
    ],
    next: 'lisa_intro'
},

/* ============================================================
   ЛИЗА
   ============================================================ */

{
    id: 'lisa_intro',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ К СУБЪЕКТУ #2: LISA' },
        { type: 'lisa', text: 'Jonas? Bist du das? Ich warte hier schon so lange.', text_tr: 'Йонас? Это ты? Я жду здесь уже так долго.', sender: 'Lisa' }
    ],
    keywords: ['bin', 'heiße', 'heisse', 'name', 'jonas', 'nein', 'hi', 'hallo', 'tag', 'guten'],
    context: '📝 Ответь Лизе (ты не Йонас).',
    hint: 'Ich bin [имя]. / Nein, ich bin nicht Jonas.',
    next: 'lisa_reaction'
},
{
    id: 'lisa_reaction',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Oh… Entschuldigung. Ich habe dich verwechselt. Du siehst ihm ähnlich.', text_tr: 'О… Извини. Я тебя перепутала. Ты похож на него.', sender: 'Lisa' },
        { type: 'lisa', text: 'Freut mich. Ich bin Lisa.', text_tr: 'Приятно познакомиться. Я Лиза.', sender: 'Lisa' }
    ],
    keywords: ['freut mich', 'hallo', 'hi', 'ja', 'okay', 'danke', 'guten'],
    context: '📝 Ответь на знакомство (Freut mich / Hallo Lisa).',
    hint: 'Freut mich auch. / Hallo Lisa.',
    next: 'trigger_lesson_2'
},
{
    id: 'trigger_lesson_2',
    npc: 'lisa',
    lesson: 2,
    keywords: [],
    context: '',
    messages: [],
    next: 'lisa_ask_from'
},
{
    id: 'lisa_ask_from',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Hmm...', text_tr: '...', sender: 'Lisa' }
    ],
    keywords: ['woher', 'kommst'],
    context: '📝 Спроси, откуда она.',
    hint: 'Woher kommst du?',
    next: 'lisa_ask_job'
},
{
    id: 'lisa_ask_job',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich komme aus München...', text_tr: 'Я из Мюнхена...', sender: 'Lisa' }
    ],
    keywords: ['arbeit', 'beruf', 'machst', 'studier'],
    context: '📝 Спроси, чем она занимается.',
    hint: 'Was machst du? / Was bist du von Beruf?',
    next: 'lisa_ask_home'
},
{
    id: 'lisa_ask_home',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich arbeite als Architektin. Ich zeichne Häuser. Alte Häuser, neue Häuser. Ich zeichne fast immer.', text_tr: 'Я работаю архитектором. Рисую дома. Старые, новые. Я рисую почти всегда.', sender: 'Lisa' }
    ],
    keywords: ['wohnst', 'wohn', 'lebst'],
    context: '📝 Спроси, где она живёт.',
    hint: 'Wo wohnst du?',
    next: 'lisa_ask_hobby'
},
{
    id: 'lisa_ask_hobby',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Hier, in Berlin...', text_tr: 'Здесь, в Берлине...', sender: 'Lisa' }
    ],
    keywords: ['hobby', 'hobbys', 'freizeit', 'gern', 'wartest', 'warte'],
    context: '📝 Спроси о хобби.',
    hint: 'Was machst du gern? / Was ist dein Hobby?',
    next: 'lisa_ask_jonas'
},
{
    id: 'lisa_ask_jonas',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich zeichne gern. Und ich gehe gern spazieren. Er ging auch gern hier. Wir waren oft hier zusammen.', text_tr: 'Люблю рисовать. И люблю гулять. Он тоже любил здесь гулять. Мы часто были здесь вместе.', sender: 'Lisa' }
    ],
    keywords: ['jonas', 'wer', 'kennst'],
    context: '📝 Спроси: «Кто такой Йонас?»',
    hint: 'Wer ist Jonas?',
    next: 'lisa_end'
},
{
    id: 'lisa_end',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Jonas… Er war… ich erinnere mich an seine Stimme. Er sagte immer: «Ich komme zurück». Und ich warte. Ich warte immer noch.', text_tr: 'Йонас… Он был… я помню его голос. Он всегда говорил: «Я вернусь». И я жду. Я всё ещё жду.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.', sender: 'Lisa' },
        { type: 'system', text: '⚠ ЛИЗА ОТКЛЮЧИЛАСЬ' }
    ],
    next: 'mia_intro'
},

/* ============================================================
   МИЯ
   ============================================================ */

{
    id: 'mia_intro',
    npc: 'mia',
    messages: [
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ К СУБЪЕКТУ #3: MIA' },
        { type: 'mia', text: 'Onkel Jonas! Bist du endlich da? Du kommst immer zu spät!', text_tr: 'Дядя Йонас! Ты наконец пришёл? Ты всегда опаздываешь!', sender: 'Mia' }
    ],
    keywords: ['bin', 'heiße', 'heisse', 'name', 'jonas', 'nein', 'onkel', 'hi', 'hallo', 'tag', 'guten'],
    context: '📝 Ответь Мие (ты не Йонас).',
    hint: 'Ich bin [имя]. / Nein, ich bin nicht Jonas.',
    next: 'mia_reaction'
},
{
    id: 'mia_reaction',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Oh. Du bist nicht Onkel Jonas? Schade. Du siehst ein bisschen wie er aus.', text_tr: 'О. Ты не дядя Йонас? Жалко. Ты немного похож на него.', sender: 'Mia' },
        { type: 'mia', text: 'Freut mich. Ich bin Mia. Ich bin zwölf. Fast dreizehn!', text_tr: 'Приятно познакомиться. Я Мия. Мне двенадцать. Почти тринадцать!', sender: 'Mia' }
    ],
    keywords: ['freut mich', 'hallo', 'hi', 'ja', 'okay', 'danke', 'guten'],
    context: '📝 Ответь на знакомство (Freut mich / Hallo Mia).',
    hint: 'Freut mich auch. / Hallo Mia.',
    next: 'trigger_lesson_3'
},
{
    id: 'trigger_lesson_3',
    npc: 'mia',
    lesson: 3,
    keywords: [],
    context: '',
    messages: [],
    next: 'mia_ask_from'
},
{
    id: 'mia_ask_from',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Also... Woher kommst du?', text_tr: 'Итак... Откуда ты?', sender: 'Mia' },
    ],
    keywords: ['ich', 'komme', 'aus'],
    context: '📝 Ответь, из какого ты города (Мия спросила: «Und du? Woher kommst du?»).',
    hint: 'Ich komme aus [город].',
    next: 'mia_reaction_from'
},
{
    id: 'mia_reaction_from',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Oho... ich kenne diese Stadt nicht', text_tr: 'Ого... я не знаю этот город', sender: 'Mia' },
        { type: 'mia', text: 'Ich komme aus Hamburg. Aber ich wohne jetzt bei meiner Mama in Berlin. Papa wohnt noch in Hamburg.', text_tr: 'Я из Гамбурга. Но сейчас живу у мамы в Берлине. Папа всё ещё в Гамбурге.', sender: 'Mia' },
    ],
    keywords: ['arbeit', 'beruf', 'machst', 'schule', 'lernst', 'gehst'],
    context: '📝 Спроси, чем она занимается / про школу.',
    hint: 'Was machst du? / Wie ist es in der Schule?',
    next: 'mia_ask_job'
},
{
    id: 'mia_ask_job',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ich gehe in die Schule. Ich lerne gern Englisch. Mathe ist doof. Aber Englisch ist toll!', text_tr: 'Я хожу в школу. Люблю учить английский. Математика дурацкая. А английский классный!', sender: 'Mia' },
        { type: 'mia', text: 'Und du? Was bist du von Beruf?', text_tr: 'А ты? Кто ты по профессии?', sender: 'Mia' }
    ],
    keywords: ['arbeite', 'beruf', 'bin', 'mache', 'lerne'],
    context: '📝 Ответь, кто ты по профессии (Мия спросила: «Und du? Was bist du von Beruf?»).',
    hint: 'Ich bin [профессия]. / Ich arbeite als [профессия].',
    
    next: 'mia_reaction_job'
},
{
    id: 'mia_reaction_job',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Verstehe. Es klingt interessant...', text_tr: 'Понятно. Звучит интересно', sender: 'Mia' }
    ],
    keywords: ['wohnst', 'wohn', 'lebst'],
    context: '📝 Спроси, где она живёт.',
    hint: 'Wo wohnst du?',
    next: 'mia_ask_home'
},
{
    id: 'mia_ask_home',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Bei meiner Mama. Onkel Jonas wohnte auch hier. Im Haus nebenan. Aber er kommt nicht mehr. Er kommt nie mehr.', text_tr: 'У мамы. Дядя Йонас тоже жил здесь. В соседнем доме. Но он больше не приходит. Он никогда не приходит.', sender: 'Mia' }
    ],
    keywords: ['jonas', 'wer', 'kennst'],
    context: '📝 Спроси: «Кто такой Йонас?»',
    hint: 'Wer ist Jonas?',
    next: 'mia_ask_jonas'
},
{
    id: 'mia_ask_jonas',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Onkel Jonas? Er war lustig. Er hat immer Steine für mich gefunden. Aber dann ist er einfach verschwunden.', text_tr: 'Дядя Йонас? Он был веселым. Он всегда находил для меня камни. А потом он просто исчез.', sender: 'Mia' }
    ],
    keywords: ['warum', 'worum', 'kommt nicht', 'nicht kommt', 'krank', 'jonas'],
    context: '📝 Спроси: «Почему Йонас не приходит?»',
    hint: 'Warum kommt Jonas nicht?',
    next: 'mia_ask_why_jonas'
},
{
    id: 'mia_ask_why_jonas',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Warum? Ich weiß nicht. Mama sagt, er ist krank. Aber das glaube ich nicht. Er kommt einfach nicht. Vielleicht will er nicht. Vielleicht hat er uns vergessen.', text_tr: 'Почему? Я не знаю. Мама говорит, он болен. Но я в это не верю. Он просто не приходит. Может, он не хочет. Может, он нас забыл.', sender: 'Mia' },
        { type: 'mia', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.', sender: 'Mia' },
        { type: 'system', text: '⚠ МИЯ ОТКЛЮЧИЛАСЬ' }
    ],
    next: 'verter_final_1'
},

/* ============================================================
   ФИНАЛ — ВЕРТЕР
   ============================================================ */

{
    id: 'verter_final_1',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ НЕИЗВЕСТНОЕ ПОДКЛЮЧЕНИЕ // VERTER' },
    ],
    keywords: ['wer', 'bist', 'du', 'was', 'willst', 'warum', 'hallo', 'verter'],
    context: '📝 Вертер выходит на связь. Спроси, кто он.',
    hint: 'Wer bist du? / Was willst du?',
    next: 'verter_q_mia'
},
{
    id: 'verter_q_mia',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Кто такая Мия?'}
    ],
    choices: [
        { text: 'Племянница Йонаса.', value: 'a', next: 'verter_q_mark', correct: true },
        { text: 'Соседка.', value: 'b', next: 'verter_q_mark', correct: false },
        { text: 'Не знаю.', value: 'c', next: 'verter_q_mark', correct: false }
    ],
    question: 'Кто она?',
    freezeOnChoice: true,
    keywords: [],
    context: '',
    next: null
},
{
    id: 'verter_q_mark',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'А кто такой Марк?' }
    ],
    choices: [
        { text: 'Программист. Друг Йонаса.', value: 'a', next: 'verter_q_lisa', correct: true },
        { text: 'Прохожий.', value: 'b', next: 'verter_q_lisa', correct: false },
        { text: 'Он что-то скрывает.', value: 'c', next: 'verter_q_lisa', correct: false }
    ],
    question: 'Кто он?',
    freezeOnChoice: true,
    keywords: [],
    context: '',
    next: null
},
{
    id: 'verter_q_lisa',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'И последний. Кто такая Лиза?' }
    ],
    choices: [
        { text: 'Девушка Йонаса.', value: 'a', next: 'verter_end', correct: true },
        { text: 'Просто знакомая.', value: 'b', next: 'verter_end', correct: false },
        { text: 'Не уверен.', value: 'c', next: 'verter_end', correct: false }
    ],
    question: 'Кто она?',
    freezeOnChoice: true,
    keywords: [],
    context: '',
    next: null
},

{
    id: 'verter_end',
    npc: 'verter',
    keywords: [],
    context: '',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКОЕ СООБЩЕНИЕ ОТ VERTER' },
        { type: 'verter', text: 'День 1 завершён. Фрагменты собраны.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'Отдыхай. Петля ждёт.', sender: 'VERTER [неизвестный]' }
    ],
    next: null
}
];

npcs.mark.steps   = scenarioSteps;
npcs.lisa.steps   = scenarioSteps;
npcs.mia.steps    = scenarioSteps;
npcs.verter.steps = scenarioSteps;

/* ============================================================
   ВВОДНАЯ СЦЕНА
   ============================================================ */

async function tag1Intro() {
    state.phase = 'intro';
    state.collectedInfo = {};
    state.robotExplained = { 1: false, 2: false, 3: false };
    state.currentNPC = 'mark';
    state.currentStepId = 'mark_intro';

    await sleep(500);
    addMainMessage('system', '⚠ ВХОДЯЩЕЕ СООБЩЕНИЕ ОТ НЕИЗВЕСТНОГО "VERTER"');
    await sleep(1000);
    addMainMessage('verter', 'Ты попал во <strong>временную петлю</strong>. Система нестабильна.', 'VERTER [неизвестный]');
    await sleep(1500);
    addMainMessage('verter', 'Время зациклено...', 'VERTER [неизвестный]');
    await sleep(1500);
    addMainMessage('verter', '⚠ Память повреждена. Твой помощник <strong>ASSISTENT-404</strong> объяснит грамматику. Только после этого ты сможешь говорить.', 'VERTER [неизвестный]');
    await sleep(1500);
    addMainMessage('verter', 'Подключаю...', 'VERTER [неизвестный]');
    await sleep(2000);

    const step = scenarioSteps.find(s => s.id === 'mark_intro');
    await showStepMessages(step);
    state.phase = 'dialogue';
    enableInput(step.context);

    if (window.innerWidth <= 900) switchTab('chat');
}

/* ============================================================
   УРОКИ
   ============================================================ */

function tag1AskRobot() {
    if (state.phase !== 'await_robot' || !state.pendingLesson) return;
    const lesson = state.pendingLesson;
    state.pendingLesson = null;
    enableAskRobot(false, 'ОБУЧЕНИЕ В ПРОЦЕССЕ...');
    if (lesson === 1) runLesson(lesson1_WFragen, () => goNext({ next: 'mark_reaction' }, dayOneFinal));
    else if (lesson === 2) runLesson(lesson2_Konjugation, () => goNext({ next: 'lisa_ask_from' }, dayOneFinal));
    else if (lesson === 3) runLesson(lesson3_Sein, () => goNext({ next: 'mia_ask_from' }, dayOneFinal));
}

const lesson1_WFragen = {
    num: 1,
    title: 'W-ВОПРОСЫ',
    header: '🔍 <strong>Тема: W-вопросы</strong>',
    grammar: `
        <div class="grammar-block">
            <h4>📖 W-ВОПРОСЫ</h4>
            <p class="rule">W-слово + глагол (2-е место) + подлежащее</p>
            <ul>
                <li><strong>Wie heißt du?</strong> — Как тебя зовут?</li>
                <li><strong>Woher kommst du?</strong> — Откуда ты?</li>
                <li><strong>Was machst du?</strong> — Что ты делаешь?</li>
                <li><strong>Wo wohnst du?</strong> — Где ты живёшь?</li>
                <li><strong>Wer ist Jonas?</strong> — Кто такой Йонас?</li>
            </ul>
            <p style="margin-top:6px;color:#ff99ff;">💡 Сравни: «Du <strong>heißt</strong> Mark» → «Wie <strong>heißt</strong> du?» — глагол перед подлежащим!</p>
        </div>
    `,
    tests: [
        {
            q: 'Как спросить «Как тебя зовут?»',
            options: [
                { text: 'Wer du heißt?', correct: false },
                { text: 'Wie heißt du?', correct: true },
                { text: 'Wie du heißt?', correct: false },
                { text: 'Heißt wie du?', correct: false }
            ]
        },
        {
            q: 'Как спросить «Откуда ты?»',
            options: [
                { text: 'Wo kommst du?', correct: false },
                { text: 'Woher du kommst?', correct: false },
                { text: 'Woher kommst du?', correct: true },
                { text: 'Kommst du woher?', correct: false }
            ]
        },
        {
            q: 'Как спросить «Что ты делаешь?»',
            options: [
                { text: 'Was du machst?', correct: false },
                { text: 'Was machst du?', correct: true },
                { text: 'Machst was du?', correct: false },
                { text: 'Du was machst?', correct: false }
            ]
        }
    ]
};

const lesson2_Konjugation = {
    num: 2,
    title: 'СПРЯЖЕНИЕ ГЛАГОЛОВ',
    header: '🔍 <strong>Тема: спряжение правильных глаголов</strong>',
    grammar: `
        <div class="grammar-block">
            <h4>📖 СПРЯЖЕНИЕ (Präsens)</h4>
            <p class="rule">Основа + окончание по лицу:</p>
            <ul>
                <li><strong>ich</strong> — <strong>-e</strong> → ich komm<strong>e</strong></li>
                <li><strong>du</strong> — <strong>-st</strong> → du komm<strong>st</strong></li>
                <li><strong>er/sie/es</strong> — <strong>-t</strong> → er komm<strong>t</strong></li>
                <li><strong>wir</strong> — <strong>-en</strong> → wir komm<strong>en</strong></li>
                <li><strong>ihr</strong> — <strong>-t</strong> → ihr komm<strong>t</strong></li>
                <li><strong>sie/Sie</strong> — <strong>-en</strong> → sie komm<strong>en</strong></li>
            </ul>
            <div class="example">Ich <strong>komme</strong> aus Berlin.</div>
            <div class="example">Du <strong>wohnst</strong> in München.</div>
        </div>
    `,
    tests: [
        {
            q: '«Ich ___ aus Berlin.» (kommen)',
            options: [
                { text: 'komme', correct: true },
                { text: 'kommst', correct: false },
                { text: 'kommt', correct: false },
                { text: 'kommen', correct: false }
            ]
        },
        {
            q: '«Du ___ in München.» (wohnen)',
            options: [
                { text: 'wohne', correct: false },
                { text: 'wohnst', correct: true },
                { text: 'wohnt', correct: false },
                { text: 'wohnen', correct: false }
            ]
        },
        {
            q: '«Er ___ als Programmierer.» (arbeiten)',
            options: [
                { text: 'arbeite', correct: false },
                { text: 'arbeitest', correct: false },
                { text: 'arbeitet', correct: true },
                { text: 'arbeiten', correct: false }
            ]
        }
    ]
};

const lesson3_Sein = {
    num: 3,
    title: 'ГЛАГОЛ SEIN',
    header: '🔍 <strong>Тема: глагол sein</strong>',
    grammar: `
        <div class="grammar-block">
            <h4>📖 ГЛАГОЛ «sein» (быть)</h4>
            <ul>
                <li><strong>ich bin</strong> — я есть</li>
                <li><strong>du bist</strong> — ты есть</li>
                <li><strong>er/sie/es ist</strong> — он/она/оно есть</li>
                <li><strong>wir sind</strong> — мы есть</li>
                <li><strong>ihr seid</strong> — вы есть</li>
                <li><strong>sie/Sie sind</strong> — они/Вы есть</li>
            </ul>
            <div class="example">Ich <strong>bin</strong> Mark. — Я Марк.</div>
        </div>
    `,
    tests: [
        {
            q: '«Ich ___ Mark.»',
            options: [
                { text: 'bin', correct: true },
                { text: 'bist', correct: false },
                { text: 'ist', correct: false },
                { text: 'sind', correct: false }
            ]
        },
        {
            q: '«Du ___ Lisa.»',
            options: [
                { text: 'bin', correct: false },
                { text: 'bist', correct: true },
                { text: 'ist', correct: false },
                { text: 'sind', correct: false }
            ]
        },
        {
            q: '«Sie ___ Mia.»',
            options: [
                { text: 'bin', correct: false },
                { text: 'bist', correct: false },
                { text: 'ist', correct: true },
                { text: 'sind', correct: false }
            ]
        }
    ]
};

/* ============================================================
   ДИАЛОГ — TAG1 (без search)
   ============================================================ */

async function handleDialogueInput(text) {
    addMainMessage('user', text, 'ВЫ');
    document.getElementById('user-input').value = '';
    disableInput();

    const step = scenarioSteps.find(s => s.id === state.currentStepId);
    if (!step) return;

    if (step.choices) {
        showChoices(step, glitchOnYes, dayOneFinal);
        return;
    }

    if (!matchesKeywords(text, step.keywords)) {
        addMainMessage('npc', '??? Ich verstehe nicht. Kannst du das wiederholen?', npcs[state.currentNPC]?.name || 'NPC');
        addRobotMessage(`💬 NPC не понял(а). Нажми 💡 для подсказки.`);
        state.phase = 'dialogue';
        enableInput(step.context);
        return;
    }

    await goNext(step, dayOneFinal);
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

async function dayOneFinal() {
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
    lessons: [lesson1_WFragen, lesson2_Konjugation, lesson3_Sein],
    npcColors: {
        mark:   { color: '#00c8ff', bg: 'rgba(0, 200, 255, 0.2)',   bgLight: 'rgba(0, 200, 255, 0.08)' },
        lisa:   { color: '#ff66ff', bg: 'rgba(255, 102, 255, 0.2)', bgLight: 'rgba(255, 102, 255, 0.08)' },
        mia:    { color: '#ffd700', bg: 'rgba(255, 215, 0, 0.2)',   bgLight: 'rgba(255, 215, 0, 0.08)' },
        verter: { color: '#ff4444', bg: 'rgba(255, 68, 68, 0.2)',   bgLight: 'rgba(255, 68, 68, 0.08)' }
    },
    dayTag: 'TAG 1',
    chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 1: ЗНАКОМСТВО',
    bootMessages: [
        'ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ...',
        'ОБНАРУЖЕНА АНОМАЛИЯ...',
        'ЗАГРУЗКА ФРАГМЕНТА ПАМЯТИ #1...',
        'ПОДКЛЮЧЕНИЕ К СУБЪЕКТАМ...'
    ],
    avatars: { verter: '🎭', system: '⚠' },
    npcAvatar: () => npcs[state.currentNPC]?.emoji || '👤',
    maxScore: 390,
    nextUrl: 'tags.html?tag=2',
    nextLabel: '▶ ПЕРЕХОД К TAG 2',
    pointsPerTest: 20,
    awardAlways: true,
    finalTitle: '◢ ФРАГМЕНТ 1 ВОССТАНОВЛЕН ◣',
    finalRows: () => [
        { label: 'Тестов пройдено:', value: state.testsPassed },
        { label: 'Всего попыток:',   value: state.totalAttempts },
        { label: 'Ошибок:',          value: state.errors },
        { label: 'Заморозок:',       value: state.freezes },
        { label: 'Счёт:',            value: state.score },
        { label: 'Макс. счёт:', value: CONFIG.maxScore },
        { label: 'Процент:', value: Math.round((state.score / CONFIG.maxScore) * 100) + '%' }
    ],
    onBoot: tag1Intro,
    onAskRobot: tag1AskRobot,
    onSubmitInput: handleDialogueInput
});