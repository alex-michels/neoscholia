# Вычитка перед публикацией: эпитома Цахера 0.4 и схолии к «Одиссее» 0.3

После внесения правок пять агентов Claude Opus 5.6 прочитали исправленные тексты подряд: русский и английский перевод эпитомы, её введение и схолии, журналы, страницу «Одиссеи». Ещё два агента проверили находки по источникам. Всего 49 находок: 43 подтвердились и внесены, 6 отклонены (из них две — повторы). Доводы агентов даны на том языке, на котором написаны.

Эти правки не входят в счёт пунктов двух рецензий ([zacher.md](zacher.md), [odyssey.md](odyssey.md)).

## Внесено

**1. Chapter 4, RU (Nectanebo's first answer to Olympias)**

- было: и многое другое сверх того, чем мы обычно пользуемся для предвидения
- стало: и, кроме этого, многое другое, чем мы обычно пользуемся для предвидения
- довод: Confirmed. «Сверх того, чем мы пользуемся» is read as 'beyond what we use', the opposite of «multaque praeter haec sunt, quibus uti … solemus»; the EN has it right. The wording is the reader's. Only the quotation is lengthened, because the short one also stands in the 'RU before' line of zacher-text.md. In zacher-1.json and book1.json the short form is unique.

**3. Chapter 5, EN, last sentence**

- было: For she saw herself in the embraces of the god, and after the embraces she had heard him himself telling her that she was pregnant
- стало: For she saw herself in the embraces of the god, and after the embraces she heard him himself telling her that she was pregnant
- довод: Confirmed. 'After the embraces she had heard' puts the later event before the earlier one. The Latin pluperfect here only marks past narrative, and the RU has the plain past. Only the quotation is lengthened, because the short one also stands in the 'EN before' line.

**4. Chapter 9, EN, last sentence**

- было: And with these words he had restored the woman’s spirits.
- стало: And with these words he restored the woman’s spirits.
- довод: Confirmed. The effect of the speech cannot precede the speech in a narrative now wholly in the simple past; the RU has «ободрил». Only the quotation is lengthened, because the short one also stands in the 'EN before' line.

**5. Chapter 4, EN, Nectanebo's speech**

- было: I recall that oracle which I had received from the gods in Egypt: that I was to foretell the truth to a queen.
- стало: I recall that oracle which I received from the gods in Egypt: that I was to foretell the truth to a queen.
- довод: Confirmed. After the present 'I recall' an English pluperfect has nothing to refer to. It copies 'acceperam', like 'had known', already corrected to 'knew' in ch. 14; the RU has «получил». Only the quotation is lengthened, because the short one also stands in the 'EN before' line.

**6. Chapter 7, EN, the morning scene**

- было: he, roused from sleep as though he knew nothing of the matter, asked the reason for her coming.
- стало: he, roused from sleep, as though he knew nothing of the matter, asked the reason for her coming.
- довод: Confirmed. Without the comma 'as though he knew nothing' belongs to 'roused from sleep'. In the Latin («isque somno excitatus, ut nescius rei, causam quaerit») and in the RU it belongs to the asking.

**7. Chapter 22, EN, Alexander's speech to his mother**

- было: yet do as your conscience bids, of which you have me as witness, me who urge you to return to your husband.
- стало: yet obey your conscience, of which you have me as witness, me who urge you to return to your husband.
- довод: The seam is real: once commas replaced the dashes, 'of which' hangs on 'bids' instead of 'conscience'. The new wording matches note 39 EN and the RU. I keep the approved 'me who urge' without the extra comma the reader added. Nothing else needs to change.

**8. Chapter 47, EN, beginning of the Corinth scene**

- было: There, as it happened, a solemn contest was being held among them, and they asked Alexander to attend and preside over that contest.
- стало: There, as it happened, a solemn contest was being held, and [the Corinthians] asked Alexander to attend and preside over that contest.
- довод: Confirmed. 'Them' and 'they' have no noun; the last plural is 'the Thebans'. The RU already supplies «[коринфяне]», and 'There' covers «apud illos». Two consequences: ch. 47 EN must be added to the list of changed chapters in version 0.4 (done in n 20), and its Silero recording will no longer match the text, so the Listen button disappears until the chapter is voiced again.

**9. Introduction RU, paragraph 2**

- было: Предположение о его италийском происхождении оспаривается.
- стало: Предположение о её италийском происхождении оспаривается.
- довод: Confirmed. The only antecedent in the paragraph is the feminine «эпитома». The same sentence stands in INTRO_RU of research/texts/zacher-epitome/page.py and should be changed there too, as for all the introduction items below.

**10. Introduction RU, paragraph 1**

- было: Это латинский перевод греческого «Романа об Александре» Псевдо-Каллисфена
- стало: Сами «Деяния» — латинский перевод греческого «Романа об Александре» Псевдо-Каллисфена
- довод: Confirmed. «Это» takes up the subject of the previous sentence, the abridgement, so the epitome appears to be the 4th-century translation. The EN is clear. The rest of the sentence («выполненный в начале IV в.») and the next one («Сокращение принято называть…») fit. Change INTRO_RU in page.py too.

**11. Introduction RU, paragraph 3**

- было: а эпитома — примерно в восьмидесяти рукописях; она
- стало: а эпитома — примерно в восьмидесяти; она
- довод: Confirmed. «Рукописях» stands twice in one short sentence, and the ellipsis is clear without it. Change INTRO_RU in page.py too.

**12. Introduction RU, last paragraph**

- было: Перевод подготовлен с помощью ИИ и ещё не проверен редактором.
- стало: Перевод подготовлен с помощью ИИ; спорные места решены редактором, но целиком перевод он ещё не вычитал.
- довод: Confirmed. The sentence contradicts the process section and the status line of the page (src/zacher-1.njk): «Спорные места решены редактором; целиком перевод он ещё не вычитал». Apply together with n 13; change INTRO_RU in page.py too.

**13. Introduction EN, last paragraph**

- было: The translation was prepared with the help of AI and has not yet been checked by an editor.
- стало: The translation was prepared with the help of AI; the editor has decided the disputed points but has not yet read the whole translation through.
- довод: Same contradiction as in n 12; RU and EN must change together. Change INTRO_EN in page.py too.

**14. Introduction EN, paragraph on chapter numbers (key to the manuscript letters)**

- было: one letter can stand for different books
- стало: one letter can stand for different manuscripts
- довод: Confirmed. In this introduction 'book' means Book I or II, or Zacher's printed book, so 'different books' misleads; the list that follows names manuscripts. The RU («может значить разное») is fine. Change INTRO_EN in page.py too.

**15. Note 19 RU**

- было: достоверности этого супружества ничего не недоставало
- стало: в достоверности этого супружества не было никакого недостатка
- довод: «Ничего не недоставало» is formally possible but reads as a slip or as the opposite meaning. The new wording keeps «ne quid omnino… deesset», agrees with the EN and fits the sentence. Consequence: the RU of note 19 now changes too, so 19 moves to the main list of notes in version 0.4 (done in n 20).

**16. Note 59 RU, last sentence**

- было: следует чтению эпитомы «consitum»; чтение «confisum» означало бы «полагающийся на такие силы».
- стало: следует чтению эпитомы «consitum».
- довод: Confirmed. «Confisum» is already glossed «полагающийся на силы» in the first sentence of the note; the closing clause says it again. Apply together with n 17.

**17. Note 59 EN, last sentence**

- было: follows the Epitome’s reading ‘consitum’; ‘confisum’ would mean ‘relying on such forces’.
- стало: follows the Epitome’s reading ‘consitum’.
- довод: Same repetition as in the RU: ‘confisum’ is already glossed ‘relying on’ in the first sentence of the note. Apply together with n 16.

**18. Process (описание работы), абзац «Тогда же латинский текст расшифрован заново…», RU**

- было: В гл. 4 добавлена закрывающая кавычка после «audebit».
- стало: В гл. 4 добавлена закрывающая кавычка после «audebit». В гл. 3 первая буква слова «consuleret» в печати заплыла и похожа на «e».
- довод: Проверяющий предлагал считать это опечаткой издания; на увеличенном изображении буква заплыла, поэтому она описана, но опечаткой не названа.

**19. Open questions, пункт о гл. 46, RU**

- было: Гл. 46: для «boni consulas» греческой параллели не найдено.
- стало: Гл. 46: для «boni consules» греческой параллели не найдено.
- довод: Confirmed. Ch. 46 has «Boni igitur consules»; «consulas» is the form in ch. 39.

**20. Version 0.4 (история версий), RU**

- было: английский — в тех же местах и в гл. 19, 22, 37 …
- стало: Список исправленных глав и схолий в истории версий составлен заново по данным.
- довод: Confirmed by comparing old and new texts: EN is unchanged in chs. 17 and 35, ch. 7 changed only in tense, and chs. 6 and 14 have corrections of meaning that are not named. The subtitle and the notes changed only in EN or sources are also missing. I add ch. 47 EN because of n 8 and move note 19 to the main list because of n 15. If n 8 is not applied, drop «и 47»; if n 15 is not applied, move 19 back to the second list.

**21. Process, абзац о версии 0.1 и GPT-6 Astra, RU**

- было: в схолии 53 Валерию приписывалась игра слов «са-Тирос», которая на деле принадлежит Плутарху.
- стало: в схолии 53 Валерию приписывалась игра слов «са-Тирос», которой у него нет: она известна из Артемидора и Плутарха.
- довод: Confirmed. Note 53 and the ch. 35 log of this version give σὰ Τύρος to Artemidorus (4, 24) and σὴ γενήσεται Τύρος to Plutarch (Alex. 24, 8–9); in Valerius the dream turns on tyrum / Tyrum. The old sentence repeats the attribution that is corrected below it.

**22. Chapter 10, «Сверка по изображениям, версия 0.4», RU**

- было: В гл. 10 у Цахера напечатано «ipse», а на сайте стоит «ipso»: ошибка пришла из TEI-транскрипции.
- стало: В гл. 10 у Цахера напечатано «ipse», а в версии 0.3 стояло «ipso»: ошибка пришла из TEI-транскрипции.
- довод: Confirmed. The published text of version 0.4 already has «nec tamen ipse frontem», so the present tense is false.

**23. AI statement, об озвучке, RU**

- было: Для английского перевода сохранена озвучка Silero (модель v3_en, голос en_0).
- стало: Для английского перевода сохранена озвучка Silero (модель v3_en, голос en_0). Озвучена версия 0.3; главы, текст которых с тех пор изменился, пока без озвучки.
- довод: The fact is right: by the fingerprints 11 RU and 18 EN chapters no longer match their recordings, all of which were made from version 0.3, and the page hides the button for them. Instead of a list of chapters, which would go out of date with every correction (ch. 47 EN already joins it through n 8), I add one sentence covering both languages; «всех 38 глав» then remains true of version 0.3. Remove the sentence once the changed chapters are voiced again.

**24. Chapter 34, «Решения, версия 0.4», п. 1, RU**

- было: слов et sede в ней нет, общий только оборот dignum duxerunt.
- стало: слов et sede в ней нет, а «regni veste» есть и в основном тексте Валерия, так что показателен только оборот dignum duxerunt.
- довод: Confirmed. The correction quoted in the same sentence visibly shares «regni veste» and «eum» with the Epitome, so «общий только» is wrong as it stands. Kübler, p. 44, prints «Aegyptii regni veste dignitati sunt et sella ac sessibulo dei» in the text of Valerius (checked in the archive.org text of the edition).

**25. Chapter 41, «Решения, версия 0.4», п. 1, RU**

- было: Общий вывод надо ограничить бегством.
- стало: Общий вывод надо ограничить бегством. Ссылка на независимый перевод оставлена: по правилу издания существенное расхождение двух переводов отмечается в примечании.
- довод: Confirmed. The remark asks two questions and only the second is answered, though note 64 keeps the reference. The answer is the one in the approved record Z61, and the rule stands on the method page («существенные расхождения независимых переводов… выносятся в примечания»).

**26. Chapter 41, «Две рецензии», п. 1, RU**

- было: что эпитома «лишь сокращает рассказ Валерия, а не меняет его».
- стало: что эпитома «лишь сокращает рассказ Валерия, а не меняет его»?
- довод: Confirmed. The sentence is a direct question («Нужна ли… и верен ли…») and ends with a full stop.

**27. Chapter 24, «Две рецензии», п. 1, RU**

- было: его внёс эпитоматор или оно уже стояло в его экземпляре Юлия Валерия. Заметка
- стало: его внёс эпитоматор или оно уже стояло в его экземпляре Юлия Валерия? Заметка
- довод: Confirmed. A direct question («Откуда взялось…») ends with a full stop.

**28. Chapter 2, «Решения, версия 0.4», п. 2, RU**

- было: вопреки цитате одного из читателей.
- стало: вопреки цитате одного из рецензентов.
- довод: Confirmed. The quotation comes from one of the two reviewing models. Elsewhere in these logs «читатель» means the reader of the page, so the phrase misleads.

**29. Chapter 10, «Две рецензии», п. 4, RU**

- было: Читатель возражает: писец должен был бы знать полного Валерия
- стало: Рецензент возражает: писец должен был бы знать полного Валерия
- довод: Confirmed. The objection is the reviewer's (Claude Opus 5.6, named in the same item), not the page reader's.

**30. Chapter 2, п. 1, и Chapter 11, п. 3, «Две рецензии», RU (два места)**

- было: 1. малое · Схолии 3 и 21: страницы Кролля
- стало: 1. малое · Схолии 3, 21 и 22: страницы Кролля
- довод: Confirmed. The heading names two notes, the next sentence three («в схолиях 3, 21 и 22»), and the source of note 22 was corrected as well. This pair is for ch. 2. The same change is needed in ch. 11: «3. малое · Схолии 3 и 21: страницы Кролля» becomes «3. малое · Схолии 3, 21 и 22: страницы Кролля». In zacher-1.json the item number is in bold tags, so there replace «Схолии 3 и 21: страницы Кролля» in both places (2 occurrences).

**33. Chapters 4, 6, 7, 13, 14, 18, 22, 23, 35, 38, 39, 46, «Решения, версия 0.4», RU (30 мест)**

- было: «такого-то камня» (Kroll, с. 5)
- стало: «такого-то камня» (Кролль, с. 5)
- довод: Confirmed. The same books are named in Latin and in Cyrillic script, even in neighbouring items (ch. 7), and the ch. 35 log itself calls Kroll's name in Latin letters a flaw. This pair is the first of 30 places. In the entries «Решения, версия 0.4» replace all of them: «Kroll, с.» → «Кролль, с.» (8), «Kübler, с.» → «Кюблер, с.» (10), «Zacher, с.» → «Цахер, с.» (2), «Georges» → «Георгес» (6), «Lewis &amp; Short» → «Льюис и Шорт» (4). They are in chs. 4, 6, 7, 13, 14, 18, 22, 23, 35, 38, 39 and 46. In zacher-log.md these strings occur nowhere else; in zacher-1.json limit the replacement to these entries, because the source lines of the notes and the older logs keep Latin letters.

**34. Process, абзац «В декабре 2026 г.…», RU**

- было: 37 и 57 замечаний, после слияния 72 пункта, 20 из них нашли обе.
- стало: 37 и 57 замечаний; после слияния одинаковых, в том числе внутри одной рецензии, осталось 72 пункта, 20 из них нашли обе.
- довод: The figures are right, but they look wrong: 37 + 57 − 20 = 74. In the data the 57 findings of Claude Opus 5.6 stand in 55 points (two pairs merged within one review), and 37 + 55 − 20 = 72. The new wording explains the difference.

**35. Open questions, пункт о чтениях Миланской рукописи, RU**

- было: Чтения Миланской рукописи Юлия Валерия Цахер знал только по изданию Мая
- стало: Чтения Амброзианского кодекса Юлия Валерия (Милан) Цахер знал только по изданию Мая
- довод: Confirmed. In version 0.4 all the notes call this manuscript the Ambrosianus (40, 43, 51, 59, 68), and the ch. 38 log treats the double name as a flaw; here the old name remained.

**39. 10.3, note ν (n3c), SOURCE line**

- было: (Eustathius 1644.52, reported by Dindorf, not checked in Eustathius)
- стало: (citing Eustathius 1644.52)
- довод: The disclaimer dates from version 0.2 and is now false. The same SOURCE line cites Eust. 1644.50–55 (Stallbaum I 363), and I read on that page παραφερομένην ἢ συνεχείᾳ σεισμῶν ἢ ἄλλως ὁπωσοῦν. Dindorf's apparatus to 445.26 does cite 'Eustathius p. 1644, 52', so the new wording is correct. Old occurs once. No other change needed.

**40. Page header file, licenses (RU)**

- было: Чтения издания Понтани обсуждаются в комментарии, его текст не воспроизводится.
- стало: Сверка с изданием Понтани не проводилась, его текст не воспроизводится.
- довод: The sentence is untrue: Pontani is named only in the header file, never in the notes, apparatus or log. I changed the replacement because 'не использовалось' claims more than the files document. The new wording repeats what the header already says under 'open' ('Сверка с изданием Понтани не проводилась'). Old occurs once, in src/odyssey-10.njk, licenses.

**41. 10.2, part 5 (P, 445.16–23), EN**

- было: His companions untie the bag, thinking it held gold.
- стало: His companions untied the bag, thinking it held gold.
- довод: The present tense stands between 'fell asleep' and 'When the winds poured out', and clashes with 'held' in its own sentence. The edition's rule is past tense for English narrative. The Russian historical present (развязывают, for λύουσι) stays. Old occurs once.

**42. 10.2, part 1 (Q, 444.8–17), EN**

- было: To Deucalion are born two daughters
- стало: To Deucalion were born two daughters
- довод: This is the only present-tense narrative verb in the paragraph (was, took place, married, was given). The rule is past tense in English. The Russian 'рождаются' stays as the historical present of γίνονται. Old occurs once.

**43. 10.1, part 1 (new scholion Q, 443.22–25), GRC**

- было: “Κυκλώπων δ’ ἐς γαῖαν” (106.), “Αἰολίην ῥ’ ἐς νῆσον” (κ, 1.)
- стало: «Κυκλώπων δ’ ἐς γαῖαν» (106.), «Αἰολίην ῥ’ ἐς νῆσον» (κ, 1.)
- довод: Checked on the scans. Dindorf prints “ ” for Callimachus (445.16) and Pindar (446.2–3) too, and the page gives both with « ». Only the added scholion keeps the English marks. The apparatus remark about the missing opening quotation mark before Αἰολίην remains true. Old occurs once in the page data. The copy in the review report is a record and can stay.

**44. 10.1, label of part 2 (Q, 443.26–28)**

- было: отдельная схолия к той же лемме
- стало: отдельная схолия к словам Αἰολίην δ’ ἐς νῆσον
- довод: The part before it now has no lemma and stands at 9.564 in the manuscript, so 'к той же лемме' points to nothing. On p. 443 the lemma first appears with this scholion (443.26). I changed 'к лемме' to 'к словам' to match the page's other labels ('к словам χάλκεον ἄρρηκτον', 'к словам λισσὴ δὲ πέτρη'). Keep the rest of the label, ' · 443.26–28'. Old occurs once.

**45. 10.2, note η (n2d), RU**

- было: поэтому «я» в словах «Я же принимаю и мех»
- стало: поэтому «я» в словах «Я же принимаю и [рассказ о] мехе»
- довод: The note quotes the page's own translation inexactly: part 4 has 'Я же принимаю и [рассказ о] мехе'. The English note quotes its text correctly ('I, for my part, accept the bag', shortened) and needs no change. Old occurs once.

**46. 10.1, log 0.3, reviews, item 7**

- было: 7. малое · Два знака в греческом тексте: ἓξ и Προνόης · GPT-6.3 Astra, Claude Opus 5.6. Два расхождения греческого текста с печатью: в 10.1, часть 3 стоит ἕξ
- стало: 7. малое · Два знака в греческом тексте: ἓξ и Προνόης · GPT-6.3 Astra, Claude Opus 5.6. Два расхождения греческого текста с печатью: в 10.1, часть 3 (в версии 0.3 — часть 4), стоит ἕξ
- довод: In version 0.2 the V continuation with ἕξ was part 3. The new first scholion makes it part 4, and part 3 is now B Q V, which has no such word. Old occurs once in odyssey.md. In src/_data/scholia/odyssey-10.json the number is wrapped (<b>7.</b>), so this string will not match there. In the JSON, replace 'в 10.1, часть 3 стоит ἕξ' with 'в 10.1, часть 3 (в версии 0.3 — часть 4), стоит ἕξ' in both of its two occurrences. That also carries out finding 47.

**47. 10.2, log 0.3, reviews, item 14**

- было: 14. малое · Два знака в греческом тексте: ἓξ и Προνόης · GPT-6.3 Astra, Claude Opus 5.6. Два расхождения греческого текста с печатью: в 10.1, часть 3 стоит ἕξ
- стало: 14. малое · Два знака в греческом тексте: ἓξ и Προνόης · GPT-6.3 Astra, Claude Opus 5.6. Два расхождения греческого текста с печатью: в 10.1, часть 3 (в версии 0.3 — часть 4), стоит ἕξ
- довод: Second copy of the same entry, in the 10.2 log, with the same outdated number. Old occurs once in odyssey.md. In the JSON the number is wrapped (<b>14.</b>), so use the replace-all described under 46, once for both findings. The reference to 10.2, часть 1, in the same sentence is still right.

**48. 10.2, log 0.3, reviews, item 7**

- было: Подпись к части 10.2, часть 5 и примечание η вслед за Буттманом говорят
- стало: Подпись к 10.2, часть 5, и примечание η вслед за Буттманом говорят
- довод: The word 'часть' is doubled and the phrase does not parse. The replacement is grammatical and keeps the log's way of citing parts. The part number is still right, since 10.2 was not renumbered. Old occurs once in the page data. The same words stand in research/reviews/2026-12/odyssey.md and odyssey.json and may be corrected there too, but the page does not depend on it.

**49. Page header file, process text, second paragraph (RU)**

- было: Добавлена схолия Q (443.22–25), которой в версии 0.2 не было.
- стало: Добавлена схолия Q (443.22–25), которой в версии 0.2 не было; её перевод составлен при проверке рецензий, с учётом перевода из рецензии GPT-6.3 Astra.
- довод: The gap is real: the page says the translation is merged from two independent ones, and the GPT-6 Astra draft does not contain this scholion. But 'её перевёл Claude Opus 5.6' is not supported. The first half repeats note γ of version 0.2 almost word for word ('места просто', 'где они находятся или где лежат, уже не поясняет'). The end, 'потому что с ним были товарищи', is identical to the translation proposed in the GPT-6.3 Astra review (F02). The text was put together at the verification stage (K02, new_part), and the new wording says only that. Old occurs once. For the editor, not part of this replacement: draft-gpt-6.md also lacks five parts added in version 0.2 (443.26–28, 444.8–17, 444.21–22, 446.11–14, 446.19). I found no second translation of them in the repository, so the general statement about two independent translations may need a qualification for them as well.

## Отклонено

**2. Chapter 11, RU (Philip and Antiphon), a seam at the 0.4 correction**

- было: и расспрашивает его о виденном. Тот на расспросы ответил, что у царя родится сын
- предлагалось: и спрашивает его о виденном. Тот на расспросы ответил, что у царя родится сын
- довод: Not an error: «расспрашивает… на расспросы ответил» is an ordinary narrative link, and it shows that the man questioned is the one who answers, which was the point of the approved correction. The proposal keeps the same root in both sentences (спрашивает / расспросы), and the plural «расспросы» fits a single «спрашивает» less well.

**31. Заголовок записи во всех 38 главах, RU**

- было: Две рецензии, версия 0.4 \|
- предлагалось: Две рецензии версии 0.3 \|
- довод: The heading follows the convention of all the logs: the version named is the one the step led to («Арбитраж, версия 0.1», «Сопоставление, версия 0.3», «Решения, версия 0.4»; likewise «Две рецензии, версия 0.3» in the Odyssey logs). The process section says plainly that version 0.3 was reviewed, and the decision follows directly below each remark. Changing one heading would break the series.

**32. Chapters 4–14, «Решения, версия 0.4», пункт о настоящем историческом, RU (11 мест)**

- было: принято решением редактора
- предлагалось: принято (решил редактор)
- довод: The present wording is correct. Each entry is already headed «спорные пункты — Александр Михельс», and the linked report marks every one of the 35 points «(пункт решал редактор)». Rewording the 11 places corrects nothing, and marking 30 further points would be a new feature of the log, not a correction.

**36. Process, абзац о черновике, RU**

- было: /review/book1-for-review.md">book1-for-review.md</a>
- предлагалось: /review/book1-for-review.md">отдельном файле</a>
- довод: A matter of taste. The link text is the true name of the public file it opens, and the sentence is correct and clear.

**37. Introduction RU, последняя фраза (расходится с описанием работы)**

- было: Перевод подготовлен с помощью ИИ и ещё не проверен редактором.
- предлагалось: Перевод подготовлен с помощью ИИ; спорные места решены редактором, но целиком перевод он ещё не вычитал.
- довод: Duplicate of n 12, with the same old and new text. The correction is right and is applied there; applying it twice would fail.

**38. Introduction EN, last sentence (disagrees with the description of the work)**

- было: The translation was prepared with the help of AI and has not yet been checked by an editor.
- предлагалось: The translation was prepared with the help of AI; the editor has decided the disputed points but has not yet read the whole translation through.
- довод: Duplicate of n 13, with the same old and new text. The correction is right and is applied there; applying it twice would fail.
