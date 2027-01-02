/* ============================================================
   TAG3.JS — день 3 «Расшифровка»
   Грамматика: спряжение глаголов (слабые, сильные, отделяемые приставки)
   : Марк открыл флешку, но она зашифрована. Игрок помогает расшифровать.
   ============================================================ */

const scenarioSteps = [

/* ============================================================
   WARMUP — VERTER (нейтральный)
   ============================================================ */
{
    id: 'warmup_day3',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Петля запущена. Подключение восстановлено...' }
    ],
    choices: [
        { text: 'Der USB-Stick ist in der Tasche.', correct: true },
        { text: 'Der USB-Stick ist in den Tasche.', correct: false },
        { text: 'Der USB-Stick ist in dem Tasche.', correct: false },
    ],
    question: 'Где флешка? (Wo? + Dativ, повторение TAG 2)',
    freezeOnChoice: true 
},
{
    id: 'warmup_day3_1',
    npc: 'verter',
    
    choices: [
        { text: 'Ich mache die Datei auf.', correct: true, next: 'mark_decrypt_start' }, // "auf" здесь просто наречие, не проверяем приставку
        { text: 'Ich machst die Datei auf.', correct: false, next: 'mark_decrypt_start' },
        { text: 'Ich macht die Datei auf.', correct: false, next: 'mark_decrypt_start' }
    ],
    question: 'Что ты делаешь? (ich + machen, повторение TAG 1)',
    freezeOnChoice: true
},

/* ============================================================
   СЦЕНА 1: МАРК ОТКРЫВАЕТ ФЛЕШКУ
   ============================================================ */
{
    id: 'mark_decrypt_start',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ СОЗДАНИЕ ГРУППОВОГО КАНАЛА: MARK, LISA, MIA' },
        { type: 'mark', text: 'Ich habe die Datei «Projekt_Schleife.exe» geöffnet. Aber... sie ist verschlüsselt.', text_tr: 'Я открыл файл «Projekt_Schleife.exe». Но... он зашифрован.' },
        { type: 'lisa', text: 'Verschlüsselt? Was bedeutet das?', text_tr: 'Зашифрован? Что это значит?' },
        { type: 'mark', text: 'Ich brauche Hilfe. Um die Datei zu entschlüsseln, muss ich grammatische Rätsel lösen.', text_tr: 'Мне нужна помощь. Чтобы расшифровать файл, нужно решить грамматические загадки.' },
        { type: 'mia', text: 'Grammatische Rätsel? Onkel Jonas liebte Rätsel!', text_tr: 'Грамматические загадки? Дядя Йонас любил загадки!' }
    ],
    choices: [
        { text: 'Ich helfe dir. Zeig mir das erste Rätsel.', correct: true, next: 'trigger_lesson_1' },
        { text: 'Das klingt kompliziert.', correct: false, next: 'trigger_lesson_1' }
    ],
    question: 'Готов помочь?'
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
   ГОЛОВОЛОМКА 1: ГЛАГОЛЫ С ОТДЕЛЯЕМОЙ ПРИСТАВКОЙ
   ============================================================ */
{
    id: 'puzzle_1_intro',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das erste Rätsel ist anders. Jonas zitiert hier jemanden. Einen berühmten Deutschen.', text_tr: 'Первая загадка другая. Йонас здесь кого-то цитирует. Известного немца.' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #1:' },
        { type: 'system', text: '«Ich ___ (nachdenken) über die Zeit. Ich ___ (wissen), dass die Zeit relativ ist. Ich ___ (kommen) aus Ulm, aber ich ___ (leben) lange in Berlin.»', text_tr: '«Я ___ о времени. Я ___, что время относительно. Я ___ из Ульма, но я ___ долго в Берлине».' }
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
        { type: 'mark', text: 'Geschafft! Der Text ist entschlüsselt.', text_tr: 'Справился! Текст расшифрован.' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'system', text: '«Ich denke über die Zeit nach. Ich weiß, dass die Zeit relativ ist. Ich komme aus Ulm, aber ich lebe lange in Berlin. — A.E.»', text_tr: '«Я думаю о времени. Я знаю, что время относительно. Я родом из Ульма, но долго жил в Берлине. — А.Э.»' },
        { type: 'lisa', text: 'A.E.? Albert Einstein? Jonas war besessen von seiner Relativitätstheorie!', text_tr: 'А.Э.? Альберт Эйнштейн? Йонас был одержим его теорией относительности!' },
        { type: 'mia', text: 'Das bedeutet... Jonas dachte, man kann die Zeit stoppen? Wie in einem Märchen?', text_tr: 'Это значит... Йонас думал, что можно остановить время? Как в сказке?' },
        { type: 'mia', text: 'Onkel Jonas hat mir immer Geschichten erzählt, in denen die Zeit rückwärts lief. Ich dachte, das sind nur Märchen...', text_tr: 'Дядя Йонас всегда рассказывал мне истории, где время шло назад. Я думала, это просто сказки...' },
        { type: 'lisa', text: 'Er hat uns nie als verrückt angesehen. Er hat uns nur... voraus gesehen.', text_tr: 'Он никогда не считал нас сумасшедшими. Он просто... видел дальше нас.' },
        { type: 'mark', text: 'Ich habe ihn immer respektiert. Aber manchmal... hatte ich Angst vor seinen Ideen.', text_tr: 'Я всегда его уважал. Но иногда... мне было страшно от его идей.' }
    
    ],
    choices: [
        { text: 'Also, gehen wie weiter?', correct: true, next: 'trigger_lesson_2' },
        { text: 'Vielleicht war er einfach verrückt.', correct: false, next: 'trigger_lesson_2' }
    ],
    question: 'Что ответить Мие?'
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
    id: 'mark_puzzle_1_sehen',
    npc: 'verter',
    messages: [
        { type: 'mark', text: 'Hmm... Das Rätsel ist versperrt. Es fehlt noch ein Element, um es zu öffnen...', text_tr: 'Хм... Загадка заперта. Не хватает ещё одного элемента, чтобы её открыть...' },
        { type: 'mark', text: 'Frage 1. Jonas ___ (sehen) alles. Was ist die richtige Form für "er"?', text_tr: 'Вопрос 1: Йонас ___ (видеть) всё. Какая правильная форма для "он"?' }
    ],
    check: { 
        type: 'search', 
        target: ['sieht'] 
    },
    context: '📝 Вставь правильную форму: "Йонас видит всё". (sehen → ?)',
    hint: '(e меняется на ie)'
},

{
    id: 'mark_puzzle_2_lesen',
    npc: 'verter',
    messages: [
        { type: 'mark', text: 'Richtig. Frage 2: Er ___ (lesen) jeden Tag alte Bücher. Und jetzt?', text_tr: 'Верно. Вопрос 2: Он ___ (читать) каждый день старые книги. А теперь?' }
    ],
    check: { 
        type: 'search', 
        target: ['liest'] 
    },
    context: '📝 Вставь правильную форму: "Он читает". (lesen → ?)',
    hint: '(e меняется на ie)'
},

{
    id: 'mark_puzzle_3_fahren',
    npc: 'verter',
    messages: [
        { type: 'mark', text: 'Gut. Letzte Frage: Jonas ___ (fahren) immer mit dem Fahrrad ins Labor. Die Form für "er"?', text_tr: 'Хорошо. Последний вопрос: Йонас всегда ___ (ездить) в лабораторию на велосипеде. Форма для "он"?' }
    ],
    check: { 
        type: 'search', 
        target: ['fährt'] 
    },
    context: '📝 Вставь правильную форму: "Он ездит". (fahren → ?)',
    hint: '(a меняется на ä)'
},


{
    id: 'puzzle_2',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das zweite Rätsel. Jonas liebte philosophische Rätsel.', text_tr: 'Вторая загадка. Йонас любил философские загадки.' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #2:' },
        { type: 'system', text: '«Ich ___ (laufen) den ganzen Tag, aber ich habe keine Beine. Ich ___ (aufhören) nie. Ich ___ (machen) alles älter.»', text_tr: '«Я ___ весь день, но у меня нет ног. Я никогда не ___. Я ___ всё старее».' }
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
        { type: 'mark', text: 'Gut! Jetzt die Frage: Was ist das?', text_tr: 'Хорошо! Теперь вопрос: Что это такое?' },
        { type: 'lisa', text: 'Hmm... eine interessante Frage.', text_tr: 'Хм... интересный вопрос.' },
        { type: 'mia', text: 'Ich weiß es nicht. Ein Tier? Ein Geist?', text_tr: 'Я не знаю. Животное? Призрак?' }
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
        { type: 'lisa', text: 'Nein, das kann nicht sein. Denk mal logisch nach.', text_tr: 'Нет, это не может быть правильно. Подумай логически.' },
        { type: 'lisa', text: 'Was macht *alles* älter, aber man kann es nicht sehen oder anfassen?', text_tr: 'Что делает *всё* старше, но это нельзя увидеть или потрогать?' },
        { type: 'lisa', text: 'Es muss die Zeit sein. Nur die Zeit lässt uns altern. Ich bin mir sicher.', text_tr: 'Это должно быть время. Только время заставляет нас стареть. Я уверена.' }
    ],
    next: 'puzzle_2_solved' // <-- Движок автоматически перейдет к этому шагу после паузы
},

{
    id: 'puzzle_2_solved',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Richtig! Es ist die Zeit!', text_tr: 'Правильно! Это время!' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'system', text: '«Ich laufe den ganzen Tag, aber ich habe keine Beine. Ich höre nie auf. Ich mache alles älter. — Die Zeit.»', text_tr: '«Я бегу весь день, но у меня нет ног. Я никогда не останавливаюсь. Я делаю всё старше. — Время».' },
        { type: 'lisa', text: 'Die Zeit... Jonas war besessen von diesem Thema. Er sagte immer: "Die Zeit ist nicht linear."', text_tr: 'Время... Йонас был одержим этой темой. Он всегда говорил: "Время не линейно".' },
        { type: 'mia', text: 'Das bedeutet... er dachte, man kann die Zeit kontrollieren?', text_tr: 'Это значит... он думал, что можно контролировать время?' }
    ],
    choices: [
        { text: 'Nicht kontrollieren. Sondern... wiederholen.', correct: true, next: 'trigger_lesson_3' },
        { text: 'Vielleicht war er einfach verrückt.', correct: false, next: 'trigger_lesson_3' }
    ],
    question: 'Что ответить?'
},

/* ============================================================
   УРОК 3: ГЛАГОЛЫ МОДАЛЬНЫЕ
   ============================================================ */
{
    id: 'trigger_lesson_3',
    npc: 'mark',
    lesson: 3
},

/* ============================================================
   ГОЛОВОЛОМКА 3:
   ============================================================ */
{
    id: 'puzzle_3_audio_intro',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich habe eine Audiodatei gefunden. Aber sie ist stark beschädigt.', text_tr: 'Я нашел аудиофайл. Но он сильно поврежден.' },
        {
            type: 'mark', 
            text: `
                <div class="voice-message">
                    <div class="voice-icon">🎤</div>
                    <div class="voice-waves"><span></span><span></span><span></span><span></span><span></span></div>
                    <div class="voice-content">
                        <div class="voice-caption">Голосовое сообщение // 02:47</div>
                        <audio preload="none" src="audio/jonas_corrupted_log.mp3"></audio>
                    </div>
                </div>
            `
        }
    ],
    choices: [
        { text: '...', correct: true, next: 'puzzle_3_audio_1' }
    ],
    question: 'Начать восстановление записи.'
},

{
    id: 'puzzle_3_audio_1',
    npc: 'verter',
    messages: [
        { type: 'system', text: '«Hier ist Jonas. Die Zeit läuft ab. Ich ___ die Schleife nicht mehr kontrollieren.»', text_tr: '«Это Йонас. Время на исходе. Я больше не ___ контролировать петлю.»' },
        { type: 'lisa', text: 'Das erste Verb fehlt. Was hat er gesagt?', text_tr: 'Первый глагол отсутствует. Что он сказал?' }
    ],
    check: {
        type: 'search',
        target: ['kann']
    },
    context: '📝 Впиши модальный глагол "мочь/быть в состоянии" (ich/er/sie/es форма).',
    hint: 'können'
},

{
    id: 'puzzle_3_audio_2',
    npc: 'verter',
    messages: [
        { type: 'system', text: '«Ihr ___ das Notizbuch finden, bevor es zu spät ist.»', text_tr: '«Вы ___ найти блокнот, пока не стало слишком поздно.»' },
        { type: 'mark', text: 'Er klingt verzweifelt. Es ist eine Notwendigkeit.', text_tr: 'Он звучит отчаянно. Это необходимость.' }
    ],
    check: {
        type: 'search',
        target: ['müsst']
    },
    context: '📝 Впиши модальный глагол "быть должным" (необходимость) для "ihr" (вы).',
    hint: 'müssen'
},

{
    id: 'puzzle_3_audio_3',
    npc: 'verter',
    messages: [
        { type: 'system', text: '«Ihr ___ auf keinen Fall in den Keller gehen. Es ist zu gefährlich.»', text_tr: '«Вам ни в коем случае ___ спускаться в подвал. Это слишком опасно.»' },
        { type: 'mia', text: 'Ein Verbot! Er warnt uns.', text_tr: 'Запрет! Он предупреждает нас.' }
    ],
    check: {
        type: 'search',
        target: ['dürft']
    },
    context: '📝 Впиши модальный глагол "иметь разрешение" (в отрицании = запрет) для "ihr".',
    hint: 'dürfen'
},

{
    id: 'puzzle_3_audio_4',
    npc: 'verter',
    messages: [
        { type: 'system', text: '«Ich ___ euch alle retten. Vertraut mir.»', text_tr: '«Я ___ вас всех спасти. Доверьтесь мне.»' },
        { type: 'lisa', text: 'Das ist sein fester Wille. Sein letztes Versprechen.', text_tr: 'Это его твердое намерение. Его последнее обещание.' }
    ],
    check: {
        type: 'search',
        target: ['will']
    },
    context: '📝 Впиши модальный глагол "хотеть" (твёрдое намерение) для "ich".',
    hint: 'wollen'
},

{
    id: 'puzzle_3_audio_success',
    npc: 'mark',
    messages: [
        { type: 'system', text: '✅ ДАННЫЕ ПОЛНОСТЬЮ ВОССТАНОВЛЕНЫ' },
        { type: 'system', text: '«Hier ist Jonas. Die Zeit läuft ab. Ich <strong>kann</strong> die Schleife nicht mehr kontrollieren. Ihr <strong>müsst</strong> das Notizbuch finden. Ihr <strong>dürft</strong> auf keinen Fall in den Keller gehen. Ich <strong>will</strong> euch alle retten. Vertraut mir.»', text_tr: '«Это Йонас. Время на исходе. Я больше не могу контролировать петлю. Вы должны найти блокнот. Вам ни в коем случае нельзя спускаться в подвал. Я хочу вас всех спасти. Доверьтесь мне.»' },
        { type: 'mia', text: '(плачет) Er hat das alles für uns getan...', text_tr: '(плачет) Он сделал всё это ради нас...' },
        { type: 'mark', text: 'Dann dürfen wir ihn nicht enttäuschen. Wir machen weiter.', text_tr: 'Тогда мы не можем его подвести. Мы продолжаем.' }
    ],
    choices: [
        { text: 'Weiter zum nächsten Fragment.', correct: true, next: 'trigger_lesson_4' } // Замени на свой следующий шаг
    ],
    question: 'Продолжить расследование.'
},

{
    id: 'puzzle_3_intro',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das letzte Rätsel. Es ist fast... philosophisch.', text_tr: 'Последняя загадка. Она почти... философская.' },
        { type: 'system', text: '🔐 ЗАШИФРОВАННЫЙ ФРАГМЕНТ #3:' },
        { type: 'system', text: '«Ich ___ (anfangen) da, wo ich ___ (aufhören). Ich ___ (zurückkommen) immer, aber ich ___ (weggehen) nie. Was bin ich?»', text_tr: '«Я ___ там, где я ___. Я всегда ___, но никогда не ___. Что я такое?»' }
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
        { type: 'mark', text: 'Der Text ist entschlüsselt! Aber was bedeutet das?', text_tr: 'Текст расшифрован! Но что это значит?' },
        { type: 'system', text: '📄 РАСШИФРОВАННЫЙ ТЕКСТ:' },
        { type: 'system', text: '«Ich fange an, wo ich aufhöre. Ich komme immer zurück, aber ich gehe nie weg. Was bin ich?»', text_tr: '«Я начинаюсь там, где я заканчиваюсь. Я всегда возвращаюсь, но никогда не ухожу. Что я такое?»' },
        { type: 'lisa', text: 'Das klingt wie ein Rätsel. Ein Kreis? Ein Schatten?', text_tr: 'Это похоже на загадку. Круг? Тень?' }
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
        { type: 'mark', text: 'Ja! Die Schleife! Jonas hat eine Zeitschleife gebaut!', text_tr: 'Да! Петля! Йонас создал временную петлю!' },
        { type: 'mark', 
          text: '<div class="scene-photo-wrapper" data-caption=" Блокнот Йонаса // Фото от Mark"><img src="images/tag3.jpeg" class="scene-photo" alt="Рисунок Йоноса"><span class="zoom-hint">🔍 КЛИК</span></div>'},
        { type: 'lisa', text: 'Mein Gott... Das ist seine Handschrift. Er hat das alles geplant.', text_tr: 'Боже мой... Это его почерк. Он всё это спланировал.' },
        { type: 'mia', text: 'Aber wo ist er dann?', text_tr: 'Но где же он тогда?' },
        
        { type: 'mark', text: 'Ich weiß es nicht. Ich war in seiner Wohnung, als ich den USB-Stick gesucht habe. Es wirkte, als wäre er seit einem Monat nicht mehr dort gewesen.', text_tr: 'Я не знаю. Я был у него в квартире, когда искал флешку. Было ощущение, что он там не появлялся уже месяц.' },
        { type: 'lisa', text: 'Wir haben uns letzte Woche noch geschrieben. Aber seitdem kann ich ihn nicht erreichen.', text_tr: 'Мы переписывались с ним на той неделе. Но с тех пор я не могу до него дозвониться.' },
        { type: 'lisa', text: 'Neulich war ich in der Wohnung, die er gemietet hatte, um näher an der Arbeit zu sein. Ihr erinnert euch doch, oder?', text_tr: 'Недавно я была в квартире, которую он снимал, чтобы быть поближе к работе. Ну, вы помните, да?' },
        { type: 'mark', text: 'Ja. Du hast dort sein Notizbuch gefunden.', text_tr: 'Да. Ты нашла там его блокнот.' },
        { type: 'lisa', text: 'Und dort war er ebenfalls seit Langem nicht mehr. Überall lag Staub.', text_tr: 'И там его тоже давно не было. Вся квартира была в пыли.' },
        { type: 'mia', text: 'Zwei Wohnungen? Onkel Jonas hat doch immer gesagt, dass ein Zuhause reicht...', text_tr: 'Две квартиры? А дядя Йонас же всегда говорил, что одного дома достаточно...' },
        { type: 'lisa', text: 'Er hat sich verändert, Mia. In den letzten Monaten. Die Arbeit hat ihn verschluckt.', text_tr: 'Он изменился, Мия. В последние месяцы. Работа поглотила его.' }
    ],
    onEnter: () => collectArtifact('jonas_diagram'), // <-- ДОБАВЛЯЕМ ЭТО
    choices: [
        { text: 'Hat er vielleicht noch Wihnung?', correct: true, next: 'final_assembly' }
    ],
    question: 'Что делать?'
},

/* --- ВЕТКА: НЕПРАВИЛЬНЫЙ ОТВЕТ (Вмешательство VERTER) --- */
{
    id: 'puzzle_3_fail',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКАЯ ОШИБКА: ДОСТУП ЗАПРЕЩЕН',
            crackScreen: true 
        },
        { type: 'verter', text: 'Ты попал во временную петлю',
            crackScreen: true 
        },
        { type: 'verter', text: 'Система не стабильна'},
        { type: 'system', text: '⚠ СОЕДИНЕНИЕ ПРЕРВАНО' }
    ],
    choices: [
        { text: '...', correct: true, next: 'final_assembly' }
    ]
},

/* ============================================================
   ФИНАЛ ДНЯ (Сборка)
   ============================================================ */
{
    id: 'final_assembly',
    npc: 'mark',
    messages: [
        { type: 'lisa', text: 'Nein, ausgeschlossen. Das waren die einzigen beiden Wohnungen, in denen er gewohnt hat.', text_tr: 'Нет, исключено. Это были единственные две квартиры, в которых он жил.' },
        { type: 'mia', text: 'Wartet mal, da ist doch noch das Landhaus.', text_tr: 'Погодите, но ведь есть ещё загородный дом.' },
        { type: 'mark', text: 'Ein Landhaus?', text_tr: 'Загородный дом?' },
        { type: 'mia', text: 'Ja. Wir haben dort oft den Sommer verbracht. Onkel Jonas hat es für seine Arbeit eingerichtet. Dort waren so viele Dinge, die ich nirgendwo sonst je gesehen habe. Und ein alter Computer im Keller.', text_tr: 'Да. Мы часто проводили там лето. Дядя Йонас оборудовал его для своей работы. Там было много вещей, которые я никогда нигде не видела. И старый компьютер в подвале.' },
        { type: 'mark', text: 'Ein alter Computer... Das könnte es sein! Jonas hat seine wichtigsten Daten immer auf einem isolierten Rechner gespeichert. Kein Internet, keine Cloud.', text_tr: 'Старый компьютер... Это может быть оно! Йонас всегда хранил свои самые важные данные на изолированном компьютере. Никакого интернета, никакого облака.' },
        { type: 'lisa', text: 'Wozu brauchst du diesen Computer, Mark?', text_tr: 'Зачем тебе этот компьютер, Марк?' },
        { type: 'mark', text: 'Die Elemente sind zusammengeführt, aber die Hauptdatei ist verschlüsselt. Mein System kann sie nicht lesen. Wenn wir die Datei öffnen wollen, brauchen wir Jonas\' alten Rechner.', text_tr: 'Элементы собраны, но главный файл зашифрован. Моя система не может его прочитать. Если мы хотим открыть файл, нам нужен старый компьютер Йонаса.' },
        { type: 'mia', text: 'Er hat immer so laut gesummt und roch nach Staub. Onkel Jonas hat gesagt, er ist "sicher, weil er alt ist".', text_tr: 'Он всегда так громко гудел и пах пылью. Дядя Йонас говорил, он "безопасный, потому что старый".' },
        { type: 'mark', text: 'Genau. Das ist unser einziger Weg. Wir müssen zum Waldsee.', text_tr: 'Именно так. Это наш единственный путь. Нам нужно ехать к лесному озеру.' },
        { type: 'lisa', text: 'Dann fahren wir. Sofort.', text_tr: 'Тогда едем. Немедленно.' }
    ],
    choices: [
        { text: 'Ich bin bereit.', correct: true, next: 'verter_final' }
    ],
    question: 'Готов к поездке?'
},

{
    id: 'verter_final',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #3: РАСШИФРОВКА — ЗАВЕРШЁН' },
        { type: 'verter', text: 'День пройден. Наблюдай и помни, что все относительно.' },
        { type: 'system', text: '⚠ СЛЕДУЮЩАЯ ЦЕЛЬ: ЛЕСНОЕ ОЗЕРО.' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 4...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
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
            { q: '«Das System ___ jetzt ___.» (aufhören)', options: [ { text: 'höre, auf', correct: false }, { text: 'hörst, auf', correct: false }, { text: 'hört, auf', correct: true }, { text: 'aufhört', correct: false } ]},
            { q: '«Wir ___ heute ins Labor ___.» (mitkommen)', options: [ { text: 'komme, mit', correct: false }, { text: 'kommt, mit', correct: false }, { text: 'mitkommen', correct: false }, { text: 'kommen, mit', correct: true }]},
            { q: '«Es ___ müde ___.» (aussehen)', options: [ { text: 'sehe, aus', correct: false }, { text: 'siehst, aus', correct: false }, { text: 'sieht, aus', correct: true }, { text: 'aussieht', correct: false } ] }
        ]
    },
    2: {
        num: 2,
        title: 'СИЛЬНЫЕ ГЛАГОЛЫ (неправильные)',
        header: '🔍 <strong>Тема: сильные глаголы</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Сильные глаголы — меняют корневую гласную</h4>
                <p class="rule">Внимание: изменение происходит <strong>только</strong> в формах <strong>du</strong> и <strong>er/sie/es</strong>!</p>

                <ul style="list-style: none; padding-left: 0; margin: 12px 0; font-size: 0.95em;">
                    <li style="margin-bottom: 10px; padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #f0883e;">e → i</strong> (или <strong style="color: #f0883e;">ie</strong>): <br>
                        <em>geben</em> (давать) → du <strong>gibst</strong> | <em>sehen</em> (видеть) → du <strong>siehst</strong>
                    </li>
                    <li style="margin-bottom: 10px; padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #f0883e;">a → ä</strong>: <br>
                        <em>fahren</em> (ехать) → du <strong>fährst</strong> | <em>schlafen</em> (спать) → du <strong>schläfst</strong>
                    </li>
                    <li style="padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #f0883e;">au → äu</strong>: <br>
                        <em>laufen</em> (бежать) → du <strong>läufst</strong>
                    </li>
                </ul>

                <div class="warning">⚠ Запомни: в формах <strong>ich, wir, ihr, sie/Sie</strong> корневая гласная <strong>НЕ меняется</strong> (ich gebe, wir fahren)!</div>
                <ul>
                    <li><strong>lesen</strong>: ich lese, du <strong>liest</strong>, er <strong>liest</strong></li>
                    <li><strong>nehmen</strong>: ich nehme, du <strong>nimmst</strong>, er <strong>nimmt</strong></li>
                </ul>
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
        title: 'МОДАЛЬНЫЕ ГЛАГОЛЫ',
        header: '🔍 <strong>Тема: Модальные глаголы (Modalverben)</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Главное правило спряжения</h4>
                <p class="rule">Модальные глаголы выражают отношение к действию. ⚠ <strong>Внимание:</strong> формы <strong>ich</strong> и <strong>er/sie/es</strong> всегда <strong>совпадают</strong> и не имеют окончания!</p>

                <ul style="list-style: none; padding-left: 0; margin: 12px 0; font-size: 0.9em;">
                    <li style="margin-bottom: 8px; padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #d2a8ff;">ich / er, sie, es:</strong> kann, muss, darf, soll, will, mag <em>(без окончания!)</em>
                    </li>
                    <li style="margin-bottom: 8px; padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #d2a8ff;">du:</strong> kannst, musst, darfst, sollst, willst, magst
                    </li>
                    <li style="padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #d2a8ff;"> ihr </strong>  könnt / müsst / dürft
                    </li>
                    <li style="padding: 8px; background: rgba(255,255,255,0.03); border-radius: 4px;">
                        <strong style="color: #d2a8ff;">wir / sie, Sie:</strong> können / müssen / dürfen / sollen / wollen / mögen
                    </li>
                </ul>

                <h4 style="margin-top: 20px; border-top: 1px solid var(--border-subtle); padding-top: 12px;">⚖️ В чём разница? (Нюансы значений)</h4>
                <ul style="list-style: none; padding-left: 0; margin: 12px 0; font-size: 0.9em;">
                    <li style="margin-bottom: 10px; padding: 8px; border-left: 3px solid #79c0ff; background: rgba(121, 192, 255, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>können</strong> (мочь, уметь) — физическая возможность или навык.<br>
                        <em>«Ich kann die Tür öffnen.»</em> (Я могу/умею открыть дверь).
                    </li>
                    <li style="margin-bottom: 10px; padding: 8px; border-left: 3px solid #f0883e; background: rgba(240, 136, 62, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>müssen</strong> (быть должным) — объективная необходимость, нет выбора.<br>
                        <em>«Ich muss arbeiten.»</em> (Я должен работать, иначе будут проблемы).
                    </li>
                    <li style="margin-bottom: 10px; padding: 8px; border-left: 3px solid #3fb950; background: rgba(63, 185, 80, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>dürfen</strong> (иметь разрешение) — разрешение или запрет (в отрицании).<br>
                        <em>«Du darfst hier nicht gehen.»</em> (Тебе здесь нельзя ходить).
                    </li>
                    <li style="margin-bottom: 10px; padding: 8px; border-left: 3px solid #e3b341; background: rgba(227, 179, 65, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>sollen</strong> (следовать) — чья-то воля, совет, инструкция (не твоя).<br>
                        <em>«Der Arzt sagt, ich soll viel trinken.»</em> (Врач говорит, что я должен пить).
                    </li>
                    <li style="margin-bottom: 10px; padding: 8px; border-left: 3px solid #ff7b72; background: rgba(255, 123, 114, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>wollen</strong> (хотеть) — твоё твёрдое намерение, сильное желание.<br>
                        <em>«Ich will das Rätsel lösen!»</em> (Я хочу разгадать эту загадку!).
                    </li>
                    <li style="padding: 8px; border-left: 3px solid #d2a8ff; background: rgba(210, 168, 255, 0.05); border-radius: 0 4px 4px 0;">
                        <strong>mögen</strong> (любить, нравиться) — симпатия. <br>
                        <em>«Ich mag Jonas.»</em> (Мне нравится Йонас). <br>
                        <small style="color: var(--text-secondary);">💡 Вежливая форма <strong>möchten</strong> (хотел бы) используется для просьб: «Ich möchte einen Kaffee».</small>
                    </li>
                </ul>

                <div class="warning">⚠ Порядок слов: Модальный глагол стоит на <strong>2-м месте</strong>, а основной глагол (инфинитив) уходит в <strong>самый конец</strong> предложения!</div>
            </div>
        `,
        tests: [
            { 
                q: '«Ich ___ jetzt ins Labor gehen.» (Необходимость, нет выбора)', 
                options: [ 
                    { text: 'muss', correct: true }, 
                    { text: 'müsse', correct: false }, 
                    { text: 'musst', correct: false }, 
                    { text: 'müssen', correct: false } 
                ] 
            },
            { 
                q: '«Hier ___ man nicht laut sprechen.» (Запрет)', 
                options: [ 
                    { text: 'darf', correct: true }, 
                    { text: 'darfst', correct: false }, 
                    { text: 'dürfen', correct: false }, 
                    { text: 'darfe', correct: false } 
                ] 
            },
            { 
                q: '«Jonas sagt, wir ___ vorsichtig sein.» (Чья-то воля / инструкция)', 
                options: [ 
                    { text: 'wollen', correct: false }, 
                    { text: 'sollst', correct: false }, 
                    { text: 'sollen', correct: true }, 
                    { text: 'soll', correct: false } 
                ] 
            },
            { 
                q: '«Er ___ den Code nicht finden.» (Внимание: ich и er совпадают!)', 
                options: [ 
                    { text: 'kannst', correct: false }, 
                    { text: 'kann', correct: true }, 
                    { text: 'könne', correct: false }, 
                    { text: 'können', correct: false } 
                ] 
            }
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
        allSteps: scenarioSteps,
        // Единый источник правды: все персонажи и их стили здесь
        npcs: {
            user:           { name: 'ВЫ',            emoji: '👤', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.1)',   bgLight: 'rgba(121, 192, 255, 0.05)' },
            system:         { name: '',              emoji: '⚠',  color: '#f0883e', bg: 'rgba(240, 136, 62, 0.1)',    bgLight: 'rgba(240, 136, 62, 0.05)' },
            mark:           { name: 'Mark',          emoji: '🧑‍💻', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.15)',  bgLight: 'rgba(121, 192, 255, 0.05)' },
            lisa:           { name: 'Lisa',          emoji: '👩', color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.15)',  bgLight: 'rgba(255, 123, 114, 0.05)' },
            mia:            { name: 'Mia',           emoji: '👧', color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.15)',  bgLight: 'rgba(210, 168, 255, 0.05)' },
            verter: { name: 'VERTER [неизв.]', emoji: '🎭', color: '#f0883e', bg: 'rgba(240, 136, 62, 0.15)',  bgLight: 'rgba(240, 136, 62, 0.05)' }
        },
        
        dayTag: 'TAG 3',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 3: РАСШИФРОВКА',
        bootMessages: [
            'ПРОВЕРКА ЦЕЛОСТНОСТИ ПАМЯТИ...',
            'ОБНАРУЖЕН ЗАШИФРОВАННЫЙ ФАЙЛ...',
            'ЗАПУСК ПРОЦЕДУРЫ РАСШИФРОВКИ...'
        ],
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
            { type: 'verter', text: 'Добро пожаловать!' }
        ]
    }
});