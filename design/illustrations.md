# Иллюстрации Neoscholia

Декоративные изображения для главной страницы и разделов библиотеки созданы встроенным инструментом ImageGen. Гравюры служат иллюстрациями и не используются как исторические источники. Для сборки нужны только готовые файлы в [src/assets/art](../src/assets/art/). Шаблон [index.njk](../src/index.njk) выбирает размер обложки по ширине экрана. Смешивание рисунка с цветом фона в обеих темах описано в [home.css](../src/assets/css/pages/home.css).

## Побережье

Файлы `aegean.avif` и `aegean-small.avif` шириной 1460 и 810 пикселей. Запрос для ImageGen приведён ниже.

> Use case: illustration-story. Create the actual artwork for a museum-quality literary journal masthead, landscape wide 1.8:1. Beautiful finely detailed antique copperplate engraved panorama of the ancient Greek Mediterranean coast on a perfectly clean white background. Striking asymmetrical composition: on the RIGHT, a dramatic rocky promontory with a magnificent classical Greek columned marble temple with pediment in three-quarter view on top, a few tall slender Italian cypress trees and delicate Mediterranean pine branches, rocky steps, stone ruins and vegetation. On the LEFT an expansive calm Aegean sea below, on which a single small ancient Greek sailing vessel with a billowing square sail floats, delicate distant layered mountainous islands and a few tiny flying gulls. Behind the mountains in the open sky just LEFT of the temple, a single large perfect flat muted vermilion red-orange circle sun, subtle print grain within the disc, diameter about a third of the picture HEIGHT. Sun is the only color. Delicate charcoal black + fine warm grey etched linework, detailed hatching and stippling like a genuine 18th century Piranesi plate, masterful inky darks with lots of white, elegant and poetic, modern editorial art direction, no heavy sky shading or clouds. Sky and margins are pure seamless white paper. Full scene bleeds to bottom and right edges, the far left edge gradually dissolves into white, top 10 percent empty. Fill the image with artwork, no surrounding frame, no borders, no mockup, no text, lettering, numerals, labels, signature or watermarks, no parchment stains, no other colors.

## Полёт Александра

Штриховая иллюстрация создана в ImageGen для Neoscholia. Два грифона с расправленными крыльями несут колесницу над приморским городом. За фигурой Александра — киноварное солнце. Это свободная интерпретация сюжета. Общий шаблон [flight.njk](../src/_includes/sections/flight.njk) выводит `alexander-flight.webp` (1344 × 624) на главной странице и в разделе «Роман об Александре».

## Иллюстрации переводов

Файлы `alexander.webp`, `odyssey.webp` и `lyre.webp` экспортированы из одного листа. Запрос для ImageGen приведён ниже.

> Use case: illustration-story. A very wide horizontal museum illustration sheet, aspect ratio 3:1. Three equally sized SQUARE spaces in a horizontal row on a flat, perfectly white plain background without any borders or lines between them. Each space contains ONE independent beautiful antique engraved spot illustration. All three are centered in their own square, completely isolated and with a white gap between the illustrations for slicing. In FIRST third (center x=16.7%) a large ancient marble sculpted bust of Alexander the Great in LEFT facing three-quarter profile, tousled wavy hair, head and neck and a little shoulder ending at a diagonal cut. In SECOND third (center x=50%) a large ancient Greek trireme ship sailing to the left with its very big billowing square sail, beautiful rigging, long oars, and small waves under it. In LAST third (center x=83.3%) a large ornate ancient Greek tortoiseshell lyre with 7 taut strings and beautiful curving arms, in three-quarter view, slightly tilted clockwise. These black and white ink engravings should all be at the same scale, occupying nearly the entire height of the canvas. Style: authentic delicate 18th century print copperplate etching, fine hatching and stippling, striking contrasts, rich charcoal blacks, plentiful pure white highlights. Elegant and restrained, premium contemporary editorial art direction. No other objects, no people, no backgrounds, absolutely NO borders, no text, titles, signature, watermarks or labels. No color at all. No paper stains.

## Разделы библиотеки

Общий лист [sections.webp](../src/assets/art/sections.webp) содержит двенадцать гравюр. В файле 1024 × 768 пикселей, на один рисунок приходится 256 × 256. Макрос `emblem(key)` в [ui.njk](../src/_includes/ui.njk) показывает одну ячейку. Положение и цвет бумаги задаются в [components.css](../src/assets/css/components.css) классом `emblem--<ключ раздела>`. Координаты отсчитываются от нуля слева сверху. У новой рубрики по умолчанию будет раскрытая книга.

| Ряд | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | Монета Александра | Гомер | Лира | Армиллярная сфера |
| 1 | Треножник | Свитки | Голуби | Таблички для письма |
| 2 | Ступка и растения | Александрийский маяк | Храм Святой Софии | Кодекс |

Задача для ImageGen — собрать на белом листе сетку из четырёх столбцов и трёх рядов без линий и подписей. В центре каждой ячейки помещена отдельная чёрно-белая книжная гравюра с тонкой штриховкой. По краям оставлена чистая бумага. Один и тот же лист используется на главной, в библиотеке и на страницах каталогов.
