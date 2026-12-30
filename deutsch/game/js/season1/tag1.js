/* ============================================================
   TAG1.JS — день 1 «Знакомство»
   Адаптирован под формат TAG2/TAG3.
   Логика и задания сохранены.
   ============================================================ */

const npcs = {
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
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
        { type: 'mark', text: 'Jonas? Jonas, bist du das?', text_tr: 'Йонас? Йонас, это ты?' }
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
        { type: 'mark', text: 'Oh. Entschuldigung. Ich habe dich mit jemandem verwechselt.', text_tr: 'О. Извини. Я тебя с кем-то перепутал.' },
        { type: 'mark', text: 'Freut mich. Ich bin Mark.', text_tr: 'Приятно познакомиться. Я Марк.' }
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
        { type: 'mark', text: ':)' }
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
        { type: 'mark', text: 'Ich komme aus Leipzig. Aber jetzt wohne ich in Berlin. Schon seit zehn Jahren.', text_tr: 'Я из Лейпцига. Но сейчас живу в Берлине. Уже десять лет.' }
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
        { type: 'mark', text: 'Ich arbeite als Programmierer. Ich repariere alte Computer. Klingt langweilig, oder?', text_tr: 'Я работаю программистом. Ремонтирую старые компьютеры. Звучит скучно, да?' }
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
        { type: 'mark', text: 'Ich repariere gern alte Computer. Und ich trinke gern Kaffee. Viel Kaffee. Ohne Kaffee kein Code.', text_tr: 'Люблю ремонтировать старые компьютеры. И люблю кофе. Много кофе. Без кофе нет кода.' }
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
        { type: 'mark', text: 'Jonas… Er war mein Freund. Wir haben zusammen gearbeitet. Er wollte immer alles reparieren. Auch wenn es kaputt war. Er sagte: «Ich gebe nicht auf». Und dann…', text_tr: 'Йонас… Он был моим другом. Мы вместе работали. Он всегда хотел всё починить. Даже когда это было сломано. Он говорил: «Я не сдаюсь». А потом…' },
        { type: 'mark', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.' },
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
        { type: 'lisa', text: 'Jonas? Bist du das? Ich warte hier schon so lange.', text_tr: 'Йонас? Это ты? Я жду здесь уже так долго.' }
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
        { type: 'lisa', text: 'Oh… Entschuldigung. Ich habe dich verwechselt. Du siehst ihm ähnlich.', text_tr: 'О… Извини. Я тебя перепутала. Ты похож на него.' },
        { type: 'lisa', text: 'Freut mich. Ich bin Lisa.', text_tr: 'Приятно познакомиться. Я Лиза.' }
    ],
    keywords: ['freut mich', 'hallo', 'hi', 'ja', 'okay', 'danke', 'guten'],
    context: '📝 Ответь на знакомство (Freut mich / Hallo Lisa).',
    hint: 'Freut mich auch. / Hallo Lisa.',
    next: 'trigger_lesson_2'
},

{
    id: 'trigger_lesson_2',
    npc: 'lisa',
    lesson: 2
},

{
    id: 'lisa_ask_from',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Hmm...', text_tr: '...' }
    ],
    keywords: ['woher', 'kommst'],
    context: '📝 Спроси, откуда она.',
    hint: 'Вопросительное слово + kommen (приходить) + ты',
    next: 'lisa_ask_job'
},

{
    id: 'lisa_ask_job',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich komme aus München...', text_tr: 'Я из Мюнхена...' }
    ],
    keywords: ['arbeit', 'beruf', 'machst', 'studier'],
    context: '📝 Спроси, чем она занимается.',
    hint: 'Вопросительное слово + machen (делать) + ты',
    next: 'lisa_ask_home'
},

{
    id: 'lisa_ask_home',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich arbeite als Architektin.', text_tr: 'Я работаю архитектором.' },
        { type: 'lisa', text: 'Ich zeichne Häuser. Alte Häuser, neue Häuser.', text_tr: 'Рисую дома. Старые, новые.' },
        { type: 'lisa', text: 'Ich zeichne fast immer.', text_tr: 'Я рисую почти всегда.' }    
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
        { type: 'lisa', text: 'Hier, in Berlin...', text_tr: 'Здесь, в Берлине...' }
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
        { type: 'lisa', text: 'Ich zeichne gern. Und ich gehe gern spazieren.', text_tr: 'Люблю рисовать. И люблю гулять.' },
        { type: 'lisa', text: 'Er ging auch gern hier. Wir waren oft hier zusammen.', text_tr: 'Он тоже любил здесь гулять. Мы часто были здесь вместе.' }
    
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
        { type: 'lisa', text: 'Jonas… Er war… ich erinnere mich an seine Stimme.', text_tr: 'Йонас… Он был… я помню его голос. Он всегда говорил: «Я вернусь». И я жду. Я всё ещё жду.' },
        { type: 'lisa', text: 'Er sagte immer: «Ich komme zurück». Und ich warte. Ich warte immer noch.', text_tr: 'Он всегда говорил: «Я вернусь». И я жду. Я всё ещё жду.' },
        { type: 'lisa', text: 'Ich warte immer noch.', text_tr: 'Я всё ещё жду.' },
        { type: 'lisa', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.' },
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
        { type: 'mia', text: 'Onkel Jonas! Bist du endlich da? Du kommst immer zu spät!', text_tr: 'Дядя Йонас! Ты наконец пришёл? Ты всегда опаздываешь!' }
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
        { type: 'mia', text: 'Oh. Du bist nicht Onkel Jonas? Schade. Du siehst ein bisschen wie er aus.', text_tr: 'О. Ты не дядя Йонас? Жалко. Ты немного похож на него.' },
        { type: 'mia', text: 'Freut mich. Ich bin Mia. Ich bin zwölf. Fast dreizehn!', text_tr: 'Приятно познакомиться. Я Мия. Мне двенадцать. Почти тринадцать!' }
    ],
    keywords: ['freut mich', 'hallo', 'hi', 'ja', 'okay', 'danke', 'guten'],
    context: '📝 Ответь на знакомство (Freut mich / Hallo Mia).',
    hint: 'Freut mich auch. / Hallo Mia.',
    next: 'trigger_lesson_3'
},

{
    id: 'trigger_lesson_3',
    npc: 'mia',
    lesson: 3
},

{
    id: 'mia_ask_from',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Also... Woher kommst du?', text_tr: 'Итак... Откуда ты?' }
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
        { type: 'mia', text: 'Oho... ich kenne diese Stadt nicht.', text_tr: 'Ого... я не знаю этот город.' },
        { type: 'mia', text: 'Ich komme aus Hamburg. Aber ich wohne jetzt bei meiner Mama in Berlin. Papa wohnt noch in Hamburg.', text_tr: 'Я из Гамбурга. Но сейчас живу у мамы в Берлине. Папа всё ещё в Гамбурге.' }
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
        { type: 'mia', text: 'Ich gehe in die Schule. Ich lerne gern Englisch. Mathe ist doof. Aber Englisch ist toll!', text_tr: 'Я хожу в школу. Люблю учить английский. Математика дурацкая. А английский классный!' },
        { type: 'mia', text: 'Und du? Was bist du von Beruf?', text_tr: 'А ты? Кто ты по профессии?' }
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
        { type: 'mia', text: 'Verstehe. Es klingt interessant.', text_tr: 'Понятно. Звучит интересно.' }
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
        { type: 'mia', text: 'Bei meiner Mama. Onkel Jonas wohnte auch hier. Im Haus nebenan.', text_tr: 'У мамы. Дядя Йонас тоже жил здесь. В соседнем доме.' },
        { type: 'mia', text: 'Aber er kommt nicht mehr. Er kommt nie mehr.', text_tr: 'В соседнем доме. Но он больше не приходит. Он никогда не приходит.' }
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
        { type: 'mia', text: 'Onkel Jonas? Er ist lustig. Er hat immer Steine für mich gefunden. Aber dann ist er einfach verschwunden.', text_tr: 'Дядя Йонас? Он веселый. Он всегда находил для меня камни. А потом он просто исчез.' }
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
        { type: 'mia', text: 'Warum? Ich weiß nicht. Mama sagt, er ist krank. Aber das glaube ich nicht. Er kommt einfach nicht. Vielleicht will er nicht. Vielleicht hat er uns vergessen.', text_tr: 'Почему? Я не знаю.' },
        { type: 'mia', text: 'Mama sagt, er ist krank. Aber das glaube ich nicht.', text_tr: 'Мама говорит, он болен. Но я в это не верю.' },
        { type: 'mia', text: 'Er kommt einfach nicht. Vielleicht will er nicht. Vielleicht hat er uns vergessen.', text_tr: 'Он просто не приходит. Может, он не хочет. Может, он нас забыл.' },
        { type: 'mia', text: '...' },
        { type: 'mia', text: 'Ich muss jetzt gehen. Tschüss.', text_tr: 'Мне пора идти. Пока.' },
        { type: 'system', text: '⚠ МИЯ ОТКЛЮЧИЛАСЬ' }
    ],
    next: 'verter_final_1'
},

/* ============================================================
   ФИНАЛ — VERTER (тест по персонажам)
   ============================================================ */

{
    id: 'verter_final_1',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ НЕИЗВЕСТНОЕ ПОДКЛЮЧЕНИЕ // VERTER' }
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
        { type: 'verter', text: 'Ты познакомился с новыми людьми. Кто такая Мия?', text_tr: 'Кто такая Мия?' }
    ],
    choices: [
        { text: 'Jonas\' Nichte.', correct: true, next: 'verter_q_mark' },
        { text: 'Die Nachbarin.', correct: false, next: 'verter_q_mark' },
        { text: 'Ich weiß nicht.', correct: false, next: 'verter_q_mark' }
    ],
    question: 'Кто она?',
    freezeOnChoice: true
},

{
    id: 'verter_q_mark',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Кто такой Марк?', text_tr: 'А кто такой Марк?' }
    ],
    choices: [
        { text: 'Programmierer. Jonas\' Freund.', correct: true, next: 'verter_q_lisa' },
        { text: 'Ein Fremder.', correct: false, next: 'verter_q_lisa' },
        { text: 'Er versteckt etwas.', correct: false, next: 'verter_q_lisa' }
    ],
    question: 'Кто он?',
    freezeOnChoice: true
},

{
    id: 'verter_q_lisa',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'А кто Лиза?', text_tr: 'И кто такая Лиза?' }
    ],
    choices: [
        { text: 'Jonas\' Freundin.', correct: true, next: 'verter_end' },
        { text: 'Nur eine Bekannte.', correct: false, next: 'verter_end' },
        { text: 'Ich bin nicht sicher.', correct: false, next: 'verter_end' }
    ],
    question: 'Кто она?',
    freezeOnChoice: true
},

{
    id: 'verter_end',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКОЕ СООБЩЕНИЕ ОТ VERTER' },
        { type: 'verter', text: 'День 1. завершен. Информация собрана.', text_tr: 'День 1 завершён. Фрагменты собраны.' },
        { type: 'verter', text: 'Отдыхай. петля ждет', text_tr: 'Отдыхай. Петля ждёт.' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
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
                <div class="warning">💡 Сравни: «Du <strong>heißt</strong> Mark» → «Wie <strong>heißt</strong> du?» — глагол перед подлежащим!</div>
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
    },
    2: {
        num: 2,
        title: 'СПРЯЖЕНИЕ ГЛАГОЛОВ',
        header: '🔍 <strong>Тема: спряжение правильных глаголов</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 СПРЯЖЕНИЕ (Präsens)</h4>
                <p class="rule">Основа + окончание по лицу:</p>
                <div class="example">На примере глагола<strong>kommen</strong>.</div>
                <ul>
                    <li><strong>ich</strong> — <strong>-e</strong> → ich komm<strong>e</strong></li>
                    <li><strong>du</strong> — <strong>-st</strong> → du komm<strong>st</strong></li>
                    <li><strong>er/sie/es</strong> — <strong>-t</strong> → er komm<strong>t</strong></li>
                    <li><strong>wir</strong> — <strong>-en</strong> → wir komm<strong>en</strong></li>
                    <li><strong>ihr</strong> — <strong>-t</strong> → ihr komm<strong>t</strong></li>
                    <li><strong>sie/Sie</strong> — <strong>-en</strong> → sie komm<strong>en</strong></li>
                </ul>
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
    },
    3: {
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
                <div class="warning">💡 Спрягается не по правилу, поэтому нужно запомнить!</div>
            </div>
        `,
        tests: [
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
                q: '«Ich ___ Mark.»',
                options: [
                    { text: 'bist', correct: false },
                    { text: 'ist', correct: false },
                    { text: 'sind', correct: false },
                    { text: 'bin', correct: true }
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
    }
};

/* ============================================================
   ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ: ПЕРСОНАЖИ
   (Добавь это в начало файла, перед scenarioSteps, если еще не добавил)
   ============================================================ */


/* ============================================================
   ЗАПУСК СЦЕНАРИЯ (ОЧИЩЕННЫЙ)
   ============================================================ */
startScenario({
    scenario: scenarioSteps,
    lessons: lessons,
    onFinal: () => {
        state.phase = 'finale';
        updateStats();
        setTimeout(() => showFinalStats(), 800);
    },
    config: {
        allSteps: scenarioSteps,
        npcs: {
            user:   { name: 'ВЫ',   emoji: '👤', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.1)',  bgLight: 'rgba(121, 192, 255, 0.05)' },
            system: { name: '',     emoji: '⚠',  color: '#f0883e', bg: 'rgba(240, 136, 62, 0.1)',   bgLight: 'rgba(240, 136, 62, 0.05)' },
            mark:   { name: 'Mark', emoji: '🧑‍💻', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.15)', bgLight: 'rgba(121, 192, 255, 0.05)' },
            lisa:   { name: 'Lisa', emoji: '👩', color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.15)', bgLight: 'rgba(255, 123, 114, 0.05)' },
            mia:    { name: 'Mia',  emoji: '👧', color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.15)', bgLight: 'rgba(210, 168, 255, 0.05)' },
            verter: { name: 'VERTER [неизв.]', emoji: '🎭', color: '#f0883e', bg: 'rgba(240, 136, 62, 0.15)',  bgLight: 'rgba(240, 136, 62, 0.05)' }
        },
        
        dayTag: 'TAG 1',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 1: ЗНАКОМСТВО',
        bootMessages: [
            'ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ...',
            'ОБНАРУЖЕНА АНОМАЛИЯ...',
            'ЗАГРУЗКА ФРАГМЕНТА ПАМЯТИ #1...',
            'ПОДКЛЮЧЕНИЕ К СУБЪЕКТАМ...'
        ],
        nextUrl: 'tags.html?tag=2',
        nextLabel: '▶ ПЕРЕХОД К TAG 2',
        pointsPerTest: 20,
        awardAlways: true,
        thresholdPercent: 0.5,
        maxFreezes: 2,
        finalTitle: '◢ ФРАГМЕНТ 1 ВОССТАНОВЛЕН ◣',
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
            { type: 'system', text: '⚠ ВХОДЯЩЕЕ СООБЩЕНИЕ ОТ НЕИЗВЕСТНОГО "VERTER"' },
            { type: 'verter', text: 'Ты попал во <strong>временную петлю</strong>. Система нестабильна.' },
            { type: 'verter', text: 'Время зациклено...' },
            { type: 'verter', text: '⚠ Память повреждена. Твой помощник <strong>ASSISTENT-404</strong> объяснит грамматику. Только после этого ты сможешь говорить.' },
            { type: 'verter', text: 'Подключаю...' }
        ]
    }
});