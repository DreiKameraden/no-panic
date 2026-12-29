/* ============================================================
   TAG2.JS — день 2 «Поиск»
   ТОЛЬКО СЦЕНАРИЙ. Никакой логики.
   next можно НЕ указывать — шаги идут по порядку.
   Ветвление — через choice.next (необязательно).
   ============================================================ */

/* ---------- NPC ---------- */
const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
};

/* ---------- СЦЕНАРИЙ ---------- */
const scenarioSteps = [

/* ============================================================
   WARMUP — ПОВТОРЕНИЕ TAG 1
   ============================================================ */

{
    id: 'warmup_day2',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #2: ПОИСК' },
        { type: 'verter', text: 'Ты попал во <strong>временную петлю</strong>. Система нестабильна.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: '⚠ Память повреждена.', sender: 'VERTER [неизвестный]' }
        
    ],
    choices: [
        { text: 'Wie heißt du?', correct: true },
        { text: 'Wie du heißt?', correct: false },
        { text: 'Heißt wie du?', correct: false }
    ],
    question: 'Как спросить «Как тебя зовут?» (TAG 1)',
    freezeOnChoice: true
},
{
    id: 'warmup_day2_2',
    npc: 'verter',
    choices: [
        { text: 'Woher kommst du?', correct: true },
        { text: 'Woher du kommst?', correct: false },
        { text: 'Kommst du woher?', correct: false }
    ],
    question: 'Как спросить «Откуда ты?» (TAG 1)',
    freezeOnChoice: true
},
{
    id: 'warmup_day2_4',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Подключаю...', sender: 'VERTER [неизвестный]' }
    ]
},

/* ============================================================
   УРОК 1: DATIV — АРТИКЛИ
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'verter',
    lesson: 1
},

/* ============================================================
   СЦЕНА 1: ЛИЗА
   ============================================================ */

{
    id: 'lisa_s2_1',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '⚠ ВХОДЯЩИЙ ЗВОНОК: LISA // 02:47' },
        { type: 'lisa', text: 'Bist du das? Danke Gott. Die Verbindung war weg. Ich... ich finde sein Notizbuch nicht.', text_tr: 'Это ты? Слава богу. Связь пропадала. Я... я не могу найти его блокнот.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich habe alles umgedreht. Ich bin so nervös. Hilfst du mir? Bitte?', text_tr: 'Я всё перевернула. Я так нервничаю. Поможешь мне? Пожалуйста?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Keine Panik, Lisa. Ich helfe dir.', correct: true },
        { text: 'Ich bin neu hier.', correct: false }
    ],
    question: 'Лиза в панике. Как её успокоить?',
    freezeOnChoice: false
},
{
    id: 'lisa_s2_1_2',
    npc: 'lisa', 
    messages: [
        { type: 'lisa', text: 'Danke. Okay.', text_tr: 'Спасибо. Окей.', sender: 'Lisa' },
        { type: 'lisa', text: 'Aber... wie hilfst du mir?', text_tr: 'Но... как ты мне поможешь?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Keine Ahnung noch', correct: false },
        { text: 'Also. Vielleich beschreibst du mir das Zimmer?', correct: false },
    ],
    question: 'Как ты собираешься помочь Лизе?',
    freezeOnChoice: false
},
// Шаг 1: Лиза дает общий обзор и ждет указания игрока
{
    id: 'lisa_s2_2_start',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Okay, ich beschreibe den Raum. In der Mitte ist ein großer Tisch.', text_tr: 'Окей, я опишу комнату. В центре большой стол.', sender: 'Lisa' },
        { type: 'lisa', text: 'Links ist ein Schrank und ein Bett. Wo soll ich zuerst schauen?', text_tr: 'Слева шкаф и кровать. Куда мне посмотреть сначала?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Schau beim Tisch.', correct: true, next: 'lisa_s2_2_table' },
        { text: 'Schau beim Bett und Schrank.', correct: true, next: 'lisa_s2_2_bed' }
    ],
    question: 'Куда направить Лизу сначала?',
    freezeOnChoice: true
},
// Шаг 2А: Ветка "Стол" (Ложный след, но дает лексику)
{
    id: 'lisa_s2_2_table',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich schaue beim Tisch. Auf dem Tisch ist nur eine Lampe.', text_tr: 'Я смотрю у стола. На столе только лампа.', sender: 'Lisa' },
        { type: 'lisa', text: 'Und unter dem Tisch ist eine alte Kiste. Aber kein Notizbuch.', text_tr: 'А под столом старая коробка. Но блокнота нет.', sender: 'Lisa' },
        { type: 'lisa', text: 'Soll ich zum Bett gehen?', text_tr: 'Мне пойти к кровати?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Ja, geh zum Bett.', correct: true, next: 'lisa_s2_2_bed' }
    ],
    freezeOnChoice: true
},
// Шаг 2Б: Ветка "Кровать" (Целевая зона)
{
    id: 'lisa_s2_2_bed',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Gut. Ich bin beim Bett. Der Schrank ist neben dem Bett. Hinter dem Bett ist ein Fenster.', text_tr: 'Хорошо. Я у кровати. Рядом со шкафом кровать. За кроватью окно.', sender: 'Lisa' },
        { type: 'lisa', text: 'Was soll ich hier genau machen? Ich sehe nur Staub.', text_tr: 'Что мне здесь сделать точно? Я вижу только пыль.', sender: 'Lisa' }
    ],
    check: { type: 'search', target: ['unter', 'dem', 'bett'] },
    context: '📝 Скажи Лизе, где именно искать (unter + Dativ).',
    hint: 'Напиши: unter dem Bett'
},
// Шаг 3: Находка и грамматическая ошибка от волнения
{
    id: 'lisa_s2_3',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Warte... (Geräusche). Oh! Da ist es. Es ist gefallen.', text_tr: 'Подожди... (звуки). О! Вот оно. Оно упало.', sender: 'Lisa' },
        { type: 'lisa', text: 'Es war unter das Bett! Mist, meine Grammatik...', text_tr: 'Оно было под кроватью! Чёрт, моя грамматика...', sender: 'Lisa' }
    ],
    check: {
        type: 'fixError',
        keywords: ['unter dem', 'dem bett', 'unter dem bett'],
        hint: 'Исправь Лизу: unter + Dativ (Wo?) = unter dem Bett'
    },
    context: '📝 Лиза взволнована и ошиблась. Исправь её (Dativ).',
    hint: 'unter dem Bett'
},
// Шаг 4: Продолжение сюжета
{
    id: 'lisa_s2_4',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Richtig, unter dem Bett. Danke. Du bist ein guter Freund.', text_tr: 'Верно, под кроватью. Спасибо. Ты хороший друг.', sender: 'Lisa' },
        { type: 'lisa', text: 'Hier ist ein Code drin. Und ein Satz: «Wenn ich nicht zurückkomme...» Ich verstehe das nicht.', text_tr: 'Здесь код внутри. И фраза: «Если я не вернусь...» Я не понимаю этого.', sender: 'Lisa' },
        { type: 'lisa', text: 'Mark kann helfen. Er und Jonas haben an etwas gearbeitet. Ruf ihn an.', text_tr: 'Марк может помочь. Он и Йонас над чем-то работали. Позвони ему.', sender: 'Lisa' }
    ]
},
{
    id: 'mark_connect',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ ВХОДЯЩЕЕ СОЕДИНЕНИЕ: MARK // 03:15' },
        { type: 'mark', text: 'Lisa? Bist du noch da? Ich habe das Signal gesehen.', text_tr: 'Лиза? Ты еще там? Я увидел сигнал.', sender: 'Mark' },
        { type: 'mark', text: 'Und... du bist auch da. Wie geht es?', text_tr: 'И... ты тоже здесь. Как дела?', sender: 'Mark' },
        { type: 'lisa', text: 'Mark! Das blaue Notizbuch. Wir haben es. Da ist ein Code drin.', text_tr: 'Марк! Синий блокнот. Мы нашли его. Там код внутри.', sender: 'Lisa' },
        { type: 'lisa', text: 'Und ein Satz: «Wenn ich nicht zurückkomme...» Mark, was bedeutet das?', text_tr: 'И фраза: «Если я не вернусь...» Марк, что это значит?', sender: 'Lisa' },
        { type: 'mark', text: 'Zeig mir das Buch. Bitte. Ich muss sehen, was Jonas geschrieben hat.', text_tr: 'Покажи мне книгу. Пожалуйста. Я должен увидеть, что Йонас написал.', sender: 'Mark' }
    ]
},

{
    id: 'notebook_hint',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Okay, ich lese vor. Hier steht mehr:', text_tr: 'Окей, я читаю вслух. Вот здесь написано больше:', sender: 'Lisa' },
        { type: 'system', text: '📖 ЗАПИСЬ ИЗ БЛОКНОТА ЙОНАСА:' },
        { type: 'lisa', text: '«Meine wichtigste Arbeit ist versteckt. Nicht auf dem Tisch, nicht unter dem Bett. Suche dort, wo die Wand aus Büchern beginnt. Dort endet die Raum.»', text_tr: '«Моя самая важная работа спрятана. Не на столе, не под кроватью. Ищи там, где начинается стена из книг. Там заканчивается комната.»', sender: 'Lisa' },
        { type: 'mark', text: 'Ich bin in seinem Labor. Aber hier sind viele Regale.', text_tr: 'Я в его лаборатории. Но здесь много полок.', sender: 'Mark' }
    ]
},

/* ============================================================
   УРОК 2: ПРЕДЛОГИ МЕСТА
   ============================================================ */

{
    id: 'trigger_lesson_2',
    npc: 'mark',
    lesson: 2
},

/* ============================================================
   СЦЕНА 2: МАРК
   ============================================================ */

/* ============================================================
   СЦЕНА 2: МАРК (Интерактивный поиск с подсказкой)
   ============================================================ */
{
    id: 'mark_s2_1',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Okay, ich beschreibe das Labor. Passt auf.', text_tr: 'Окей, я опишу лабораторию. Слушайте внимательно.', sender: 'Mark' },
        { type: 'mark', text: 'An der linken Wand ist ein Regal mit alten Büchern. Zwischen dem Regal und der Tür ist ein Stuhl.', text_tr: 'У левой стены полка со старыми книгами. Между полкой и дверью стул.', sender: 'Mark' },
        { type: 'mark', text: 'An der rechten Wand ist ein Regal mit Computern und Kisten. Neben dem Regal ist ein großer Tisch.', text_tr: 'У правой стены полка с компьютерами и коробками. Рядом с полкой большой стол.', sender: 'Mark' },
        { type: 'mark', text: 'In der Ecke, zwischen den zwei Regalen, ist noch ein Regal. Das ist voll mit Büchern. Es sieht aus wie eine Wand aus Büchern.', text_tr: 'В углу, между двумя полками, есть еще одна полка. Она полна книг. Выглядит как стена из книг.', sender: 'Mark' },
        { type: 'mark', text: 'Unter dem Tisch in der Mitte sind Kabel. Auf dem Tisch ist ein Joystick.', text_tr: 'Под столом в центре кабели. На столе джойстик.', sender: 'Mark' },
        { type: 'mark', text: 'Wo soll ich suchen? Die Notiz sagt: «Wo die Wand aus Büchern beginnt. Dort endet die Raum.»', text_tr: 'Где мне искать? Записка говорит: «Где начинается стена из книг. Там заканчивается комната.»', sender: 'Mark' }
    ],
    choices: [
        { text: 'Das Regal in der Ecke.', correct: true, next: 'mark_s2_2_corner' },
        { text: 'Das Regal an der linken Wand.', correct: false, next: 'mark_s2_2_wrong' },
        { text: 'Das Regal an der rechten Wand.', correct: false, next: 'mark_s2_2_wrong' }
    ],
    question: 'Йонас написал: «Где стена из книг. Там заканчивается комната». Какая полка?',
    freezeOnChoice: true
},

{
    id: 'mark_s2_2_wrong',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich schaue... Nein, hier ist nichts. Nur alte Papiere und Staub.', text_tr: 'Я смотрю... Нет, здесь ничего. Только старые бумаги и пыль.', sender: 'Mark' },
        { type: 'lisa', text: 'Mark, die Notiz sagt: «Dort endet die Raum». Das bedeutet die Ecke!', text_tr: 'Марк, записка говорит: «Там заканчивается комната». Это значит угол!', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Das Regal in der Ecke.', correct: true, next: 'mark_s2_2_corner' }
    ],
    question: 'Попробуй еще раз. Где заканчивается комната?',
    freezeOnChoice: true
},

{
    id: 'mark_s2_2_corner',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Das Regal in der Ecke... Ja! «Dort endet die Raum» — das ist die Ecke!', text_tr: 'Полка в углу... Да! «Там заканчивается комната» — это угол!', sender: 'Mark' },
        { type: 'mark', text: 'Ich gehe hin. Hier ist das Regal. Es ist voll mit Büchern. Wie eine Wand.', text_tr: 'Я иду туда. Вот полка. Она полна книг. Как стена.', sender: 'Mark' },
        { type: 'mark', text: 'Was soll ich genau machen? Ich sehe nur das Regal und die Wand dahinter.', text_tr: 'Что мне сделать точно? Я вижу только полку и стену за ней.', sender: 'Mark' }
    ],
    check: { type: 'search', target: ['hinter', 'dem', 'regal'] },
    context: '📝 Скажи Марку, где искать (hinter + Dativ).',
    hint: 'Напиши: hinter dem Regal'
},

{
    id: 'mark_s2_3',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Moment... (Geräusche). Ja! Hier! Die Festplatte! Sie war hinter das Regal!', text_tr: 'Момент... (звуки). Да! Вот! Жесткий диск! Он был за полкой!', sender: 'Mark' }
    ],
    check: {
        type: 'fixError',
        keywords: ['hinter dem', 'dem regal', 'hinter dem regal'],
        hint: 'Исправь Марка: hinter + Dativ (Wo?) = hinter dem Regal'
    },
    context: '📝 Марк взволнован и ошибся. Исправь (Dativ).',
    hint: 'hinter dem Regal'
},

{
    id: 'mark_s2_4',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Richtig, hinter dem Regal. Danke! Ihr habt das geschafft.', text_tr: 'Верно, за полкой. Спасибо! Вы это сделали.', sender: 'Mark' },
        { type: 'mark', text: 'Und da ist noch etwas. Ein USB-Stick. Da ist eine Datei drauf. «Projekt_Schleife.exe».', text_tr: 'И там еще кое-что. Флешка. На ней файл. «Projekt_Schleife.exe».', sender: 'Mark' },
        { type: 'lisa', text: 'Projekt Schleife? Was ist das? Jonas hat nie davon gesprochen.', text_tr: 'Проект Петля? Что это? Йонас никогда об этом не говорил.', sender: 'Lisa' },
        { type: 'mark', text: 'Ich weiß es nicht. Aber es sieht aus wie ein Programm. Jonas hat an etwas gearbeitet. Aber er hat mir nie gesagt, was.', text_tr: 'Я не знаю. Но это выглядит как программа. Йонас над чем-то работал. Но он никогда не говорил мне, над чем.', sender: 'Mark' },
        { type: 'mark', text: 'Ich muss es öffnen. Aber... ich habe Angst. Was, wenn es gefährlich ist?', text_tr: 'Я должен открыть это. Но... я боюсь. А вдруг это опасно?', sender: 'Mark' }
    ]
},

{
    id: 'mark_s2_5',
    npc: 'mark',
    messages: [
        { type: 'lisa', text: 'Mark, warte. Vielleicht sollten wir vorsichtig sein. Jonas war... anders in letzter Zeit.', text_tr: 'Марк, подожди. Может, нам стоит быть осторожными. Йонас был... другим в последнее время.', sender: 'Lisa' },
        { type: 'mark', text: 'Ja. Er war besessen von dieser Arbeit. Er hat geschlafen, gegessen, gearbeitet. Nur gearbeitet.', text_tr: 'Да. Он был одержим этой работой. Он спал, ел, работал. Только работал.', sender: 'Mark' },
        { type: 'mark', text: 'Ich gehe zurück ins Labor. Wir sprechen später. Danke für eure Hilfe.', text_tr: 'Я возвращаюсь в лабораторию. Поговорим позже. Спасибо за вашу помощь.', sender: 'Mark' },
        { type: 'system', text: '⚠ СОЕДИНЕНИЕ С MARK ЗАВЕРШЕНО' }
    ]
},


/* ============================================================
   УРОК 3: СЛИЯНИЯ IM / AM
   ============================================================ */

{
    id: 'trigger_lesson_3',
    npc: 'mia',
    lesson: 3
},

   /* ============================================================
   СЦЕНА 3: МИЯ (Хаос в квартире Йонаса и фотография-подсказка)
   ============================================================ */
{
    id: 'mia_s2_1',
    npc: 'mia',
    messages: [
        { type: 'system', text: '⚠ EINGEHENDER ANRUF: MIA // 03:15 (Notfall)' },
        { type: 'mia', text: 'Lisa! Bist du da? Und... du auch? Bitte, helft mir!', text_tr: 'Лиза! Ты здесь? И... ты тоже? Пожалуйста, помогите мне!', sender: 'Mia' },
        { type: 'lisa', text: 'Mia? Was ist passiert? Du weinst? Bist du zu Hause?', text_tr: 'Мия? Что случилось? Ты плачешь? Ты дома?', sender: 'Lisa' },
        { type: 'mia', text: 'Nein... ich bin bei Jonas. Ich konnte zu Hause nicht schlafen. Ich wollte seinen Lieblingskuchen backen, damit er ihn findet, wenn er nach Hause kommt.', text_tr: 'Нет... я у Йонаса. Я не могла уснуть дома. Я хотела испечь его любимый пирог, чтобы он нашел его, когда вернется домой.', sender: 'Mia' },
        { type: 'mia', text: 'Aber das Fenster war ein bisschen offen, und eine riesige Taube ist hereingeflogen! Sie hat mit den Flügeln geschlagen, und alles ist runtergefallen! Bücher, Lampen, alles auf dem Boden!', text_tr: 'Но окно было чуть приоткрыто, и внутрь влетела огромная голубка! Она билась крыльями, и всё упало! Книги, лампы, всё на полу!', sender: 'Mia' },
        { type: 'mia', text: 'Ich habe alles aufgesammelt, aber ich weiß nicht mehr, was wo stand. Ich habe alles kaputtgemacht...', text_tr: 'Я всё собрала, но не помню, что где стояло. Я всё испортила...', sender: 'Mia' }
    ],
    choices: [
        { text: 'Keine Panik, Mia. Wir helfen dir.', correct: true },
        { text: 'Das ist deine Schuld.', correct: false },
        { text: 'Das ist schlecht.', correct: false }
    ],
    question: 'Мия в панике и винит себя. Как её успокоить?',
    freezeOnChoice: false
},
{
    id: 'mia_s2_3',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Mia, hör auf zu weinen. Das ist nur ein Chaos. Das können wir lösen.', text_tr: 'Мия, перестань плакать. Это просто беспорядок. Мы можем это решить.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich schicke dir ein Foto. Ich habe es vor einem Monat gemacht, als ich bei ihm war. Dort steht alles perfekt.', text_tr: 'Я отправляю тебе фото. Я делала его месяц назад, когда приходила к нему. Там всё стоит идеально.', sender: 'Lisa' },
        { 
            type: 'system', 
            text: '📷 <img src="images/notizbuch.png" class="scene-photo" alt="Комната Йонаса">',
            isImage: true
        },
        { type: 'lisa', text: 'Schau auf das Foto und sag Mia, wohin die Dinge gehören.', text_tr: 'Смотри на фото и говори Мие, куда класть вещи. ', sender: 'Lisa' }
    ],
    onEnter: () => collectArtifact('jonas_diagram'), // <-- ДОБАВЛЯЕМ ЭТО
    
},
{
    id: 'mia_s2_4_puzzle_1',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Okay... ich habe die Lampe in der Hand. Wohin gehört sie?', text_tr: 'Окей... Я держу лампу в руке. Куда её положить?', sender: 'Mia' }
    ],
    check: { type: 'search', target: ['auf', 'dem', 'tisch', 'schreibtisch'] },
    context: '📝 Посмотри на фото. Где должна стоять лампа? (auf + Dativ)',
    hint: 'Например: auf dem Tisch'
},
{
    id: 'mia_s2_5_puzzle_2',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Danke. Und dieses dicke Buch? Es war nicht im Regal.', text_tr: 'Спасибо. А эта толстая книга? Её не было на полке.', sender: 'Mia' }
    ],
    check: { type: 'search', target: ['zwischen', 'den', 'büchern'] },
    context: '📝 Посмотри на фото. Где стоит эта книга? (zwischen + Dativ)',
    hint: 'Например: zwischen den Büchern'
},
{
    id: 'mia_s2_6_puzzle_3',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Gut. Und die kleine Kiste? Sie ist zu groß für das Regal.', text_tr: 'Хорошо. А маленькая коробка? Она слишком большая для полки.', sender: 'Mia' }
    ],
    check: { type: 'search', target: ['unter', 'dem', 'tisch', 'schreibtisch'] },
    context: '📝 Посмотри на фото. Где стоит коробка? (unter + Dativ)',
    hint: 'Например: unter dem Tisch'
},
{
    id: 'mia_s2_7_aftermath',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Fertig! Es sieht wieder genau so aus wie auf dem Foto. Danke euch.', text_tr: 'Готово! Теперь всё выглядит точно так же, как на фото. Спасибо вам.', sender: 'Mia' },
        { type: 'mia', text: 'Weißt du... als ich das dicke Buch zurückgestellt habe, habe ich mich erinnert.', text_tr: 'Знаешь... когда я ставила эту толстую книгу обратно, я вспомнила.', sender: 'Mia' },
        { type: 'mia', text: 'Jonas hat mir daraus vorgelesen. Eine Geschichte über einen magischen Ort, an dem die Zeit stehen bleibt. Er nannte es die «Zeitschleife».', text_tr: 'Йонас читал мне из неё. Историю о волшебном месте, где время останавливается. Он называл это «Временная петля».', sender: 'Mia' }
    ]
},
{
    id: 'mia_s2_8_reaction',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Eine Zeitschleife? Das klingt nach einer seiner typischen Fantastischen Geschichten für dich.', text_tr: 'Временная петля? Это похоже на одну из его типичных фантастических историй для тебя.', sender: 'Lisa' },
        { type: 'lisa', text: 'Er wollte, dass du keine Angst hast, wenn er lange im Labor arbeitet.', text_tr: 'Он хотел, чтобы ты не боялась, когда он долго работает в лаборатории.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Ja, es war nur eine Geschichte.', correct: true },
        { text: 'Vielleicht war es mehr als das.', correct: true }, // Игрок может намекнуть
    ],
    question: 'Как ответить, чтобы поддержать Мию?',
    freezeOnChoice: true
},
{
    id: 'mia_s2_9_end',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ja... wahrscheinlich. Ich mache jetzt den Kuchen. Er wird sich freuen, wenn er nach Hause kommt.', text_tr: 'Да... наверное. Я сейчас сделаю пирог. Он обрадуется, когда вернется домой.', sender: 'Mia' },
        { type: 'mia', text: 'Gute Nacht. Danke, dass ihr da seid.', text_tr: 'Спокойной ночи. Спасибо, что вы здесь.', sender: 'Mia' },
        { type: 'system', text: '⚠ VERBINDUNG MIT MIA GETRENNT' }
    ]
},
{
    id: 'lisa_s2_after_mia',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Armes Mädchen. Sie macht sich solche Sorgen.', text_tr: 'Бедная девочка. Она так волнуется.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich bleibe noch online. Mark hat diesen USB-Stick... Ich habe ein schlechtes Gefühl. Was, wenn wir etwas finden, das wir nicht verstehen?', text_tr: 'Я остаюсь на линии. У Марка эта флешка... У меня плохое предчувствие. Что, если мы найдем что-то, чего не поймем?', sender: 'Lisa' }
    ]
},

/* ============================================================
   СЦЕНА 4: ЛИЗА (Личная история перед отключением)
   ============================================================ */
{
    id: 'lisa_s2_personal',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Weißt du... ich habe dir etwas noch nicht erzählt.', text_tr: 'Знаешь... я тебе ещё кое-что не рассказывала.', sender: 'Lisa' },
        { type: 'lisa', text: 'Jonas war schon immer ein bisschen... besonders. Er hat versucht, alles zu reparieren.', text_tr: 'Йонас всегда был немного... особенным. Он пытался всё починить.', sender: 'Lisa' },
        { type: 'lisa', text: 'Alte Radios, kaputte Uhren, sogar meinen alten Toaster. Er sagte immer: «Nichts geht wirklich verloren, Lisa. Man muss es nur richtig speichern.»', text_tr: 'Старые радио, сломанные часы, даже мой старый тостер. Он всегда говорил: «Ничто не исчезает по-настоящему, Лиза. Нужно просто правильно это сохранить».', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich habe damals nur gelacht. Aber er war ein guter Freund. Ein bisschen chaotisch, aber er hat sich immer um uns gekümmert.', text_tr: 'Я тогда только смеялась. Но он был хорошим другом. Немного хаотичным, но он всегда заботился о нас.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Das ist eine schöne Erinnerung.', correct: true },
        { text: 'Er war wirklich seltsam.', correct: false }
    ],
    question: 'Лиза поделилась тёплым воспоминанием. Как ответить?',
    freezeOnChoice: false
},
{
    id: 'lisa_s2_goodbye',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Danke. Das bedeutet mir viel.', text_tr: 'Спасибо. Это много значит для меня.', sender: 'Lisa' },
        { type: 'lisa', text: 'Ich bin jetzt müde. Ich gehe schlafen. Morgen suchen wir weiter.', text_tr: 'Я сейчас устала. Я иду спать. Завтра будем искать дальше.', sender: 'Lisa' },
        { type: 'lisa', text: 'Gute Nacht. Und... danke, dass du zugehört hast.', text_tr: 'Спокойной ночи. И... спасибо, что выслушал.', sender: 'Lisa' },
        { type: 'system', text: '⚠ VERBINDUNG MIT LISA GETRENNT' }
    ]
},

/* ============================================================
   ФИНАЛ: VERTER (Реакция на эмоции)
   ============================================================ */
{
    id: 'verter_final_1',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ НЕИЗВЕСТНОЕ ПОДКЛЮЧЕНИЕ // VERTER' },
        { type: 'verter', text: 'Ты говорил с Лизой.', sender: 'VERTER [неизвестный]' }
    ],
    choices: [
        { text: 'Да, она приятная девушка', correct: true, next: 'verter_bug' },
        { text: 'Да, обсудили некоторые вещи', correct: true, next: 'verter_neutral' },
        { text: 'Ну да...', correct: false, next: 'verter_neutral' }
    ],
    question: 'VERTER спрашивает про разговор с Лизой. Что ответить?',
    freezeOnChoice: false
},

{
    id: 'verter_bug',
    npc: 'verter',
    messages: [
        { 
            type: 'system', 
            text: '⚠ FEHLER: INSTABILES SIGNAL',
            crackScreen: true // ← ЗАПУСКАЕТ ЭФФЕКТ
        },
        { 
            type: 'verter', 
            text: 'Данные не стабильны', 
            sender: 'VERTER [неизвестный]',
            crackScreen: true 
        },
        { 
            type: 'verter', 
            text: 'Ответ неизвестен', 
            sender: 'VERTER [неизвестный]',
            crackScreen: true 
        },
        { 
            type: 'system', 
            text: '⚠ VERBINDUNG GETRENNT' 
        }
    ]
},

{
    id: 'verter_neutral',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Ты собрал информацию.', sender: 'VERTER [неизвестный]' },
        { type: 'verter', text: 'День 2 завершён.', sender: 'VERTER [неизвестный]' }
    ]
},

{
    id: 'final_day2',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #2: ПОИСК — ЗАВЕРШЁН' },
        { type: 'system', text: '⚠ СОБРАНО ФРАГМЕНТОВ: 3/4' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 3...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
        title: 'ДАТИВ: АРТИКЛИ В ПОКОЕ',
        header: '🔍 <strong>Тема: Dativ (Wo? — Где?)</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Правило: Статичное положение (Wo?)</h4>
                <p class="rule">Когда мы отвечаем на вопрос <strong>«Wo?» (Где?)</strong> и действие происходит <em>без изменения места</em>, мы используем падеж <strong>Dativ</strong>.</p>
                <p class="rule">Как меняются артикли в Dativ:</p>
                <ul>
                    <li>der (м.р.) → <strong>dem</strong></li>
                    <li>das (ср.р.) → <strong>dem</strong></li>
                    <li>die (ж.р.) → <strong>der</strong></li>
                    <li>die (мн.ч.) → <strong>den</strong> (+n на конце существительного)</li>
                </ul>
                <div class="example">Das Notizbuch liegt <strong>unter dem</strong> Bett. (das Bett → dem Bett)</div>
                <div class="example">Die Lampe steht <strong>neben der</strong> Tür. (die Tür → der Tür)</div>
                <div class="warning">⚠ Запомни: der и das в Dativ становятся одинаковыми — <strong>dem</strong>!</div>
            </div>
        `,
        tests: [
            {
                q: 'Das Notizbuch liegt ___ Tisch. (на столе)',
                options: [
                    { text: 'auf dem', correct: true },
                    { text: 'auf der', correct: false },
                    { text: 'auf den', correct: false },
                    { text: 'auf das', correct: false }
                ]
            },
            {
                q: 'Die Lampe steht ___ Fenster. (у окна)',
                options: [
                    { text: 'an dem', correct: true },
                    { text: 'an der', correct: false },
                    { text: 'an den', correct: false },
                    { text: 'an das', correct: false }
                ]
            },
            {
                q: 'Die Bücher sind ___ Regal. (в полке / на полке)',
                options: [
                    { text: 'in dem', correct: true },
                    { text: 'in der', correct: false },
                    { text: 'in den', correct: false },
                    { text: 'in das', correct: false }
                ]
            },
            {
                q: 'Der Stuhl ist ___ Tür. (за дверью)',
                options: [
                    { text: 'hinter der', correct: true },
                    { text: 'hinter dem', correct: false },
                    { text: 'hinter den', correct: false },
                    { text: 'hinter das', correct: false }
                ]
            }
        ]
    },
    2: {
        num: 2,
        title: 'ПРЕДЛОГИ МЕСТА + DATIV',
        header: '🔍 <strong>Тема: Предлоги места с Dativ</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Предлоги, отвечающие на вопрос Wo? (Где?)</h4>
                <p class="rule">Эти предлоги <strong>всегда</strong> требуют Dativ, когда мы говорим о местонахождении:</p>
                <ul>
                    <li><strong>in</strong> — в (внутри)</li>
                    <li><strong>auf</strong> — на (на поверхности)</li>
                    <li><strong>unter</strong> — под</li>
                    <li><strong>neben</strong> — рядом с</li>
                    <li><strong>hinter</strong> — за</li>
                    <li><strong>vor</strong> — перед</li>
                    <li><strong>zwischen</strong> — между</li>
                    <li><strong>an</strong> — у, на (вертикальная поверхность: стена, окно)</li “>
                </ul>
                <div class="example">Die Festplatte ist <strong>hinter dem</strong> Regal. (за полкой)</div>
                <div class="example">Der Joystick liegt <strong>auf dem</strong> Tisch. (на столе)</div>
            </div>
        `,
        tests: [
            {
                q: 'Die Festplatte ist ___ Regal. (за полкой)',
                options: [
                    { text: 'hinter dem', correct: true },
                    { text: 'hinter der', correct: false },
                    { text: 'hinter den', correct: false },
                    { text: 'hinter das', correct: false }
                ]
            },
            {
                q: 'Der Joystick liegt ___ Tisch. (на столе)',
                options: [
                    { text: 'auf dem', correct: true },
                    { text: 'auf der', correct: false },
                    { text: 'auf den', correct: false },
                    { text: 'auf das', correct: false }
                ]
            },
            {
                q: 'Die Kiste steht ___ Schrank. (рядом со шкафом)',
                options: [
                    { text: 'neben dem', correct: true },
                    { text: 'neben der', correct: false },
                    { text: 'neben den', correct: false },
                    { text: 'neben das', correct: false }
                ]
            },
            {
                q: 'Die Kabel sind ___ Tisch. (под столом)',
                options: [
                    { text: 'unter dem', correct: true },
                    { text: 'unter der', correct: false },
                    { text: 'unter den', correct: false },
                    { text: 'unter das', correct: false }
                ]
            },
            {
                q: 'Der Stuhl steht ___ Schrank und Regal. (между шкафом и полкой)',
                options: [
                    { text: 'zwischen dem', correct: true },
                    { text: 'zwischen der', correct: false },
                    { text: 'zwischen den', correct: false },
                    { text: 'zwischen das', correct: false }
                ]
            }
        ]
    },
    3: {
        num: 3,
        title: 'СЛИЯНИЯ: IM / AM',
        header: '🔍 <strong>Тема: Слияния in+dem и an+dem</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Правило слияния (Verschmelzung)</h4>
                <p class="rule">В немецком языке предлог и артикль <strong>dem</strong> часто сливаются в одно слово. Это <em>всегда</em> Dativ!</p>
                <ul>
                    <li><strong>in + dem = im</strong> (в)</li>
                    <li><strong>an + dem = am</strong> (у, на)</li>
                </ul>
                <div class="example">Der Kuchen ist <strong>im</strong> (= in dem) Kühlschrank.</div>
                <div class="example">Die Notiz ist <strong>am</strong> (= an dem) Fenster.</div>
                <div class="warning">⚠ Важно: Слияние происходит только с <strong>dem</strong> (м.р. и ср.р.). С <strong>der</strong> (ж.р.) слияния нет: <em>in der Küche</em>.</div>
            </div>
        `,
        tests: [
            {
                q: 'Как правильно написать «in + dem»? (в)',
                options: [
                    { text: 'im', correct: true },
                    { text: 'am', correct: false },
                    { text: 'ins', correct: false },
                    { text: 'ans', correct: false }
                ]
            },
            {
                q: 'Как правильно написать «an + dem»? (у, на)',
                options: [
                    { text: 'im', correct: false },
                    { text: 'am', correct: true },
                    { text: 'ins', correct: false },
                    { text: 'ans', correct: false }
                ]
            },
            {
                q: 'Der Kuchen ist ___ Kühlschrank. (в холодильнике)',
                options: [
                    { text: 'im', correct: true },
                    { text: 'am', correct: false },
                    { text: 'in der', correct: false },
                    { text: 'an der', correct: false }
                ]
            },
            {
                q: 'Die Lampe ist ___ Fenster. (у окна)',
                options: [
                    { text: 'im', correct: false },
                    { text: 'am', correct: true },
                    { text: 'in dem', correct: false },
                    { text: 'an der', correct: false }
                ]
            },
            {
                q: 'Jonas arbeitet ___ Labor. (в лаборатории, das Labor)',
                options: [
                    { text: 'am', correct: false },
                    { text: 'im', correct: true },
                    { text: 'in der', correct: false },
                    { text: 'an der', correct: false }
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
        // Принудительно обновляем статистику ПЕРЕД показом финального экрана
        updateStats(); 

        setTimeout(() => showFinalStats(), 1000);
    },
    config: {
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
        nextUrl: 'tags.html?tag=3',
        nextLabel: '▶ ПЕРЕХОД К TAG 3',
        pointsPerTest: 20,
        awardAlways: false,
        thresholdPercent: 0.7, 
        maxFreezes: 1, // Разрешаем игроку 1 ошибку/подсказку без блокировки дня!
        finalTitle: '◢ ФРАГМЕНТ 2 ВОССТАНОВЛЕН ◣',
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
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #2: ПОИСК' },
            { type: 'verter', text: 'Связь нестабильна. Субъекты активны. Действуй осторожно.', sender: 'VERTER [неизвестный]' }
        ]
    }
});