# U.S.S. Enterprise · NCC-1701

[Explore the 3D cutaway](https://rumukh.github.io/enterprise-cutaway/?lang=en) · [Русская версия](https://rumukh.github.io/enterprise-cutaway/?lang=ru)

English is the default. Use **EN / RU** to switch languages without changing the view. Your browser remembers your selection. Add `?lang=en` or `?lang=ru` before a section link (e.g. `?lang=en#bridge`) to open it in a specific language.

[Открыть интерактивную модель](https://rumukh.github.io/enterprise-cutaway/) · [Мостик](https://rumukh.github.io/enterprise-cutaway/#bridge) · [Ангар](https://rumukh.github.io/enterprise-cutaway/#hangar) · [Коллектор](https://rumukh.github.io/enterprise-cutaway/#collector)

Неофициальная 3D-реконструкция корабля из оригинального «Звёздного пути». Ориентир — продольный разрез художника **Matthew Cushman** в [Adam Savage’s Tested](https://www.youtube.com/watch?v=9nTZTJHBCAs). [Страница оригинального постера у Factory Entertainment](https://factoryent.com/products/star-trek-the-original-series-enterprise-cutaway-poster-by-matthew-cushman).

Это интерпретация, не оцифровка постера и не канонический набор чертежей. За основу взяты силуэт и компоновка крупных узлов, открытый сектор диска, мостик, инженерный корпус, устройство гондолы и ангар с подъёмником. Размеры приблизительны, глубина, повторяющиеся каюты, внутренние конструкции и оборудование смоделированы условно. Изображения из видео и постер не используются как текстуры и не распространяются в проекте. Star Trek и связанные обозначения принадлежат их правообладателям. Проект не связан с издателем или автором иллюстрации.

## Управление

- Вращение — мышь или один палец. Масштаб — колесо, щипок, `+` / `−`. Сдвиг — правая кнопка или два пальца.
- Двойной щелчок по детали центрирует её и увеличивает масштаб. `Home` / `Esc` возвращают общий вид.
- `1`–`8` или лента отсеков внизу — готовые ракурсы. Ссылку на выбранный отсек можно скопировать из адресной строки.
- «Разрез» снимает часть оболочки, «Корпус» показывает внешний вид, «Каркас» открывает обе гондолы и внутренние конструкции. В режиме корпуса выбор отсека снова включает разрез.

## Сборка и проверка

Node.js 22+, npm, Python 3 для локального HTTP-сервера, Chrome с WebGL 2 для теста. Серверная часть и ключи API не нужны.

```sh
npm ci
npm run build
npm run preview
# В другом терминале:
npm test
# Другой браузер или адрес:
CHROME=/path/to/chrome node test.mjs http://127.0.0.1:8080/
```

`src/ship.js` создаёт геометрию в метрах, объединяя примитивы по слоям. `src/viewer.js` управляет ортографической камерой, светом, подписями и выбором ракурса. Three.js включён в сборку, без внешнего CDN. Страница перерисовывается при взаимодействии, не постоянно. GitHub Pages публикует `main:/docs`: после изменений нужно пересобрать и закоммитить `docs/` вместе с `src/`.
