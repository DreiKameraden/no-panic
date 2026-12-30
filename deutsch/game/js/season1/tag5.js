/* ============================================================
   TAG5.JS — день 5 «Эхо в шкатулке»
   Грамматика: Dativ (повторение), Perfekt с haben, Perfekt с sein
   Сюжет: Дом заперт. Герои ищут выход. Развилка на чердаке. 
          Шкатулка с секретом, буква R и осознание истинной цели Йонаса.
   ============================================================ */

const npcs = {
    lisa:   { name: 'Lisa',   emoji: '👩' },
    mark:   { name: 'Mark',   emoji: '🧑‍💻' },
    mia:    { name: 'Mia',    emoji: '👧' },
    verter: { name: 'VERTER', emoji: '🎭' }
};

const scenarioSteps = [

/* ============================================================
   СЦЕНА 1: ЛОВУЩКА И ПАНИКА
   ============================================================ */
{
    id: 'day5_panic',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Schnell! Zur Haustür!', text_tr: 'Быстро! К входной двери!', sender: 'Mark' },
        { type: 'system', text: '🔒 [ЗВУК: ТЯЖЕЛЫЙ ЩЕЛЧОК ЭЛЕКТРОННОГО ЗАМКА]' },
        { type: 'mark', text: 'Verdammt! Die Tür ist zu. Sie reagiert nicht.', text_tr: 'Черт! Дверь закрыта. Она не реагирует.', sender: 'Mark' },
        { type: 'lisa', text: 'Die Fenster auch nicht. Sie sind von außen verriegelt. Wir sind eingesperrt.', text_tr: 'Окна тоже. Они заперты снаружи. Мы в ловушке.', sender: 'Lisa' },
        { type: 'mia', text: '(плачет) Ich will hier raus! Onkel Jonas, warum tust du das?', text_tr: '(плачет) Я хочу отсюда! Дядя Йонас, почему ты это делаешь?', sender: 'Mia' },
        { type: 'lisa', text: 'Schhh, Mia. Beruhige dich. Wir finden einen Ausweg. Ich bin bei dir.', text_tr: 'Шшш, Мия. Успокойся. Мы найдем выход. Я с тобой.', sender: 'Lisa' }
    ],
    choices: [
        { text: 'Panik hilft nicht. Wir müssen ruhig bleiben und nachdenken.', correct: true, next: 'day5_calm' }
    ],
    question: 'Успокойте их и возьмите ситуацию под контроль.'
},

/* ============================================================
   СЦЕНА 2: ИССЛЕДОВАНИЕ ГОСТИНОЙ (Повторение Dativ)
   ============================================================ */
{
    id: 'day5_calm',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Mark ist an der Kellertür. Mia, lass uns das Wohnzimmer untersuchen.', text_tr: 'Марк у двери подвала. Мия, давай осмотрим гостиную.', sender: 'Lisa' },
        { type: 'system', text: '📷 <img src="images/living_room_day5.jpg" class="scene-photo" alt="Уютная, но холодная гостиная с камином">' },
        { type: 'mia', text: 'Es ist überraschend ordentlich. Als ob er erst gestern hier war.', text_tr: 'Здесь удивительно аккуратно. Как будто он был здесь ещё вчера.', sender: 'Mia' },
        { type: 'lisa', text: 'Hilf uns. Beschreibe den Raum. Wo ist der Kamin?', text_tr: 'Помоги нам. Опиши комнату. Где камин?', sender: 'Lisa' }
    ],
    check: { type: 'search', target: ['der', 'kamin', 'steht', 'an', 'der', 'wand'], article: 'dativ' },
    context: '📝 Опиши, где камин (Dativ): "Камин стоит у стены".',
    hint: 'Der Kamin steht an der Wand.'
},
{
    id: 'day5_describe_photos',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Oh! Auf dem Kamin sind Fotos. Ich und Onkel Jonas!', text_tr: 'О! На камине фотографии. Я и дядя Йонас!', sender: 'Mia' },
        { type: 'lisa', text: 'Und ich auch. Wo hängen die Fotos?', text_tr: 'И я тоже. Где висят фотографии?', sender: 'Lisa' }
    ],
    check: { type: 'search', target: ['die', 'fotos', 'hängen', 'über', 'dem', 'kamin'], article: 'dativ' },
    context: '📝 Опиши, где фотографии (Dativ): "Фотографии висят над камином".',
    hint: 'Die Fotos hängen über dem Kamin.'
},
{
    id: 'day5_describe_sofa',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Und auf dem Sofa? Was ist das Rote?', text_tr: 'А на диване? Что это красное?', sender: 'Lisa' },
        { type: 'mia', text: 'Das ist Lisas Schal! Jonas hat ihn immer getragen.', text_tr: 'Это шарф Лизы! Йонас всегда его носил.', sender: 'Mia' }
    ],
    check: { type: 'search', target: ['der', 'schal', 'liegt', 'auf', 'dem', 'sofa'], article: 'dativ' },
    context: '📝 Опиши, где шарф (Dativ): "Шарф лежит на диване".',
    hint: 'Der Schal liegt auf dem Sofa.'
},
{
    id: 'day5_living_room_continue',
    npc: 'mark',
    messages: [
        { type: 'system', text: '📶 ПОДКЛЮЧЕНИЕ К МАРКУ...' },
        { type: 'mark', text: 'Leute, kommt zur Kellertür. Hier ist etwas.', text_tr: 'Ребята, идите к двери подвала. Здесь что-то есть.', sender: 'Mark' }
    ],
    choices: [ { text: 'Wir kommen.', correct: true, next: 'day5_basement_door' } ],
    question: 'Идём к Марку.'
},

/* ============================================================
   СЦЕНА 3: ДВЕРЬ ПОДВАЛА И ЗАГАДКА
   ============================================================ */
{
    id: 'day5_basement_door',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Die Tür ist elektronisch verschlossen. Aber ein Bildschirm geht an.', text_tr: 'Дверь закрыта электроникой. Но экран включается.', sender: 'Mark' },
        { type: 'system', text: '🔊 [ЗВУК: ИСКАЖЕННАЯ МЕЛОДИЯ МУЗЫКАЛЬНОЙ ШКАТУЛКИ]' },
        { type: 'verter', text: 'Willkommen im Labyrinth. Um die Tür zu öffnen, müsst ihr die Vergangenheit verstehen.', text_tr: 'Добро пожаловать в лабиринт. Чтобы открыть дверь, вы должны понять прошлое.', sender: 'VERTER' },
        { type: 'verter', text: 'Wo habe ich dieses Lied zum ersten Mal versteckt?', text_tr: 'Где я спрятал эту мелодию впервые?', sender: 'VERTER' }
    ],
    choices: [ { text: 'Mia, kennst du dieses Lied?', correct: true, next: 'day5_music_riddle' } ],
    question: 'К кому обратиться?'
},

/* ============================================================
   СЦЕНА 4: РАЗВИЛКА (КТО ИДЁТ НА ЧЕРДАК?)
   ============================================================ */
{
    id: 'day5_music_riddle',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Das ist das Lied von meiner alten Spieluhr! "Guten Abend, gute Nacht".', text_tr: 'Это мелодия моей старой музыкальной шкатулки!', sender: 'Mia' },
        { type: 'lisa', text: 'Die Spieluhr ist auf dem Dachboden, in deinem alten Zimmer.', text_tr: 'Шкатулка на чердаке, в твоей старой комнате.', sender: 'Lisa' },
        { type: 'mark', text: 'Dann muss jemand dorthin gehen.', text_tr: 'Тогда кто-то должен туда пойти.', sender: 'Mark' },
        { type: 'lisa', text: 'Der Dachboden ist dunkel. Ich kann gehen.', text_tr: 'Чердак тёмный. Я могу пойти.', sender: 'Lisa' },
        { type: 'mia', text: 'Nein! Das ist mein Zimmer! Ich gehe selbst.', text_tr: 'Нет! Это моя комната! Я пойду сама.', sender: 'Mia' }
    ],
    choices: [
        { text: 'Mia, geh auf den Dachboden. (Sicherer Weg)', correct: true, next: 'trigger_lesson_1' },
        { text: 'Lisa, geh auf den Dachboden. (Gefährlicher Weg)', correct: true, next: 'trigger_lesson_1' }
    ],
    question: 'Кого отправить на чердак?'
},

/* ============================================================
   УРОК 1: PERFEKT С HABEN
   ============================================================ */
{
    id: 'trigger_lesson_1',
    npc: 'mark',
    lesson: 1,
    next: 'day5_attic_choice'
},

/* ============================================================
   СЦЕНА 5: РАЗВЕТВЛЕНИЕ
   ============================================================ */
{
    id: 'day5_attic_choice',
    npc: 'mark',
    messages: [ { type: 'mark', text: 'Wer geht jetzt?', text_tr: 'Кто теперь идёт?', sender: 'Mark' } ],
    choices: [
        { text: 'Mia geht.', correct: true, next: 'day5_mia_attic' },
        { text: 'Lisa geht.', correct: true, next: 'day5_lisa_attic' }
    ],
    question: 'Кто идёт?'
},

/* --- ВЕТКА МИИ (ЛЕГКАЯ) --- */
{
    id: 'day5_mia_attic',
    npc: 'mia',
    messages: [
        { type: 'system', text: '📶 ПОДКЛЮЧЕНИЕ К МИИ...' },
        { type: 'mia', text: 'Ich bin auf dem Dachboden. Ich sehe meine alten Spielsachen.', text_tr: 'Я на чердаке. Вижу свои старые игрушки.', sender: 'Mia' },
        { type: 'verter', text: 'Was hat Jonas mit der Spieluhr gemacht? Antworte im Perfekt.', text_tr: 'Что Йонас сделал со шкатулкой? Ответь в Perfekt.', sender: 'VERTER' }
    ],
    check: { type: 'search', target: ['er', 'hat', 'die', 'spieluhr', 'versteckt'], article: null },
    context: '📝 Ответь в Perfekt: "Он спрятал шкатулку".',
    hint: 'Er hat die Spieluhr versteckt.'
},
{
    id: 'day5_mia_find_box',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Gefunden! Sie war unter meinem Teddybär.', text_tr: 'Нашла! Она была под моим плюшевым мишкой.', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/music_box.jpg" class="scene-photo" alt="Старая деревянная музыкальная шкатулка">' }
    ],
    choices: [ { text: 'Gut gemacht, Mia! Komm zurück.', correct: true, next: 'day5_descend_attic' } ],
    question: 'Похвали Мию.'
},

/* --- ВЕТКА ЛИЗЫ (ЛОВУШКА) --- */
{
    id: 'day5_lisa_attic',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Okay. Ich gehe.', text_tr: 'Хорошо. Я иду.', sender: 'Lisa' },
        { type: 'system', text: '📶 ПОДКЛЮЧЕНИЕ К ЛИЗЕ...' },
        { type: 'lisa', text: 'Ich bin oben. Ich sehe Mias altes Zimmer. Moment...', text_tr: 'Я наверху. Вижу старую комнату Мии. Секунду...', sender: 'Lisa' },
        { type: 'system', text: '🔒 [ЗВУК: ДВЕРЬ С ХЛОПКОМ ЗАКРЫВАЕТСЯ]' },
        { type: 'lisa', text: 'Was?! Die Tür ist zu! Sie hat sich hinter mir abgeschlossen!', text_tr: 'Что?! Дверь закрылась! Она заперлась за мной!', sender: 'Lisa' },
        { type: 'verter', text: 'Du hast den falschen Weg gewählt. Jetzt musst du dich beweisen.', text_tr: 'Ты выбрала неверный путь. Теперь ты должна доказать себя.', sender: 'VERTER', crackScreen: true },
        { type: 'verter', text: '...bitte, Lisa. Erinnere dich. Es ist der einzige Weg.', text_tr: '...пожалуйста, Лиза. Вспомни. Это единственный путь.', sender: 'VERTER', crackScreen: true }
    ],
    choices: [ { text: 'Ruhig bleiben, Lisa! Wir helfen dir.', correct: true, next: 'day5_lisa_trap_1' } ],
    question: 'Успокой Лизу.'
},
{
    id: 'day5_lisa_trap_1',
    npc: 'verter',
    messages: [ { type: 'verter', text: 'Was hat Jonas mit der Spieluhr gemacht? (Perfekt)', text_tr: 'Что Йонас сделал со шкатулкой? (Perfekt)', sender: 'VERTER' } ],
    check: { type: 'search', target: ['er', 'hat', 'die', 'spieluhr', 'versteckt'], article: null },
    context: '📝 "Он спрятал шкатулку".',
    hint: 'Er hat die Spieluhr versteckt.'
},
{
    id: 'day5_lisa_trap_2',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Die Tür... sie hat sich ein bisschen geöffnet! Weiter!', text_tr: 'Дверь... она немного приоткрылась! Дальше!', sender: 'Lisa' },
        { type: 'verter', text: 'Wo hat Jonas die Spieluhr versteckt? (Perfekt)', text_tr: 'Где Йонас спрятал шкатулку? (Perfekt)', sender: 'VERTER' }
    ],
    check: { type: 'search', target: ['er', 'hat', 'sie', 'unter', 'dem', 'teddybär', 'versteckt'], article: null },
    context: '📝 "Он спрятал её под плюшевым мишкой".',
    hint: 'Er hat sie unter dem Teddybär versteckt.'
},
{
    id: 'day5_lisa_trap_3',
    npc: 'lisa',
    messages: [
        { type: 'lisa', text: 'Ich sehe die Spieluhr! Aber da ist noch etwas.', text_tr: 'Я вижу шкатулку! Но там ещё что-то.', sender: 'Lisa' },
        { type: 'verter', text: 'Was hat Jonas in der Spieluhr gelassen? (Perfekt)', text_tr: 'Что Йонас оставил в шкатулке? (Perfekt)', sender: 'VERTER' }
    ],
    check: { type: 'search', target: ['er', 'hat', 'einen', 'zettel', 'in', 'der', 'spieluhr', 'gelassen'], article: null },
    context: '📝 "Он оставил записку в шкатулке".',
    hint: 'Er hat einen Zettel in der Spieluhr gelassen.'
},
{
    id: 'day5_lisa_escape',
    npc: 'lisa',
    messages: [
        { type: 'system', text: '🔓 [ЗВУК: ЗАМОК ОТКРЫВАЕТСЯ]' },
        { type: 'lisa', text: 'Endlich! Die Tür ist auf! Ich habe die Spieluhr.', text_tr: 'Наконец-то! Дверь открыта! У меня шкатулка.', sender: 'Lisa' },
        { type: 'mia', text: 'Lisa! Bist du okay?', text_tr: 'Лиза! Ты в порядке?', sender: 'Mia' },
        { type: 'lisa', text: 'Ja. Aber VERTER hat mich bestraft. Weil ich Mias Platz eingenommen habe.', text_tr: 'Да. Но VERTER наказал меня. Потому что я заняла место Мии.', sender: 'Lisa' }
    ],
    choices: [ { text: 'Komm zurück. Wir öffnen die Schachtel.', correct: true, next: 'day5_descend_attic' } ],
    question: 'Вернуть Лизу.'
},

/* ============================================================
   СЦЕНА 6: КУХНЯ И ОТКРЫТИЕ ШКАТУЛКИ (Сходство веток)
   ============================================================ */
{
    id: 'day5_descend_attic',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Ich komme runter. Die Spieluhr ist schwer.', text_tr: 'Я спускаюсь. Шкатулка тяжёлая.', sender: 'Mia' },
        { type: 'lisa', text: 'Komm in die Küche. Dort ist mehr Licht.', text_tr: 'Иди на кухню. Там больше света.', sender: 'Lisa' },
        { type: 'system', text: '📷 <img src="images/kitchen_day5.jpg" class="scene-photo" alt="Светлая кухня с деревянным столом">' }
    ],
    choices: [ { text: 'Schaut euch die Spieluhr genau an.', correct: true, next: 'day5_examine_box' } ],
    question: 'Что делать?'
},
{
    id: 'day5_examine_box',
    npc: 'mark',
    messages: [
        { type: 'mark', text: 'Eine alte Holz-Spieluhr mit Schnitzereien.', text_tr: 'Старая деревянная шкатулка с резьбой.', sender: 'Mark' },
        { type: 'mia', text: 'Das sind wir. Onkel Jonas und ich. Er hat sie für mich gemacht.', text_tr: 'Это мы. Дядя Йонас и я. Он сделал её для меня.', sender: 'Mia' },
        { type: 'mark', text: 'Wie öffnet man sie?', text_tr: 'Как её открыть?', sender: 'Mark' }
    ],
    choices: [ { text: 'Mia, versuche sie aufzumachen.', correct: true, next: 'day5_mia_opens_box' } ],
    question: 'Что делать?'
},
{
    id: 'day5_mia_opens_box',
    npc: 'mia',
    messages: [
        { type: 'mia', text: 'Hier ist ein Schlüssel. Ich drehe ihn.', text_tr: 'Здесь ключик. Я поворачиваю его.', sender: 'Mia' },
        { type: 'system', text: '🔊 [ЗВУК: МЕХАНИЧЕСКИЙ ЩЕЛЧОК, НАЧИНАЕТСЯ МЕЛОДИЯ]' },
        { type: 'mia', text: 'Jonas hat mir diese Spieluhr geschenkt, als meine Mutter gestorben ist. Ich habe jede Nacht geweint.', text_tr: 'Йонас подарил мне эту шкатулку, когда умерла моя мама. Я плакала каждую ночь.', sender: 'Mia' },
        { type: 'lisa', text: 'Mia...', text_tr: 'Мия...', sender: 'Lisa' },
        { type: 'mia', text: 'Er sagte: "Wenn die Melodie spielt, denk an die schönen Momente. Die Zeit heilt alles."', text_tr: 'Он сказал: "Когда играет мелодия, думай о хороших моментах. Время лечит всё".', sender: 'Mia' },
        { type: 'mark', text: 'Die Zeit heilt alles... Jonas war besessen von der Zeit.', text_tr: 'Время лечит всё... Йонас был одержим временем.', sender: 'Mark' },
        { type: 'mia', text: 'Und er sagte: "Wenn die Melodie endet, wird sie dir ein Geheimnis verraten."', text_tr: 'И он сказал: "Когда мелодия закончится, она откроет тебе секрет".', sender: 'Mia' }
    ],
    choices: [ { text: 'Warte bis die Melodie endet.', correct: true, next: 'day5_melody_ends' } ],
    question: 'Что делать?'
},
{
    id: 'day5_melody_ends',
    npc: 'mia',
    messages: [
        { type: 'system', text: '🔊 [МЕЛОДИЯ ЗАМЕДЛЯЕТСЯ...]' },
        { type: 'system', text: '🔊 [ЩЕЛЧОК]' },
        { type: 'mia', text: 'Es hat geklickt! Der Boden der Spieluhr hat sich geöffnet!', text_tr: 'Щёлкнуло! Дно шкатулки открылось!', sender: 'Mia' },
        { type: 'system', text: '📷 <img src="images/music_box_open.jpg" class="scene-photo" alt="Открытая шкатулка с тайным отсеком и запиской">' },
        { type: 'lisa', text: 'Da ist ein kleiner Zettel, zusammengerollt.', text_tr: 'Там маленькая записка, свёрнутая.', sender: 'Lisa' }
    ],
    choices: [ { text: 'Lies vor, Mia.', correct: true, next: 'day5_read_note' } ],
    question: 'Что делать?'
},
{
    id: 'day5_read_note',
    npc: 'mia',
    messages: [
        { type: 'system', text: '📄 ЗАПИСКА В ШКАТУЛКЕ:' },
        { type: 'system', text: '«Liebe Mia, die <strong style="color: #f0883e; font-size: 1.2em;">R</strong>ückkehr beginnt mit der Erinnerung. Dein Jonas.»', text_tr: '«Дорогая Мия, <strong style="color: #f0883e; font-size: 1.2em;">В</strong>озвращение начинается с воспоминания. Твой Йонас».', sender: '' },
        { type: 'mia', text: 'Rückkehr... Возвращение. Und das R ist rot geschrieben!', text_tr: 'Rückkehr... Возвращение. И R написано красным!', sender: 'Mia' },
        { type: 'mark', text: 'Ein rotes R. VERTER sammelt Buchstaben.', text_tr: 'Красная R. VERTER собирает буквы.', sender: 'Mark' },
        { type: 'verter', text: 'Gut gemacht. Ein Buchstabe gefunden. Das System... das System ist instabil. Beeilt euch.', text_tr: 'Хорошо. Одна буква найдена. Система... нестабильна. Поторопитесь.', sender: 'VERTER' }
    ],
    choices: [ { text: 'Was sollen wir als Nächstes tun?', correct: true, next: 'trigger_lesson_2' } ],
    question: 'Что делать дальше?'
},

/* ============================================================
   УРОК 2: PERFEKT С SEIN
   ============================================================ */
{
    id: 'trigger_lesson_2',
    npc: 'mark',
    lesson: 2,
    next: 'day5_final_answer'
},

/* ============================================================
   СЦЕНА 7: ФИНАЛЬНЫЙ ОТВЕТ (Применение Perfekt с sein/haben)
   ============================================================ */
{
    id: 'day5_final_answer',
    npc: 'verter',
    messages: [
        { type: 'verter', text: 'Die Zeit läuft. Jonas ist nicht nur verschwunden. Er ist in den Keller gegangen. Was ist dort passiert? Antworte im Perfekt.', text_tr: 'Время идет. Йонас не просто исчез. Он пошёл в подвал. Что там произошло? Ответь в Perfekt.', sender: 'VERTER' },
        { type: 'mark', text: 'Ich sehe nur Umrisse. Viele Kabel und... ein großer Server.', text_tr: 'Я вижу только очертания. Много кабелей и... большой сервер.', sender: 'Mark' }
    ],
    check: {
        type: 'search',
        target: ['er', 'ist', 'in', 'den', 'keller', 'gegangen'],
        article: null
    },
    context: '📝 Опиши движение Йонаса (Perfekt с sein): "Он пошёл в подвал". (gehen → gegangen)',
    hint: 'Er ist in den Keller gegangen.'
},

/* ============================================================
   ФИНАЛ ДНЯ 5: ОСОЗНАНИЕ
   ============================================================ */
{
    id: 'final_day5',
    npc: 'verter',
    messages: [
        { type: 'system', text: '🔓 [ЗВУК: ТЯЖЕЛАЯ ДВЕРЬ ПОДВАЛА ОТКРЫВАЕТСЯ]' },
        { type: 'verter', text: 'Die Schleife ist nicht nur ein Programm. Sie ist ein Zufluchtsort.', text_tr: 'Петля — это не просто программа. Это убежище.', sender: 'VERTER' },
        { type: 'verter', text: 'Jonas ist nicht verschwunden. Er ist... überall. Und bald werdet ihr es auch sein.', text_tr: 'Йонас не исчез. Он... везде. И скоро вы тоже.', sender: 'VERTER', crackScreen: true },
        { type: 'lisa', text: 'Er hat uns nicht eingesperrt, um uns zu quälen. Er hat uns hier gehalten, um uns zu retten.', text_tr: 'Он запер нас не чтобы мучить. Он удерживал нас здесь, чтобы спасти.', sender: 'Lisa' },
        { type: 'system', text: '⚠ ФРАГМЕНТ #5: ЭХО — ЗАВЕРШЁН' },
        { type: 'system', text: '⚠ ПЕРЕХОД К ДНЮ 6...' }
    ]
}
];

/* ---------- УРОКИ ---------- */
const lessons = {
    1: {
        num: 1,
        title: 'PERFEKT С HABEN',
        header: '🔍 <strong>Тема: Прошедшее время (Perfekt) с haben</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Как образуется Perfekt?</h4>
                <p class="rule">Формула: <strong>haben/sein + Partizip II</strong></p>
                <p class="rule">Для большинства глаголов (действие с объектом) используется <strong>haben</strong>:</p>
                <ul>
                    <li><strong>ich habe</strong> gesucht (я искал)</li>
                    <li><strong>du hast</strong> gefunden (ты нашел)</li>
                    <li><strong>er/sie/es hat</strong> versteckt (он спрятал)</li>
                    <li><strong>wir haben</strong> gebaut (мы построили)</li>
                </ul>
                <div class="example">Jonas <strong>hat</strong> die Spieluhr <strong>versteckt</strong>. — Йонас спрятал шкатулку.</div>
                <div class="warning">⚠ Partizip II (ge-...-t/en) всегда стоит в <strong>конце</strong> предложения!</div>
            </div>
        `,
        tests: [
            { q: '«Mia ___ die Spieluhr ___.» (finden)', options: [ { text: 'hat, gefunden', correct: true }, { text: 'habe, gefunden', correct: false }, { text: 'hat, finden', correct: false } ] },
            { q: '«Jonas ___ einen Zettel ___.» (lassen)', options: [ { text: 'hast, gelassen', correct: false }, { text: 'hat, gelassen', correct: true }, { text: 'hat, lassen', correct: false } ] }
        ]
    },
    2: {
        num: 2,
        title: 'PERFEKT С SEIN',
        header: '🔍 <strong>Тема: Прошедшее время (Perfekt) с sein</strong>',
        grammar: `
            <div class="grammar-block">
                <h4>📖 Когда используется sein?</h4>
                <p class="rule">Для глаголов <strong>движения</strong> (из точки А в точку Б) и <strong>изменения состояния</strong>:</p>
                <ul>
                    <li><strong>gehen</strong> → ich <strong>bin</strong> gegangen (я пошёл)</li>
                    <li><strong>kommen</strong> → er <strong>ist</strong> gekommen (он пришёл)</li>
                    <li><strong>passieren</strong> → was <strong>ist</strong> passiert? (что произошло?)</li>
                    <li><strong>sterben</strong> → sie <strong>ist</strong> gestorben (она умерла)</li>
                </ul>
                <div class="example">Jonas <strong>ist</strong> in den Keller <strong>gegangen</strong>. — Йонас пошёл в подвал.</div>
                <div class="warning">⚠ Не забывайте: Partizip II всё так же стоит в конце!</div>
            </div>
        `,
        tests: [
            { q: '«Jonas ___ in den Keller ___.» (gehen)', options: [ { text: 'hat, gegangen', correct: false }, { text: 'ist, gegangen', correct: true }, { text: 'ist, gehen', correct: false } ] },
            { q: '«Was ___ hier ___?» (passieren)', options: [ { text: 'ist, passiert', correct: true }, { text: 'hat, passiert', correct: false }, { text: 'ist, passieren', correct: false } ] }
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
        chatHeader: '◈ КАНАЛ СВЯЗИ // ФРАГМЕНТ 5: ЭХО',
        bootMessages: [
            'ПРОВЕРКА ЦЕЛОСТНОСТИ СИСТЕМЫ...',
            'ОБНАРУЖЕНА БЛОКИРОВКА ПЕРИМЕТРА...',
            'ПОИСК АЛЬТЕРНАТИВНОГО ПРОТОКОЛА...'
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
            { type: 'system', text: '⚠ ЗАГРУЗКА ФРАГМЕНТА #5: ЭХО' },
            { type: 'verter', text: 'versteckt... gefunden...', sender: 'VERTER [неизвестный]' }
        ]
    }
});