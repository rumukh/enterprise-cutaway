# U.S.S. Enterprise · NCC-1701

[Explore the 3D cutaway](https://rumukh.github.io/enterprise-cutaway/?lang=en) · [Русская версия](https://rumukh.github.io/enterprise-cutaway/?lang=ru)

English is the default. Use **EN / RU** to switch languages without changing the view. Your browser remembers your selection. Add `?lang=en` or `?lang=ru` before a section link (e.g. `?lang=en#bridge`) to open it in a specific language.

Choose **Crew & interiors** (on a phone, **Crew**) for 22 close-ups in the same rotating model. Try [the lifts](https://rumukh.github.io/enterprise-cutaway/?lang=en#decks/shafts), [the helm](https://rumukh.github.io/enterprise-cutaway/?lang=en#bridge/helm), [Sickbay](https://rumukh.github.io/enterprise-cutaway/?lang=en#decks/sickbay) or [the Galileo cabin](https://rumukh.github.io/enterprise-cutaway/?lang=en#hangar/galileo). Use the arrows to step through the watch.

The model stays light while you move it. Let it rest, and the picture develops like a photograph: over a few seconds shadows soften, lamps fill the rooms and fine details sharpen. Add `?samples=128` for a longer exposure.

[Открыть интерактивную модель](https://rumukh.github.io/enterprise-cutaway/) · [Мостик](https://rumukh.github.io/enterprise-cutaway/#bridge) · [Ангар](https://rumukh.github.io/enterprise-cutaway/#hangar) · [Коллектор](https://rumukh.github.io/enterprise-cutaway/#collector)

Неофициальная 3D-реконструкция корабля из оригинального «Звёздного пути». Ориентир — продольный разрез художника **Matthew Cushman** в [Adam Savage’s Tested](https://www.youtube.com/watch?v=9nTZTJHBCAs). [Страница оригинального постера у Factory Entertainment](https://factoryent.com/products/star-trek-the-original-series-enterprise-cutaway-poster-by-matthew-cushman).

Это интерпретация, не оцифровка постера и не канонический набор чертежей. За основу взяты силуэт и компоновка крупных узлов, открытый сектор диска, мостик, инженерный корпус, устройство гондолы и ангар с подъёмником. Размеры приблизительны, глубина, повторяющиеся каюты, внутренние конструкции и оборудование смоделированы условно. Изображения из видео и постер не используются как текстуры и не распространяются в проекте. Тела, лица и волосы экипажа взяты из свободной библиотеки MakeHuman ([CC0](src/assets/CREDITS.md)). Star Trek и связанные обозначения принадлежат их правообладателям. Проект не связан с издателем или автором иллюстрации.

## Управление

- Вращение — мышь или один палец. Масштаб — колесо, щипок, `+` / `−`. Сдвиг — правая кнопка или два пальца.
- Двойной щелчок по детали центрирует её и увеличивает масштаб. `Home` / `Esc` возвращают общий вид.
- `1`–`8` или лента отсеков внизу — готовые ракурсы. Ссылку на выбранный отсек можно скопировать из адресной строки.
- **Экипаж и интерьеры** (на телефоне **Экипаж**) — 22 крупных плана. В числе остановок: [центральные лифты](https://rumukh.github.io/enterprise-cutaway/?lang=ru#decks/shafts), [трёхмерные шахматы](https://rumukh.github.io/enterprise-cutaway/?lang=ru#decks/chess), [транспортатор](https://rumukh.github.io/enterprise-cutaway/?lang=ru#decks/transporter) и [ремонт клапана](https://rumukh.github.io/enterprise-cutaway/?lang=ru#engineering/repair). Листай стрелками на экране или клавишами `←` / `→`. Это точки съёмки внутри общей модели, ракурс и масштаб можно менять.
- Останови камеру, и кадр проявится: за несколько секунд тени станут мягче, а мелкие детали чётче. `?samples=128` в адресе задаёт более долгую выдержку.
- «Разрез» снимает часть оболочки, «Корпус» показывает внешний вид, «Каркас» открывает обе гондолы и внутренние конструкции. В режиме корпуса выбор отсека снова включает разрез.

## Сборка и проверка

Node.js 22+, npm, Python 3 для локального HTTP-сервера, Chrome с WebGL 2 для теста. Серверная часть и ключи API не нужны.

```sh
npm ci
npm run build
npm run test:tour  # Автономная сборка без сети: мышь, касания, ссылки и все крупные планы
npm run preview
# В другом терминале:
npm test
# Другой браузер или адрес:
CHROME=/path/to/chrome node test.mjs http://127.0.0.1:8080/
```

Сборка создаёт каталог `docs/` для сайта и автономный файл `dist/Enterprise-NCC-1701.html`. Открой его напрямую в браузере с WebGL 2. Встроены Three.js, стили, модели и подписи; сеть не нужна. GitHub Pages публикует `main:/docs`: после изменений нужно пересобрать и закоммитить `docs/` вместе с `src/`. Для проверки меню на сервере запусти `node test-tour.mjs http://127.0.0.1:8080/`.

### Корабль и свет

`src/ship.js` строит корабль в метрах. `src/bridge.js`, `rooms.js`, `science.js`, `habitation.js`, `engineering.js` и `flightdeck.js` обставляют помещения мебелью из `fittings.js` и предметами из `props.js`. `src/kit.js` собирает детали, `src/interior.js` раскладывает их по секциям, раздаёт комнатам светильники и подгружает людей при приближении. `src/lifts.js` строит шахты, кабины и посадочные площадки лифтов. Приборы и таблички рисуются в `src/displays.js`. `src/viewer.js` и `src/tour.js` управляют камерой и навигацией. Новую точку задавай в локальных координатах через `k.mark(...)`, а название на двух языках добавь в `tour.js`.

`src/surfaces.js` описывает материалы и освещение, `src/stage.js` — тени и съёмку. Страница перерисовывается только при взаимодействии. В движении кадр рисуется за один проход и упрощается, если машина не успевает. В покое он проявляется: каждая экспозиция немного сдвигает источник света и камеру, а на экране остаётся среднее. Атрибут `data-still` у `<html>` сообщает, готов ли кадр. Тестам хватает одной экспозиции, `?samples=1`.

### Экипаж

`src/human.js` распаковывает тела и ставит их в позу по точкам опоры и положениям кистей. `src/tailor.js` кроит форму и укладывает ткань складками, `src/costume.js` задаёт вид кожи, волос и ткани, `src/crew.js` собирает человека целиком. Пока файлы экипажа загружаются или если они недоступны, на местах стоят упрощённые фигуры.

Шестнадцать человек готовит `tools/bake-crew.mjs`: он смешивает заготовки MakeHuman и записывает результат в `src/assets/`. Обычная сборка его не запускает. Он нужен, только если меняется состав экипажа, и при первом запуске скачивает около 280 МБ исходников:

```sh
CHROME=/path/to/chrome node tools/bake-crew.mjs
```
