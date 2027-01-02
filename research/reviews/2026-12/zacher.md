# Эпитома Цахера, книга I: рецензии декабря 2026 и решения (версия 0.4)

Обе модели рецензировали текст независимо, не видя прежних рецензий и друг друга. Одинаковые замечания слиты в один пункт. Агенты Claude Opus 5.6 проверили каждый пункт по изданиям, словарям и статьям, не зная, чьё это замечание. Пункты, где есть выбор, решил редактор, Александр Михельс. Сами рецензии — в папке [external](external/). Пункт T01 найден при новой сверке латинского текста с изображениями страниц.

## T01. Гл. 10, латынь: nec tamen ipse, а не ipso

*Малое. Нашли: сверка по изображениям страниц. Решение: **принято**.*

Место: nec tamen ipso frontem in laetitiam explicaret

В гл. 10 у Цахера напечатано «ipse», а в версии 0.3 стояло «ipso»: ошибка пришла из TEI-транскрипции. Обе рецензии её не заметили; она найдена при проверке по увеличенному изображению страницы.

**За.** С. 12, строка 13 издания: «nec tamen ipse frontem in laetitiam explicaret». «Ipso» здесь грамматически невозможно, и при переводе это слово уже было отмечено как сомнительное.

**Против.** Возражений нет.

Правки:

- гл. 10, латинский текст (LA): ~~nec tamen ipso frontem~~ → nec tamen ipse frontem

Источники:

- Zacher 1867, p. 12, l. 13 (изображение страницы): <https://archive.org/details/juliivaleriiepi00zachgoog/page/n31> — nec tamen ipse frontem

## Z01. Подзаголовок: Коринф не разрушен

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Подзаголовок «от Нектанеба до разрушения Фив и Коринфа» говорит, что разрушен и Коринф. В гл. 47 Александр лишь председательствует в Коринфе на состязании.

**За.** Латинский текст гл. 47: «Alexander Corinthum adgreditur… sollemne certamen apud illos agitari»; само вступление верно говорит о разрушении Фив и сцене с Клитомахом в Коринфе.

**Против.** «Коринф» можно понять как конечную точку пути («до разрушения Фив и до Коринфа»), но так фразу никто не прочтёт.

Правки:

- подзаголовок (RU): ~~до разрушения Фив и Коринфа~~ → до разрушения Фив и состязаний в Коринфе

Источники:

- Epitome 1,47 (stage1/original.json; Zacher 1867, p. 37): <https://archive.org/details/juliivaleriiepi00zachgoog> — Alexander Corinthum adgreditur. Sed forte acciderat sollemne certamen apud illos agitari

## Z02. Введение: что издал Май в 1835 г.

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Вступление говорит, что Май в 1835 г. «напечатал текст» эпитомы с одним пропуском. На деле он издавал полного Юлия Валерия и лишь заполнил отрывками эпитомы лакуны Миланской рукописи.

**За.** Май сам пишет: «Acephalo codici mediolanensi supplementa suppeditamus ex vaticanis duobus usque ad cap. 10» (с. 61) и то же о лакуне второй книги (с. 154). Так же описывают издание Цахер (с. V, IX: 1,1–5. 11–17; 2,8–18) и Кюблер (с. XXV).

**Против.** О пропуске истории Нектанеба сказано верно (Май, с. 64; Цахер, с. 8, аппарат), и для вступления можно было бы ограничиться этим.

Правки:

- введение (RU): ~~А. Май напечатал текст по ватиканским рукописям, но опустил~~ → А. Май, издавая полного Юлия Валерия, заполнил лакуны в начале первой и в середине второй книги отрывками эпитомы по двум ватиканским рукописям, но опустил
- введение (EN): ~~Angelo Mai had printed the text from Vatican manuscripts but left out~~ → Angelo Mai, editing the full Julius Valerius, had filled the gaps at the beginning of Book I and in the middle of Book II with extracts of the Epitome from two Vatican manuscripts, but left out

Источники:

- A. Mai, Classici auctores VII, Romae 1835, p. 61 n. 1: <https://archive.org/download/bub_gb_lvLH4P7s37sC/page/n79.jpg> — Acephalo codici mediolanensi supplementa suppeditamus ex vaticanis duobus usque ad cap. 10
- Mai 1835, p. 64: <https://archive.org/download/bub_gb_lvLH4P7s37sC/page/n82.jpg> — Sequitur in codicibus vat. parum oppido decens historia magi Nectanabi … libens praetermitto
- Mai 1835, p. 154 n. 1: <https://archive.org/download/bub_gb_lvLH4P7s37sC/page/n172.jpg> — Lacunam unius quaternionis, qui in mediolanensi codice desideratur, suppleo ex vaticanis duobus codicibus
- Kübler 1888, p. XXV: <https://archive.org/download/iulivalerialexan00vale/page/n28.jpg> — lacunae, quae initio libri primi et in medio libro secundo hiabant, ex Epitomae codicibus nonnullis Vaticanis expletae
- Zacher 1867, p. 8 app.: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n27.jpg> — an bis zum schlusse des 10. capitels hat A. Mai den text von R. … weggelassen

## Z03. Введение: где эпитома называет Аммона

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: praeterque haec Ammoni deo coronam smaragdis ac margaritis etiam toreumatis pretiosiorem (Epitome 3,18)

Абзац описывает всю эпитому, но утверждение «называет Аммона лишь в гл. 4, 7, 8, 10» верно только для первой книги. Слова «ни разу — его отцом» тоже слишком сильны.

**За.** В III 18 Кандака посылает «Ammoni deo coronam» (Цахер, с. 56, стк. 3–5). В I 8 бог, сказавший «зачала от меня сына», назван толкователями Аммоном; у Зимонайта сказано осторожнее: «nie explizit als Alexanders Vater» (с. 213).

**Против.** Главная мысль верна: в первой книге список полон, а прямо отцом Александра Аммон нигде не назван. Венец от Кандаки к отцовству отношения не имеет.

Правки:

- введение (RU): ~~называет Аммона по имени лишь в рассказе о зачатии Александра (гл. 4, 7, 8, 10) и ни разу — его отцом~~ → в первой книге называет Аммона по имени лишь в рассказе о зачатии Александра (гл. 4, 7, 8, 10) и нигде прямо не называет его отцом Александра
- введение (EN): ~~names Ammon only in the story of Alexander’s conception (chs. 4, 7, 8, 10) and never as his father~~ → in Book I names Ammon only in the story of Alexander’s conception (chs. 4, 7, 8, 10) and never explicitly calls him Alexander’s father

Источники:

- Epitome 3,18: Zacher 1867, p. 56, ll. 3-5: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n75.jpg> — praeterque haec Ammoni deo coronam smaragdis ac margaritis etiam toreumatis pretiosiorem
- Epitome 1,8 (stage1/original.json; Zacher 1867, p. 11): <https://archive.org/details/juliivaleriiepi00zachgoog> — deus est Libyae, Ammon nomine
- Siemoneit 2023, p. 213 (только по выдержке в поисковой выдаче; сама глава не открыта): <https://doi.org/10.1515/9783111091679-012> — In der Epitome wird Ammon genau dreimal mit Namen genannt … nie explizit als Alexanders Vater

## Z04. Введение: «пока единственное» издание и Силье (1905)

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Издание Цахера названо «первым и пока единственным полным». Но Силье (Cillié, 1905), издавая оксфордскую переработку, заново установил весь общий с нею текст эпитомы.

**За.** Силье, с. XXVIII и XXXII: привлёк пять других рукописей, чтобы «quantum possem, Epitomatoris verba restituerem»; текст эпитомы напечатан целиком с отдельным аппаратом, оксфордские вставки — ниже мелким шрифтом (с. 1–2). «Единственным» он называет издание Цахера только до своего (с. VI).

**Против.** Книга Силье озаглавлена «De Iulii Valerii epitoma Oxoniensi», и Зимонайт считает её изданием оксфордской версии. Как издание собственно эпитомы труд Цахера до сих пор единственный.

Правки:

- введение (RU): ~~выпустившего первое и пока единственное полное издание (Галле, 1867)~~ → выпустившего первое полное издание (Галле, 1867)
- введение (RU): ~~и почти не вносил исправлений.~~ → и почти не вносил исправлений. В 1905 г. Г. Г. Силье (Cillié) заново установил текст эпитомы по другим рукописям — как основу для издания оксфордской переработки.
- введение (EN): ~~who published the first and so far only complete edition (Halle, 1867)~~ → who published the first complete edition (Halle, 1867)
- введение (EN): ~~and made few corrections.~~ → and made few corrections. In 1905 G. G. Cillié re-established the text from other manuscripts, as the basis for his edition of the Oxford version.

Источники:

- G. G. Cillié, De Iulii Valerii epitoma Oxoniensi, Argentorati 1905, p. XXXII: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n36.jpg> — ut quantum possem, Epitomatoris verba restituerem … Infra epitomae apparatum illas, quas O solus exhibet partes (Oi), minoribus typis exprimendas curavi
- Cillié 1905, p. XXVIII (текстовый слой скана): <https://archive.org/details/deiuliivaleriie00alexgoog> — Missis igitur Zacheri copiis quinque adhibui libros, quibus adiutus epitomae verba ederem
- Cillié 1905, pp. 1-2: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n39.jpg> — 5/6 O (inter convincitur et adeo): tantum denique sacricola peritia calluisse fertur

## Z05. Введение: всемирные хроники

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Русский текст говорит, что эпитома, возможно, создана «для всемирных хроник»; английский — только об использовании в них. Зимонайт допускает второе.

**За.** По Зимонайту (с. 216), эпитома едва ли задумана как чисто историографический текст, но это не исключает её использования во всемирных хрониках. Русский и английский тексты сейчас расходятся.

**Против.** «Возможно для» — осторожная оговорка, и различие между назначением и использованием здесь невелико.

Правки:

- введение (RU): ~~что эпитома возникла в христианской среде, возможно для всемирных хроник~~ → что эпитома возникла в христианской среде и могла использоваться во всемирных хрониках

Источники:

- Siemoneit 2023, p. 216 (только по выдержке в поисковой выдаче; сама глава не открыта): <https://doi.org/10.1515/9783111091679-012> — [пересказ выдержки:] не задумана как чисто историографический текст, но использование в Weltchroniken и в близких к Библии контекстах не исключено

## Z06. Введение: дата Гаагской и Лейденской рукописей

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Началом IX в. датированы сразу две рукописи, Гаагская и Лейденская. Для Лейденской эта дата не установлена, а Зимонайт говорит лишь об одной древнейшей рукописи.

**За.** Лейденскую рукопись (Voss. lat. Q 20, лл. 9–144, Тур) Бишоф относит ко 2–3-й четверти IX в., онлайн-каталог — к первой половине (Bibale, IRHT). Цахер (с. V) датирует обе просто IX в.; Гаагскую ставят и в IX–X вв. (Fontes Istrie 780_VA).

**Против.** Terminus ante quem от этого не меняется: по Зимонайту (с. 199, прим. 3), древнейшая известная рукопись — начала IX в.

Правки:

- введение (RU): ~~Древнейшие рукописи относятся к началу IX в.: Гаага, Королевская библиотека, 74 J 9, и Лейден, Voss. lat. Q 20. Их дата — лишь верхняя граница~~ → Древнейшие рукописи относятся к IX в.: Гаага, Королевская библиотека, 74 J 9, и Лейден, Voss. lat. Q 20; самую раннюю из известных Зимонайт датирует началом века. Это лишь верхняя граница
- введение (EN): ~~The oldest manuscripts date from the early ninth century: The Hague, Koninklijke Bibliotheek, 74 J 9, and Leiden, Voss. lat. Q 20. Their date is only an upper limit~~ → The oldest manuscripts date from the ninth century: The Hague, Koninklijke Bibliotheek, 74 J 9, and Leiden, Voss. lat. Q 20; Siemoneit dates the earliest known one to the beginning of the century. That is only an upper limit

Источники:

- Bibale (IRHT), Leiden, UB, Vossius lat. 4° 020: <https://bibale.irht.cnrs.fr/44713> — 2. und 3. Viertel 9. Jhd. (Bischoff); 1. Hälfte 9. Jahrhundert (Onlinekatalog)
- Zacher 1867, p. V: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n10.jpg> — H = Haag … no. 830 … IX. jahrhundert; wahrscheinlich in Italien geschrieben; L = Leiden … Vossii Q. 20 … IX. jahrhundert
- Fontes Istrie medievalis I, 780_VA: <https://fontesistrie.eu/780_VA> — ms. 74.J.9 (830), fols. 20v–21v; 9th or 10th century copy
- Siemoneit 2023, p. 199 n. 3 (только по выдержке в поисковой выдаче; сама глава не открыта): <https://doi.org/10.1515/9783111091679-012> — Die älteste bekannte Handschrift datiert aus dem frühen 9. Jahrhundert

## Z07. Введение: не все семь рукописей Цахера древнейшие

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

О семи рукописях Цахера сказано «хотя и древнейшие», то есть будто все семь древнейшие. На деле древнейших среди них две.

**За.** Цахер, с. V–VIII: H и L — IX в., A и E — X в., B — XII в., D — «wol noch» XII в., C — снятая Перизонием копия оксфордской рукописи XII в., обрывающаяся в гл. 5.

**Против.** Обе древнейшие рукописи у Цахера действительно есть, и мысль фразы (отбор мал, но не случаен) верна.

Правки:

- введение (RU): ~~рукописей, хотя и древнейшие, готовил~~ → рукописей, в том числе древнейшие, готовил
- введение (EN): ~~manuscripts, although the oldest ones; he prepared~~ → manuscripts, the oldest among them; he prepared

Источники:

- Zacher 1867, p. V: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n10.jpg> — H … IX. jahrhundert; L … IX. jahrhundert
- Zacher 1867, pp. VI-VII (текстовый слой скана): <https://archive.org/details/juliivaleriiepi00zachgoog> — B … XII. jahrhundert; C … Die abschrift des Perizonius bricht schon im fünften kapitel ab; D … wol noch aus dem XII. jahrhunderte
- Zacher 1867, p. VIII: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n13.jpg> — Diese sechs texte habe ich selbst abgeschrieben … Dazu kommen ferner noch: Pa … Pb … R

## Z08. Введение: ключ к сиглам рукописей

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

В схолиях рукописи обозначены буквами без ключа, причём L, A и B значат то рукописи эпитомы, то греческие. Вопрос в том, нужен ли ключ и где.

**За.** У Цахера L — и лейденская рукопись эпитомы (с. V), и лейденская греческая (с. X); A — и лейденская рукопись эпитомы (с. VI), и парижская греческая (с. IX). В схолии 16 рядом стоят «L и Vc», а Vc — рукопись Валерия, не эпитомы (Цахер, с. IX).

**Против.** Схолии 24, 46, 48 и 66 сами говорят, о каких рукописях речь, а полный список сигл отягощает вступление. Неясны по-настоящему лишь схолии 16 и 18.

Правки:

- введение (RU): ~~Эти параллели отмечены над каждой главой.~~ → Эти параллели отмечены над каждой главой. Рукописи в схолиях обозначены буквами издателей, и одна буква может значить разное: H, L, A, B, D — рукописи эпитомы (по Цахеру); T и P — Туринский палимпсест и Парижская рукопись полного Валерия (по Кюблеру); A, L, B, C — рукописи греческого романа.
- введение (EN): ~~These parallels are shown above each chapter.~~ → These parallels are shown above each chapter. The notes cite manuscripts by their editors’ letters, and one letter can stand for different books: H, L, A, B and D are manuscripts of the Epitome (after Zacher); T and P are the Turin palimpsest and the Paris manuscript of the full Valerius (after Kübler); A, L, B and C are manuscripts of the Greek Romance.

Источники:

- Zacher 1867, p. IX: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n14.jpg> — Va = der zerstörte Turiner palimpsest; Vb = Mailand, Ambrosiana; Vc = Paris … no. 4880; A = Paris … no. 1711
- Zacher 1867, p. V: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n10.jpg> — L = Leiden, universitätsbibliothek. Ms. lat. Vossii Q. 20
- Zacher 1867, p. X (текстовый слой скана): <https://archive.org/details/juliivaleriiepi00zachgoog> — C … (Dritte, interpolierte recension.); L = Leiden … Cod. Vulcanii no. 93 … (Zweite, griechische recension.)
- Kroll 1926, p. V: <https://archive.org/download/historiaalexandr00pseu/page/n10.jpg> — formae graecae, quas B′ et C′ appellare solemus; sed cum C′ ex B′ fluxerit

## Z09. Единое написание имён и названий

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Шесть мелких расхождений в написании имён и терминов на разных участках страницы: Винсент/Винцент, Lanice/Lanike, the Epitome/the epitome и the Romance/the romance, редакция/рецензия β, α 1.22/1,22, Май/Маи.

**За.** Все шесть пунктов подтвердились сплошным поиском. «Винсент из Бове» стоит во введении, так же озаглавлена статья в русской Википедии; «Май» стоит во введении и в схолии 66; «редакция» и запись «α 1.22» приняты во всех прочих местах; строчная буква в «the epitome» держится только в схолиях 9–27 и 71, в «the romance» — в схолиях 38, 68, 71.

**Против.** Ни одно расхождение не мешает понять текст; «Винцент» и «рецензия» сами по себе допустимы, а глоссарий на странице не показан.

Правки:

- гл. 18, схолия 32 (RU): ~~у Винцента из Бове~~ → у Винсента из Бове
- глоссарий (EN): ~~The Greek tradition has Lanike (Λανίκη)~~ → The Greek tradition has Lanice (Λανίκη)
- гл. 22, схолия 39 (RU): ~~(α 1,22). Рецензия β~~ → (α 1.22). Редакция β
- гл. 38, схолия 59 (RU): ~~на печатный текст Маи~~ → на печатный текст Мая
- гл. 38, схолия 59 (RU): ~~ошибся ли Маи~~ → ошибся ли Май
- гл. 5, схолия 9 (EN): ~~the epitome~~ → the Epitome
- гл. 6, схолия 11 (EN): ~~The epitome~~ → The Epitome
- гл. 6, схолия 12 (EN): ~~the epitome the~~ → the Epitome the
- гл. 6, схолия 12 (EN): ~~the epitome’s~~ → the Epitome’s
- гл. 6, схолия 12 (EN): ~~the epitome all~~ → the Epitome all
- гл. 7, схолия 13 (EN): ~~the epitome~~ → the Epitome
- гл. 8, схолия 16 (EN): ~~the epitome the~~ → the Epitome the
- гл. 8, схолия 16 (EN): ~~the epitome manuscripts~~ → the Epitome manuscripts
- гл. 10, схолия 18 (EN): ~~the epitome~~ → the Epitome
- гл. 10, схолия 19 (EN): ~~the epitome~~ → the Epitome
- гл. 11, схолия 20 (EN): ~~the epitome has~~ → the Epitome has
- гл. 11, схолия 20 (EN): ~~the epitome its~~ → the Epitome its
- гл. 12, схолия 22 (EN): ~~the epitome~~ → the Epitome
- гл. 13, схолия 25 (EN): ~~the epitome~~ → the Epitome
- гл. 14, схолия 26 (EN): ~~the epitome~~ → the Epitome
- гл. 14, схолия 27 (EN): ~~the epitome manuscripts have~~ → the Epitome manuscripts have
- гл. 14, схолия 27 (EN): ~~the epitome manuscripts and~~ → the Epitome manuscripts and
- гл. 21, схолия 38 (EN): ~~The romance~~ → The Romance
- гл. 46, схолия 68 (EN): ~~The romance~~ → The Romance
- гл. 47, схолия 71 (EN): ~~The romance~~ → The Romance
- гл. 47, схолия 71 (EN): ~~the epitome~~ → the Epitome

Источники:

- Русская Википедия, статья «Винсент из Бове» (с «Винцент из Бове» перенаправление): <https://ru.wikipedia.org/wiki/Винсент_из_Бове> — Винсент из Бове (фр. Vincent de Beauvais, лат. Vincentius Bellovacensis)
- Страница: введение, схолии 9–27, 32, 38, 39, 59, 66, 68, 71, глоссарий (поиск по всем полям) — Винсента из Бове / у Винцента из Бове; А. Май / текст Маи

## Z10. Гл. 4, латынь: aëreo, а не aereo

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: aereo lapide

В гл. 4 при переносе латинского текста пропал диерезис (две точки над e): у Цахера «aëreo lapide» («воздушный, небесный камень»), у нас «aereo», что читается как «медный».

**За.** На странице 5, строка 8 у Цахера ясно напечатано «aëreo». Льюис и Шорт различают aerĕus (от aes, «медный») и āĕrĕus = aërius («воздушный»); в греческом стоит αἰθερίτου λίθου. Без тремы латынь противоречит переводу «небесным камнем».

**Против.** Диерезис — знак издателя, буквы те же; в рукописях и у Кюблера (с. 3) стоит «aereo» без него.

Правки:

- гл. 4, латинский текст (LA): ~~viseres aereo lapide~~ → viseres aëreo lapide
- глоссарий (LA): ~~aereus (aerius) lapis~~ → aëreus (aërius) lapis
- глоссарий (EN): ~~Planet, of 'aereus lapis'~~ → Planet, of 'aëreus lapis'

Источники:

- Zacher 1867, p. 5, l. 8 (изображение страницы): <https://archive.org/details/juliivaleriiepi00zachgoog/page/n24> — Iovem quippe viseres aëreo lapide nuncupatum
- Lewis & Short, s.vv. aereus (1, 2), aërius: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — aerĕus (trisyl.) ... aes. Made of copper; āĕrĕus, a, um, v. aërius
- Ps.-Call. α 1.4, Kroll 1926, p. 5, l. 6: <https://archive.org/details/historiaalexandr00pseu/page/n26> — τὸν Δία αἰθερίτου λίθου
- Iul. Val. 1,4, Kübler 1888, p. 3, l. 13: <https://archive.org/details/iulivalerialexan00vale/page/n38> — aereo lapide nuncupatum

## Z11. Гл. 4: «Марс — под именем камня гематита»

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято** (пункт решал редактор).*

Место: Martem dici sub lapide haematite

В описании светил «Martem dici sub lapide haematite» передано как «Марс — под именем камня гематита» (Mars named under the stone haematite). По-русски выходит, что планета названа именем камня.

**За.** Во всём перечне речь о материале: перед ним сказано «quibus singulis sui metalli species inerat», соседние члены стоят в простом творительном, а в греческом у каждой планеты одинаковое «такого-то камня» (Kroll, с. 5). «Dici sub lapide» — стилистическая замена «nuncupatum lapide».

**Против.** Перевод старался сохранить перемену оборота в латыни; слова «dici sub» есть и у Валерия (Kübler, с. 3), это не порча.

Правки:

- гл. 4, перевод (RU): ~~Марс — под именем камня гематита~~ → Марс — гематитом
- гл. 4, перевод (EN): ~~Mars named under the stone haematite~~ → Mars by haematite

Источники:

- Zacher 1867, p. 5, ll. 6–9: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n24> — quibus singulis sui metalli species inerat ... Martem dici sub lapide haematite, Mercurium smaragdo
- Iul. Val. 1,4, Kübler 1888, p. 3, ll. 12–15: <https://archive.org/details/iulivalerialexan00vale/page/n38> — Martem dici sub lapide ematite; sed Mercurius ex smaragdo fuit
- Ps.-Call. α 1.4, Kroll 1926, p. 5, l. 5: <https://archive.org/details/historiaalexandr00pseu/page/n26> — τὸν Ἄρεα αἱματίτου λίθου

## Z12. Гл. 4: «ценность, расцвеченная золотом»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Auro enim et ebore variatum pretium cum sui operis admiratione contenderat.

Фраза «Auro enim et ebore variatum pretium cum sui operis admiratione contenderat» переведена дословно: «ценность, расцвеченная золотом и слоновой костью». Расцвечена может быть доска, но не ценность; повисает и «ведь».

**За.** Определение «variatum» перенесено с вещи на её цену. У Валерия (Kübler, с. 3) ясно, к чему относится «enim»: перед этой фразой стоит похвала работе, которую эпитоматор выпустил. Без неё «ведь» словно объясняет название «пинакс».

**Против.** Перевод точен по грамматике, а повисшее «enim» есть и в самой эпитоме. Предложенное «драгоценный материал» словарями не подтверждается: pretium — «цена, ценность», не «материал».

Правки:

- гл. 4, перевод (RU): ~~Ведь её ценность, расцвеченная золотом и слоновой костью, соперничала с восхищением, которое вызывала сама работа.~~ → Она была расцвечена золотом и слоновой костью, и ценность её соперничала с восхищением, которое вызывала сама работа.
- гл. 4, перевод (EN): ~~For its costliness, variegated with gold and ivory, vied with the admiration roused by the workmanship.~~ → It was variegated with gold and ivory, and its costliness vied with the admiration roused by the workmanship.

Источники:

- Zacher 1867, p. 5, ll. 4–5: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n24> — Auro enim et ebore variatum pretium cum sui operis admiratione contenderat
- Iul. Val. 1,4, Kübler 1888, p. 3, ll. 7–10: <https://archive.org/details/iulivalerialexan00vale/page/n38> — opus adeo fabre absolutum, ut artifex manus certasse putaretur ... Auro enim et ebore variatum pretium
- Lewis & Short, s.v. pretium: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — Transf., worth, value, price

## Z13. Гл. 4, английский: agreement читается как «договор»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: tu intuere, quaeso, meam et Philippi congruentiam

Олимпиада просит посмотреть «meam et Philippi congruentiam», то есть сходятся ли их звёзды. Английское «the agreement between me and Philip» читается прежде всего как «договор»; русский перевод снимает двусмысленность вставкой «[звёзд]».

**За.** Льюис и Шорт дают для congruentia только «agreement, harmony, congruity, symmetry». У Валерия Нектанеб в ответ просит гороскоп её или Филиппа (Kübler, с. 3), в греческом он вычисляет, «сходятся ли звёзды» (εἰ συναστρεῖ, Kroll, с. 5).

**Против.** В латыни звёзд нет, и «agreement» — первое словарное значение слова; контекст (Нектанеб сразу берётся за гороскоп) в конце концов подсказывает смысл.

Правки:

- гл. 4, перевод (EN): ~~at the agreement between me and Philip;~~ → at the agreement of [our stars], mine and Philip’s;

Источники:

- Zacher 1867, p. 6: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n25> — tu intuere, quaeso, meam et Philippi congruentiam
- Iul. Val. 1,4, Kübler 1888, p. 3, ll. 20–27: <https://archive.org/details/iulivalerialexan00vale/page/n38> — intuere meam et Philippi congruentiam ... deprome vel tuam vel Philippi genituram
- Ps.-Call. α 1.4, Kroll 1926, p. 5, ll. 9–10: <https://archive.org/details/historiaalexandr00pseu/page/n26> — ψηφίζει τὴν ἑαυτοῦ καὶ τὴν αὐτῆς γέννησιν, εἰ συναστρεῖ
- Lewis & Short, s.v. congruentia: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — agreement, harmony, congruity, symmetry

## Z14. Гл. 4, английский: mathesis без пояснения

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: es Nectanabus ille matheseos sciens?

«Matheseos sciens» — «знаток астрологии». В русском переводе есть пояснение («„математики“ [астрологии]»), в английском осталось одно «mathesis», которое читатель поймёт как математику или не поймёт вовсе.

**За.** У слова в поздней латыни два значения: математика и астрология (Льюис и Шорт: «Astrology: mathesin scire, Spart. Hadr. 16»), здесь второе. Русский и английский тексты должны говорить одно и то же.

**Против.** Дальше в той же реплике и в ответе Нектанеба названы гадание и астрологи, так что смысл можно вывести.

Правки:

- гл. 4, перевод (EN): ~~who is versed in mathesis?~~ → who is versed in mathesis [astrology]?

Источники:

- Lewis & Short, s.v. mathesis: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — The mathematics ... (late Lat.) ... Astrology: mathesin scire, Spart. Hadr. 16
- Страница, гл. 4, русский перевод — знаток „математики“ [астрологии]

## Z15. Гл. 6, английский: чей предвестник

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято** (пункт решал редактор).*

Место: „Praecursor tibi,“ inquit, „deus ipse aderit

«Praecursor tibi deus ipse aderit» передано по-английски как «As your forerunner the god himself will come to you»: выходит, что бог идёт впереди Олимпиады. На деле он сам предваряет своё явление.

**За.** Дательный «tibi» относится к «aderit» («явится к тебе»), и он уже передан словами «to you». Так понимают это место русский перевод и схолия 12; у Валерия змей назван предвестником бога, а не царицы (Kübler, с. 5: «Praecursor tibi dei mox aderit»).

**Против.** «Tibi» можно связать и с «praecursor» («предвестник для тебя»), и тогда «your» допустимо по грамматике.

Правки:

- гл. 6, перевод (EN): ~~As your forerunner the god himself will come to you:~~ → The god himself will come to you as a forerunner:

Источники:

- Zacher 1867, p. 8, ll. 13–14: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n27> — Praecursor tibi, inquit, deus ipse aderit, nam sedenti superveniet draco reptabundus
- Iul. Val. 1,6, Kübler 1888, p. 5, ll. 16–17: <https://archive.org/details/iulivalerialexan00vale/page/n40> — Praecursor tibi, inquit, dei mox aderit. Nam sedenti superveniet draco
- Ps.-Call. α 1.6, Kroll 1926, p. 7, l. 7: <https://archive.org/details/historiaalexandr00pseu/page/n28> — ὁ γὰρ θεὸς οὗτος ἐρχόμενος πρὸς σὲ γίνεται πρῶτον δράκων

## Z16. Гл. 7: curiose — «внимательно» или «с любопытством»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: solo oculo ad superventum opinati dei curiose intendebat

«Curiose intendebat» в гл. 7: по-русски Олимпиада следит за богом «с любопытством», по-английски «intently» — «внимательно». Смыслы разные.

**За.** Первое значение curiose — «mit großer Sorgfalt ... mit großer Aufmerksamkeit», «neugierig» лишь частное (Георгес). Олимпиада исполняет наказ гл. 6 «explora vultum illum»; у Валерия перед этой фразой прямо сказано «secundum monitum», а после неё — что она узнала виденного во сне (Kübler, с. 6).

**Против.** Значение «любопытно» у слова есть, а подглядывание одним глазом из-под покрывала к нему располагает.

Правки:

- гл. 7, перевод (RU): ~~одним только глазом с любопытством следила~~ → одним только глазом внимательно следила

Источники:

- Zacher 1867, p. 9, ll. 3–4: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n28> — operto capite, solo oculo ad superventum opinati dei curiose intendebat
- Iul. Val. 1,7, Kübler 1888, p. 6, ll. 3–6: <https://archive.org/details/iulivalerialexan00vale/page/n41> — secundum monitum ... curiose intendebat viditque illum, quem somno ante praeceperat
- Georges 1913, s.v. curiose: <http://www.zeno.org/Georges-1913/A/curiose> — mit großer Sorgfalt, mit großem Interesse ... mit großer Aufmerksamkeit ... II) insbes.: a) neugierig

## Z17. Гл. 10: «триклиний», как в гл. 20

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: tricliniumque penetrat (ch. 10); inruens triclinium regis (ch. 20)

Одно и то же «triclinium», пиршественный зал Филиппа, в гл. 10 передано как «пиршественный зал», а в гл. 20 как «триклиний».

**За.** Правило страницы — один термин для одного латинского слова; глоссарий ставит на первое место «триклиний», а по-английски в обеих главах «dining hall». В двух сценах герой врывается на пир Филиппа, и общее слово эту связь сохраняет.

**Против.** Оба перевода верны, «пиршественный зал» понятнее на слух; расхождение никого не вводит в заблуждение.

Правки:

- гл. 10, перевод (RU): ~~проникает в пиршественный зал~~ → проникает в триклиний

Источники:

- Zacher 1867, p. 12–13 (гл. 10): <https://archive.org/details/juliivaleriiepi00zachgoog/page/n31> — tricliniumque penetrat reptabundus
- Lewis & Short, s.v. triclinium: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — Transf., a room for eating in, a dining-room, supper-room
- Страница: глоссарий и гл. 20 — триклиний (пиршественный зал); ворвавшись в царский триклиний

## Z18. Гл. 10: «жил с женщиной как супруг»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Interim agebat Philippus cum muliere coniugaliter

«Agebat Philippus cum muliere coniugaliter»: Филипп жил с Олимпиадой как с женой. «Жил с женщиной как супруг» (lived with the woman as husband and wife) звучит так, будто речь о посторонней женщине.

**За.** Mulier в частном значении — «жена» (Льюис и Шорт), и через фразу она названа coniux. По-русски «жить с женщиной» — устойчивое выражение о сожительстве, то есть почти обратное смыслу.

**Против.** Во всём рассказе mulier об Олимпиаде переводится как «женщина», и предыдущая глава кончается словами «он ободрил женщину», так что понять, о ком речь, можно.

Правки:

- гл. 10, перевод (RU): ~~Филипп жил с женщиной как супруг.~~ → Филипп жил с женой по-супружески.
- гл. 10, перевод (EN): ~~Philip lived with the woman as husband and wife.~~ → Philip lived with his wife on conjugal terms.

Источники:

- Zacher 1867, p. 12, ll. 6–10: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n31> — Interim agebat Philippus cum muliere coniugaliter ... coniugem acrius increpanti
- Iul. Val. 1,10, Kübler 1888, p. 8, l. 31: <https://archive.org/details/iulivalerialexan00vale/page/n43> — Igitur agebat interim Philippus cum muliere coniugaliter
- Lewis & Short, s.v. mulier: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — In partic., a wife, opp. to a maid

## Z19. Гл. 11: percunctatus — спрошенный или расспросивший

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: super re visa sciscitans illum. At ille percunctatus respondit

«Super re visa sciscitans illum. At ille percunctatus respondit»: спрошен ли толкователь («на расспросы ответил») или сам расспросил царя, как в переводе («расспросив [обо всём]»)?

**За.** Царь только что спрашивал («sciscitans illum»), и «at ille» вводит ответ спрошенного. Страдательное употребление глагола, в том числе percontatus, в поздней латыни известно: TLL X 1, 1220 даёт Геллия, Апулея, Григория Великого, «Жития юрских отцов». Ни у Валерия, ни в греческом толкователь вопросов не задаёт; русскому переводу понадобилась вставка.

**Против.** Обычно глагол отложительный, и сама эпитома употребляет его так: «percunctansque cognoscit» (гл. 23), «causam percunctans» (гл. 34). Формально «расспросив» возможно.

Правки:

- гл. 11, перевод (RU): ~~Тот, расспросив [обо всём], ответил~~ → Тот на расспросы ответил
- гл. 11, перевод (EN): ~~He, having made inquiry, replied~~ → Thus questioned, he replied

Источники:

- Zacher 1867, p. 14, ll. 10–11: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n33> — accersiri iubet, super re visa sciscitans illum. At ille percunctatus respondit
- TLL X 1, col. 1220, ll. 18–21, s.v. percontor (Hajdú): <https://publikationen.badw.de/de/000094372> — pass. (praeter gerundivum): Gell. 16, 6, 11. Apul. met. 1, 24, 4 ... Greg. M. moral. 2, 6. 3, 25 Vitae patr. Iurens. 76
- Iul. Val. 1,11, Kübler 1888, p. 10, ll. 19–24: <https://archive.org/details/iulivalerialexan00vale/page/n45> — arcessiri iubet eique aperit rem visitatam ... infit regem docere
- Ps.-Call. α 1.11, Kroll 1926, p. 11, ll. 14–15: <https://archive.org/details/historiaalexandr00pseu/page/n32> — ὑφηγεῖται αὐτῷ τὸ γενόμενον. ὁ δὲ πρὸς τοῦτο εἶπεν
- Zacher 1867, гл. 23 и 34 (текстовый слой): <https://archive.org/details/juliivaleriiepi00zachgoog> — percunctansque cognoscit; causam percunctans responsum accepit

## Z20. Гл. 13: кони Лаомедонта и si

*Малое. Нашли: GPT-6.3 Astra. Решение: **отклонено** (пункт решал редактор).*

Место: et si equi fuisse Laomedonti eiusmodi praedicantur

Второе сравнение коня: «et si equi fuisse Laomedonti eiusmodi praedicantur». Предлагают передать «si» словами «если верить тому, что о них рассказывают» и отметить в схолии 24 вариант si qui / si equi.

**За.** Конструкция действительно надломлена, а «si» в переводе отдельным словом не выражено. Большинство рукописей Цахера читает «si qui» (HLABE), «si equi» он взял из R; чтение сомнительно (Zacher, с. 17, аппарат).

**Против.** «Si» здесь не выражает сомнения, а обобщает: «и какие, как рассказывают, были у Лаомедонта». При «si qui» смысл тот же. Оговорка «рассказывают» уже передана: «по преданию», «is said to have had». «If the story about them is true» добавляет недоверие, которого в латыни нет.

**Прежнее решение.** В версии 0.3 похожий вариант независимого перевода («if they really were as told») отклонён по той же причине.

Источники:

- Zacher 1867, p. 17, ll. 6–7 и аппарат: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n36> — et si equi fuisse Laomedonti eiusmodi praedicantur; app.: et si equi R. et si qui HLABE
- Iul. Val. 1,13, Kübler 1888, p. 13, l. 29, аппарат: <https://archive.org/details/iulivalerialexan00vale/page/n48> — si equi Epit. Zach. equi T. si qui P.

## Z21. Гл. 13: «он» — Александр, а не Аристотель

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Место: philosophiae Aristoteles ille Milesius. Erat quidem ille ad omnes litteras peritus, et sibi quisque ludus imperiale quiddam erat meditamentum.

После перечня учителей, который кончается Аристотелем, стоит «Erat quidem ille ad omnes litteras peritus». Речь об Александре, а «Он был сведущ во всех науках» читается как сказанное об Аристотеле.

**За.** У Валерия (Kübler, с. 13) этой фразе предшествует «Igitur ad Alexandrum mens recurrat»; эпитоматор выпустил эти слова, и опора местоимения пропала. В гл. 14 страница в таких случаях уже ставит имя в скобках.

**Против.** Следующая половина фразы об играх и «чём-то царственном» сама показывает, что речь о мальчике; в латыни неясность та же.

Правки:

- гл. 13, перевод (RU): ~~Он был сведущ во всех науках~~ → [Александр] был сведущ во всех науках
- гл. 13, перевод (EN): ~~He was indeed skilled in all letters~~ → [Alexander] was indeed skilled in all letters

Источники:

- Zacher 1867, p. 17, ll. 1–3: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n36> — Aristoteles ille Milesius. Erat quidem ille ad omnes litteras peritus, et sibi quisque ludus
- Iul. Val. 1,13, Kübler 1888, p. 13, ll. 13–17: <https://archive.org/details/iulivalerialexan00vale/page/n48> — Igitur ad Alexandrum mens recurrat. Erat quidem ille ad omnes litteras iam peritus

## Z22. Гл. 14, английский: noveras — «знал»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Место: Conquerendum tibi erat de arte, quam noveras.

«De arte, quam noveras»: noveras значит «знал», а не «узнал прежде». Английское «the art that you had known» намекает, что искусство утрачено.

**За.** Перфект nosco имеет значение настоящего («знаю»), плюсквамперфект — прошедшего (Льюис и Шорт: «Lepidum pulchre noram»). У Валерия та же форма стоит после «est» (Kübler, с. 15), то есть предшествования не выражает. Русский перевод верен: «которое ты знал».

**Против.** По форме это плюсквамперфект, и «had known» — его школьная передача.

**Прежнее решение.** В версии 0.1 форму передали как плюсквамперфект («had known»). Но у nosco перфект значит «знаю», поэтому noveras — «ты знал».

Правки:

- гл. 14, перевод (EN): ~~the art that you had known~~ → the art that you knew

Источники:

- Zacher 1867, p. 19, l. 8: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n38> — Conquerendum tibi erat de arte, quam noveras
- Iul. Val. 1,14, Kübler 1888, p. 15, ll. 15–16: <https://archive.org/details/iulivalerialexan00vale/page/n50> — Conquerendum igitur tibi est de arte ista, quam noveras
- Lewis & Short, s.v. nosco: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — Temp. perf., to have become acquainted with, to have learned, to know

## Z23. Английский: настоящее историческое в гл. 4–14

*Малое. Нашли: Claude Opus 5.6. Решение: **принято решением редактора** (пункт решал редактор).*

Место: Philippus Delphos mittit … responsumque accepit

Латинское настоящее историческое в английском переводе передано двояко: в гл. 4–14 часть глаголов стоит в настоящем (he brings out a board, throws him headlong), с гл. 15 до конца всё в прошедшем. Латынь в гл. 15 манеры не меняет.

**За.** Поиск по всем главам это подтвердил: повествовательные презенсы есть в каждой из глав 4–14 и ни разу с гл. 15. В гл. 4–14 времена к тому же смешаны внутри одного абзаца (Olympias said ... he brings out), и шов заметен при чтении подряд.

**Против.** Ошибки перевода здесь нет, оба способа законны. Настоящее время живее, ближе к латыни и к русскому тексту, где оно сохранено везде.

Правки:

- гл. 4, перевод (EN): ~~he brings out a board~~ → he brought out a board
- гл. 4, перевод (EN): ~~Then he also brings out the seven stars~~ → Then he also brought out the seven stars
- гл. 4, перевод (EN): ~~And at once Nectanebo brings in his own nativity~~ → And at once Nectanebo brought in his own nativity
- гл. 5, перевод (EN): ~~Nectanebo searches for herbs needed to command dreams. When he has picked them and pressed them into juice, he models out of wax the small body of a woman and, inscribing the queen’s name on it, makes a little bed for it, on which the figure is laid; and, lighting lamps beside it, he pours over it the juice of the potent herbs and pronounces a spell~~ → Nectanebo searched for herbs needed to command dreams. When he had picked them and pressed them into juice, he modelled out of wax the small body of a woman and, inscribing the queen’s name on it, made a little bed for it, on which the figure was laid; and, lighting lamps beside it, he poured over it the juice of the potent herbs and pronounced a spell
- гл. 6, перевод (EN): ~~she calls the man to her and tells him the vision~~ → she called the man to her and told him the vision
- гл. 7, перевод (EN): ~~a place is assigned to the magus~~ → a place was assigned to the magus
- гл. 7, перевод (EN): ~~He lays aside the sceptre, climbs onto the bed and consummates the marriage.~~ → He laid aside the sceptre, climbed onto the bed and consummated the marriage.
- гл. 7, перевод (EN): ~~asks the reason for her coming~~ → asked the reason for her coming
- гл. 8, перевод (EN): ~~But Nectanebo prepares a hawk consecrated to him and bids it go to Philip~~ → But Nectanebo prepared a hawk consecrated to him and bade it go to Philip
- гл. 9, перевод (EN): ~~he returns to Macedonia~~ → he returned to Macedonia
- гл. 10, перевод (EN): ~~Nectanebo at once remakes himself and reshapes himself into that serpentine form, but larger, and crawling he penetrates the dining hall~~ → Nectanebo at once remade himself and reshaped himself into that serpentine form, but larger, and crawling he penetrated the dining hall
- гл. 11, перевод (EN): ~~So the king orders Antiphon,~~ → So the king ordered Antiphon,
- гл. 11, перевод (EN): ~~to be summoned, and questions him about what had been seen~~ → to be summoned, and asked him about what had been seen
- гл. 12, перевод (EN): ~~the magus admonishes her again~~ → the magus admonished her again
- гл. 13, перевод (EN): ~~bring the king a horse of remarkable form and say that he comes of the royal herd~~ → brought the king a horse of remarkable form and said that he came of the royal herd
- гл. 13, перевод (EN): ~~And they add: “~~ → And they added: “
- гл. 13, перевод (EN): ~~the orders are carried out~~ → the orders were carried out
- гл. 14, перевод (EN): ~~Olympias at once turns again to Nectanebo and consults him~~ → Olympias at once turned again to Nectanebo and consulted him
- гл. 14, перевод (EN): ~~[Alexander] demands a time. [Nectanebo] promises the evening.~~ → [Alexander] demanded a time. [Nectanebo] promised the evening.
- гл. 14, перевод (EN): ~~throws him headlong~~ → threw him headlong
- гл. 14, перевод (EN): ~~He confesses that it is so~~ → He confessed that it was so
- гл. 14, перевод (EN): ~~he breathes his last~~ → he breathed his last
- гл. 14, перевод (EN): ~~lifts the man onto his shoulders and carries him back to the palace~~ → lifted the man onto his shoulders and carried him back to the palace
- гл. 14, перевод (EN): ~~he tells her everything~~ → he told her everything

Источники:

- Страница, английский текст всех 38 глав (поиск) — And with that word he brings out a board; Philip ... sent to Delphi and received an answer
- Zacher 1867, p. 19 и 21: одинаковая манера латыни: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n40> — improviso impellens praecipitat; animal educit ... tergum quadrupedis insultat

## Z24. Гл. 17: «велел до сих пор держать»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: quem ob vehementiam et saevitudinem dentium hactenus claudi rex pater iussit

«Hactenus claudi rex pater iussit»: конь по приказу царя заперт до сих пор. Русское «велел до сих пор держать взаперти» неуклюже: «до сих пор» не вяжется с совершенным «велел».

**За.** По-русски «до сих пор» требует длящегося действия; «велит держать» его даёт. Английский перевод (has ordered to be kept shut up until now) передаёт именно длящееся состояние.

**Против.** Смысл понятен и сейчас, а латинский перфект «iussit» формально ближе к «велел»: приказ отдан однажды, ещё в гл. 13.

Правки:

- гл. 17, перевод (RU): ~~велел до сих пор держать взаперти~~ → до сих пор велит держать взаперти

Источники:

- Zacher 1867, p. 21, ll. 6–8: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n40> — quem ob vehementiam et saevitudinem dentium hactenus claudi rex pater iussit
- Iul. Val. 1,17, Kübler 1888, p. 19, ll. 19–21: <https://archive.org/details/iulivalerialexan00vale/page/n54> — quem ob vehementiam pariter et saevitudinem dentium hactenus rex claudi pater iussit

## Z25. Схолия 33: Писа — это Олимпийские игры

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: petiit ut sibi Pisas adire liceret gratia quadrigis certandi

Александр просится «Pisas ... quadrigis certandi». Ни перевод, ни схолии к гл. 18–19 не говорят, что это Олимпийские игры; английское «Pisa» читатель примет за итальянскую Пизу.

**За.** Писа — город в Элиде, близ которого проходили Олимпийские игры (Льюис и Шорт). У Валерия сказано прямо: «Pisas apud Olympia certaturo» (Kübler, с. 20, строка 15), но эпитоматор это опустил, и читатель теряет суть эпизода.

**Против.** Во введении эпизод назван «состязанием в Олимпии», в следующей фразе названа Элида, а в схолии 34 — жрец Зевса Олимпийского: внимательный читатель догадается.

Правки:

- гл. 18, схолия 33 (RU): ~~с которым Александр у Валерия плывёт в Элиду.~~ → с которым Александр у Валерия плывёт в Элиду. Писа — город близ Олимпии; у Валерия прямо сказано, что речь об Олимпийских играх (apud Olympia).
- гл. 18, схолия 33 (EN): ~~who in Valerius sails with Alexander to Elis.~~ → who in Valerius sails with Alexander to Elis. Pisa is a town near Olympia; Valerius says outright that the Olympic games are meant (apud Olympia).

Источники:

- Iul. Val. 1,18, Kübler 1888, p. 20, ll. 14–16: <https://archive.org/details/iulivalerialexan00vale/page/n55> — precario petit, ut sibi Pisas apud Olympia certaturo iter largiretur
- Zacher 1867, p. 21 (гл. 18): <https://archive.org/details/juliivaleriiepi00zachgoog/page/n40> — petiit ut sibi Pisas adire liceret gratia quadrigis certandi
- Lewis & Short, s.v. Pisa: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — a city of Elis, on the Alphēus, near which the Olympic games were celebrated

## Z26. Гл. 19, английский: crown, а не wreath

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: corona redimitus repatriat Macedoniam

Награда победителя (corona) по-английски в гл. 18, 20 и 47 названа «crown», а в гл. 19 — «wreath». Это один и тот же венок в трёх главах подряд.

**За.** В гл. 18 Александр едет ради «the crown», в гл. 20 входит «wearing his crown» и кладёт его на голову отца; глоссарий даёт «victor’s crown». По-русски везде «венок».

**Против.** «Wreath» само по себе точнее: corona победителя — венок, а «crown» напоминает о царском венце; «crowned with the wreath» передаёт и глагол redimitus.

Правки:

- гл. 19, перевод (EN): ~~crowned with the wreath~~ → wearing the victor’s crown

Источники:

- Страница, английский текст гл. 18, 19, 20, 47 и глоссарий — out of desire for the crown; crowned with the wreath; wearing his crown
- Lewis & Short, s.v. corona: <https://github.com/PerseusDL/lexica/blob/master/CTS_XML_TEI/perseus/pdllex/lat/ls/lat.ls.perseus-eng2.xml> — a garland, chaplet, wreath ... As emblem of royalty, a crown

## Z27. Гл. 22, английский: что скрывает Олимпиада

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: Quamvis enim ipsa clam habeas quid commerueris

Гл. 22: Александр говорит матери, что она скрывает свою вину. По-английски вышло, будто она скрывает «то, чего заслужила».

**За.** Commereo здесь «провиниться, совершить проступок» (Georges, s. v., II; Lewis & Short с тем же примером из Теренция). В греческом прямо τὸ ἁμάρτημα, «проступок» (Kroll, с. 22), а несколькими строками выше тот же глагол уже переведён «how have we both offended».

**Против.** У глагола есть и значение «заслужить», а русское «чем ты это заслужила» подразумевает вину и передаёт смысл верно.

Правки:

- гл. 22, перевод (EN): ~~keep secret what you have deserved~~ → keep secret how you have offended

Источники:

- Georges 1913, s.v. commereo: <http://www.zeno.org/Georges-1913/A/commereo> — begehen, verschulden ... quid commerui aut peccavi? Ter.
- Lewis & Short, s.v. commereo: <https://github.com/PerseusDL/lexica> — quid commerui aut peccavi?
- Kroll 1926, p. 22, l. 8: <https://archive.org/details/historiaalexandr00pseu> — τὸ ἁμάρτημα
- Kübler 1888, p. 25, ll. 18-20: <https://archive.org/details/iulivalerialexan00vale> — quid commerueris

## Z28. Гл. 22, английский: me … I who urge

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

Место: cuius memet testem habes, qui tibi suadeo, ut te reddas marito

Гл. 22: в английской фразе «you have me as witness — I who urge you» нарушено согласование: после «me» стоит «I».

**За.** В латыни придаточное зависит прямо от «меня»: «cuius memet testem habes, qui tibi suadeo». По-английски нужен тот же падеж.

**Против.** Предложенное «of which I am the witness» разошлось бы с примечанием 39, где процитированы слова перевода «of which you have me as witness».

Правки:

- гл. 22, перевод (EN): ~~ — of which you have me as witness — I who urge you to return to your husband~~ → , of which you have me as witness, me who urge you to return to your husband

Источники:

- Zacher 1867, p. 25, ll. 2-4: <https://archive.org/details/juliivaleriiepi00zachgoog> — cuius memet testem habes, qui tibi suadeo, ut te reddas marito

## Z29. Гл. 22, английский: «не гневайся» или «не тревожься»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: Quaeso, mi mater, ne movearis super his, quae in te rex maritus egerat

Гл. 22: по-русски Александр просит мать «не гневайся», по-английски — «не тревожься» (do not be troubled). Версии расходятся.

**За.** В греческом стоит Μὴ ἀγανάκτει, «не негодуй» (Kroll, с. 22, стк. 7), а сама эпитома дальше говорит о примирении «post iram». Georges, s. v. moveo, знает и значение «возмутить, вывести из себя».

**Против.** Латинское «ne movearis» само по себе нейтрально («не волнуйся»), и английский перевод словарно допустим.

**Прежнее решение.** В версии 0.3 русский текст исправили на «не гневайся», а английский сочли приемлемым и оставили.

Правки:

- гл. 22, перевод (EN): ~~do not be troubled about what the king~~ → do not be angry at what the king

Источники:

- Kroll 1926, p. 22, l. 7: <https://archive.org/details/historiaalexandr00pseu> — Μὴ ἀγανάκτει
- Georges 1913, s.v. moveo: <http://www.zeno.org/Georges-1913/A/moveo> — jmd. aufreizen, empören, in Harnisch bringen
- Zacher 1867, p. 25: <https://archive.org/details/juliivaleriiepi00zachgoog> — post iram integrationem

## Z30. Гл. 23: дань за землю и воду

*Существенное. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Место: pro tributo atque censu, terrae scilicet et aquae. Miratur Alexander et petendi morem et titulum

Гл. 23, послы Дария: в переводе земля и вода — это сама дань. По латыни, у Валерия и в греческом дань берут за землю и воду, поэтому Александр и спрашивает, не торгуют ли персы стихиями.

**За.** У Валерия это «pretium scilicet aquae atque terrae», «плата за воду и землю» (Kübler, с. 26), в греческом на вопрос «за что подати?» отвечают «за землю вашу» (Kroll, с. 22–23). Родительный предмета обложения обычен («tributum capitis»), а titulus значит и «основание, предлог» (Georges; Lewis & Short).

**Против.** У Геродота (6, 48) земля и вода — сами знаки покорности. Родительный можно понять и как пояснение («а именно земля и вода»), а titulus — как «название»; о деньгах эпитома прямо не говорит.

Правки:

- гл. 23, перевод (RU): ~~прибывшее за данью и податью, а именно — за землёй и водой. Александр дивится и самому обычаю такого требования, и его названию и сказал~~ → прибывшее взыскать дань и подать, а именно за землю и воду. Александр дивится и самому обычаю такого требования, и его основанию и сказал
- гл. 23, перевод (EN): ~~who had come for tribute and tax, namely earth and water. Alexander wondered both at the custom of demanding this and at its name, and said~~ → who had come to collect tribute and tax, namely for earth and water. Alexander wondered both at the custom of demanding this and at the grounds for it, and said
- гл. 23, схолия 42 (RU): ~~традиционное персидское требование покорности (ср. Геродот, 6, 48).~~ → традиционное персидское требование покорности (ср. Геродот, 6, 48); в романе это уже подать за землю и воду (у Валерия — «pretium», «плата»).
- гл. 23, схолия 42 (EN): ~~the traditional Persian demand for submission (cf. Herodotus 6.48).~~ → the traditional Persian demand for submission (cf. Herodotus 6.48); the Romance makes of it a tax for earth and water (in Valerius ‘pretium’, ‘price’).
- гл. 23, схолия 42 (источники) (EN): ~~Hdt. 6.48~~ → Hdt. 6.48; Iul. Val. 1,23 (Kübler 1888, p. 26)
- глоссарий (RU): ~~дань и подать — «земля и вода»~~ → дань и подать за землю и воду
- глоссарий (EN): ~~tribute — 'earth and water'~~ → tribute and tax for earth and water

Источники:

- Kübler 1888, p. 26, ll. 20-24: <https://archive.org/details/iulivalerialexan00vale> — pretium scilicet aquae atque terrae; his enim nominibus subiectos obsequi sibi Persae deposcunt
- Kroll 1926, p. 22, l. 24 - p. 23, l. 1: <https://archive.org/details/historiaalexandr00pseu> — Ὑπὲρ τίνος ... ἀπαιτοῦσι τοὺς φόρους; ... Τῆς γῆς ὑμῶν
- Zacher 1867, pp. 25-26: <https://archive.org/details/juliivaleriiepi00zachgoog> — pro tributo atque censu, terrae scilicet et aquae
- Georges 1913, s.v. titulus: <http://www.zeno.org/Georges-1913/A/titulus> — der äußerliche Grund, die Ursache, der Vorwand
- Digesta 50.15.8.7: <https://www.thelatinlibrary.com/justinian/digest50.shtml> — tributum his remisit capitis

## Z31. Гл. 35: «посланцы», а не «посредники»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Место: missisque internuntiis litteras eis huiuscemodi iussit deferri

Гл. 35: письмо Александра тирийцам везут «посредники», хотя это обычные посланцы.

**За.** Internuntius значит и «посредник», и «вестник, посланец» (Georges; Lewis & Short). Здесь они лишь доставляют письмо и ниже названы «legatos», «послами»; в английском уже «messengers».

**Против.** В гл. 24 то же слово верно переведено «посредники», и единообразие при замене теряется; но там они действительно посредничают.

Правки:

- гл. 35, перевод (RU): ~~отправив посредников~~ → отправив посланцев

Источники:

- Georges 1913, s.v. internuntius: <http://www.zeno.org/Georges-1913/A/internuntius> — Zwischenträger ... Unterhändler ... Bote, Botin, Vermittler
- Lewis & Short, s.v. internuntius: <https://github.com/PerseusDL/lexica> — a mediator, messenger, go-between

## Z32. Гл. 37, английский: bear witness … not proof

*Малое. Нашли: Claude Opus 5.6. Решение: **принято** (пункт решал редактор).*

Место: quae arrogantiae quidem vanitatisque habent testimonium, non confidentiae probationem

Гл. 37: в английском «bear witness to ..., not proof of confidence» глагол не подходит ко второму дополнению.

**За.** В латыни один глагол при двух дополнениях: «habent testimonium ... non ... probationem». «Give evidence ... not proof» сохраняет это строение и звучит естественно.

**Против.** Смысл понятен и сейчас; это правка стиля, а не ошибки перевода.

Правки:

- гл. 37, перевод (EN): ~~They bear witness to arrogance and vanity, not proof of confidence.~~ → They give evidence of arrogance and vanity, not proof of confidence.

Источники:

- Zacher 1867, p. 31: <https://archive.org/details/juliivaleriiepi00zachgoog> — arrogantiae quidem vanitatisque habent testimonium, non confidentiae probationem

## Z33. Гл. 38: abiectus — «презренный»

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято** (пункт решал редактор).*

Место: abiecto cuidam ac latroni Alexandro

Гл. 38: Александр с насмешкой повторяет слова Дария о нём: «некий отверженный разбойник». Латинское abiectus здесь значит «презренный, низкий», а не «изгнанный».

**За.** Georges, s. v. abiectus, II c: «презренный, низкий» (contemptus, abiectus, Cic.); Lewis & Short, s. v. contemptus, приводит «contemptus et abiectus homo» из Цицерона. Никто Александра не изгонял.

**Против.** «Отверженный» по-русски может значить и «презираемый», так что грубой ошибки нет; английское «outcast» сбивает сильнее.

Правки:

- гл. 38, перевод (RU): ~~у некоего отверженного разбойника Александра~~ → у некоего презренного разбойника Александра
- гл. 38, перевод (EN): ~~a certain outcast and brigand, Alexander~~ → a certain low fellow and brigand, Alexander

Источники:

- Georges 1913, s.v. abiectus: <http://www.zeno.org/Georges-1913/A/abiectus> — in moral. Beziehung, verächtlich, verworfen, contemptus, abiectus, Cic.
- Lewis & Short, s.v. contemno (contemptus): <https://github.com/PerseusDL/lexica> — contemptus et abjectus homo
- Zacher 1867, p. 32: <https://archive.org/details/juliivaleriiepi00zachgoog> — abiecto cuidam ac latroni Alexandro

## Z34. Гл. 39 и 46: boni consulere

*Существенное. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Boni igitur consulas, et quam primum cum exercitu potentissimo eidem obviabis

Гл. 39 и 46: «Прими же это благосклонно» стоит там, где говорящий советует: «ты поступишь правильно, если...». Сатрапы торопят Дария с войском, а не просят принять их слова милостиво.

**За.** В гл. 39 греческий оригинал даёт καλῶς οὖν ποιήσεις ... παραγενόμενος, «хорошо сделаешь, если явишься» (Kroll, с. 44). Сама эпитома пишет «ut sciatis vos boni consulturos, si praeceptis nostris ... operam commodetis» (II 1, Zacher, с. 38): «принять благосклонно» здесь невозможно. То же у Валерия (Kübler, с. 31 и 90) и у Апулея (Met. 8, 9).

**Против.** Обычное словарное значение — «принять благосклонно, удовольствоваться» (Georges; Lewis & Short), и TLL (IV, 580) ставит эти места Валерия в общий ряд, не выделяя особого значения. Для гл. 46 греческая параллель с καλῶς ποιήσεις не найдена.

**Прежнее решение.** В версии 0.3 вариант независимого перевода («take good counsel») отклонили: считалось, что оборот значит только «принять благосклонно». Новое: греческий оригинал гл. 39 и место самой эпитомы (II 1), где такой смысл невозможен.

Правки:

- гл. 39, перевод (RU): ~~Прими же это благосклонно и как можно скорее выступи против него с могущественнейшим войском~~ → Так что ты хорошо сделаешь, если как можно скорее выступишь против него с могущественнейшим войском
- гл. 39, перевод (EN): ~~Take this, then, in good part, and as soon as possible go to meet him with a most powerful army.~~ → You will do well, then, to go to meet him as soon as possible with a most powerful army.
- гл. 46, перевод (RU): ~~Прими же это благосклонно и отступись~~ → Будь же благоразумен и отступись
- гл. 46, перевод (EN): ~~Take this in good part, then, and desist~~ → Be well advised, then, and desist

Источники:

- Kroll 1926, p. 44, ll. 13-14: <https://archive.org/details/historiaalexandr00pseu> — καλῶς οὖν ποιήσεις ... παραγενόμενος
- Zacher 1867, p. 38, ll. 11-12: <https://archive.org/details/juliivaleriiepi00zachgoog> — ut sciatis vos boni consulturos, si praeceptis nostris libenter operam commodetis
- Zacher 1867, p. 33, ll. 7-9 and app.: <https://archive.org/details/juliivaleriiepi00zachgoog> — Boni igitur consulas, et quam primum ... obviabis; app.: Boni corrigiert in Bene L.
- Kübler 1888, p. 52, l. 7; p. 63, l. 8: <https://archive.org/details/iulivalerialexan00vale> — Boni igitur consules, quamprimumque ... obviabis; Boni igitur consules ac facesses
- Kübler 1888, p. 31, ll. 26-27: <https://archive.org/details/iulivalerialexan00vale> — quod boni Carthago consuleret, si aut melior hostibus foret
- Apuleius, Met. 8.9: <https://www.thelatinlibrary.com/apuleius/apuleius8.shtml> — Boni ergo et optimi consules, si luctui
- TLL IV, col. 580 (open access, OCR text): <https://thesaurus.badw.de/tll-digital/tll-open-access.html> — boni vos -uros, si ... commodetis
- Georges 1913, s.v. consulo: <http://www.zeno.org/Georges-1913/A/consulo> — gut aufnehmen, mit etw. vorlieb nehmen

## Z35. Схолия 60: «Красное море» древних

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: militesque cunctos ferro vinctos ad rubri maris ulteriora transduci

Гл. 39: Дарий велит отправить солдат Александра «за Красное море». Читатель подумает о море между Египтом и Аравией, а древние называли так и Персидский залив с Индийским океаном.

**За.** Georges, s. v. ruber: rubrum mare — «Аравийский и Персидский залив»; так же Исидор (Etym. 13, 17). По Геродоту (3, 93), на острова этого моря персидский царь отправлял ссыльных, и в греческом тексте романа солдат ссылают туда жить (Kroll, с. 44).

**Против.** Сам перевод верен, а вставка [Эритрейского] в текст, который читают вслух, лишняя.

**Прежнее решение.** В версии 0.3 оба понимания ulteriora признаны допустимыми, перевод оставлен. Теперь речь только о пояснении в схолии.

Правки:

- гл. 39, схолия 60 (RU): ~~опущено и завоевание Сирии.~~ → опущено и завоевание Сирии. «Красным морем» древние называли и Персидский залив с Индийским океаном; на его острова, по Геродоту (3, 93), персидский царь отправлял ссыльных.
- гл. 39, схолия 60 (EN): ~~the conquest of Syria is also omitted.~~ → the conquest of Syria is also omitted. The ancients’ ‘Red Sea’ took in the Persian Gulf and the Indian Ocean; to its islands, says Herodotus (3.93), the Persian king sent deportees.
- гл. 39, схолия 60 (источники) (EN): ~~Iul. Val. 1,39 (Kübler 1888, pp. 51–52)~~ → Iul. Val. 1,39 (Kübler 1888, pp. 51–52); Hdt. 3.93; Isid. Etym. 13.17

Источники:

- Georges 1913, s.v. ruber: <http://www.zeno.org/Georges-1913/A/ruber> — das Rote Meer, der Arabische u. Persische Meerbusen
- Herodotus 3.93 (Macaulay): <https://lexundria.com/hdt/3.93/mcly> — the islands of the Erythraian Sea, where the king settles those who are called the "Removed"
- Isidore, Etym. 13.17.4: <https://www.thelatinlibrary.com/isidore/13.shtml> — in duos sinus scinditur ... Persicus ... Arabicus
- Kroll 1926, p. 44, ll. 5-6: <https://archive.org/details/historiaalexandr00pseu> — εἰς ἐρυθρὰν θάλασσαν οἰκῆσαι

## Z36. Гл. 46: английское and в русской строке

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Гл. 46: в русской строке параллелей стоит английское «and».

**За.** Опечатка видна в самой строке: «Псевдо-Каллисфен α 1.46 and 1.46a».

**Против.** Возражений нет.

Правки:

- гл. 46, строка параллелей (RU): ~~Псевдо-Каллисфен α 1.46 and 1.46a~~ → Псевдо-Каллисфен α 1.46 и 1.46a

Источники:

- Published page, parallels of ch. 46: <stage2/published.json> — Псевдо-Каллисфен α 1.46 and 1.46a

## Z37. Гл. 29: номер главы у Кролля

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением**.*

Место: pergit Lycaoniam, cui nunc recens aetas Lucaniae nomen dedit

Гл. 29: параллель «Псевдо-Каллисфен α 1.29» по изданию Кролля не найти. У него этот рассказ стоит в 1.26.3–6, а номер 29 — из издания Мюллера.

**За.** У Кролля Ликаония, Сицилия, Эмилий и Карфаген стоят на с. 26–27 в гл. 26, после которой сразу идёт гл. 30. ΚΕΦ. ΚΘ′ (29) — у Мюллера, с. 30.

**Против.** Номер 29 сам по себе законен (Мюллер), а страница Кролля в примечании 48 указана почти верно.

Правки:

- гл. 29, строка параллелей (RU): ~~Псевдо-Каллисфен α 1.29~~ → Псевдо-Каллисфен α 1.26.3–6 (у Мюллера 1.29)
- гл. 29, схолия 48 (источники) (EN): ~~Ps.-Call. α 1.29 (Kroll 1926, p. 26 and apparatus)~~ → Ps.-Call. α 1.26.3–6 (Kroll 1926, pp. 26–27 and apparatus)
- введение (RU): ~~греческой редакции α в издании В. Кролля.~~ → греческой редакции α в издании В. Кролля (кроме гл. 29: у Кролля это 1.26.3–6).
- введение (EN): ~~W. Kroll’s edition of the Greek recension α.~~ → W. Kroll’s edition of the Greek recension α (except ch. 29, which is 1.26.3–6 in Kroll).

Источники:

- Kroll 1926, pp. 26-27 and app.: <https://archive.org/details/historiaalexandr00pseu> — Hinc deflectit B′ solus tradens c. 27 sq.
- Müller 1846, p. 30: <https://archive.org/details/anabasisetindic00mlgoog> — ΚΕΦ. ΚΘ′

## Z38. Гл. 47: двойной номер XLVI в изданиях

*Малое. Нашли: GPT-6.3 Astra. Решение: **отклонено** (пункт решал редактор).*

Место: Deinde Thebani

Гл. 47: в изданиях Мюллера и Кюблера эта глава повторно помечена XLVI. Предложено сказать об этом в строке параллелей.

**За.** У Мюллера на с. 53 и на полях у Кюблера на с. 64 действительно второй раз стоит XLVI; это отмечает и Цахер в аппарате на с. 36. Кто ищет 1,47 у Кюблера, номера 47 не найдёт.

**Против.** Номер 1,47 общепринят, у Кролля стоит именно 47 (с. 62), а примечания 70 и 71 дают точную страницу Кюблера. Для читателя перевода это лишняя подробность.

Источники:

- Müller 1846, p. 53: <https://archive.org/details/anabasisetindic00mlgoog> — XLVI
- Kübler 1888, p. 64, l. 7, margin: <https://archive.org/details/iulivalerialexan00vale> — XLVI
- Zacher 1867, p. 36, app.: <https://archive.org/details/juliivaleriiepi00zachgoog> — in der Müllerschen ausgabe wiederum als sechsundvierzigstes bezeichnet
- Kroll 1926, p. 62, l. 8: <https://archive.org/details/historiaalexandr00pseu> — 47

## Z39. Схолия 1: есть и более полный латинский текст

*Существенное. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Denique mundialia elementa ei parebant

Схолия 1 говорит, что для гл. 1–3 сравнивать можно «только с греческим». Но оксфордская переработка сохранила здесь более полный латинский текст, и само вступление это признаёт.

**За.** В оксфордской рукописи: «in peregrina profectus est lustratisque invisitatioribus terris appulit… in Macedoniae locum, cui Pella ex veteri nomen est» (Силье, с. 2; Цахер, с. 3, аппарат, C). Это близко отвечает греческому «πολλὰ δὲ περινοστήσας ἔθνη εἰς Πέλλην» (Кролль, с. 3), а в эпитоме стоит только «appulit Macedoniae».

**Против.** Самого Валерия в этих главах нет, и Силье (с. XVII) оговаривает, что о происхождении первых двух вставок утверждать нельзя. Оксфордских добавлений здесь всего два.

Правки:

- гл. 1, схолия 1 (RU): ~~Поэтому сравнивать можно только с греческим: в α 1.1 Нектанеб~~ → Поэтому сравнивать приходится с греческим; более полный латинский текст местами сохранила лишь расширенная оксфордская переработка эпитомы. В α 1.1 Нектанеб
- гл. 1, схолия 1 (EN): ~~So the only comparison is with the Greek: in α 1.1 Nectanebo~~ → So the comparison has to be with the Greek; only the expanded Oxford reworking of the Epitome keeps a fuller Latin text in places. In α 1.1 Nectanebo
- гл. 1, схолия 1 (источники) (EN): ~~Kübler 1888, praef. and p. 1 (app. p. 2)~~ → Kübler 1888, praef. and pp. 1–2 with app.; Cillié 1905, pp. 1–2

Источники:

- Cillié 1905, p. 2: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n40.jpg> — O (inter opum et amictus): in peregrina profectus est lustratisque invisitatioribus terris appulit tandem in Macedoniae locum, cui Pella ex veteri nomen est
- Zacher 1867, p. 3 app.: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n22.jpg> — in peregrina profectus est lustratisque inuisitatioribus terris appulit in Macedoniae locum cui pella ex veteri nomen est. C.
- Kroll 1926, p. 3, ll. 6-7: <https://archive.org/download/historiaalexandr00pseu/page/n24.jpg> — πολλὰ δὲ περινοστήσας ἔθνη εἰς Πέλλην τῆς Μακεδονίας παρεγένετο
- Kübler 1888, p. XXV: <https://archive.org/download/iulivalerialexan00vale/page/n28.jpg> — codicem Oxoniensem ad librum Iulii Valerii emendandum multum conferre

## Z40. Схолия 1: палимпсест «читается», а не «начинается»

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

В схолии 1 сказано, что Туринский палимпсест «начинается» словами «longe celebratior» в гл. 4. На деле с них начинается лишь то, что удалось прочесть.

**За.** Кюблер, с. 2, аппарат: «incipiunt ea, quae legi in codice rescripto»; с. XIV и XVI: листы VIII a–b и XXXV c–d содержали начало книги, но не читаются. Его «caput primum» и начало второй главы — это гл. 1–3 по счёту Мюллера и Цахера, а не гл. 1–2, как в предложенной правке.

**Против.** Для читателя итог тот же: текста Валерия для гл. 1–3 нет.

Правки:

- гл. 1, схолия 1 (RU): ~~Туринский палимпсест начинается лишь словами «longe celebratior» в гл. 4~~ → Туринский палимпсест читается лишь со слов «longe celebratior» в гл. 4
- гл. 1, схолия 1 (EN): ~~the Turin palimpsest begins only at ‘longe celebratior’ in ch. 4~~ → the Turin palimpsest is legible only from ‘longe celebratior’ in ch. 4

Источники:

- Kübler 1888, p. 2 app.: <https://archive.org/download/iulivalerialexan00vale/page/n37.jpg> — A verbis longe celebratior incipiunt ea, quae legi in codice rescripto Taurinensi
- Kübler 1888, p. XIV: <https://archive.org/download/iulivalerialexan00vale/page/n17.jpg> — nihil cognovi; continebant finem capitis primi et initium capitis alterius libri I
- Kübler 1888, p. XVI: <https://archive.org/download/iulivalerialexan00vale/page/n19.jpg> — paene lacera sunt nec legi possunt; continebant caput primum libri I

## Z41. Схолия 1: фигурки оживают и в β

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

Место: praecantamina loquebatur, quibus vocaret deos superos inferosque

По схолии 1, фигурки оживают лишь в армянской версии. Но это есть и в β; там же, как и в армянской версии, призываются подземные демоны.

**За.** Кролль, с. 1, аппарат: «Arm. (cf. Val. B′) καὶ ἔμπνοα ἐγίγνετο τὰ ἀνθρωπάρια… in B′ Arm. invocat… τοὺς καταχθονίους δαίμονας». Текст β у Мюллера (с. 2): «τῇ ἐπῳδῇ ἔμπνοα ἐγίνοντο τὰ ἀνθρωπάρια».

**Против.** Сказанное в схолии не ложно, а неполно, и β в ней уже названа в связи с водой из источника.

Правки:

- гл. 1, схолия 1 (RU): ~~Фигурки оживают и в армянской версии, но не в α.~~ → Оживающие фигурки и обращение к подземным силам есть также в β и в армянской версии, но не в α.
- гл. 1, схолия 1 (EN): ~~The figures also come alive in the Armenian version, but not in α.~~ → The figures that come alive and the appeal to powers below the earth are also found in β and in the Armenian version, but not in α.

Источники:

- Kroll 1926, p. 1 app. ad l. 14: <https://archive.org/download/historiaalexandr00pseu/page/n22.jpg> — add. Arm. (cf. Val. B′) καὶ ἔμπνοα ἐγίγνετο τὰ ἀνθρωπάρια … in B′ Arm. invocat θεοὺς τῶν ἐπῳδῶν … καὶ τοὺς καταχθονίους δαίμονας
- Müller 1846, Ps.-Call. p. 2: <https://archive.org/download/arrianianabasis00dbgoog/page/n574.jpg> — τοὺς καταχθονίους δαίμονας. Καὶ τῇ ἐπῳδῇ ἔμπνοα ἐγίνοντο τὰ ἀνθρωπάρια ἐν τῇ λεκάνῃ

## Z42. Схолии 3, 21 и 22: страницы Кролля

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: Quodam igitur tempore nuntiatum est ei

Три ссылки на страницы Кролля неточны: в схолиях 3, 21 и 22.

**За.** По изображениям страниц: «ἐκπλωρατόρων… κατασκόπων» — с. 1, стк. 19–20, ответ царя — с. 2; α 1.11 целиком на с. 11 (стк. 6–21); α 1.12 — с. 12, стк. 1, до с. 13, стк. 12.

**Против.** Возражений по существу нет.

Правки:

- гл. 2, схолия 3 (источники) (EN): ~~(Kroll 1926, p. 2)~~ → (Kroll 1926, pp. 1–2)
- гл. 11, схолия 21 (источники) (EN): ~~(Kroll 1926, pp. 10–11)~~ → (Kroll 1926, p. 11)

Источники:

- Kroll 1926, p. 1, ll. 19-20: <https://archive.org/download/historiaalexandr00pseu/page/n22.jpg> — ἐκ τῶν παρὰ Ῥωμαίοις καλουμένων ἐκπλωρατόρων, παρὰ δὲ τοῖς Ἕλλησι κατασκόπων
- Kroll 1926, p. 11, l. 6: <https://archive.org/download/historiaalexandr00pseu/page/n32.jpg> — Μετ’ ὀλίγας δὲ παντελῶς ἡμέρας ἔν τινι συμφύτῳ τόπῳ
- Kroll 1926, p. 12, l. 1: <https://archive.org/download/historiaalexandr00pseu/page/n33.jpg> — Τοῦ δὲ [τοκετοῦ] χρόνου τῆς κυήσεως πληρωθέντος
- Kroll 1926, p. 13, ll. 10-13: <https://archive.org/download/historiaalexandr00pseu/page/n34.jpg> — ὥστε τὸν πάντα κόσμον συγκινηθῆναι. Πρὸς ταῦτα Φίλιππος εἶπεν

## Z43. Схолия 4: аланы, L и форма Ὀξύδρακες

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Alanos

Из схолии 4 следует, что «аланы» — особенность латинского текста, а ζαλβοί — чтение β. Но аланы есть и в сирийской версии, а в β стоит Ἀζανοί: рукопись L здесь ещё следует α.

**За.** Кролль, с. 2, аппарат: «ζαλβοὶ AL Ἀζανοί Arm. B′ Alanos Val. Syr.»; с. V: L до с. 6, стк. 19 «eundem quem A textum exhibet». В тексте Кролля стоит Ὀξύδρακες, а не Ὀξυδράκαι; в самой рукописи A — ὀξύδραμες, вопреки цитате одного из рецензентов.

**Против.** Схолия не утверждает прямо, что аланов добавил латинский текст, а Ὀξυδράκαι — обычная греческая форма имени (Арриан).

Правки:

- гл. 2, схолия 4 (RU): ~~рукопись A (α) и лейденская рукопись L (β) дают ζαλβοί; формы Oxydracontas и Eunomitas искажены (греч. Ὀξυδράκαι, Εὐωνυμῖται).~~ → рукопись A (α) и лейденская рукопись L, которая здесь ещё следует α, дают ζαλβοί, β и армянская версия — Ἀζανοί; аланы есть и в сирийской версии. Формы Oxydracontas и Eunomitas искажены (греч. Ὀξύδρακες, Εὐωνυμῖται).
- гл. 2, схолия 4 (EN): ~~manuscript A (α) and the β manuscript L have ζαλβοί; the forms Oxydracontas and Eunomitas are corrupt (Greek Ὀξυδράκαι, Εὐωνυμῖται).~~ → manuscript A (α) and the Leiden manuscript L, which here still follows α, have ζαλβοί, while β and the Armenian version have Ἀζανοί; the Alans are also in the Syriac version. The forms Oxydracontas and Eunomitas are corrupt (Greek Ὀξύδρακες, Εὐωνυμῖται).
- глоссарий (EN): ~~Greek Ὀξυδράκαι; the Latin form is corrupt.~~ → Greek Ὀξύδρακες; the Latin form is corrupt.
- гл. 2, схолия 4 (RU): ~~индийцы есть ещё в армянской версии.~~ → индийцы есть ещё в β и в армянской версии.
- гл. 2, схолия 4 (EN): ~~the Indians are found in the Armenian version as well.~~ → the Indians are found in β and the Armenian version as well.
- гл. 2, схолия 4 (источники) (EN): ~~Kroll 1926, p. 2, app.~~ → Kroll 1926, p. 2, app.; β: Müller 1846, Ps.-Call. pp. 2–3

Источники:

- Kroll 1926, p. 2 app.: <https://archive.org/download/historiaalexandr00pseu/page/n23.jpg> — ζαλβοὶ AL Ἀζανοί Arm. B′ Alanos Val. Syr.; 2 ὀξύδραμες A Oxidrakes Leo B′ Ὀξυδάρκαι Arm. Oxydracontas Val. om. L
- Kroll 1926, pp. V-VI: <https://archive.org/download/historiaalexandr00pseu/page/n10.jpg> — Is enim initio usque ad p. 6, 19 eundem quem A textum exhibet, tum ad B devertitur
- E. A. W. Budge, The History of Alexander the Great, Cambridge 1889, перевод сирийской версии (текстовый слой скана): <https://archive.org/details/bub_gb__14LmFqhc8QC> — the Alani
- Müller 1846, Ps.-Call. pp. 2–3 (β): <https://archive.org/details/arrianianabasis00arrigoog/page/n571/mode/1up> — Ἰνδοὶ, Εὐωνυμῖται, Ὀξύδρακες, Ἴβηρες, Καύκωνες, Ἀελλόποδες, Βόσποροι, Βασταρνοὶ, Ἀζανοὶ, Χάλυβες

## Z44. Схолия 12: что осталось от превращений

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

Место: Praecursor tibi deus ipse aderit … explora vultum illum, quem iam in somnio praevidisti, si is erit

Примечание говорит, что от перечня превращений бога в эпитоме остался «лишь наказ проверить, тот ли это лик», и называет фразу Валерия «Aderit tamen ipse etiam ad te deus» предыдущей. Но первый облик, змей, в эпитоме тоже есть, а между двумя фразами Валерия стоят согласие и обещание царицы.

**За.** В α первым в перечне назван змей (γίνεται πρῶτον δράκων, Кролль, с. 7, стк. 7), и в эпитоме он сохранён: «superveniet draco reptabundus». Наказ всмотреться в лик соответствует другой фразе, которая есть в β и в армянской версии (ὃν εἶδες ἐν ὀνείρῳ, аппарат Кролля к стк. 13; Мюллер, с. 6, прим. 20). «Aderit tamen…» стоит у Кюблера на с. 5, стк. 8, а «Praecursor…» — в стк. 16, уже в следующей реплике Нектанеба.

**Против.** Перечень в α кончается явлением бога в человеческом облике «с моими чертами», и проверку лика можно считать далёким отзвуком этого последнего звена; стяжение фраз возможно и через реплику.

Правки:

- гл. 6, схолия 12 (RU): ~~стяжение с предыдущей фразой Валерия~~ → стяжение с более ранней фразой Валерия
- гл. 6, схолия 12 (RU): ~~в эпитоме от него остался лишь наказ проверить, тот ли это лик, что был во сне.~~ → в эпитоме, как и у Валерия, от него остался лишь змей, а наказ проверить, тот ли это лик, что был во сне, соответствует словам β и армянской версии о боге, «которого ты видела во сне».
- гл. 6, схолия 12 (EN): ~~a conflation with Valerius’ preceding sentence~~ → a conflation with an earlier sentence of Valerius
- гл. 6, схолия 12 (EN): ~~in the epitome all that remains of it is the instruction to check whether the face is the one seen in the dream.~~ → in the Epitome, as in Valerius, only the serpent is left of it, while the instruction to check whether the face is the one seen in the dream corresponds to words in β and the Armenian version about the god ‘whom you saw in the dream’.

Источники:

- Ps.-Call. α 1.6, Kroll 1926, p. 7, ll. 7–10 and app. to l. 13: <https://archive.org/details/historiaalexandr00pseu/page/n28/mode/1up> — γίνεται πρῶτον δράκων … Arm. (Val. B′): πάλιν ὁρᾷς τὸν θεόν, ὃν εἶδες ἐν ὀνείρῳ εἰσελθόντα πρός σε
- Iul. Val. 1,6, Kübler 1888, p. 5, ll. 8–17: <https://archive.org/details/iulivalerialexan00vale/page/n40/mode/1up> — Aderit tamen ipse etiam ad te deus. … Probat id promissi regina … Tum addidit ille: Praecursor tibi, inquit, dei mox aderit
- Zacher 1867, p. 8, ll. 13–17: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n27/mode/1up> — nam sedenti superveniet draco reptabundus … explora vultum illum
- Müller 1846, Ps.-Call. p. 6 and n. 20: <https://archive.org/details/arrianianabasis00arrigoog/page/n575/mode/1up> — καὶ ὅρα τὸν θεὸν, ὃν εἶδες ἐν ὀνείρῳ … similiter in latinis explora vultum
- Raabe 1896, p. 4 (Armenian version): <https://phaidrabg.bg.ac.rs/o:702> — πάλιν ὁρᾷς τὸν θεόν, ὃν εἶδες ἐν ὀνείρῳ

## Z45. Схолия 13, английский: enters to the woman

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Английская фраза «and then enters to the woman himself» неуклюжа и двусмысленна; по-русски сказано ясно: «а затем сам входит к женщине».

**За.** По-английски «enter» не сочетается с «to» в этом значении, а «himself» попадает рядом с «the woman». Смысл же нужен именно такой, как в русском: сперва змей-предвестник, затем сам Нектанеб в облике бога (Кюблер, с. 6: «superventum opinati dei … viditque illum»).

**Против.** Смысл в общем угадывается. Фраза Валерия «Et is intrat ad feminam», на которую ссылается замечание, говорит скорее о змее, но примечание передаёт весь ход сцены, а не эти слова.

Правки:

- гл. 7, схолия 13 (EN): ~~and then enters to the woman himself~~ → and then goes in to the woman in person

Источники:

- Iul. Val. 1,7, Kübler 1888, pp. 5–6: <https://archive.org/details/iulivalerialexan00vale/page/n41/mode/1up> — ut praecursorem. Et is intrat ad feminam … ad superventum opinati dei curiose intendebat viditque illum, quem somno ante praeceperat
- Kroll 1926, p. 7 app. to l. 16 (Armenian version): <https://archive.org/details/historiaalexandr00pseu/page/n28/mode/1up> — ὁ δὲ εἰσῆλθεν (vespere add. Val.) εἰς τὸν Ὀλ. κοιτῶνα

## Z46. Схолия 16: «кроме нашей земли» — уже у Валерия

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: Tum interpretes

Примечание выдаёт слова «кроме нашей земли» за особенность эпитомы и причисляет Vc к её рукописям. На деле эти слова стоят уже у Валерия, а Vc у Цахера — парижская рукопись полного Валерия.

**За.** Кюблер, с. 7, стк. 28 – с. 8, стк. 1: «biblus ista vel carta nullibi gentium nisi in nostra tellure gignatur» в ответе одного толкователя («Tum interpres»). Цахер, с. IX: Vc = Париж, 4880, среди рукописей «полного текста Юлия Валерия»; с. 11, к стк. 3: «interpres LVc».

**Против.** Наблюдение о множественном числе само по себе верно; оно требует лишь другого обрамления. Подробность о том, что в начале главы Валерия рукописи тоже дают «interpretes», а единственное число — поправка Берже де Ксивре, на странице не нужна.

Правки:

- гл. 8, схолия 16 (RU): ~~У Валерия тоже один толкователь («Tum interpres»), а в эпитоме толкователи (во множественном числе; лишь рукописи L и Vc дают «interpres») говорят «кроме нашей земли», словно сами египтяне.~~ → У Валерия толкователь тоже один («Tum interpres»), но уже он говорит «кроме нашей земли», словно сам египтянин; эпитома повторяет эти слова, хотя отвечают в ней «толкователи» (единственное число, «interpres», — лишь в рукописи L).
- гл. 8, схолия 16 (EN): ~~Valerius too has one interpreter (‘Tum interpres’), but in the epitome the interpreters (plural; only manuscripts L and Vc read ‘interpres’) say ‘except in our land’, as if they were Egyptians themselves.~~ → Valerius too has one interpreter (‘Tum interpres’), but he already says ‘except in our land’, as if he were an Egyptian himself; the Epitome repeats these words, though in it the ‘interpreters’ reply (only manuscript L has the singular ‘interpres’).

Источники:

- Iul. Val. 1,8, Kübler 1888, p. 7, ll. 23–29 and app. to l. 11: <https://archive.org/details/iulivalerialexan00vale/page/n42/mode/1up> — Tum interpres: O Philippe … biblus ista vel carta nullibi gentium nisi in nostra tellure; app.: interprete Berger de Xivrey. interpretes T. P.
- Zacher 1867, p. 11, l. 7 and app. to l. 3: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n30/mode/1up> — nullibi gentium nisi in nostra tellure gignatur; 3. interpres LVc. Reponderunt interpretes D.
- Zacher 1867, p. IX: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n14/mode/1up> — der vollständige text des Julius Valerius … Vc = Paris, kaiserliche bibliothek, no. 4880
- Ps.-Call. α 1.8, Kroll 1926, p. 9, ll. 11–12: <https://archive.org/details/historiaalexandr00pseu/page/n30/mode/1up> — οὐδαμοῦ γὰρ βίβλος γεννᾶται εἰ μὴ ἐν Αἰγύπτῳ

## Z47. Схолия 16, английский: не womb

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: mulieris virginal contegere biblo

В английском примечании греческое τὴν φύσιν αὐτῆς передано словом «womb» («матка, чрево»), хотя в самом английском переводе главы то же место передано как «private parts». В строке источников не указано место, откуда взяты слова о Египте.

**За.** Кролль, с. 9, стк. 3–4: τὴν φύσιν αὐτῆς … καταρράπτειν; φύσις здесь — женские половые органы, как и «virginal» у Валерия и в эпитоме. Слова «нигде, кроме Египта» стоят в стк. 11–12.

**Против.** «Womb» привычнее по рассказу Плутарха, где запечатано чрево (γαστήρ), но это другой текст и другое слово.

Правки:

- гл. 8, схолия 16 (EN): ~~‘sews up’ Olympias’ womb with papyrus~~ → ‘sews up’ Olympias’ private parts with papyrus
- гл. 8, схолия 16 (источники) (EN): ~~p. 9, ll. 3–4, 7)~~ → p. 9, ll. 3–4, 7, 11–12)

Источники:

- Ps.-Call. α 1.8, Kroll 1926, p. 9, ll. 3–4, 9–12: <https://archive.org/details/historiaalexandr00pseu/page/n30/mode/1up> — τὴν φύσιν αὐτῆς Νειλῴᾳ βίβλῳ καταρράπτειν αὐτὸν καὶ σφραγίζειν … οὐδαμοῦ γὰρ βίβλος γεννᾶται εἰ μὴ ἐν Αἰγύπτῳ
- Zacher 1867, p. 10, ll. 13–14 and app.: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n29/mode/1up> — mulieris virginal contegere biblo … contegere HLABDEVc. contexere?

## Z48. Схолия 18: откуда clementius

*Малое. Нашли: Claude Opus 5.6. Решение: **отклонено** (пункт решал редактор).*

Место: [clementius]

Примечание считает «clementius» в гл. 10 вероятным заимствованием из Валерия 1,6. Рецензент возражает: писец должен был бы знать полного Валерия, а «dementius» в H говорит скорее за исконность слова.

**За.** У Валерия в самой гл. 1,10 этого слова нет, в гл. 6 эпитомы тоже, а «dementius» в H — явная описка вместо «clementius», так что слово стояло не в одной рукописи (Цахер, с. 13, к стк. 2).

**Против.** Именно такое происхождение и установил Силье (1905, с. XXIX–XXX): в штутгартской рукописи «clementius» надписано над строкой, и он приводит это место в числе добавлений, которые, по его словам, были взяты «из самого Валерия» (ex ipso Valerio petitae), сначала выписаны на полях, а потом внесены писцами в текст. Из текста он слово исключает (с. 7, стк. 26).

Источники:

- Cillié 1905, p. 7, l. 26 app.: <https://archive.org/details/deiuliivaleriie00alexgoog/page/n45/mode/1up> — 26 post mulieris add. clementius MLβ et s. l. S
- Cillié 1905, pp. XXIX–XXX: <https://archive.org/details/deiuliivaleriie00alexgoog/page/n34/mode/1up> — 7,26 clementius supra lin. … in margine primum adscripta erant additamenta et correcturae ex ipso Valerio petitae, quas recentiores scribae … in epitomam receperunt
- Zacher 1867, p. 13, app. to l. 2: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n32/mode/1up> — clementius B. dementius H. fehlt LADEVc.
- Iul. Val. 1,6 and 1,10, Kübler 1888, p. 5, ll. 17–18; p. 9, ll. 19–22: <https://archive.org/details/iulivalerialexan00vale/page/n40/mode/1up> — superveniet draco clementius reptabundus

## Z49. Схолия 22: стихи, сокращение и «галл»

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: gallus et semivir erit qui nascetur

В примечании три неточности: речь Нектанеба в α названа «частью в стихах» без источника; её сокращение приписано Валерию; Кроллю приписана связь «галла» с упоминанием оскопления, которой у него нет.

**За.** Кролль (с. 12, аппарат к стк. 1) пишет, что глава сильно сокращена и в β, и в армянской версии. «Gallus et semivir» он относит к испорченным словам о самом ребёнке (к стк. 12) и отсылает к β, а в β прямо стоит γάλλος ἔσται ὁ γεννώμενος (Мюллер, с. 12; так и армянская версия у Раабе, с. 7). О стихах в гл. 12 не говорят ни Кролль, обычно отмечающий их в аппарате, ни Мюллер, ни Аусфельд, перечисляющий стихотворные места романа (с. 240).

**Против.** Слог речи в α действительно поэтический, а оскопление упомянуто в том же часе Кроноса (стк. 9–10), так что смысловая связь возможна. Работа Ф. Болля об этой речи (1923), на которую ссылается Кролль, осталась недоступной; утверждение о стихах могло бы восходить к ней.

Правки:

- гл. 12, схолия 22 (RU): ~~длинную астрологическую речь, частью в стихах, объясняя~~ → длинную астрологическую речь, объясняя
- гл. 12, схолия 22 (RU): ~~она сведена к трём коротким репликам; «галла и полумужа» Кролль сближает с упоминанием оскопления в греческом тексте.~~ → она сведена к трём коротким репликам (сокращена она и в β, и в армянской версии); «галл» есть уже в β (γάλλος ἔσται, «будет галлом»).
- гл. 12, схолия 22 (EN): ~~a long astrological speech, partly in verse, explaining~~ → a long astrological speech, explaining
- гл. 12, схолия 22 (EN): ~~reduce it to three short utterances; Kroll connects the ‘gallus and half-man’ with the reference to castration in the Greek.~~ → reduce it to three short utterances (it is shortened in β and the Armenian version too); the ‘gallus’ is already in β (γάλλος ἔσται, ‘he will be a gallus’).
- гл. 12, схолия 22 (источники) (EN): ~~(Kroll 1926, pp. 11–13 with app.);~~ → (Kroll 1926, pp. 12–13 with app.); β: Müller 1846, Ps.-Call. p. 12;

Источники:

- Kroll 1926, p. 12, ll. 9–12 and app. to ll. 1, 12: <https://archive.org/details/historiaalexandr00pseu/page/n33/mode/1up> — caput valde contractum in B′ Arm. Val. … Huc traho Val. gallus et semivir erit qui nascetur (cf. B′)
- Müller 1846, Ps.-Call. p. 12, col. 1: <https://archive.org/details/arrianianabasis00arrigoog/page/n581/mode/1up> — ἐὰν γὰρ νῦν ἀποκυήσῃς, γάλλος ἔσται καὶ ἀπρόκοπος ὁ γεννώμενος
- Raabe 1896, p. 7 (Armenian version): <https://phaidrabg.bg.ac.rs/o:702> — ἐὰν γὰρ νῦν ἀποκυήσῃς, γάλλος ἔσται ἢ ἀπρόσκοπος ὁ γεννώμενος
- Ausfeld 1907, p. 240: <https://archive.org/details/dergriechischea01ausfgoog/page/n257/mode/1up> — Choliamben kommen zwar … außer I 42 und I 46, auch … am Schlusse von II 20 vor
- Müller 1846, Ps.-Call. p. 11, app. to cap. XII (codex A): <https://archive.org/details/arrianianabasis00arrigoog/page/n580/mode/1up> — Codex A uberioris narrationis præbet centones, adeo tamen mancos et dilaceratos

## Z50. Схолия 25: какие учителя названы в α

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: geometricae Menecles, oratoriae Anaximenes

Из слов «так и в греческом α» перед списком учителей выходит, что все трое есть и в α. Общий с Валерием там только Алкипп; геометр — Менипп, ритор — афинянин Аристомен.

**За.** Кролль, с. 14, стк. 6–7: Λήμνιος Ἄλκιππος, Πελοποννήσιος Μένιππος, Ἀθηναῖος Ἀριστομένης; Анаксимен из Лампсака — лишь его предложение в аппарате по Валерию, β и армянской версии.

**Против.** Буквально скобка относится только к обычаю указывать родину, и это верно; но следующий сразу за ней список читатель отнесёт к обоим текстам.

Правки:

- гл. 13, схолия 25 (RU): ~~У Валерия учителя названы с указанием родины (так и в греческом α): Алкипп — лемносец, Менекл — пелопоннесец, Анаксимен, сын Аристокла, — из Лампсака;~~ → У Валерия учителя названы с указанием родины: Алкипп — лемносец, Менекл — пелопоннесец, Анаксимен, сын Аристокла, — из Лампсака (в греческом α родина тоже указана, но геометр там Менипп, а ритор — афинянин Аристомен);
- гл. 13, схолия 25 (EN): ~~In Valerius (and likewise in the Greek α) the teachers are named with their places of origin: Alcippus of Lemnos, Menecles of the Peloponnese, Anaximenes son of Aristocles of Lampsacus;~~ → In Valerius the teachers are named with their places of origin: Alcippus of Lemnos, Menecles of the Peloponnese, Anaximenes son of Aristocles of Lampsacus (the Greek α also gives places of origin, but there the geometer is Menippus and the rhetorician Aristomenes of Athens);

Источники:

- Ps.-Call. α 1.13, Kroll 1926, p. 14, ll. 6–8 and app. to l. 7: <https://archive.org/details/historiaalexandr00pseu/page/n35/mode/1up> — Λήμνιος Ἄλκιππος, γεωμετρίας Πελοποννήσιος Μένιππος, ῥητορικοῦ δὲ λόγου Ἀθηναῖος Ἀριστομένης; app.: scr. Ἀναξιμένης Ἀριστοκλέους Λαμψακηνὸς ex Arm. B′ Val.
- Iul. Val. 1,13, Kübler 1888, p. 12, ll. 25–28: <https://archive.org/details/iulivalerialexan00vale/page/n47/mode/1up> — musices Alcippus Lemnius, geometriae Menecles Peloponnesius, oratoriae Anaximenes Aristocli Lampsacenus

## Z51. Схолия 24: Лаомедонт у Раабе и у Кролля

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: et si equi fuisse Laomedonti eiusmodi praedicantur

Вывод примечания о Лаомедонте расходится с Кроллем, на которого оно ссылается, и не говорит об этом; конюхи Филиппа представлены как особенность Валерия, хотя они есть и в β, и в армянской версии; рукопись C причислена к β.

**За.** Кролль, с. 14, к стк. 15: «Val. qui add.: et si equi fuisse Laomedontis…». Раабе, напротив, восстанавливает в армянской версии ὑπὸ Λαομέδοντος ἀγόμενον и указывает на Ил. 23, 345 сл., где рядом названы Арион и кони Лаомедонта (с. 9, прим. 3). Конюхов Филиппа дают Мюллер (с. 13) и Раабе (с. 9); C у Цахера — «третья, интерполированная рецензия» (с. X).

**Против.** Сам вывод верен и осторожно выражен, примечание и без того длинное, а чтение о Пегасе в L, B и C действительно одно и то же.

Правки:

- гл. 13, схолия 24 (RU): ~~У Валерия коня приводят конюхи самого Филиппа.~~ → У Валерия, как и в β и в армянской версии, коня приводят конюхи самого Филиппа.
- гл. 13, схолия 24 (RU): ~~Пегас есть в β (L B C: κάλλει~~ → Пегас есть в β (κάλλει
- гл. 13, схолия 24 (RU): ~~а упоминание Лаомедонта, по-видимому, тоже;~~ → а упоминание Лаомедонта, по-видимому, тоже (так у Раабе; Кролль считает его добавлением Валерия);
- гл. 13, схолия 24 (EN): ~~In Valerius the horse is brought by Philip’s own grooms.~~ → In Valerius, as in β and the Armenian version, the horse is brought by Philip’s own grooms.
- гл. 13, схолия 24 (EN): ~~Pegasus is in β (L B C: κάλλει~~ → Pegasus is in β (κάλλει
- гл. 13, схолия 24 (EN): ~~and the mention of Laomedon probably does too;~~ → and the mention of Laomedon probably does too (so Raabe; Kroll takes it as an addition by Valerius);
- гл. 13, схолия 24 (источники) (EN): ~~p. 16 (§ 31);~~ → p. 16 (§ 31); Raabe 1896, p. 9 with n. 3;

Источники:

- Kroll 1926, p. 14, app. to ll. 14–15: <https://archive.org/details/historiaalexandr00pseu/page/n35/mode/1up> — in B′ Arm. equisones oratione directa utuntur … cf. Val. qui add.: et si equi fuisse Laomedontis eiusmodi praedicantur
- Raabe 1896, p. 9 with n. 3 (Armenian version): <https://phaidrabg.bg.ac.rs/o:702> — διαφέροντα τοῦ Πηγάσου καὶ τοῦ Ἀρείονος. καὶ γὰρ [ὡς] ὑπὸ Λαομέδοντος ἀγόμενον … Il. 23, 345 ff.
- Müller 1846, Ps.-Call. p. 13, text and n. 23: <https://archive.org/details/arrianianabasis00arrigoog/page/n582/mode/1up> — κομίζουσιν οἱ τοῦ Φιλίππου ἱπποφορβοὶ … κάλλει διαφέροντα τοῦ Πηγάσου
- Zacher 1867, p. X: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n15/mode/1up> — C = Paris … no. 113 des supplements … (Dritte, interpolierte recension.)
- Zacher 1867, p. 17, app. to ll. 6–7: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n36/mode/1up> — κάλλει διαφέροντα τοῦ Πηγάσου LBC. fehlt A. … Diese ganze phrase fehlt in den griechischen texten ALBC

## Z52. Схолия 27: рукопись D и «во всех рукописях»

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Место: indicavit, quod vanis artibus lusa probri rem fecisset

О рукописях эпитомы примечание говорит слишком общо: в D стоит не «annis», а «magicis», а «indicavit» «во всех рукописях эпитомы» известно лишь для тех семи, которыми пользовался Цахер (сохранилось их около восьмидесяти).

**За.** Цахер, с. 20, к стк. 9: «annis HABE. quotannis L. … annos R. quod magicis artibus D.»; «indicavit HLABDER». Введение самой страницы говорит, что Цахер использовал семь рукописей из примерно восьмидесяти.

**Против.** По существу примечание верно: Кюблер прямо пишет «tot annis om. T. vanis om. P.», а Силье печатает в тексте эпитомы «annis artibus». Сигла Va при «tot annis» у Цахера — очевидная опечатка вместо Vc, и читателю она не нужна.

Правки:

- гл. 14, схолия 27 (RU): ~~рукописи эпитомы дают «annis»~~ → рукописи эпитомы, кроме D («magicis»), дают «annis»
- гл. 14, схолия 27 (RU): ~~стоит во всех рукописях эпитомы и в парижской рукописи Валерия~~ → стоит во всех рукописях эпитомы, использованных Цахером, и в парижской рукописи Валерия
- гл. 14, схолия 27 (EN): ~~the epitome manuscripts have ‘annis’~~ → the Epitome manuscripts, except D (‘magicis’), have ‘annis’
- гл. 14, схолия 27 (EN): ~~is in all the epitome manuscripts and in Valerius’ Paris manuscript~~ → is in all the Epitome manuscripts used by Zacher and in Valerius’ Paris manuscript

Источники:

- Zacher 1867, p. 20, app. to l. 9: <https://archive.org/details/juliivaleriiepi00zachgoog/page/n39/mode/1up> — indicavit HLABDER. … vanis Va. annis HABE. quotannis L. tot annis Va. annos R. quod magicis artibus D.
- Iul. Val. 1,14, Kübler 1888, p. 16, l. 8 and app.: <https://archive.org/details/iulivalerialexan00vale/page/n51/mode/1up> — iudicavit, quod tot annis vanis scilicet artibus; app.: 8 tot annis om. T. vanis om. P.
- Cillié 1905, p. 11, l. 26 and app.: <https://archive.org/details/deiuliivaleriie00alexgoog/page/n49/mode/1up> — indicavit, quod annis artibus lusa … 26 quod tot annis Vp quod vanis Vt

## Z53. Схолия 28: конь безымянный и у Валерия

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Фраза «в гл. 13 конь у него безымянный» стоит сразу после «эпитоматор всё это опустил» и читается как следствие сокращения. Но и у самого Валерия конь в 1,13 безымянный, а имя впервые звучит в оракуле.

**За.** Кюблер, с. 13–14: в рассказе о коне имени нет; с. 16, стк. 19–21: «quicunque Bucephalam equum insiliens…», и лишь затем объяснение имени.

**Против.** Сама по себе фраза верна и ничего о Валерии прямо не утверждает.

Правки:

- гл. 15, схолия 28 (RU): ~~В гл. 13 конь у него безымянный, так что~~ → В гл. 13 конь, как и у Валерия, безымянный, так что
- гл. 15, схолия 28 (EN): ~~Since his horse in ch. 13 is unnamed, the name~~ → Since the horse in ch. 13 is unnamed, as it is in Valerius, the name

Источники:

- Iul. Val. 1,13, Kübler 1888, pp. 13–14: <https://archive.org/details/iulivalerialexan00vale/page/n48/mode/1up> — equum spectabilis formae pulchritudine absolutum regi deducunt
- Iul. Val. 1,15, Kübler 1888, p. 16, ll. 19–22: <https://archive.org/details/iulivalerialexan00vale/page/n51/mode/1up> — quicunque Bucephalam equum insiliens medium Pellae transierit. Vocabatur enim equus, quem supra diximus, illo nomine

## Z54. Схолия 32: «во всех рукописях»

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением**.*

Место: quondam conscolasticus eius

Заметка утверждает, что слова «quondam conscolasticus eius» есть «во всех рукописях эпитомы», хотя проверены лишь рукописи Цахера. Имя автора «Исторического зерцала» во вступлении пишется «Винсент», а здесь «Винцент».

**За.** Аппарат Цахера (с. 22, к строке 5) показывает эти слова в его рукописях (в D — constolasticus) и у Винсента, «fehlt Vbc»; об остальных рукописях он не говорит. Силье (с. 12, к строке 27) отмечает в двух других рукописях scolasticus: сама фраза там есть, но единообразия нет.

**Против.** Пропуска этих слов в рукописях эпитомы не отмечает никто, так что по сути утверждение, вероятно, верно.

Правки:

- гл. 18, схолия 32 (RU): ~~слова есть во всех рукописях эпитомы и у Винцента из Бове~~ → слова есть в рукописях эпитомы, которые сверил Цахер, и у Винсента из Бове
- гл. 18, схолия 32 (EN): ~~it is in all Epitome manuscripts and in Vincent of Beauvais~~ → it is in the Epitome manuscripts collated by Zacher and in Vincent of Beauvais

Источники:

- Zacher 1867, p. 22, apparatus to l. 5: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n41.jpg> — constolasticus D. … conscholasticus eius Vinc. Bellov. quondam conscolasticus eius fehlt Vbc.
- Cillié 1905, p. 12, apparatus to l. 27: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n50.jpg> — scolasticus O α
- Kübler 1888, p. 21, ll. 9–12: <https://archive.org/download/iulivalerialexan00vale/page/n56.jpg> — obviat forte Nicolao cuidam, adolescenti regulo ex Acernania

## Z55. Схолия 43 и введение: согласие Олимпиады — не выдумка эпитоматора

*Существенное. Нашли: Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: Qui cum per internuntios adtemptaret et mulier consentiret, scilicet ut deserto Philippo ad illum transnuberet

Откуда взялось согласие Олимпиады выйти за Павсания: его внёс эпитоматор или оно уже стояло в его экземпляре Юлия Валерия? Заметка и вступление представляют это как изменение в эпитоме.

**За.** По аппарату Кюблера (с. 27, к строкам 19–20), в Амброзианском кодексе Валерия не просто «idque» вместо «neque id», а те же слова, что в эпитоме: «et» вместо «ecquid» и «ut … transnuberet». Силье (с. XXXII) заключает, что эпитоматор работал с рукописью, близкой к Амброзианской.

**Против.** Амброзианский кодекс не старше древнейших рукописей эпитомы и мог сам испытать её влияние, поэтому доказать, что согласие стояло уже в экземпляре эпитоматора, нельзя; это лишь вероятно.

Правки:

- гл. 24, схолия 43 (RU): ~~Сходная порча есть в Амброзианском кодексе Валерия: там «idque» вместо «neque id» (аппарат Кюблера).~~ → Чтение эпитомы стоит и в Амброзианском кодексе самого Валерия: «et mulier consentiret, ut… transnuberet», а дальше «idque» вместо «neque id» (аппарат Кюблера). Видимо, согласие Олимпиады было уже в той рукописи Валерия, которую сокращал эпитоматор.
- гл. 24, схолия 43 (EN): ~~A similar corruption is in the Ambrosian manuscript of Valerius, which reads ‘idque’ for ‘neque id’ (Kübler’s apparatus).~~ → The Epitome’s reading also stands in the Ambrosian manuscript of Valerius itself: ‘et mulier consentiret, ut … transnuberet’, followed by ‘idque’ for ‘neque id’ (Kübler’s apparatus). Olympias’ consent was probably already in the copy of Valerius that the epitomator abridged.
- гл. 24, схолия 43 (источники) (EN): ~~Iul. Val. 1,24 (Kübler 1888, p. 27 and apparatus)~~ → Iul. Val. 1,24 (Kübler 1888, p. 27 and apparatus); Cillié 1905, p. XXXII
- введение (RU): ~~(гл. 24); сходная порча есть и в одной из рукописей полного Валерия.~~ → (гл. 24); впрочем, это, видимо, не вина эпитоматора: то же чтение есть в одной из рукописей полного Валерия.
- введение (EN): ~~(ch. 24); a similar corruption occurs in one manuscript of the full Valerius.~~ → (ch. 24), though this is probably not the epitomator’s doing: one manuscript of the full Valerius has the same reading.

Источники:

- Kübler 1888, p. 27, apparatus to ll. 19–20: <https://archive.org/download/iulivalerialexan00vale/page/n62.jpg> — 19 ecquid T. et quid P. et A. consentiret, ut — transnuberet A. 20 neque id P. Mai². idque A.
- Zacher 1867, p. 26, apparatus to l. 13: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n45.jpg> — et mulier HLABDE Mai ed. Fcf. adtemptasset ecquid mulier Mai ed. Rom.
- Cillié 1905, p. XXXII: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n36.jpg> — Usus est Epitomator Valerii codice, qui … multoque propius ad Ambrosianum (Va) quam ad Parisinum (Vp) se addixit
- Kroll 1926, p. 23, l. 16: <https://archive.org/download/historiaalexandr00pseu/page/n44.jpg> — οὐ κατένευσεν ἡ Ὀλυμπιὰς ἐν τούτῳ

## Z56. Схолия 51: что совпадает с Амброзианским кодексом

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением**.*

Место: veste et sede regni dignum duxerunt

Заметка говорит, что вся фраза эпитомы «veste et sede regni dignum duxerunt» совпадает с поправкой на полях Амброзианского кодекса и что без надписи сцена «теряет смысл».

**За.** Поправка, по Кюблеру (с. 44, к строке 7), гласит «vel egyptii regni veste dignum eum duxerunt»: слов et sede в ней нет, а «regni veste» есть и в основном тексте Валерия, так что показателен только оборот dignum duxerunt. А у сцены остаётся понятный мотив — встреча с отцом (гл. 14).

**Против.** Совпадение в «regni veste … dignum duxerunt» действительно разительное, и слова «теряет смысл» можно понять как «теряет соль».

Правки:

- гл. 34, схолия 51 (RU): ~~и сцена теряет смысл. Его «veste et sede regni dignum duxerunt» совпадает с поправкой на полях Амброзианского кодекса.~~ → и в сцене уже не видно исполнения пророчества. Оборот «dignum duxerunt» совпадает с поправкой на полях Амброзианского кодекса: «regni veste dignum eum duxerunt».
- гл. 34, схолия 51 (EN): ~~so the scene loses its point. His ‘veste et sede regni dignum duxerunt’ agrees with a marginal correction in the Ambrosianus.~~ → so the scene no longer shows a prophecy fulfilled. The phrase ‘dignum duxerunt’ agrees with a marginal correction in the Ambrosianus: ‘regni veste dignum eum duxerunt’.

Источники:

- Kübler 1888, p. 44, apparatus to l. 7: <https://archive.org/download/iulivalerialexan00vale/page/n79.jpg> — dignitati T. dignatae A. in marg. adscr. a correctore: vel egyptii regni veste dignum eum duxerunt.
- Kübler 1888, p. 44, ll. 20–22: <https://archive.org/download/iulivalerialexan00vale/page/n79.jpg> — eiusque se filium profitetur, ut congrueretur de responsione cum spe Alexandrum demirantium

## Z57. Схолия 53: σὰ Τύρος — у Артемидора

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

Место: σάτυρος … σὰ Τύρος

Форму σὰ Τύρος заметка приписывает Плутарху, а она стоит у Артемидора. Кроме того, ссылка «app. к стр. 8» отсылает к странице вместо строки и оставляет имя Кролля латиницей.

**За.** У Плутарха (Alex. 24, 8–9) прорицатели, разделив слово, говорят «σὴ γενήσεται Τύρος»; «σὰ Τύρος» дословно есть у Артемидора (4, 24), где так толкует Аристандр. В английском тексте верно: «to l. 8».

**Против.** Сама игра слов у Плутарха есть (τοὔνομα διαιροῦντες), и по смыслу ссылка на него не ложна.

Правки:

- гл. 35, схолия 53 (RU): ~~Игра «са-Тирос» (σάτυρος → σὰ Τύρος, «Тир твой») — у Плутарха (Alex. 24, 8–9); в α от неё остался лишь след (Kroll, p. 40, app. к стр. 8).~~ → Игра «са-Тирос» (σάτυρος → σὰ Τύρος, «Тир твой») в таком виде — у Артемидора (4, 24); у Плутарха (Alex. 24, 8–9) прорицатели, разделив слово, говорят: «Твоим будет Тир» (σὴ γενήσεται Τύρος); в α от этой игры остался лишь след (Кролль, с. 40, аппарат к строке 8).
- гл. 35, схолия 53 (EN): ~~is Plutarch’s (Alex. 24.8–9); α keeps only a trace of it~~ → has this form in Artemidorus (4.24); in Plutarch (Alex. 24.8–9) the seers divide the word and say ‘Tyre will be yours’ (σὴ γενήσεται Τύρος); α keeps only a trace of the pun
- гл. 35, схолия 53 (источники) (EN): ~~Plut. Alex. 24.8–9;~~ → Artem. 4.24; Plut. Alex. 24.8–9;

Источники:

- Plutarch, Alexander 24.8–9 (24.5 in the Perseus text): <https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0007/tlg047/tlg0007.tlg047.perseus-grc2.xml> — οἱ δὲ μάντεις τοὔνομα διαιροῦντες οὐκ ἀπιθάνως ἔφασαν αὐτῷ· σὴ γενήσεται Τύρος
- Artemidorus 4.24 (First1KGreek): <https://raw.githubusercontent.com/OpenGreekAndLatin/First1KGreek/master/data/tlg0553/tlg001/tlg0553.tlg001.1st1K-grc1.xml> — τὸ γὰρ ‘Σάτυρος’ ὄνομα εἰς τὸ ‘σὰ Τύρος’ διαλαβών
- Kroll 1926, p. 40, apparatus to l. 8: <https://archive.org/download/historiaalexandr00pseu/page/n61.jpg> — διὰ τὸν σατύριον A duo subsunt oracula, unum ad satyrum pertinens (σὰ Τύρος) alterum ad caseum

## Z58. Схолия 59: consitum

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: consitum

В заметке о слове consitum обобщено на все рукописи то, что известно о рукописях Цахера, а одна и та же рукопись Валерия и один и тот же издатель названы иначе, чем в остальных заметках.

**За.** Цахер (с. IX) прямо пишет: Vb = Милан, Амброзиана, P. 49, и берёт её чтения из франкфуртской перепечатки Мая; это тот же «Амброзианский кодекс», что в заметках 40, 43, 51 и 68. Consitum он приводит для HLABE и D (с. 31), а рукописей эпитомы около восьмидесяти.

**Против.** Силье (с. 19) тоже пишет «consitum Epit. codd.» для своих рукописей, так что по существу обобщение едва ли ложно; заметка и так длинна.

Правки:

- гл. 38, схолия 59 (RU): ~~стоит во всех рукописях эпитомы и, по Цахеру (опиравшемуся на печатный текст Маи), в Миланской рукописи Валерия;~~ → стоит во всех рукописях эпитомы, учтённых в аппарате Цахера, и, по его данным (он опирался на печатный текст А. Мая), в Амброзианском кодексе Валерия;
- гл. 38, схолия 59 (RU): ~~ошибся ли Маи или Кюблер~~ → ошибся ли Май или Кюблер
- гл. 38, схолия 59 (EN): ~~stands in all Epitome manuscripts and, according to Zacher (who relied on Mai’s printed text), also in the Milan manuscript of Valerius;~~ → stands in all the Epitome manuscripts cited by Zacher and, according to him (he relied on Mai’s printed text), also in the Ambrosianus of Valerius;

Источники:

- Zacher 1867, p. 31, apparatus to ll. 24–25: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n50.jpg> — totque viribus — consitum HLABE. Vinc. Bell. tot tribub; — consitum D. hisce viribus consitum Vb. hisce viribus confisum Müll.
- Zacher 1867, p. IX: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n14.jpg> — Vb = Mailand, Ambrosiana, Part. sup. P. 49 … Nach dem Frankfurter abdrucke (Francof. 1818) von A. Mais erster ausgabe
- Kübler 1888, p. 50, l. 5 and apparatus: <https://archive.org/download/iulivalerialexan00vale/page/n85.jpg> — hisce viribus confisum … 5 his viribus P. deorumque P.
- Cillié 1905, p. 19, apparatus to l. 26: <https://archive.org/download/deiuliivaleriie00alexgoog/page/n57.jpg> — consitum Epit. codd., correxi ex Val., cf. Adn. crit.
- I. Brenez, thesis, Metz 2003, p. 157 n. 10: <https://hal.univ-lorraine.fr/tel-01749852v1/document> — not opened: the server admits only browsers that pass its robot check

## Z59. Схолия 60: что эпитоматор оставил из приказа

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: satrapas quidem et classem eius una cum nautis ponto submergere, militesque cunctos ferro vinctos ad rubri maris ulteriora transduci

Заметка утверждает, что из приказа Дария эпитоматор оставил «только порку и пурпурную одежду», хотя в эпитоме есть и возвращение к матери, и приказ о флоте и войске.

**За.** Цахер, с. 33, строки 1–5: «indutusque post veste purpurea matri reddatur; satrapas quidem et classem eius … submergere, militesque cunctos … transduci»; у Валерия (Кюблер, с. 51, 21–23) matri reddatur стоит в той же фразе.

**Против.** Из контекста понятно, что речь о судьбе самого юнца, а не обо всём письме.

Правки:

- гл. 39, схолия 60 (RU): ~~Эпитоматор оставил только порку и пурпурную одежду;~~ → Из распоряжений о самом юнце эпитоматор оставил только порку, пурпурную одежду и возвращение к матери;
- гл. 39, схолия 60 (EN): ~~The epitomator keeps only the thrashing and the purple robe;~~ → Of the orders about the youth himself the epitomator keeps only the thrashing, the purple robe and the return to his mother;

Источники:

- Zacher 1867, p. 33, ll. 1–5: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n52.jpg> — indutusque post veste purpurea matri reddatur; satrapas quidem et classem eius una cum nautis ponto submergere
- Kübler 1888, p. 51, ll. 20–30: <https://archive.org/download/iulivalerialexan00vale/page/n86.jpg> — amictusque post veste purpurea cum talis et crepitaculis matri reddatur

## Z60. Схолия 63: что такое проскинеза

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Место: ad adorandum me

Заметка определяет проскинезу как «персидский обряд земного поклона царю», тогда как это название целого ряда жестов, и простираться ниц было лишь одним из них.

**За.** Э. В. Рунг (Klio 102, 2020, 405–444) показывает: сановники исполняли проскинезу перед царём как воздушный поцелуй рукой, иногда с лёгким поклоном, остальные кланялись, преклоняли колени или простирались; персидские рельефы изображают первое.

**Против.** Греческие авторы, по тому же Рунгу, представляют проскинезу прежде всего как падение ниц, и такое пояснение принято в справочниках; для романа, который смотрит глазами греков, оно не ошибка.

Правки:

- гл. 40, схолия 63 (RU): ~~персидский обряд земного поклона царю.~~ → персидский обряд почтения к царю, вплоть до земного поклона.
- гл. 40, схолия 63 (EN): ~~the Persian rite of prostration before the king.~~ → the Persian rite of homage to the king, which could go as far as prostration.
- гл. 40, схолия 63 (источники) (EN): ~~Arr. Anab. 4.10–12~~ → Arr. Anab. 4.10–12; E. V. Rung, Klio 102 (2020), 405–444

Источники:

- E. V. Rung, The Gestures of proskynēsis in the Achaemenid Empire, Klio 102 (2020), 405–444, summary: <https://kpfu.ru//staff_files/F1368521416/Rung_Klio_2020_1.pdf> — officials performed proskynēsis before the King as hand-kissing, while the rest of the people bowed down, kneeled or prostrated
- L. O’Sullivan, Kissing Bagoas, Greece & Rome 71 (2024), n. 15: <https://www.cambridge.org/core/journals/greece-and-rome/article/kissing-bagoas/2A13E29BBFA6F5C08E1FBE229C3E50DF> — hand-kissing with/without a small bow (quoting Rung)
- Zacher 1867, p. 33, ll. 16–17: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n52.jpg> — uti ad adorandum me venias

## Z61. Схолия 64: «сокращает, а не меняет»

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением** (пункт решал редактор).*

Место: amisso curru

Нужна ли в заметке к amisso curru ссылка на второй, независимый перевод и верен ли общий вывод, что эпитома «лишь сокращает рассказ Валерия, а не меняет его»?

**За.** В той же главе эпитома меняет смысл: у Валерия «peditum suorum iacula torqueri» (дротики мечет пехота Александра, Кюблер, с. 54, 1), в эпитоме «in currus transeuntes peditesque sequentes» (дротики летят и в пехоту за колесницами, Цахер, с. 34). Общий вывод надо ограничить бегством.

**Против.** Ссылку на второй перевод снимать не следует: по правилу издания существенное расхождение двух переводов отмечается, а на странице переводчик назван. Вывод и так читается о бегстве Дария, потому что говорит о «таком понимании» amisso curru.

**Прежнее решение.** Ссылка на независимый перевод внесена в версии 0.3 по правилу о существенных расхождениях.

Правки:

- гл. 41, схолия 64 (RU): ~~эпитома лишь сокращает рассказ Валерия~~ → эпитома здесь лишь сокращает рассказ Валерия
- гл. 41, схолия 64 (EN): ~~'Amisso curru' can also mean 'leaving (abandoning) his chariot' (amittere also means 'let go, give up'). So the Greek α 1.41 ('τὸ μὲν ἅρμα καταλείψας', 'leaving the chariot') and the independent translation by GPT-6 Astra. On this reading the Epitome merely shortens Valerius' account rather than changing it.~~ → ‘Amisso curru’ can also mean ‘leaving (abandoning) his chariot’ (amittere also means ‘let go, give up’); so the Greek α 1.41 has it (‘τὸ μὲν ἅρμα καταλείψας’, ‘leaving the chariot’), and so does the independent translation by GPT-6 Astra. On this reading the Epitome here merely shortens Valerius’ account rather than changing it.

Источники:

- Kübler 1888, p. 54, ll. 1, 24–27 and apparatus: <https://archive.org/download/iulivalerialexan00vale/page/n89.jpg> — transvehentes peditum suorum iacula torqueri … currum quidem in loca quaedam abdendum mandat et avertendum
- Zacher 1867, p. 34, ll. 4–6, 9–10 and apparatus: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n53.jpg> — in currus transeuntes peditesque sequentes iacula torqueri … tumque in transvehentes peditum suorum iacula torqueri Vb.
- Kroll 1926, p. 47, l. 5: <https://archive.org/download/historiaalexandr00pseu/page/n68.jpg> — καὶ τὸ μὲν ἅρμα καταλείψας ἵππον ἀναβὰς ἔφυγεν

## Z62. Схолия 67: Ахайя есть и в греческом источнике

*Существенное. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: peragrata omni Achaia

Заметка говорит, что поход через Ахайю есть у Валерия, но не в греческом тексте. В издании α, с которым страница сверяет текст, он есть.

**За.** Кролль (с. 48, 8–10) печатает «ἐπορεύθη εἰς τὴν Ἀχαΐαν … πολλὰς πόλεις ὑπέταξε» и 170 000 воинов; по его аппарату, β это опускает, а в A листы утрачены и текст восстановлен по армянской версии. Цахер сам отмечает, что в A здесь вырван лист.

**Против.** В сохранившихся греческих рукописях Ахайи действительно нет, и слова «как отмечает Цахер» это оговаривают.

Правки:

- гл. 42, схолия 67 (RU): ~~«Achaia peragrata» есть у Валерия, но, как отмечает Цахер, нет в греческом тексте.~~ → «Achaia peragrata» взято у Валерия. В греческих рукописях, известных Цахеру, Ахайи нет (в A здесь утрачены листы), но Кролль восстанавливает её в α по армянской версии.
- гл. 42, схолия 67 (EN): ~~‘Achaia peragrata’ is in Valerius but, as Zacher notes, not in the Greek.~~ → ‘Achaia peragrata’ comes from Valerius. The Greek manuscripts known to Zacher do not mention Achaea (A has lost leaves here), but Kroll restores it in α from the Armenian version.
- гл. 42, схолия 67 (источники) (EN): ~~Zacher 1867, p. 35, apparatus~~ → Zacher 1867, p. 35, apparatus; Ps.-Call. α 1.42 (Kroll 1926, pp. 47–48 with app.)

Источники:

- Kroll 1926, p. 48, ll. 8–10 and apparatus: <https://archive.org/download/historiaalexandr00pseu/page/n69.jpg> — ἐπορεύθη εἰς τὴν Ἀχαΐαν … 9 Achaiam et sqq. ad 10 ιζʹ om. B′
- Kroll 1926, p. 47, apparatus to l. 13: <https://archive.org/download/historiaalexandr00pseu/page/n68.jpg> — in A extrema pag. vacua et adscr. (λείπει) φύλλα β′ … suppl. ex B′ Arm.
- Zacher 1867, p. 35, apparatus to ll. 2 and 5: <https://archive.org/download/juliivaleriiepi00zachgoog/page/n54.jpg> — LBC. (in A ist hier ein blatt ausgerissen) … Fehlt im griechischen texte.
- Kübler 1888, p. 56, ll. 17–20: <https://archive.org/download/iulivalerialexan00vale/page/n91.jpg> — Achaia peragrata multisque praeterea civitatibus receptis aut quaesitis etiam centum et septuaginta milia collegit armatorum

## Z63. Схолия 68: сколько фиванцев продано

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: invehitur Alexander Thebas eamque diripere festinat

Число проданных в рабство фиванцев: заметка со ссылкой на Плутарха пишет «больше тридцати тысяч».

**За.** У Плутарха (Alex. 11, 12): «ἀπέδοτο τοὺς ἄλλους περὶ τρισμυρίους γενομένους» — «около тридцати тысяч»; «больше» относится только к шести тысячам убитых.

**Против.** Диодор (17, 14, 1) говорит о более чем тридцати тысячах пленных, а затем об их продаже, так что число имеет опору, но в другом источнике, который здесь не назван.

Правки:

- гл. 46, схолия 68 (RU): ~~проданных в рабство — больше тридцати тысяч~~ → проданных в рабство — около тридцати тысяч
- гл. 46, схолия 68 (EN): ~~more than thirty thousand sold as slaves~~ → about thirty thousand sold as slaves

Источники:

- Plutarch, Alexander 11.12 (11.6 in the Perseus text): <https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0007/tlg047/tlg0007.tlg047.perseus-grc2.xml> — ἀπέδοτο τοὺς ἄλλους περὶ τρισμυρίους γενομένους· οἱ δὲ ἀποθανόντες ὑπὲρ ἑξακισχιλίους ἦσαν
- Diodorus 17.14.1: <https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data/tlg0060/tlg001/tlg0060.tlg001.perseus-grc4.xml> — ἀνῃρέθησαν μὲν ὑπὲρ τοὺς ἑξακισχιλίους, αἰχμάλωτα δὲ σώματα συνήχθη πλείω τῶν τρισμυρίων

## Z64. Схолия 71: sollemne certamen gymnicum

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: sollemne certamen apud illos

Заметка приписывает Валерию и эпитоме одни и те же слова «sollemne certamen». У Валерия определение полнее.

**За.** Кюблер, с. 64, 18–19: «sollemne certamen gymnicum apud illos agitari». Слово gymnicum опустил эпитоматор, а заметка это скрывает.

**Против.** Для мысли заметки (латынь не называет Истмийских игр) разница невелика.

Правки:

- гл. 47, схолия 71 (RU): ~~а у Валерия и в эпитоме — лишь «торжественное состязание» (sollemne certamen).~~ → а у Валерия — лишь «торжественное атлетическое состязание» (sollemne certamen gymnicum), в эпитоме же просто «торжественное состязание» (sollemne certamen).
- гл. 47, схолия 71 (EN): ~~Valerius and the epitome have only ‘a solemn contest’ (sollemne certamen).~~ → Valerius has only ‘a solemn athletic contest’ (sollemne certamen gymnicum), the Epitome simply ‘a solemn contest’ (sollemne certamen).

Источники:

- Kübler 1888, p. 64, ll. 18–19 and apparatus: <https://archive.org/download/iulivalerialexan00vale/page/n99.jpg> — forte acciderat sollemne certamen gymnicum apud illos agitari … 19 apud chias superscr. vel illos A. apud pthias P.

## Z65. Глоссарий: строка у Кролля

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято**.*

Место: pelvi

Глоссарий, «чаша»: ссылка на Кролля «1,14» неточна, слово λεκανομαντεία стоит в строке 15 страницы 1.

**За.** На странице 1 у Кролля λεκανομαντείᾳ читается в строке 15.

**Против.** Указатель самого Кролля даёт 1, 14; расхождение в одну строку. Но «1,14» легко принять за главу 1.14.

Правки:

- глоссарий (EN): ~~Kroll 1,14~~ → Kroll, p. 1, l. 15

Источники:

- Kroll 1926, p. 1, l. 15: <https://archive.org/details/historiaalexandr00pseu> — λεκανομαντείᾳ

## Z66. Глоссарий: кавконы

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением**.*

Место: Caucones

Глоссарий, «кавконы»: форма из аппарата Кролля приведена с неверным ударением — Καυσανοί вместо καυσάνοι.

**За.** В аппарате Кролля на с. 2: «Καύκωνες L: καυσάνοι A (et erant Καυσιανοί), Καύσανες B′». Ударение на последнем слоге принадлежит другой форме.

**Против.** Предложенная редакция пересказывает аппарат подробнее, чем нужно глоссарию.

Правки:

- глоссарий (EN): ~~Kroll's apparatus also has variants Καυσανοί and others.~~ → Kroll's apparatus also has καυσάνοι (A), Καύσανες (B′) and others.

Источники:

- Kroll 1926, p. 2, app.: <https://archive.org/details/historiaalexandr00pseu> — Καύκωνες L: καυσάνοι A (et erant Καυσιανοί), Καύσανες B′

## Z67. Глоссарий: Аттал — отец или дядя Клеопатры

*Малое. Нашли: GPT-6.3 Astra. Решение: **принято с изменением** (пункт решал редактор).*

Место: in Cleopatrae nuptias

Глоссарий, «Клеопатра»: Аттал назван её отцом. Так только у Валерия; исторически он её дядя, и примечания 36 и 38 говорят именно это.

**За.** Плутарх (Alex. 9): Аттал — θεῖος, «дядя» Клеопатры; у Валерия — «Attali cuiusdam non ignobilis filiae» (Kübler, с. 23). Сейчас глоссарий противоречит примечаниям.

**Против.** Слова «у Валерия» в статье уже есть, и внимательный читатель поймёт оговорку. Предложенная редакция длиннее, чем нужно.

Правки:

- глоссарий (EN): ~~her father Attalus is named in Valerius only.~~ → Valerius makes her the daughter of Attalus (historically her uncle); the Epitome does not name him.

Источники:

- Kübler 1888, p. 23, ll. 20-21: <https://archive.org/details/iulivalerialexan00vale> — Attali cuiusdam non ignobilis filiae
- Plutarch, Alexander 9: <http://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:2008.01.0129> — θεῖος γὰρ ὢν αὐτῆς ὁ Ἄτταλος
- Kroll 1926, p. 20, l. 19 and app.: <https://archive.org/details/historiaalexandr00pseu> — τὴν ἀδελφὴν Ἀττάλου; in Val. Arm. Syr. est filia Attali

## Z68. Глоссарий: ложная ссылка на Плутарха

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято с изменением**.*

Место: Methona civitas

Глоссарий, «Мефона»: сказано, что русская форма взята из «Александра» Плутарха, но города в этом жизнеописании нет.

**За.** Поиск по греческому тексту жизнеописания не даёт ни одного «Μεθων-»; в 3, 1 предсказана потеря глаза, но место не названо.

**Против.** Форма «Мефона» верна: так в русском Демосфене («то Потидеи, то Мефоны»). Подробная ссылка на перевод глоссарию не нужна.

Правки:

- глоссарий (EN): ~~Russian form as in Plutarch's Alexander.~~ → The usual Russian form.

Источники:

- Plutarch, Alexander (Greek text, whole life searched): <http://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:2008.01.0129> — no occurrence of Μεθων-
- Демосфен, Первая Олинфская речь, 9 (фрагмент на сайте издателя): <https://www.litres.ru/book/demosfen/izbrannye-rechi-65056426/chitat-onlayn/> — то Пидны, то Потидеи, то Мефоны

## Z69. Глоссарий: σκῦτος

*Малое. Нашли: GPT-6.3 Astra, Claude Opus 5.6. Решение: **принято**.*

Место: habena Scythica; pila; loculi cum aureis

Глоссарий, дары Дария: греческое слово для плети дано во множественном числе (σκύτη), а в тексте стоит единственное.

**За.** У Кролля на с. 40 (стк. 18, 25–26) и с. 44 всюду σκῦτος; латинское habena тоже в единственном числе.

**Против.** Возражений нет: форма σκύτη правильная, но в этом тексте её нет.

Правки:

- глоссарий (EN): ~~Greek σκύτη, σφαῖρα, χρυσίον~~ → Greek σκῦτος, σφαῖρα, χρυσίον

Источники:

- Kroll 1926, p. 40, ll. 18, 25-26: <https://archive.org/details/historiaalexandr00pseu> — σκῦτος καὶ σφαῖραν καὶ χρυσίον

## Z70. Глоссарий: genitura

*Малое. Нашли: Claude Opus 5.6. Решение: **принято с изменением**.*

Место: genituramque filium ultorem omnium (ch. 4); genituramque filium vindicem (ch. 5)

Глоссарий: слово genitura указано как астрологический термин, но в тексте его нет. Буквы «genituramque» в гл. 4 и 5 — это причастие «что она родит».

**За.** Поиск по латинскому тексту всех глав даёт только «genituramque filium» (гл. 4 и 5). Constellatio стоит в гл. 4, где перевод даёт «собственному расположению светил».

**Против.** Читателя перевода статья не обманывает, ошибка касается только глоссария.

Правки:

- глоссарий (LA): ~~constellatio, genitura~~ → constellatio
- глоссарий (RU): ~~гороскоп, натальная карта; рождение~~ → расположение светил (гороскоп)
- глоссарий (EN): ~~nativity, horoscope~~ → nativity (horoscope)
- глоссарий (EN): ~~Astrological terms.~~ → Astrological term (ch. 4).

Источники:

- Latin text of the Epitome, Book I, all chapters searched: <stage1/original.json> — genituramque filium ultorem omnium (ch. 4); genituramque filium vindicem (ch. 5)

## Z71. Глоссарий: четыре статьи расходятся с переводом

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Место: carmenque indicit (ch. 5); at vero horoscopus lygdinus erat (ch. 4); caneretque melos regi (ch. 46); hastili subiecto (ch. 8)

Глоссарий расходится с переводом в четырёх статьях: «заговор» вместо «заклинание», «древко» вместо «копьё», «horoscopus» вместо «horoscope», «song» вместо «tune».

**За.** В переводе стоят «заклинание» (гл. 5), «копьём» (гл. 8), «the horoscope» (гл. 4) и «a tune» (гл. 46).

**Против.** Словарно прежние соответствия возможны, но глоссарий обещает слова именно этого перевода.

Правки:

- глоссарий (RU): ~~заклинания; заговор~~ → заклинания; заклинание
- глоссарий (RU): ~~древко (копьё)~~ → копьё (древко)
- глоссарий (EN): ~~horoscopus (ascendant)~~ → horoscope (ascendant)
- глоссарий (EN): ~~pipes (auloi); song~~ → pipes (auloi); tune

Источники:

- Published translation, chs. 4, 5, 8, 46: <stage2/published.json> — заклинание; копьём; the horoscope; a tune

## Z72. Глоссарий: рабочие пометки

*Малое. Нашли: Claude Opus 5.6. Решение: **принято**.*

Место: virginal

В двух статьях глоссария остались рабочие пометки о версиях перевода («v0.2 review; v0.3 comparison»).

**За.** Пометки говорят о ходе работы, а не о слове; читателю они непонятны.

**Против.** Возражений нет.

Правки:

- глоссарий (EN): ~~ EN 'private parts' in the translation (v0.2 review; v0.3 comparison).~~ → 
- глоссарий (EN): ~~ show (v0.3 comparison).~~ →  show.

Источники:

- Published glossary, entries virginal and annulus aureus; hastile: <stage2/published.json> — (v0.2 review; v0.3 comparison)
