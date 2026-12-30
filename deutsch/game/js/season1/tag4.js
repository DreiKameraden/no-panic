/* ============================================================
   TAG4.JS — день 4 «Путь к дому»
   Грамматика: Imperativ + haben/sein + предлоги движения
   Сюжет: Путь через сад → боковая ветка с домиком (пасхалка) → 
          главный дом → поиск компьютера
   ============================================================ */

const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
};

const scenarioSteps = [

/* ============================================================
   WARMUP — повторение глаголов (TAG 3)
   ============================================================ */
{
    id: 'warmup_day4',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'fahren... fahren...', sender: 'VERTER [неизвестный]' }
    ],
    choices: [
        { text: 'Ich fahre zum See.', correct: true, next: 'warmup_day4_2' },
        { text: 'Ich fährst zum See.', correct: false, next: 'warmup_day4_2' },
        { text: 'Ich fährt zum See.', correct: false, next: 'warmup_day4_2' }
    ],
    question: 'Я еду к озеру. (ich + fahren)',
    freezeOnChoice: false
},
{
    id: 'warmup_day4_2',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'aufmachen... aufmachen...', sender: 'VERTER [неизвестный]' }
    ],
    choices: [
        { text: 'Ich mache das Tor auf.', correct: true, next: 'mark_video' },
        { text: 'Ich aufmache das Tor.', correct: false, next: 'mark_video' },
        { text: 'Ich machst das Tor auf.', correct: false, next: 'mark_video' }
    ],
    question: 'Я открываю ворота. (ich + aufmachen)',
    freezeOnChoice: false
},

/* ============================================================
   СЦЕНА 1: МАРК СКИДЫВАЕТ ВИДЕО И КАРТУ
   ============================================================ */
{
    id: 'mark_video',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ ВХОДЯЩЕЕ СООБЩЕНИЕ ОТ MARK' },
        { type: 'mark', text: 'Ich habe das Video geöffnet. Es ist Jonas. Er spricht direkt in die Kamera.', text_tr: 'Я открыл видео. Это Йонас. Он говорит прямо в камеру.', sender: 'Mark' },
        { type: 'lisa', text: 'Lass hören! Was sagt er?', text_tr: 'Давай слушать! Что он говорит?', sender: 'Lisa' },
        { type: 'mark', text: 'Er gibt genaue Anweisungen für den Weg durch den Garten. Es ist... kompliziert.', text_tr: 'Он даёт точные инструкции для пути через сад. Это... сложно.', sender: 'Mark' },
        { type: 'mia', text: 'Onkel Jonas und seine Geheimnisse...', text_tr: 'Дядя Йонас и его секреты...', sender: 'Mia' },
        { type: 'mark', text: 'Ich schicke euch die Karte. Schaut sie euch genau an.', text_tr: 'Я посылаю вам карту. Посмотрите её внимательно.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/garden_map_complex.jpeg" class="scene-photo" alt="Запутанная карта сада">' }
    ],
    choices: [
        { text: 'Ich habe die Karte gesehen. Fahren wir?', correct: true, next: 'car_ride' },
        { text: 'Das sieht sehr kompliziert aus...', correct: false, next: 'car_ride' }
    ],
    question: 'Готовы ехать?',
    freezeOnChoice: true
},

/* ============================================================
   СЦЕНА 2: ЛИЗА ЗАЕЗЖАЕТ
   ============================================================ */
{
    id: 'car_ride',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich komme euch abholen. Mark, Mia — seid ihr bereit?', text_tr: 'Я заеду за вами. Марк, Мия — вы готовы?', sender: 'Lisa' },
        { type: 'mia', text: 'Wann kommst du? Ich warte schon!', text_tr: 'Когда ты приедешь? Я уже жду!', sender: 'Mia' },
        { type: 'lisa', text: 'In zehn Minuten. Ich muss noch schnell tanken.', text_tr: 'Через десять минут. Мне нужно быстро заправиться.', sender: 'Lisa' },
        { type: 'mark', text: 'Gut. Ich packe das Equipment ein. Laptop, Kabel, die Karte.', text_tr: 'Хорошо. Я упаковываю оборудование. Ноутбук, кабели, карту.', sender: 'Mark' }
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
        { type: 'mia', text: 'Ich nehme die Schlüssel mit. Beide — für das Tor und für das Haus.', text_tr: 'Я возьму ключи. Оба — от ворот и от дома.', sender: 'Mia' },
        { type: 'mark', text: 'Gut gedacht, Mia. Die Verbindung richte ich im Auto ein.', text_tr: 'Хорошо придумано, Мия. Связь настрою в машине.', sender: 'Mark' },
        { type: 'lisa', text: 'Bis gleich. Macht euch fertig.', text_tr: 'До встречи. Собирайтесь.', sender: 'Lisa' },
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
   УРОК 1: ГЛАГОЛ HABEN
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1,
    next: 'car_ride_start'
},

/* ============================================================
   СЦЕНА 3: ПОДКЛЮЧЕНИЕ В МАШИНЕ
   ============================================================ */
{
    id: 'car_ride_start',
    npc: 'mark',
    messages: [
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ: MARK // 10:47' },
        { type: 'mark', text: 'Hallo? Hörst du mich? Die Verbindung ist noch schwach.', text_tr: 'Алло? Ты меня слышишь? Связь ещё слабая.', sender: 'Mark' },
        { type: 'system', text: '⚠ ПОДКЛЮЧЕНИЕ: MIA // 10:52' },
        { type: 'mia', text: 'Onkel Jonas\' Haus... ich war dort seit Jahren nicht.', text_tr: 'Дом дяди Йонаса... я не была там годами.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Ich höre euch. Alles klar?', correct: true, next: 'car_ride_mark' },
        { text: 'Die Verbindung ist gut.', correct: true, next: 'car_ride_mark' }
    ],
    question: 'Связь установлена. Что ответить?',
    freezeOnChoice: true
},

{
    id: 'car_ride_mark',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Weißt du... Jonas und ich haben zehn Jahre zusammen gearbeitet.', text_tr: 'Знаешь... мы с Йонасом работали вместе десять лет.', sender: 'Mark' },
        { type: 'mark', text: 'Er war anders als andere Programmierer. Er hat nicht Code geschrieben. Er hat... zugehört.', text_tr: 'Он был не как другие программисты. Он не писал код. Он... слушал.', sender: 'Mark' },
        { type: 'mia', text: 'Zugehört? Wem?', text_tr: 'Слушал? Кого?', sender: 'Mia' },
        { type: 'mark', text: 'Den Maschinen. Er sagte immer: «Jeder Computer hat eine Stimme. Man muss nur lernen, sie zu hören.»', text_tr: 'Машинам. Он всегда говорил: «У каждого компьютера есть голос. Нужно просто научиться его слышать».', sender: 'Mark' },
        { type: 'lisa', text: 'Ich dachte immer, das ist ein Witz.', text_tr: 'Я всегда думала, это шутка.', sender: 'Lisa' },
        { type: 'mia', text: 'Er hat mir das auch gesagt. Einmal. Ich dachte, er scherzt.', text_tr: 'Он и мне это говорил. Один раз. Я думала, он шутит.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Was meinte er damit?', correct: true, next: 'car_ride_mia' },
        { text: 'Das klingt verrückt.', correct: true, next: 'car_ride_mia' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'car_ride_mia',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ich erinnere mich... letztes Mal, als ich dort war, hat er mir etwas geschenkt.', text_tr: 'Я помню... в последний раз, когда я там была, он подарил мне кое-что.', sender: 'Mia' },
        { type: 'mark', text: 'Was denn?', text_tr: 'Что именно?', sender: 'Mark' },
        { type: 'mia', text: 'Einen Stein. Einen ganz normalen Stein vom See. Aber er sagte: «Dieser Stein erinnert sich an alles. Bewahr ihn gut auf.»', text_tr: 'Камень. Обычный камень с озера. Но он сказал: «Этот камень помнит всё. Храни его хорошо».', sender: 'Mia' },
        { type: 'mark', text: 'Mia... hast du diesen Stein noch?', text_tr: 'Мия... у тебя ещё есть этот камень?', sender: 'Lisa' },
        { type: 'mia', text: 'Ja. Ich habe ihn immer bei mir. In meiner Tasche.', text_tr: 'Да. Он всегда со мной. В моём кармане.', sender: 'Mia' },
        { type: 'mark', text: 'Vielleicht... vielleicht brauchen wir ihn heute.', text_tr: 'Может... может, он нам сегодня понадобится.', sender: 'Mark' }
    ],
    choices: [
        { text: 'Warum glaubst du das?', correct: true, next: 'car_ride_arrival' },
        { text: 'Das ist nur ein Stein, Mark.', correct: true, next: 'car_ride_arrival' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'car_ride_arrival',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Leute... wir sind gleich da. Ich sehe den Wald.', text_tr: 'Ребята... мы почти приехали. Я вижу лес.', sender: 'Lisa' },
        { type: 'mark', text: 'Die Straße wird schmaler. Vorsicht, Lisa.', text_tr: 'Дорога становится уже. Осторожно, Лиза.', sender: 'Mark' },
        { type: 'mia', text: 'Ich habe ein komisches Gefühl... wie Deja-vu.', text_tr: 'У меня странное чувство... как дежавю.', sender: 'Mia' },
        { type: 'lisa', text: 'Alles wird gut. Wir sind zusammen.', text_tr: 'Всё будет хорошо. Мы вместе.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Ich bin bei euch.', correct: true, next: 'trigger_lesson_2' },
        { text: 'Wir schaffen das.', correct: true, next: 'trigger_lesson_2' }
    ],
    question: 'Поддержи их.',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 2: IMPERATIV
   ============================================================ */
{
    id: 'trigger_lesson_2',
    npc: 'lisa',
    lesson: 2,
    next: 'at_the_gate'
},

/* ============================================================
   СЦЕНА 4: У ВОРОТ — СТАРТ МАРШРУТА
   ============================================================ */
{
    id: 'at_the_gate',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '📶 ПОДКЛЮЧЕНИЕ УСТАНОВЛЕНО // ЛЕСНОЕ ОЗЕРО' },
        { type: 'lisa', text: 'Wir sind da. Es ist still hier. Zu still.', text_tr: 'Мы здесь. Тут тихо. Слишком тихо.', sender: 'Lisa' },
        { type: 'mia', text: '(Звук ржавого механизма) Das Tor ist auf.', text_tr: '(Звук ржавого механизма) Ворота открыты.', sender: 'Mia' },
        { type: 'mark', text: 'Ich sehe die Allee. Sie ist lang und dunkel. Der Weg ist überwuchert.', text_tr: 'Я вижу аллею. Она длинная и тёмная. Путь зарос.', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'durch', 'die', 'allee'],
        article: null
    },
    context: '📝 Команда 1/5: «Идите через аллею!»',
    hint: 'Geht durch die Allee!'
},

/* ============================================================
   ТОЧКА 2: ФОНТАН
   ============================================================ */
{
    id: 'garden_fountain',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir sind am Ende der Allee. Hier ist ein alter Brunnen.', text_tr: 'Мы в конце аллеи. Здесь старый фонтан.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/garden_fountain.jpg" class="scene-photo" alt="Старый фонтан">' },
        { type: 'mia', text: 'Ich kenne diesen Brunnen! Onkel Jonas und ich haben hier immer Münzen hineingeworfen. Für das Glück.', text_tr: 'Я знаю этот фонтан! Мы с дядей Йонасом всегда бросали сюда монетки. На удачу.', sender: 'Mia' },
        { type: 'lisa', text: 'Jonas sagte im Video: «Geht nicht nach rechts!» Aber rechts ist ein Weg...', text_tr: 'Йонас сказал в видео: «Не идите направо!» Но справа есть тропинка...', sender: 'Lisa' },
        { type: 'mia', text: 'Links ist auch ein Weg. Aber wir müssen den Brunnen erst umgehen.', text_tr: 'Слева тоже есть тропинка. Но сначала нужно обойти фонтан.', sender: 'Mia' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'um', 'den', 'brunnen', 'herum'],
        article: null
    },
    context: '📝 Команда 2/5: «Обойдите фонтан!» (чтобы попасть на левую тропу)',
    hint: 'Geht um den Brunnen herum!'
},

/* ============================================================
   ТОЧКА 3: ТРОПА СУЖАЕТСЯ → РАЗВИЛКА
   ============================================================ */
{
    id: 'garden_path_narrows',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Der Weg wird schmaler. Die Bäume sind dicht.', text_tr: 'Тропа сужается. Деревья густые.', sender: 'Mia' },
        { type: 'mark', text: 'Da vorne ist eine Gabelung. Zwei Wege.', text_tr: 'Впереди развилка. Два пути.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/garden_fork.jpg" class="scene-photo" alt="Развилка с двумя деревьями">' }
    ],
    choices: [
        { text: 'Weitergehen zur Gabelung.', correct: true, next: 'garden_fork' }
    ],
    question: 'Идём к развилке.',
    freezeOnChoice: true
},

/* ============================================================
   ТОЧКА 4: РАЗВИЛКА — ЯБЛОНЯ ИЛИ КАШТАН?
   ============================================================ */
{
    id: 'garden_fork',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'An der Gabelung stehen zwei Bäume. Links ein Apfelbaum, rechts eine Kastanie.', text_tr: 'На развилке два дерева. Слева яблоня, справа каштан.', sender: 'Lisa' },
        { type: 'mia', text: 'Onkel Jonas liebte Kastanien! Er hat mir immer Kastanien geschenkt. Im Herbst haben wir zusammen gesammelt.', text_tr: 'Дядя Йонас любил каштаны! Он всегда дарил мне каштаны. Осенью мы вместе их собирали.', sender: 'Mia' },
        { type: 'mark', text: 'Aber im Video sagte er etwas über den linken Weg...', text_tr: 'Но в видео он говорил что-то про левый путь...', sender: 'Mark' },
        { type: 'lisa', text: 'Welchen Weg nehmen wir? Wir müssen uns entscheiden.', text_tr: 'Какой путь выбираем? Нужно решить.', sender: 'Lisa' }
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
        { type: 'mark', text: 'Der Weg führt direkt zum Haus. Gut, dann gehen wir.', text_tr: 'Путь ведёт прямо к дому. Хорошо, тогда идём.', sender: 'Mark' },
        { type: 'lisa', text: 'Endlich! Ich dachte schon, wir laufen im Kreis.', text_tr: 'Наконец-то! Я уже думала, мы ходим кругами.', sender: 'Lisa' },
        { type: 'mia', text: 'Das Haus ist ja riesig! Ich habe es immer kleiner in Erinnerung.', text_tr: 'Дом такой большой! Я помню его меньше.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Zum Haus gehen.', correct: true, next: 'inside_house' }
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
        { type: 'mia', text: 'Der Weg zur Kastanie... ich kenne diesen Weg nicht.', text_tr: 'Путь к каштану... я не знаю этот путь.', sender: 'Mia' },
        { type: 'mark', text: 'Da ist ein altes Häuschen. Es ist klein und versteckt zwischen den Bäumen.', text_tr: 'Там маленький домик. Он маленький и скрыт между деревьями.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/old_cottage.jpg" class="scene-photo" alt="Старый скрытый домик">' },
        { type: 'mia', text: 'Ich war noch nie hier. Onkel Jonas hat mir nie davon erzählt.', text_tr: 'Я здесь никогда не была. Дядя Йонас никогда мне об этом не рассказывал.', sender: 'Mia' },
        { type: 'lisa', text: 'Die Tür ist offen. Sollen wir reingehen?', text_tr: 'Дверь открыта. Зайдём?', sender: 'Lisa' }
    ],
    check: {
        type: 'search',
        target: ['geht', 'in', 'das', 'häuschen'],
        article: null
    },
    context: '📝 Команда 4/5: «Зайдите в домик!»',
    hint: 'Geht in das Häuschen!'
},

/* ============================================================
   ВНУТРИ ДОМИКА: ПАСХАЛКА С ФИЛЬМАМИ
   ============================================================ */
{
    id: 'cottage_inside',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Es ist staubig hier. Aber jemand war vor kurzem hier. Ich sehe frische Fußspuren.', text_tr: 'Здесь пыльно. Но кто-то был здесь недавно. Я вижу свежие следы.', sender: 'Mark' },
        { type: 'mia', text: 'Schaut mal! Ein Regal mit alten Filmen. DVDs und VHS-Kassetten.', text_tr: 'Смотрите! Полка со старыми фильмами. DVD и видеокассеты.', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/cottage_shelf.jpg" class="scene-photo" alt="Полка с фильмами">' },
        { type: 'lisa', text: '«The Terminator»... «Blade Runner»... «Transcendence»... «Ex Machina»... «2001: Odyssee im Weltraum».', text_tr: '«Терминатор»... «Бегущий по лезвию»... «Превосходство»... «Из машины»... «2001: Космическая одиссея».', sender: 'Lisa' },
        { type: 'mark', text: 'Das sind alles Filme über künstliche Intelligenz. Und... über das Hochladen des Bewusstseins.', text_tr: 'Это всё фильмы об искусственном интеллекте. И... о загрузке сознания.', sender: 'Mark' },
        { type: 'mia', text: 'Onkel Jonas liebte diese Filme. Er hat sie immer wieder geschaut.', text_tr: 'Дядя Йонас любил эти фильмы. Он смотрел их снова и снова.', sender: 'Mia' },
        { type: 'lisa', text: '«Transcendence»... das ist der Film, in dem ein Wissenschaftler sein Bewusstsein in einen Computer hochlädt, oder?', text_tr: '«Превосходство»... это фильм, где учёный загружает своё сознание в компьютер, верно?', sender: 'Lisa' },
        { type: 'mark', text: 'Ja. Und «The Terminator» — über eine Maschine, die denkt wie ein Mensch. Jonas... was hast du vor gehabt?', text_tr: 'Да. А «Терминатор» — о машине, которая думает как человек. Йонас... что ты задумал?', sender: 'Mark' }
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
        { type: 'mia', text: 'Unter dem Bett ist eine alte Schachtel. Und hier... ein Notizbuch.', text_tr: 'Под кроватью старая коробка. И здесь... блокнот.', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/old_box.jpg" class="scene-photo" alt="Старая коробка">' },
        { type: 'lisa', text: 'Das sind Fotos von Jonas.', text_tr: 'Это фото Йонаса.', sender: 'Lisa' },
        { type: 'mia', text: 'Und hier ist eine Notiz. Von Onkel Jonas.', text_tr: 'А здесь записка. От дяди Йонаса.', sender: 'Mia' },
        { type: 'mia', text: '«Die Zukunft ist schon geschrieben. Sie läuft nur in einer Schleife. Der Computer im Keller wartet.»', text_tr: '«Будущее уже написано. Оно просто идёт по петле. Компьютер в подвале ждёт».', sender: '' },
        { type: 'verter', text: 'Осторожно!', sender: 'VERTER [неизвестный]', crackScreen: true },
        { type: 'verter', text: 'Система нестабильна.', sender: 'VERTER [неизвестный]', crackScreen: true },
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
        { type: 'lisa', text: 'Habt ihr das Knacken gehört? Die Verbindung ist hier wohl schlecht.', text_tr: 'Вы слышали треск? Связь здесь, наверное, плохая.', sender: 'Lisa' },
        { type: 'mark', text: 'Ja, wir sind mitten im Wald. Kein Wunder. Aber die Notiz ist klar: der Computer im Keller.', text_tr: 'Да, мы в лесу. Неудивительно. Но записка ясна: компьютер в подвале.', sender: 'Mark' },
        { type: 'mia', text: 'Onkel Jonas hat immer vom Keller gesprochen. Dort müssen wir hin.', text_tr: 'Дядя Йонас всегда говорил о подвале. Туда нам и нужно.', sender: 'Mia' },
        { type: 'lisa', text: 'Dann gehen wir zum Hauptgebäude. Der Keller ist dort.', text_tr: 'Тогда идём к главному зданию. Подвал там.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Zum Hauptgebäude gehen.', correct: true, next: 'main_house' }
    ],
    question: 'Идём к главному зданию.',
    freezeOnChoice: true
},

/* ============================================================
   ГЛАВНОЕ ЗДАНИЕ
   ============================================================ */
{
    id: 'main_house',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir sind am Hauptgebäude. Die Tür ist offen.', text_tr: 'Мы у главного здания. Дверь открыта.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/main_house.jpg" class="scene-photo" alt="Главное здание">' },
        { type: 'lisa', text: 'Nach dem, was wir gefunden haben... ich habe Angst.', text_tr: 'После того, что мы нашли... мне страшно.', sender: 'Lisa' },
        { type: 'mia', text: 'Aber Onkel Jonas wartet. Im Keller.', text_tr: 'Но дядя Йонас ждёт. В подвале.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Reingehen. Wir müssen die Wahrheit finden.', correct: true, next: 'trigger_lesson_3' },
        { text: 'Vielleicht sollten wir warten.', correct: false, next: 'trigger_lesson_3' }
    ],
    question: 'Входим?',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 3: ГЛАГОЛ SEIN
   ============================================================ */
{
    id: 'trigger_lesson_3',
    npc: 'mark',
    lesson: 3,
    next: 'inside_house'
},

/* ============================================================
   ВНУТРИ ДОМА
   ============================================================ */
{
    id: 'inside_house',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir stehen im Flur. Es riecht seltsam. Nach Ozon und altem Staub.', text_tr: 'Мы в прихожей. Пахнет странно. Озоном и старой пылью.', sender: 'Mark' },
        { type: 'lisa', text: 'Links die Küche, rechts das Wohnzimmer, geradeaus eine Treppe in den Keller.', text_tr: 'Слева кухня, справа гостиная, прямо лестница в подвал.', sender: 'Lisa' },
        { type: 'mia', text: 'Die Tür zum Keller ist offen. Ich sehe ein blaues Licht unten.', text_tr: 'Дверь в подвал открыта. Я вижу синий свет внизу.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Geht in den Keller!', correct: true, next: 'basement' },
        { text: 'Erst das Wohnzimmer durchsuchen.', correct: true, next: 'living_room_detour' },
        { text: 'Erst die Küche durchsuchen.', correct: true, next: 'kitchen_detour' }
    ],
    question: 'Куда направить их?',
    freezeOnChoice: true
},

/* --- ВЕТКА: СРАЗУ В ПОДВАЛ --- */
{
    id: 'basement',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Wir gehen die Treppe hinunter. Die Luft ist kalt und schwer.', text_tr: 'Спускаемся по лестнице. Воздух холодный и тяжёлый.', sender: 'Mark' },
        { type: 'mia', text: 'Das blaue Licht... es kommt von einem Computer-Server.', text_tr: 'Синий свет... он идёт от компьютерного сервера.', sender: 'Mia' },
        { type: 'mark', text: 'Ein großer Server. Und er läuft. Das Summen ist laut.', text_tr: 'Большой сервер. И он работает. Гудение громкое.', sender: 'Mark' },
        { type: 'lisa', text: 'Das ist unmöglich. Es gibt hier keinen Stromanschluss.', text_tr: 'Это невозможно. Здесь нет розетки.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Geht näher an den Server.', correct: true, next: 'basement_climax' }
    ],
    question: 'Подходим к серверу.',
    freezeOnChoice: true
},

/* --- ВЕТКА: ГОСТИНАЯ (короткая) --- */
{
    id: 'living_room_detour',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Im Wohnzimmer ist alles mit weißen Tüchern abgedeckt.', text_tr: 'В гостиной всё накрыто белыми простынями.', sender: 'Lisa' },
        { type: 'mark', text: 'Auf dem Schreibtisch liegt ein Notizbuch. Aber die Seiten sind herausgerissen.', text_tr: 'На столе блокнот. Но страницы вырваны.', sender: 'Mark' },
        { type: 'lisa', text: 'Jemand war hier nach ihm. Das macht mir Angst.', text_tr: 'Кто-то был здесь после него. Мне страшно.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Bleibt ruhig. Geht in den Keller.', correct: true, next: 'basement' }
    ],
    question: 'Успокой и направь в подвал.',
    freezeOnChoice: true
},

/* --- ВЕТКА: КУХНЯ (короткая) --- */
{
    id: 'kitchen_detour',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Die Küche ist eiskalt.', text_tr: 'Кухня ледяная.', sender: 'Lisa' },
        { type: 'mark', text: 'Auf dem Tisch steht eine Tasse Kaffee. Sie ist noch warm!', text_tr: 'На столе чашка кофе. Она ещё тёплая!', sender: 'Mark' },
        { type: 'lisa', text: 'Warm? Jonas ist vor drei Monaten verschwunden! Wer war hier?', text_tr: 'Тёплая? Йонас исчез три месяца назад! Кто здесь был?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Keine Panik. Geht in den Keller.', correct: true, next: 'basement' }
    ],
    question: 'Сдержи панику и направь в подвал.',
    freezeOnChoice: true
},

/* ============================================================
   ФИНАЛ: СЕРВЕР В ПОДВАЛЕ
   ============================================================ */
{
    id: 'basement_climax',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich gehe näher an den Bildschirm. Da steht etwas.', text_tr: 'Подхожу ближе к экрану. Там что-то написано.', sender: 'Mark' },
        { type: 'system', text: '📶 КРИТИЧЕСКИЕ ПОМЕХИ НА ЛИНИИ...' },
        { type: 'mark', text: 'Es steht... «Willkommen zurück, Jonas». Aber ich bin doch Mark!', text_tr: 'Там написано... «Добро пожаловать обратно, Йонас». Но я же Марк!', sender: 'Mark' },
        { type: 'verter', text: '...', sender: 'VERTER [неизвестный]', crackScreen: true },
        { type: 'lisa', text: 'Mark? Mark, die Verbindung bricht ab! Wir kommen da raus!', text_tr: 'Марк? Марк, связь прерывается! Мы выбираемся оттуда!', sender: 'Lisa' },
        { type: 'system', text: '⚠ СОЕДИНЕНИЕ ПРЕРВАНО' }
    ],
    choices: [
        { text: '...', correct: true, next: 'final_day4_success' }
    ],
    freezeOnChoice: true
},

/* ============================================================
   ФИНАЛ (если нашли тайный маршрут)
   ============================================================ */
{
    id: 'final_day4_success',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #4: ПУТЬ — ЗАВЕРШЁН' },
        { type: 'verter', text: 'Информация разблокирована', sender: 'VERTER [неизвестный]' },
        { type: 'system', text: '⚠ ОБНАРУЖЕНА АНОМАЛИЯ В ПОДВАЛЕ.' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 5...' }
    ]
},

/* ============================================================
   ФИНАЛ (если не нашли тайный маршрут)
   ============================================================ */
{
    id: 'final_day4_fail',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #4: ПУТЬ — ЗАВЕРШЁН' },
        { type: 'verter', text: 'Наблюдение идет', sender: 'VERTER [неизвестный]' },
        { type: 'system', text: '⚠ ТАЙНА ОСТАЛАСЬ СКРЫТОЙ.' },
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
        npcs: npcs,
        allSteps: scenarioSteps,
        npcColors: {
            lisa:   { color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.15)', bgLight: 'rgba(255, 123, 114, 0.05)' },
            mark:   { color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.15)',   bgLight: 'rgba(121, 192, 255, 0.05)' },
            mia:    { color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.15)',   bgLight: 'rgba(210, 168, 255, 0.05)' },
            verter: { color: '#f0883e', bg: 'rgba(240, 136, 62, 0.15)',   bgLight: 'rgba(240, 136, 62, 0.05)' }
        },
        dayTag: 'TAG 4',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 4: ПУТЬ',
        bootMessages: [
            'ПРОВЕРКА ЦЕЛОСТНОСТИ ПАМЯТИ...',
            'ЗАГРУЗКА КАРТЫ МЕСТНОСТИ...',
            'УСТАНОВКА УДАЛЁННОГО СОЕДИНЕНИЯ...'
        ],
        avatars: { verter: '🎭', system: '⚠' },
        npcAvatar: () => npcs[state.currentNPC]?.emoji || '👤',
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
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #4: ПУТЬ' },
            { type: 'verter', text: 'fahren... fahren...', sender: 'VERTER [неизвестный]' }
        ]
    }
});