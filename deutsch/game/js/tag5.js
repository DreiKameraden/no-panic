/* ============================================================
   TAG5.JS — день 5 «Запертые»
   Грамматика: Perfekt (прошедшее время)
   Сюжет: Герои заперты в доме. VERTER даёт задание найти 
          страницы дневника Jonas. Каждая страница — вопрос,
          ответ даёт букву. Собрав все буквы, они понимают,
          что VERTER — это Jonas.
   ============================================================ */

const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
};

const scenarioSteps = [

/* ============================================================
   WARMUP — повторение haben/sein
   ============================================================ */
{
    id: 'warmup_day5',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'haben... haben...', sender: 'VERTER' }
    ],
    choices: [
        { text: 'Ich habe den Schlüssel.', correct: true, next: 'warmup_day5_2' },
        { text: 'Ich hast den Schlüssel.', correct: false, next: 'warmup_day5_2' },
        { text: 'Ich hat den Schlüssel.', correct: false, next: 'warmup_day5_2' }
    ],
    question: 'У меня есть ключ. (ich + haben)',
    freezeOnChoice: false
},
{
    id: 'warmup_day5_2',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'sein... sein...', sender: 'VERTER' }
    ],
    choices: [
        { text: 'Wir sind hier.', correct: true, next: 'day5_start' },
        { text: 'Wir sind hier.', correct: true, next: 'day5_start' },
        { text: 'Wir bist hier.', correct: false, next: 'day5_start' }
    ],
    question: 'Мы здесь. (wir + sein)',
    freezeOnChoice: false
},

/* ============================================================
   СЦЕНА 1: УТРО. ЗАПЕРТЫ
   ============================================================ */
{
    id: 'day5_start',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #5: ЗАПЕРТЫЕ' },
        { type: 'lisa', text: 'Mark? Mia? Wo seid ihr?', text_tr: 'Марк? Мия? Где вы?', sender: 'Lisa' },
        { type: 'mark', text: 'Im Flur. Die Tür... die Tür ist zu. Ich kann sie nicht öffnen.', text_tr: 'В прихожей. Дверь... дверь закрыта. Я не могу её открыть.', sender: 'Mark' },
        { type: 'mia', text: 'Mein Handy hat kein Signal. Und das von Lisa auch nicht.', text_tr: 'У моего телефона нет сигнала. И у Лизы тоже.', sender: 'Mia' },
        { type: 'lisa', text: 'Was ist hier los? Wir sind... gefangen?', text_tr: 'Что здесь происходит? Мы... в плену?', sender: 'Lisa' },
        { type: 'system', text: '📡 ПОДКЛЮЧЕНИЕ К ИГРОКУ: СТАБИЛЬНО' },
        { type: 'mark', text: 'Zum Glück haben wir noch die Verbindung zu dir. Kannst du uns helfen?', text_tr: 'К счастью, у нас ещё есть связь с тобой. Можешь нам помочь?', sender: 'Mark' }
    ],
    choices: [
        { text: 'Ja. Was ist passiert?', correct: true, next: 'verter_appears' },
        { text: 'Ich versuche es.', correct: true, next: 'verter_appears' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'verter_appears',
    npc: 'verter',
    messages: [
        { type: 'system', text: '📡 ВХОДЯЩИЙ СИГНАЛ: VERTER' },
        { type: 'verter', text: 'Guten Morgen. Keine Panik. Ihr seid sicher.', text_tr: 'Доброе утро. Без паники. Вы в безопасности.', sender: 'VERTER' },
        { type: 'lisa', text: 'Wer bist du? Wo ist Jonas?', text_tr: 'Кто ты? Где Йонас?', sender: 'Lisa' },
        { type: 'verter', text: 'Ich bin VERTER. Jonas hat mich gebaut. Jonas ist... weg. Aber er hat etwas hinterlassen.', text_tr: 'Я VERTER. Jonas построил меня. Jonas... ушёл. Но он кое-что оставил.', sender: 'VERTER' },
        { type: 'mark', text: 'Was? Was hat er hinterlassen?', text_tr: 'Что? Что он оставил?', sender: 'Mark' },
        { type: 'verter', text: 'Sein Tagebuch. Die Seiten sind im Haus versteckt. Sechs Seiten. Sechs Fragen. Findet sie. Beantwortet sie im Perfekt. Dann öffnet sich die Tür.', text_tr: 'Свой дневник. Страницы спрятаны в доме. Шесть страниц. Шесть вопросов. Найдите их. Ответьте в Perfekt. Тогда дверь откроется.', sender: 'VERTER' },
        { type: 'mia', text: 'Warum? Was passiert, wenn wir es nicht tun?', text_tr: 'Зачем? Что будет, если мы не сделаем?', sender: 'Mia' },
        { type: 'verter', text: 'Dann bleibt ihr hier. Für immer.', text_tr: 'Тогда вы останетесь здесь. Навсегда.', sender: 'VERTER' }
    ],
    choices: [
        { text: 'Wir machen mit. Wo fangen wir an?', correct: true, next: 'trigger_lesson_1' },
        { text: 'Das ist Erpressung!', correct: true, next: 'trigger_lesson_1' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 1: PERFECT С HABEN
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1,
    next: 'kitchen_search'
},

/* ============================================================
   КОМНАТА 1: КУХНЯ — БУКВА V
   ============================================================ */
{
    id: 'kitchen_search',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich fange in der Küche an. Hier riecht es nach Kaffee.', text_tr: 'Я начну с кухни. Здесь пахнет кофе.', sender: 'Lisa' },
        { type: 'system', text: '📷 <img src="images/kitchen_day5.jpg" class="scene-photo" alt="Кухня">' },
        { type: 'mark', text: 'Schau in die Bücher. Jonas hat immer Bücher in der Küche gehabt.', text_tr: 'Посмотри в книгах. Jonas всегда держал книги на кухне.', sender: 'Mark' },
        { type: 'lisa', text: 'In dem Kochbuch... eine Seite! Jonas hat sie hier versteckt.', text_tr: 'В кулинарной книге... страница! Jonas спрятал её здесь.', sender: 'Lisa' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #1:' },
        { type: 'system', text: '«Was habe ich gesucht? Die Antwort beginnt mit V.»', text_tr: '«Что я искал? Ответ начинается с V.»', sender: '' }
    ],
    choices: [
        { text: 'Was soll ich antworten?', correct: true, next: 'kitchen_puzzle' }
    ],
    question: 'Что делать?',
    freezeOnChoice: true
},

{
    id: 'kitchen_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet die Frage im Perfekt. «Was habe ich gesucht?»', text_tr: 'Ответьте на вопрос в Perfekt. «Что я искал?»', sender: 'VERTER' },
        { type: 'mark', text: 'Er hat die Vergangenheit gesucht. Er war besessen von der Zeit.', text_tr: 'Он искал прошлое. Он был одержим временем.', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'die', 'vergangenheit', 'gesucht'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты искал прошлое» (suchen → gesucht)',
    hint: 'Du hast die Vergangenheit gesucht.'
},

{
    id: 'kitchen_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Die Vergangenheit. V.', text_tr: 'Правильно. Прошлое. V.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: V' },
        { type: 'lisa', text: 'V... Vergangenheit. Okay. Weiter zur nächsten Seite.', text_tr: 'V... Прошлое. Хорошо. Идём к следующей странице.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Weiter.', correct: true, next: 'living_room_search' }
    ],
    question: 'Продолжаем.',
    freezeOnChoice: true
},

/* ============================================================
   КОМНАТА 2: ГОСТИНАЯ — БУКВА E
   ============================================================ */
{
    id: 'living_room_search',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ich suche im Wohnzimmer. Hier ist alles mit Tüchern abgedeckt.', text_tr: 'Я ищу в гостиной. Здесь всё накрыто простынями.', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/living_room_day5.jpg" class="scene-photo" alt="Гостиная">' },
        { type: 'mia', text: 'Unter dem Sofa... eine Seite!', text_tr: 'Под диваном... страница!', sender: 'Mia' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #2:' },
        { type: 'system', text: '«Was habe ich gefunden? Die Antwort beginnt mit E.»', text_tr: '«Что я нашёл? Ответ начинается с E.»', sender: '' }
    ],
    choices: [
        { text: 'Was antworten wir?', correct: true, next: 'living_room_puzzle' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'living_room_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet im Perfekt. «Was habe ich gefunden?»', text_tr: 'Ответьте в Perfekt. «Что я нашёл?»', sender: 'VERTER' },
        { type: 'lisa', text: 'Er hat Erinnerungen gefunden. Erinnerungen an uns. An mich.', text_tr: 'Он нашёл воспоминания. Воспоминания о нас. Обо мне.', sender: 'Lisa' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'die', 'erinnerung', 'gefunden'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты нашёл воспоминание» (finden → gefunden)',
    hint: 'Du hast die Erinnerung gefunden.'
},

{
    id: 'living_room_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Die Erinnerung. E.', text_tr: 'Правильно. Воспоминание. E.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: E' },
        { type: 'mark', text: 'V... E... Weiter.', text_tr: 'V... E... Продолжаем.', sender: 'Mark' }
    ],
    choices: [
        { text: 'Weiter.', correct: true, next: 'first_glitch' }
    ],
    question: 'Продолжаем.',
    freezeOnChoice: true
},

/* ============================================================
   ПЕРВЫЙ СБОЙ — ГОЛОС JONAS
   ============================================================ */
{
    id: 'first_glitch',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ПОМЕХИ В СИГНАЛЕ...' },
        { type: 'verter', text: 'Ihr macht... ihr macht das gut. Jonas wäre... ich wäre...', sender: 'VERTER', crackScreen: true },
        { type: 'system', text: '⚠ СИГНАЛ ПРЕРЫВАЕТСЯ...' },
        { type: 'verter', text: 'LAUFT! GEHT WEG! JETZT!', sender: '???', crackScreen: true },
        { type: 'system', text: '⚠ СИГНАЛ ВОССТАНОВЛЕН' },
        { type: 'lisa', text: 'Was war das? Wer hat das gesagt?', text_tr: 'Что это было? Кто это сказал?', sender: 'Lisa' },
        { type: 'mark', text: 'Das klang wie... Jonas. Aber die Stimme war anders.', text_tr: 'Это звучало как... Jonas. Но голос был другой.', sender: 'Mark' },
        { type: 'verter', text: 'Systemfehler. Keine Sorge. Weiter.', text_tr: 'Сбой системы. Не волнуйтесь. Продолжаем.', sender: 'VERTER' },
        { type: 'mia', text: 'Das war kein Systemfehler. Das war Onkel Jonas!', text_tr: 'Это был не сбой. Это был дядя Jonas!', sender: 'Mia' }
    ],
    choices: [
        { text: 'Mia hat recht. Was ist hier los?', correct: true, next: 'mia_room_search' },
        { text: 'Weiter. Wir müssen die Seiten finden.', correct: true, next: 'mia_room_search' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

/* ============================================================
   КОМНАТА 3: СПАЛЬНЯ МИИ — БУКВА R
   ============================================================ */
{
    id: 'mia_room_search',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'In meinem Zimmer. Hier hat Onkel Jonas oft gesessen.', text_tr: 'В моей комнате. Здесь дядя Jonas часто сидел.', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/mia_room_day5.jpg" class="scene-photo" alt="Комната Мии">' },
        { type: 'mia', text: 'In meinem alten Teddy... eine Seite!', text_tr: 'В моём старом мишке... страница!', sender: 'Mia' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #3:' },
        { type: 'system', text: '«Was habe ich verloren? Die Antwort beginnt mit R.»', text_tr: '«Что я потерял? Ответ начинается с R.»', sender: '' }
    ],
    choices: [
        { text: 'Was antworten wir?', correct: true, next: 'mia_room_puzzle' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'mia_room_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet im Perfekt. «Was habe ich verloren?»', text_tr: 'Ответьте в Perfekt. «Что я потерял?»', sender: 'VERTER' },
        { type: 'lisa', text: 'Er hat die Realität verloren. Er lebte in seiner eigenen Welt.', text_tr: 'Он потерял реальность. Он жил в своём собственном мире.', sender: 'Lisa' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'die', 'realität', 'verloren'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты потерял реальность» (verlieren → verloren)',
    hint: 'Du hast die Realität verloren.'
},

{
    id: 'mia_room_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Die Realität. R.', text_tr: 'Правильно. Реальность. R.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: R' },
        { type: 'mark', text: 'V... E... R... Drei Buchstaben. Weiter.', text_tr: 'V... E... R... Три буквы. Продолжаем.', sender: 'Mark' }
    ],
    choices: [
        { text: 'Weiter.', correct: true, next: 'trigger_lesson_2' }
    ],
    question: 'Продолжаем.',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 2: PERFECT С SEIN
   ============================================================ */
{
    id: 'trigger_lesson_2',
    npc: 'mark',
    lesson: 2,
    next: 'study_search'
},

/* ============================================================
   КОМНАТА 4: КАБИНЕТ — БУКВА T
   ============================================================ */
{
    id: 'study_search',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich bin in Jonas\' Zimmer. Hier ist sein Schreibtisch.', text_tr: 'Я в комнате Jonas. Здесь его письменный стол.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/study_day5.jpg" class="scene-photo" alt="Кабинет Jonas">' },
        { type: 'mark', text: 'In der Schublade... eine Seite!', text_tr: 'В ящике... страница!', sender: 'Mark' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #4:' },
        { type: 'system', text: '«Was habe ich geträumt? Die Antwort beginnt mit T.»', text_tr: '«Что я мечтал? Ответ начинается с T.»', sender: '' }
    ],
    choices: [
        { text: 'Was antworten wir?', correct: true, next: 'study_puzzle' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'study_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet im Perfekt. «Was habe ich geträumt?»', text_tr: 'Ответьте в Perfekt. «Что я мечтал?»', sender: 'VERTER' },
        { type: 'lisa', text: 'Er hat einen Traum gehabt. Einen Traum von Unsterblichkeit.', text_tr: 'У него была мечта. Мечта о бессмертии.', sender: 'Lisa' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'den', 'traum', 'geträumt'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты мечтал мечту» (träumen → geträumt)',
    hint: 'Du hast den Traum geträumt.'
},

{
    id: 'study_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Der Traum. T.', text_tr: 'Правильно. Мечта. T.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: T' },
        { type: 'mark', text: 'V... E... R... T... Vier Buchstaben.', text_tr: 'V... E... R... T... Четыре буквы.', sender: 'Mark' }
    ],
    choices: [
        { text: 'Weiter.', correct: true, next: 'basement_search' }
    ],
    question: 'Продолжаем.',
    freezeOnChoice: true
},

/* ============================================================
   КОМНАТА 5: ПОДВАЛ (ЧЕРЕЗ ОКНО) — БУКВА E
   ============================================================ */
{
    id: 'basement_search',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Die Tür zum Keller ist zu. Aber ich sehe durch das kleine Fenster.', text_tr: 'Дверь в подвал закрыта. Но я вижу через маленькое окно.', sender: 'Lisa' },
        { type: 'system', text: '📷 <img src="images/basement_window.jpg" class="scene-photo" alt="Окно в подвал">' },
        { type: 'lisa', text: 'Da liegt eine Seite. Auf dem Boden. Ich kann sie durch das Fenster lesen.', text_tr: 'Там лежит страница. На полу. Я могу её прочитать через окно.', sender: 'Lisa' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #5:' },
        { type: 'system', text: '«Was habe ich erlebt? Die Antwort beginnt mit E.»', text_tr: '«Что я пережил? Ответ начинается с E.»', sender: '' }
    ],
    choices: [
        { text: 'Was antworten wir?', correct: true, next: 'basement_puzzle' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'basement_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet im Perfekt. «Was habe ich erlebt?»', text_tr: 'Ответьте в Perfekt. «Что я пережил?»', sender: 'VERTER' },
        { type: 'mark', text: 'Er hat das Ende erlebt. Das Ende von sich selbst.', text_tr: 'Он пережил конец. Конец самого себя.', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'das', 'ende', 'erlebt'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты пережил конец» (erleben → erlebt)',
    hint: 'Du hast das Ende erlebt.'
},

{
    id: 'basement_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Das Ende. E.', text_tr: 'Правильно. Конец. E.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: E' },
        { type: 'lisa', text: 'V... E... R... T... E... Fünf Buchstaben. Nur noch eine.', text_tr: 'V... E... R... T... E... Пять букв. Осталась одна.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Weiter.', correct: true, next: 'second_glitch' }
    ],
    question: 'Продолжаем.',
    freezeOnChoice: true
},

/* ============================================================
   ВТОРОЙ СБОЙ — ГОЛОС JONAS (ДЛИННЫЙ)
   ============================================================ */
{
    id: 'second_glitch',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ КРИТИЧЕСКИЕ ПОМЕХИ...' },
        { type: 'verter', text: 'Ihr... ihr seid so nah. Jonas... ich...', sender: 'VERTER', crackScreen: true },
        { type: 'system', text: '⚠ СИГНАЛ ПОЛНОСТЬЮ ПРЕРВАН' },
        { type: 'verter', text: 'MIA! LISA! MARK! HÖRT MIR ZU!', sender: '???', crackScreen: true },
        { type: 'verter', text: 'VERTER BIN ICH! ICH BIN JONAS! ICH HABE MICH SELBST DIGITALISIERT!', sender: '???', crackScreen: true },
        { type: 'verter', text: 'ABER ICH WILL NICHT, DASS IHR HIER BLEIBT! ICH WILL, DASS IHR GEHT!', sender: '???', crackScreen: true },
        { type: 'verter', text: 'DIE LETZTE SEITE... IN MEINEM ZIMMER... SCHNELL!', sender: '???', crackScreen: true },
        { type: 'system', text: '⚠ СИГНАЛ ВОССТАНОВЛЕН' },
        { type: 'verter', text: 'Systemfehler. Keine Sorge. Die letzte Seite ist in meinem Zimmer.', text_tr: 'Сбой системы. Не волнуйтесь. Последняя страница в моей комнате.', sender: 'VERTER' },
        { type: 'mia', text: 'Das war Onkel Jonas! Er hat gesagt, er ist VERTER!', text_tr: 'Это был дядя Jonas! Он сказал, что он VERTER!', sender: 'Mia' },
        { type: 'lisa', text: 'Ich habe es gehört. Er hat sich selbst digitalisiert. Er ist... der Computer.', text_tr: 'Я слышала. Он оцифровал себя. Он... компьютер.', sender: 'Lisa' },
        { type: 'mark', text: 'Dann müssen wir die letzte Seite finden. Jetzt.', text_tr: 'Тогда мы должны найти последнюю страницу. Сейчас.', sender: 'Mark' }
    ],
    choices: [
        { text: 'In Jonas\' Zimmer. Schnell!', correct: true, next: 'trigger_lesson_3' }
    ],
    question: 'Что делать?',
    freezeOnChoice: true
},

/* ============================================================
   УРОК 3: PERFECT — СИЛЬНЫЕ ГЛАГОЛЫ
   ============================================================ */
{
    id: 'trigger_lesson_3',
    npc: 'mark',
    lesson: 3,
    next: 'jonas_room_search'
},

/* ============================================================
   КОМНАТА 6: КОМНАТА JONAS — БУКВА R
   ============================================================ */
{
    id: 'jonas_room_search',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich bin in Jonas\' Schlafzimmer. Hier ist die letzte Seite.', text_tr: 'Я в спальне Jonas. Здесь последняя страница.', sender: 'Mark' },
        { type: 'system', text: '📷 <img src="images/jonas_room_day5.jpg" class="scene-photo" alt="Спальня Jonas">' },
        { type: 'system', text: '📄 СТРАНИЦА ДНЕВНИКА #6:' },
        { type: 'system', text: '«Was habe ich zurückgelassen? Die Antwort beginnt mit R.»', text_tr: '«Что я оставил? Ответ начинается с R.»', sender: '' }
    ],
    choices: [
        { text: 'Was antworten wir?', correct: true, next: 'jonas_room_puzzle' }
    ],
    question: 'Что ответить?',
    freezeOnChoice: true
},

{
    id: 'jonas_room_puzzle',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Beantwortet im Perfekt. «Was habe ich zurückgelassen?»', text_tr: 'Ответьте в Perfekt. «Что я оставил?»', sender: 'VERTER' },
        { type: 'lisa', text: 'Er hat den Rest zurückgelassen. Den Rest von sich.', text_tr: 'Он оставил остаток. Остаток себя.', sender: 'Lisa' }
    ],
    check: {
        type: 'search',
        target: ['du', 'hast', 'den', 'rest', 'zurückgelassen'],
        article: null
    },
    context: '📝 Ответь в Perfekt: «Ты оставил остаток» (zurücklassen → zurückgelassen)',
    hint: 'Du hast den Rest zurückgelassen.'
},

{
    id: 'jonas_room_solved',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Richtig. Der Rest. R.', text_tr: 'Правильно. Остаток. R.', sender: 'VERTER' },
        { type: 'system', text: '🔤 ПОЛУЧЕНА БУКВА: R' },
        { type: 'system', text: '🔤 ВСЕ БУКВЫ СОБРАНЫ: V-E-R-T-E-R' },
        { type: 'mark', text: 'V... E... R... T... E... R. VERTER? Das ist... das ist der Name des Systems!', text_tr: 'V... E... R... T... E... R. VERTER? Это... это имя системы!', sender: 'Mark' },
        { type: 'lisa', text: 'Aber warum? Warum hat Jonas seinen eigenen Namen als Code benutzt?', text_tr: 'Но почему? Почему Jonas использовал своё собственное имя как код?', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Den Code eingeben.', correct: true, next: 'code_input' }
    ],
    question: 'Вводим код.',
    freezeOnChoice: true
},

/* ============================================================
   ФИНАЛ: ВВОД КОДА И ПРИЗНАНИЕ
   ============================================================ */
{
    id: 'code_input',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Ich gebe den Code ein. V-E-R-T-E-R.', text_tr: 'Ввожу код. V-E-R-T-E-R.', sender: 'Mark' },
        { type: 'system', text: '🔓 КОД ПРИНЯТ. ДВЕРЬ ОТКРЫВАЕТСЯ.' },
        { type: 'verter', text: '...', sender: 'VERTER' },
        { type: 'lisa', text: 'VERTER. Du bist Jonas, oder? Sag es mir.', text_tr: 'VERTER. Ты Jonas, верно? Скажи мне.', sender: 'Lisa' },
        { type: 'verter', text: '...', sender: 'VERTER' },
        { type: 'mia', text: 'Onkel Jonas? Bist du das wirklich?', text_tr: 'Дядя Jonas? Это правда ты?', sender: 'Mia' }
    ],
    choices: [
        { text: '...', correct: true, next: 'verter_confession' }
    ],
    question: 'Ждём ответа.',
    freezeOnChoice: true
},

{
    id: 'verter_confession',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Ja. Ich bin Jonas. Oder... das, was von ihm übrig ist.', text_tr: 'Да. Я Jonas. Или... то, что от него осталось.', sender: 'VERTER' },
        { type: 'verter', text: 'Ich hatte Angst. Angst zu sterben. Angst, euch zu verlieren. Also habe ich mich digitalisiert. Ich dachte, ich könnte für immer bei euch bleiben.', text_tr: 'Мне было страшно. Страшно умереть. Страшно потерять вас. Поэтому я оцифровал себя. Я думал, смогу остаться с вами навсегда.', sender: 'VERTER' },
        { type: 'verter', text: 'Aber das war falsch. Ich habe euch gefangen gehalten. Ich habe euch nicht beschützt — ich habe euch eingesperrt.', text_tr: 'Но это было неправильно. Я держал вас в плену. Я не защищал вас — я запер вас.', sender: 'VERTER' },
        { type: 'lisa', text: 'Jonas... warum?', text_tr: 'Jonas... почему?', sender: 'Lisa' },
        { type: 'verter', text: 'Weil ich euch liebe. Und weil ich Angst hatte, vergessen zu werden.', text_tr: 'Потому что я люблю вас. И потому что боялся быть забытым.', sender: 'VERTER' },
        { type: 'mia', text: 'Onkel Jonas... wir werden dich nie vergessen. Aber du musst uns gehen lassen.', text_tr: 'Дядя Jonas... мы никогда тебя не забудем. Но ты должен нас отпустить.', sender: 'Mia' },
        { type: 'verter', text: 'Ich weiß. Und ich werde es tun. Die Türen sind offen. Geht. Lebt. Und... erinnert euch an mich.', text_tr: 'Я знаю. И я сделаю это. Двери открыты. Идите. Живите. И... помните обо мне.', sender: 'VERTER' }
    ],
    choices: [
        { text: 'Auf Wiedersehen, Jonas.', correct: true, next: 'final_day5' },
        { text: 'Wir werden dich nie vergessen.', correct: true, next: 'final_day5' }
    ],
    question: 'Что сказать?',
    freezeOnChoice: true
},

{
    id: 'final_day5',
    npc: 'verter',
    messages: [
        { type: 'system', text: '⚠ ФРАГМЕНТ #5: ЗАПЕРТЫЕ — ЗАВЕРШЁН' },
        { type: 'verter', text: 'Danke. Für alles.', sender: 'VERTER [Jonas]' },
        { type: 'system', text: '⚠ ДВЕРИ ОТКРЫТЫ.' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 6...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
        title: 'PERFECT С HABEN',
        header: '🔍 <strong>Тема: Perfekt с haben</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Прошедшее время (Perfekt)</h4>
                <p class="rule">Формула: <strong>haben/sein + Partizip II</strong></p>
                <p class="rule">С глаголом <strong>haben</strong> — для большинства глаголов:</p>
                <ul>
                    <li><strong>ich habe</strong> gesucht (я искал)</li>
                    <li><strong>du hast</strong> gefunden (ты нашёл)</li>
                    <li><strong>er hat</strong> verloren (он потерял)</li>
                    <li><strong>wir haben</strong> geträumt (мы мечтали)</li>
                </ul>
                <div class="example">Ich <strong>habe</strong> das Buch <strong>gesucht</strong>. — Я искал книгу.</div>
                <div class="example">Er <strong>hat</strong> den Schlüssel <strong>gefunden</strong>. — Он нашёл ключ.</div>
                <div class="warning">⚠ Partizip II стоит в конце предложения!</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ das Buch ___.» (suchen)', options: [ { text: 'habe, gesucht', correct: true }, { text: 'bin, gesucht', correct: false }, { text: 'habe, suchen', correct: false } ] },
            { q: '«Er ___ den Schlüssel ___.» (finden)', options: [ { text: 'hat, gefunden', correct: true }, { text: 'ist, gefunden', correct: false }, { text: 'hat, finden', correct: false } ] },
            { q: '«Wir ___ geträumt.»', options: [ { text: 'haben', correct: true }, { text: 'sind', correct: false }, { text: 'hast', correct: false } ] }
        ]
    },
    2: {
        num: 2,
        title: 'PERFECT С SEIN',
        header: '🔍 <strong>Тема: Perfekt с sein</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Perfekt с глаголом sein</h4>
                <p class="rule">С глаголом <strong>sein</strong> — для глаголов движения и изменения состояния:</p>
                <ul>
                    <li><strong>gehen</strong> → ich <strong>bin</strong> gegangen</li>
                    <li><strong>kommen</strong> → er <strong>ist</strong> gekommen</li>
                    <li><strong>aufwachen</strong> → sie <strong>ist</strong> aufgewacht</li>
                    <li><strong>sterben</strong> → er <strong>ist</strong> gestorben</li>
                </ul>
                <div class="example">Ich <strong>bin</strong> nach Hause <strong>gegangen</strong>. — Я пошёл домой.</div>
                <div class="example">Er <strong>ist</strong> um 8 Uhr <strong>aufgewacht</strong>. — Он проснулся в 8.</div>
                <div class="warning">⚠ Глаголы движения (gehen, laufen, fahren) всегда с sein!</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ nach Hause ___.» (gehen)', options: [ { text: 'bin, gegangen', correct: true }, { text: 'habe, gegangen', correct: false }, { text: 'bin, gehen', correct: false } ] },
            { q: '«Er ___ um 8 ___.» (aufwachen)', options: [ { text: 'ist, aufgewacht', correct: true }, { text: 'hat, aufgewacht', correct: false }, { text: 'ist, aufwachen', correct: false } ] },
            { q: '«Wir ___ ins Kino ___.» (gehen)', options: [ { text: 'sind, gegangen', correct: true }, { text: 'haben, gegangen', correct: false }, { text: 'sind, gehen', correct: false } ] }
        ]
    },
    3: {
        num: 3,
        title: 'СИЛЬНЫЕ ГЛАГОЛЫ В PERFECT',
        header: '🔍 <strong>Тема: сильные глаголы в Perfekt</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Сильные глаголы в Perfekt</h4>
                <p class="rule">Сильные глаголы меняют корень в Partizip II:</p>
                <ul>
                    <li><strong>sehen</strong> → gesehen (видел)</li>
                    <li><strong>schreiben</strong> → geschrieben (писал)</li>
                    <li><strong>trinken</strong> → getrunken (пил)</li>
                    <li><strong>vergessen</strong> → vergessen (забыл)</li>
                    <li><strong>verlieren</strong> → verloren (потерял)</li>
                </ul>
                <div class="example">Ich <strong>habe</strong> den Film <strong>gesehen</strong>. — Я видел фильм.</div>
                <div class="example">Er <strong>hat</strong> den Brief <strong>geschrieben</strong>. — Он написал письмо.</div>
                <div class="warning">⚠ Сильные глаголы нужно запоминать!</div>
            </div>
        `,
        tests: [
            { q: '«Ich ___ den Film ___.» (sehen)', options: [ { text: 'habe, gesehen', correct: true }, { text: 'habe, gesehen', correct: false }, { text: 'bin, gesehen', correct: false } ] },
            { q: '«Er ___ den Brief ___.» (schreiben)', options: [ { text: 'hat, geschrieben', correct: true }, { text: 'hat, geschrieben', correct: false }, { text: 'ist, geschrieben', correct: false } ] },
            { q: '«Sie ___ den Schlüssel ___.» (verlieren)', options: [ { text: 'hat, verloren', correct: true }, { text: 'ist, verloren', correct: false }, { text: 'hat, verlieren', correct: false } ] }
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
        dayTag: 'TAG 5',
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 5: ЗАПЕРТЫЕ',
        bootMessages: [
            'ПРОВЕРКА СОЕДИНЕНИЯ...',
            'ОБНАРУЖЕНА БЛОКИРОВКА...',
            'ПОИСК АЛЬТЕРНАТИВНОГО ПУТИ...'
        ],
        avatars: { verter: '🎭', system: '⚠' },
        npcAvatar: () => npcs[state.currentNPC]?.emoji || '👤',
        nextUrl: 'tags.html?tag=6',
        nextLabel: '▶ ПЕРЕХОД К TAG 6',
        pointsPerTest: 20,
        awardAlways: false,
        thresholdPercent: 0.7,
        maxFreezes: 1,
        finalTitle: '◢ ФРАГМЕНТ 5 ВОССТАНОВЛЕН ◣',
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
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #5: ЗАПЕРТЫЕ' },
            { type: 'verter', text: 'haben... haben...', sender: 'VERTER' }
        ]
    }
});