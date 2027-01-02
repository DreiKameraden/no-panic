/* ============================================================
   TAG4.JS — день 4 «Путь к дому»
   Грамматика: Imperativ + haben/sein + предлоги движения
   Сюжет: Подготовка → Поездка → Сад → Дом → Подвал
   ============================================================ */

const scenarioSteps = [

/* ============================================================
   WARMUP — VERTER (нейтральный, повторение TAG 3)
   ============================================================ */
{
    id: 'warmup_day4',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Петля активирована.' },
        { type: 'verter', text: 'Время зациклено.' },
        { type: 'verter', text: 'Осторожность не помешает.' }
    ],
    choices: [
        { text: 'Ich fährst zum See.', correct: false, next: 'warmup_day4_1' },
        { text: 'Er fährt zum See.', correct: true, next: 'warmup_day4_1' },
        { text: 'Sie fährst zum See.', correct: false, next: 'warmup_day4_1' }
    ],
    question: 'Он едет к озеру. (er + fahren, повторение TAG 3)',
    freezeOnChoice: true 
},
{
    id: 'warmup_day4_1',
    npc: 'verter',
    choices: [
        { text: 'Ich aufmache das Tor.', correct: false, next: 'mark_video' },
        { text: 'Ich machst das Tor auf.', correct: false, next: 'mark_video' },
        { text: 'Ich mache das Tor auf.', correct: true, next: 'mark_video' }
    ],
    question: 'Я открываю ворота. (ich + aufmachen, повторение TAG 1)',
    freezeOnChoice: true
},

/* ============================================================
   СЦЕНА 1: ПОДГОТОВКА — МАРК СКИДЫВАЕТ КАРТУ
   ============================================================ */
{
    id: 'mark_video',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich schicke euch die Karte. Schaut sie euch genau an.', text_tr: 'Я посылаю вам карту. Посмотрите её внимательно.' },
        { type: 'lisa', text: 'Das ist ja... kompliziert. So viele Wege. Und einige sind durchgestrichen.', text_tr: 'Это же... сложно. Так много путей. И некоторые зачёркнуты.' },
        { type: 'mark', text: 'Genau deshalb müssen wir vorsichtig sein. Der Garten hat sich verändert. Aber Jonas\' Anweisungen gelten noch.', text_tr: 'Именно поэтому мы должны быть осторожны. Сад изменился. Но инструкции Йонаса всё ещё в силе.' },
        { type: 'mia', text: 'Glaubt ihr, er hat das alles für uns vorbereitet? Den Garten, die Karte, den Weg?', text_tr: 'Вы верите, что он всё это подготовил для нас? Сад, карту, путь?' },
        { type: 'lisa', text: 'Jonas hat immer drei Schritte voraus gedacht. Wenn wir hier sind, dann hat er gewollt, dass wir hier sind.', text_tr: 'Йонас всегда думал на три шага вперёд. Если мы здесь, значит он хотел, чтобы мы были здесь.' }
    ],
    choices: [
        { text: 'Ich habe die Karte gesehen. Fahren wir?', correct: true, next: 'car_ride' },
        { text: 'Das sieht sehr kompliziert aus...', correct: false, next: 'car_ride' }
    ],
    question: 'Готовы ехать?'
},

/* ============================================================
   СЦЕНА 2: ПОЕЗДКА В МАШИНЕ
   ============================================================ */
{
    id: 'car_ride',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich komme euch abholen. Mark, Mia — seid ihr bereit?', text_tr: 'Я заеду за вами. Марк, Мия — вы готовы?' },
        { type: 'mia', text: 'Wann kommst du? Ich warte schon!', text_tr: 'Когда ты приедешь? Я уже жду!' },
        { type: 'lisa', text: 'In zehn Minuten. Ich muss noch schnell tanken.', text_tr: 'Через десять минут. Мне нужно быстро заправиться.' },
        { type: 'mark', text: 'Gut. Ich packe das Equipment ein. Laptop, Kabel, die Karte.', text_tr: 'Хорошо. Я упаковываю оборудование. Ноутбук, кабели, карту.' }
    ],
    choices: [
        { text: 'Ich bin auch bereit.', correct: true, next: 'car_ride_2' },
        { text: 'Vergiss das Handy nicht!', correct: true, next: 'car_ride_2' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'car_ride_2',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ich nehme die Schlüssel mit. Beide — für das Tor und für das Haus.', text_tr: 'Я возьму ключи. Оба — от ворот и от дома.' },
        { type: 'mark', text: 'Gut gedacht, Mia. Die Verbindung richte ich im Auto ein.', text_tr: 'Хорошо придумано, Мия. Связь настрою в машине.' },
        { type: 'lisa', text: 'Bis gleich. Macht euch fertig.', text_tr: 'До встречи. Собирайтесь.' },
        { type: 'system', text: '⚠ ЛИЗА ОТКЛЮЧИЛАСЬ' },
        { type: 'system', text: '⚠ МАРК ОТКЛЮЧИЛСЯ' },
        { type: 'system', text: '⚠ МИЯ ОТКЛЮЧИЛАСЬ' },
        { type: 'system', text: '⚠ ОЖИДАНИЕ ПОЕЗДКИ...' }
    ],
    choices: [
        { text: '...', correct: true, next: 'trigger_lesson_1' }
    ],
    question: 'Все отключились. Ждём.',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 1: IMPERATIV
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1
},

/* ============================================================
   СЦЕНА 3: ПРИБЫТИЕ К САДУ
   ============================================================ */
{
    id: 'at_the_gate',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Wir sind schon da. Es ist still hier. Zu still.', text_tr: 'Мы здесь. Тут тихо. Слишком тихо.' },
        { type: 'mia', text: '(Звук ржавого механизма) Das Tor ist auf.', text_tr: '(Звук ржавого механизма) Ворота открыты.' },
        { type: 'mark', text: 'Ich sehe die Allee. Sie ist lang und dunkel. Der Weg ist überwuchert.', text_tr: 'Я вижу аллею. Она длинная и тёмная. Путь зарос.' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'durch', 'die', 'allee']
    },
    context: '📝 Команда 1/3: «Идите через аллею!»',
    hint: 'gehen, (die) Allee!'
},

{
    id: 'garden_fountain',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir sind am Ende der Allee. Hier ist ein alter Brunnen.', text_tr: 'Мы в конце аллеи. Здесь старый фонтан.' },
        { type: 'mia', text: 'Ich kenne diesen Brunnen! Onkel Jonas und ich haben hier immer Münzen hineingeworfen. Für das Glück.', text_tr: 'Я знаю этот фонтан! Мы с дядей Йонасом всегда бросали сюда монетки. На удачу.' },
        { type: 'lisa', text: 'Jonas sagte: «Geht nicht nach rechts!» Aber rechts ist ein Weg...', text_tr: 'Йонас сказал в видео: «Не идите направо!» Но справа есть тропинка...' },
        { type: 'mia', text: 'Links ist auch ein Weg. Aber wir müssen den Brunnen erst umgehen.', text_tr: 'Слева тоже есть тропинка. Но сначала нужно обойти фонтан.' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'um', 'den', 'brunnen', 'herum']
    },
    context: '📝 Команда 2/3: «Обойдите фонтан!» (чтобы попасть на левую тропу)',
    hint: 'gehen, (der) Brunnen'
},

{
    id: 'garden_path_narrows',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Der Weg wird schmaler. Die Bäume sind dicht.', text_tr: 'Тропа сужается. Деревья густые.' },
        { type: 'mark', text: 'Da vorne ist eine Gabelung. Zwei Wege.', text_tr: 'Впереди развилка. Два пути.' },
        { type: 'mark', 
          text: '<div class="scene-photo-wrapper" data-caption=" Блокнот Йонаса // Фото от Mark"><img src="images/tag3.jpeg" class="scene-photo" alt="Рисунок Йоноса"><span class="zoom-hint">🔍 КЛИК</span></div>'},
        ],
    check: {
        type: 'search',
        target: ['geht', 'zur', 'gabelung']
    },
    context: '📝 Команда 3/3: «Идите к развилке!»',
    hint: 'gehen, (die) Gabelung'
},

/* ============================================================
   СЦЕНА 4: РАЗВИЛКА — ЯБЛОНЯ ИЛИ КАШТАН?
   ============================================================ */
{
    id: 'garden_fork',
    npc: 'lisa',
    messages: [
        { type: 'mark', 
          text: '<div class="scene-photo-wrapper" data-caption=" Два дерева // Фото от Mark"><img src="images/tag4(1).jpg" class="scene-photo" alt="Рисунок Йоноса"><span class="zoom-hint">🔍 КЛИК</span></div>'},
        { type: 'lisa', text: 'An der Gabelung stehen zwei Bäume. Links ein Apfelbaum, rechts eine Kastanie.', text_tr: 'На развилке два дерева. Слева яблоня, справа каштан.' },
        { type: 'mia', text: 'Onkel Jonas liebte Kastanien! Er hat mir immer Kastanien geschenkt. Im Herbst haben wir zusammen gesammelt.', text_tr: 'Дядя Йонас любил каштаны! Он всегда дарил мне каштаны. Осенью мы вместе их собирали.' },
        { type: 'mark', text: 'Aber im Video sagte er etwas über den linken Weg...', text_tr: 'Но в видео он говорил что-то про левый путь...' },
        { type: 'lisa', text: 'Welchen Weg nehmen wir? Wir müssen uns entscheiden.', text_tr: 'Какой путь выбираем? Нужно решить.' }
    ],
    choices: [
        { text: 'Nehmt den Weg zur Kastanie! (Rechts)', correct: true, next: 'old_cottage' },
        { text: 'Nehmt den Weg zum Apfelbaum! (Links)', correct: false, next: 'wrong_path_to_house' }
    ],
    question: 'Какой путь выбрать?',
    freezeOnChoice: true
},

/* ============================================================
   НЕПРАВИЛЬНЫЙ ПУТЬ → СРАЗУ К ДОМУ (без находок)
   ============================================================ */
{
    id: 'wrong_path_to_house',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Der Weg führt direkt zum Haus. Gut, dann gehen wir.', text_tr: 'Путь ведёт прямо к дому. Хорошо, тогда идём.' },
        { type: 'lisa', text: 'Endlich! Ich dachte schon, wir laufen im Kreis.', text_tr: 'Наконец-то! Я уже думала, мы ходим кругами.' },
        { type: 'mia', text: 'Das Haus ist ja riesig! Ich habe es immer kleiner in Erinnerung.', text_tr: 'Дом такой большой! Я помню его меньше.' }
    ],
    choices: [
        { text: 'Zum Haus gehen.', correct: true, next: 'trigger_lesson_3' }
    ],
    question: 'Идём к дому.',
    freezeOnChoice: true
},

/* ============================================================
   ПРАВИЛЬНЫЙ ПУТЬ: СТАРЫЙ ДОМИК (ПАСХАЛКА)
   ============================================================ */
{
    id: 'old_cottage',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Der Weg zur Kastanie... ich kenne diesen Weg nicht.', text_tr: 'Путь к каштану... я не знаю этот путь.' },
        { type: 'mark', text: 'Da ist ein altes Häuschen. Es ist klein und versteckt zwischen den Bäumen.', text_tr: 'Там маленький домик. Он маленький и скрыт между деревьями.' },
        { type: 'lisa', 
          text: '<div class="scene-photo-wrapper" data-caption=" Старый дом // Фото от Mark"><img src="images/tag4(2).jpeg" class="scene-photo" alt="Рисунок Йоноса"><span class="zoom-hint">🔍 КЛИК</span></div>'},
        { type: 'mia', text: 'Ich war noch nie hier. Onkel Jonas hat mir nie davon erzählt.', text_tr: 'Я здесь никогда не была. Дядя Йонас никогда мне об этом не рассказывал.' },
        { type: 'lisa', text: 'Die Tür ist offen. Sollen wir reingehen?', text_tr: 'Дверь открыта. Зайдём?' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'in', 'das', 'häuschen']
    },
    context: '📝 Команда: «Зайдите в домик!»',
    hint: 'gehen, (das) Häuschen'
},

/* ============================================================
   ВНУТРИ ДОМИКА: ПАСХАЛКА С ФИЛЬМАМИ
   ============================================================ */
{
    id: 'cottage_inside',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Es ist staubig hier. Aber jemand war vor kurzem hier. Ich sehe frische Fußspuren.', text_tr: 'Здесь пыльно. Но кто-то был здесь недавно. Я вижу свежие следы.' },
        { type: 'mia', text: 'Schaut mal! Ein Regal mit alten Filmen. DVDs und VHS-Kassetten.', text_tr: 'Смотрите! Полка со старыми фильмами. DVD и видеокассеты.' },
        { type: 'lisa', text: '«The Terminator»... «Blade Runner»... «Transcendence»... «Ex Machina»... «2001: Odyssee im Weltraum».', text_tr: '«Терминатор»... «Бегущий по лезвию»... «Превосходство»... «Из машины»... «2001: Космическая одиссея».' },
        { type: 'mark', text: 'Das sind alles Filme über künstliche Intelligenz. Und... über das Hochladen des Bewusstseins.', text_tr: 'Это всё фильмы об искусственном интеллекте. И... о загрузке сознания.' },
        { type: 'mia', text: 'Onkel Jonas liebte diese Filme. Er hat sie immer wieder geschaut.', text_tr: 'Дядя Йонас любил эти фильмы. Он смотрел их снова и снова.' },
        { type: 'lisa', text: '«Transcendence»... das ist der Film, in dem ein Wissenschaftler sein Bewusstsein in einen Computer hochlädt, oder?', text_tr: '«Превосходство»... это фильм, где учёный загружает своё сознание в компьютер, верно?' },
        { type: 'mark', text: 'Ja. Und «The Terminator» — über eine Maschine, die denkt wie ein Mensch. Jonas... was hast du vor gehabt?', text_tr: 'Да. А «Терминатор» — о машине, которая думает как человек. Йонас... что ты задумал?' }
    ],
    choices: [
        { text: 'Schaut weiter. Gibt es noch etwas?', correct: true, next: 'cottage_discovery' }
    ],
    question: 'Ищем ещё что-нибудь.',
    freezeOnChoice: true
},

{
    id: 'cottage_discovery',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Unter dem Bett ist eine alte Schachtel. Und hier... ein Notizbuch.', text_tr: 'Под кроватью старая коробка. И здесь... блокнот.' },
        
        { type: 'lisa', 
          text: '<div class="scene-photo-wrapper" data-caption=" Блокнот Йонаса // Фото от Mark"><img src="images/tag3.jpeg" class="scene-photo" alt="Рисунок Йоноса"><span class="zoom-hint">🔍 КЛИК</span></div>'},
        { type: 'lisa', text: 'Das sind Fotos von Jonas.', text_tr: 'Это фото Йонаса.' },
        { type: 'mia', text: 'Und hier ist eine Notiz. Von Onkel Jonas.', text_tr: 'А здесь записка. От дяди Йонаса.' },
        { type: 'mia', text: '«Die Zukunft ist schon geschrieben. Sie läuft nur in einer Schleife. Der Computer im Keller wartet.»', text_tr: '«Будущее уже написано. Оно просто идёт по петле. Компьютер в подвале ждёт».' },
        { type: 'verter', text: 'Осторожно!', crackScreen: true },
        { type: 'verter', text: 'Система нестабильна.', crackScreen: true },
        { type: 'system', text: '⚠ ЛЁГКИЕ ПОМЕХИ НА ЛИНИИ...' }
    ],
    choices: [
        { text: 'Was war das? Eine Störung?', correct: true, next: 'after_cottage' },
        { text: 'Weiter zum Hauptgebäude.', correct: true, next: 'after_cottage' }
    ],
    question: 'Что это было?',
    freezeOnChoice: true
},

{
    id: 'after_cottage',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Habt ihr das Knacken gehört? Die Verbindung ist hier wohl schlecht.', text_tr: 'Вы слышали треск? Связь здесь, наверное, плохая.' },
        { type: 'mark', text: 'Ja, wir sind mitten im Wald. Kein Wunder. Aber die Notiz ist klar: der Computer im Keller.', text_tr: 'Да, мы в лесу. Неудивительно. Но записка ясна: компьютер в подвале.' },
        { type: 'mia', text: 'Onkel Jonas hat immer vom Keller gesprochen. Dort müssen wir hin.', text_tr: 'Дядя Йонас всегда говорил о подвале. Туда нам и нужно.' },
        { type: 'lisa', text: 'Dann gehen wir zum Hauptgebäude. Der Keller ist dort.', text_tr: 'Тогда идём к главному зданию. Подвал там.' }
    ],
    choices: [
        { text: 'Zum Hauptgebäude gehen.', correct: true, next: 'trigger_lesson_3' }
    ],
    question: 'Идём к главному зданию.',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 3: ГЛАГОЛ SEIN
   ============================================================ */
{
    id: 'trigger_lesson_3',
    npc: 'mark',
    lesson: 3
},

/* ============================================================
   СЦЕНА 5: ГЛАВНОЕ ЗДАНИЕ
   ============================================================ */
{
    id: 'main_house',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir sind am Hauptgebäude. Die Tür ist offen.', text_tr: 'Мы у главного здания. Дверь открыта.' },
        { type: 'lisa', text: 'Nach dem, was wir gesehen haben... ich habe Angst.', text_tr: 'После того, что мы видели... мне страшно.' },
        { type: 'mia', text: 'Aber Onkel Jonas wartet. Im Keller.', text_tr: 'Но дядя Йонас ждёт. В подвале.' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'in', 'das', 'haus']
    },
    context: '📝 Команда: «Войдите в дом!» (in + Akkusativ)',
    hint: 'geht, (das) Haus!'
},

{
    id: 'inside_house',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir stehen im Flur. Es riecht seltsam. Nach Ozon und altem Staub.', text_tr: 'Мы в прихожей. Пахнет странно. Озоном и старой пылью.' },
        { type: 'lisa', text: 'Links die Küche, rechts das Wohnzimmer, geradeaus eine Treppe in den Keller.', text_tr: 'Слева кухня, справа гостиная, прямо лестница в подвал.' },
        { type: 'mia', text: 'Die Tür zum Keller ist offen. Ich sehe ein blaues Licht unten.', text_tr: 'Дверь в подвал открыта. Я вижу синий свет внизу.' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'in', 'den', 'keller']
    },
    context: '📝 Команда: «Идите в подвал!» (in + Akkusativ)',
    hint: 'gehen, (der) Keller!'
},

/* ============================================================
   ФИНАЛ: СЕРВЕР В ПОДВАЛЕ
   ============================================================ */
{
    id: 'basement',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir gehen die Treppe hinunter. Die Luft ist kalt und schwer.', text_tr: 'Спускаемся по лестнице. Воздух холодный и тяжёлый.' },
        { type: 'mia', text: 'Das blaue Licht... es kommt von einem Computer-Server.', text_tr: 'Синий свет... он идёт от компьютерного сервера.' },
        { type: 'mark', text: 'Ein großer Server. Und er läuft. Das Summen ist laut.', text_tr: 'Большой сервер. И он работает. Гудение громкое.' },
        { type: 'lisa', text: 'Das ist unmöglich. Es gibt hier keinen Stromanschluss.', text_tr: 'Это невозможно. Здесь нет розетки.' }
    ],
    choices: [
        { text: 'Geht näher an den Server.', correct: true, next: 'basement_climax' }
    ],
    question: 'Подходим к серверу.',
    freezeOnChoice: true
},

{
    id: 'basement_climax',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Es steht... «Willkommen zurück, Jonas». Aber ich bin doch Mark!', text_tr: 'Там написано... «Добро пожаловать обратно, Йонас». Но я же Марк!' },
        { type: 'mia', text: 'Mark... das ist gruselig. Geh weg vom Bildschirm!', text_tr: 'Марк... это жутко. Отойди от экрана!' },
        { type: 'lisa', text: 'Warte, Mia. Mark, lies den ganzen Text. Was steht da noch?', text_tr: 'Подожди, Мия. Марк, читай весь текст. Что там ещё написано?' },
        { type: 'mark', text: '«Die Frage ist nicht, wo ich bin. Die Frage ist, wer du bist, wenn ich weg bin.»', text_tr: '«Вопрос не в том, где я. Вопрос в том, кто ты, когда меня нет.»' },
        { type: 'verter', text: '...', crackScreen: true },
        { type: 'lisa', text: 'Mark? Mark, die Verbindung bricht ab! Wir kommen da raus!', text_tr: 'Марк? Марк, связь прерывается! Мы выбираемся оттуда!' },
        { type: 'lisa', text: 'Mark? Mark, die Verbindung bricht ab! Wir kommen da raus!', text_tr: 'Марк? Марк, связь прерывается! Мы выбираемся оттуда!' },
        { type: 'system', text: '⚠ СОЕДИНЕНИЕ ПРЕРВАНО' }
    ],
    choices: [
        { text: '...', correct: true, next: 'final_day4_success' }
    ],
    freezeOnChoice: true
},

/* ============================================================
   ФИНАЛ ДНЯ
   ============================================================ */
{
    id: 'final_day4_success',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #4: ПУТЬ — ЗАВЕРШЁН' },
        { type: 'verter', text: 'Информация разблокирована' },
        { type: 'system', text: '⚠ ОБНАРУЖЕНА АНОМАЛИЯ В ПОДВАЛЕ.' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 5...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
        title: 'IMPERATIV (Повелительное наклонение)',
        header: '🔍 <strong>Тема: Imperativ</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Повелительное наклонение (ihr-форма)</h4>
                <p class="rule">Основа глагола + t:</p>
                <ul>
                    <li><strong>gehen</strong> → <strong>Geht!</strong> (Идите!)</li>
                    <li><strong>kommen</strong> → <strong>Kommt!</strong> (Приходите!)</li>
                    <li><strong>machen</strong> → <strong>Macht!</strong> (Делайте!)</li>
                    <li><strong>bleiben</strong> → <strong>Bleibt!</strong> (Оставайтесь!)</li>
                </ul>
                <div class="example"><strong>Geht</strong> durch die Allee! — Идите через аллею!</div>
                <div class="example"><strong>Bleibt</strong> ruhig! — Оставайтесь спокойными!</div>
                <div class="warning">⚠ В игре вы говорите с группой (ihr), поэтому используйте форму: <strong>Geht!</strong>, <strong>Kommt!</strong></div>
            </div>
        `,
        tests: [
            { q: '«___ durch die Allee!» (gehen, ihr)', options: [ { text: 'Geht', correct: true }, { text: 'Geh', correct: false }, { text: 'Gehen', correct: false } ] },
            { q: '«___ ruhig!» (bleiben, ihr)', options: [ { text: 'Bleibt', correct: true }, { text: 'Bleib', correct: false }, { text: 'Bleiben', correct: false } ] },
            { q: '«___ zum Haus!» (kommen, ihr)', options: [ { text: 'Kommt', correct: true }, { text: 'Komm', correct: false }, { text: 'Kommen', correct: false } ] }
        ]
    },
    2: {
        num: 2,
        title: 'ГЛАГОЛ HABEN',
        header: '🔍 <strong>Тема: глагол haben (иметь)</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Спряжение haben</h4>
                <ul>
                    <li><strong>ich habe</strong> — я имею</li>
                    <li><strong>du hast</strong> — ты имеешь</li>
                    <li><strong>er/sie/es hat</strong> — он/она/оно имеет</li>
                    <li><strong>wir haben</strong> — мы имеем</li>
                    <li><strong>ihr habt</strong> — вы имеете</li>
                    <li><strong>sie/Sie haben</strong> — они/Вы имеют</li>
                </ul>
                <div class="example">Ich <strong>habe</strong> den Schlüssel. — У меня есть ключ.</div>
                <div class="example">Er <strong>hat</strong> ein Notizbuch. — У него есть блокнот.</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ den Schlüssel.»', options: [ { text: 'habe', correct: true }, { text: 'hast', correct: false }, { text: 'hat', correct: false } ] },
            { q: '«Du ___ ein Auto.»', options: [ { text: 'habe', correct: false }, { text: 'hast', correct: true }, { text: 'hat', correct: false } ] },
            { q: '«Er ___ eine Idee.»', options: [ { text: 'habe', correct: false }, { text: 'hast', correct: false }, { text: 'hat', correct: true } ] }
        ]
    },
    3: {
        num: 3,
        title: 'ГЛАГОЛ SEIN',
        header: '🔍 <strong>Тема: глагол sein (быть)</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Спряжение sein</h4>
                <ul>
                    <li><strong>ich bin</strong> — я есть</li>
                    <li><strong>du bist</strong> — ты есть</li>
                    <li><strong>er/sie/es ist</strong> — он/она/оно есть</li>
                    <li><strong>wir sind</strong> — мы есть</li>
                    <li><strong>ihr seid</strong> — вы есть</li>
                    <li><strong>sie/Sie sind</strong> — они/Вы есть</li>
                </ul>
                <div class="example">Ich <strong>bin</strong> hier. — Я здесь.</div>
                <div class="example">Das Haus <strong>ist</strong> alt. — Дом старый.</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ hier.»', options: [ { text: 'bin', correct: true }, { text: 'bist', correct: false }, { text: 'ist', correct: false } ] },
            { q: '«Du ___ Mark.»', options: [ { text: 'bin', correct: false }, { text: 'bist', correct: true }, { text: 'ist', correct: false } ] },
            { q: '«Wir ___ bereit.»', options: [ { text: 'bin', correct: false }, { text: 'bist', correct: false }, { text: 'sind', correct: true } ] }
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
        npcs: {
            user:           { name: 'ВЫ',            emoji: '👤', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.1)',   bgLight: 'rgba(121, 192, 255, 0.05)' },
            system:         { name: '',              emoji: '⚠',  color: '#f0883e', bg: 'rgba(240, 136, 62, 0.1)',    bgLight: 'rgba(240, 136, 62, 0.05)' },
            mark:           { name: 'Mark',          emoji: '🧑‍💻', color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.15)',  bgLight: 'rgba(121, 192, 255, 0.05)' },
            lisa:           { name: 'Lisa',          emoji: '👩', color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.15)',  bgLight: 'rgba(255, 123, 114, 0.05)' },
            mia:            { name: 'Mia',           emoji: '👧', color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.15)',  bgLight: 'rgba(210, 168, 255, 0.05)' },
            verter: { name: 'VERTER [неизв.]', emoji: '🎭', color: '#f0883e', bg: 'rgba(240, 136, 62, 0.15)',  bgLight: 'rgba(240, 136, 62, 0.05)' }
        },
        dayTag: 'TAG 4',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 4: ПУТЬ',
        bootMessages: [
            'ПРОВЕРКА ЦЕЛОСТНОСТИ ПАМЯТИ...',
            'ЗАГРУЗКА КАРТЫ МЕСТНОСТИ...',
            'УСТАНОВКА УДАЛЁННОГО СОЕДИНЕНИЯ...'
        ],
        nextUrl: 'tags.html?tag=5',
        nextLabel: '▶ ПЕРЕХОД К TAG 5',
        pointsPerTest: 20,
        awardAlways: false,
        thresholdPercent: 0.7,
        maxFreezes: 1,
        finalTitle: '◢ ФРАГМЕНТ 4 ВОССТАНОВЛЕН ◣',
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
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #4: ПУТЬ' }
        ]
    }
});