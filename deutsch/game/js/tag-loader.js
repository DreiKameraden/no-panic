/* ============================================================
   TAG-LOADER.JS — грузит tagN.js по ?tag=N.
   Автоматически определяет сезон по номеру дня.
   Если ?tag= нет → отправляет на menu.html.
   ============================================================ */

/* ---------- КОНФИГ СЕЗОНОВ ---------- */
// Добавляй новые сезоны сюда по мере создания.
// from/to — диапазон дней (включительно), folder — имя папки в js/
const SEASONS = [
    { from: 1,  to: 5,  folder: 'season1' },
    // { from: 6,  to: 10, folder: 'season2' },
    // { from: 11, to: 15, folder: 'season3' },
];

/* ---------- ЛОГИКА ЗАГРУЗКИ ---------- */
(function () {
    const urlTag = new URLSearchParams(location.search).get('tag');

    if (!urlTag) {
        location.replace('menu.html');
        return;
    }

    const dayNum = parseInt(urlTag, 10);

    if (!isDayUnlocked(urlTag)) {
        document.getElementById('boot-text').innerText =
            `⚠ СЕКТОР ${urlTag} ЗАБЛОКИРОВАН. ПРОЙДИТЕ ПРЕДЫДУЩИЕ ДНИ.`;
        setTimeout(() => { location.replace('menu.html'); }, 2500);
        return;
    }

    // Определяем сезон по номеру дня
    const season = SEASONS.find(s => dayNum >= s.from && dayNum <= s.to);
    if (!season) {
        document.getElementById('boot-text').innerText =
            `⚠ СЕКТОР ${urlTag} НЕ СУЩЕСТВУЕТ. ЭТОТ СЕЗОН ЕЩЁ НЕ СОЗДАН.`;
        setTimeout(() => { location.replace('menu.html'); }, 2500);
        return;
    }

    // Грузим скрипт из нужной папки
    const script = document.createElement('script');
    script.src = `js/${season.folder}/tag${urlTag}.js`;
    script.onerror = () => {
        document.getElementById('boot-text').innerText = 
            `⚠ TAG ${urlTag} НЕ НАЙДЕН В ПАПКЕ ${season.folder}`;
    };
    document.body.appendChild(script);
})();