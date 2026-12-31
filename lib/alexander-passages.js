// Page anchors in Chinnock (1884), not the modern chapter numbers in the URL.
const chinnock = [
  [8, 12, 14, 16, 18, 22, 25, 28, 31, 34, 36, 38, 41, 43, 45, 47, 50, 52, 55, 58, 61, 63, 64, 66, 68, 70, 72, 74, 76],
  [78, 80, 82, 84, 87, 89, 91, 94, 97, 99, 101, 104, 106, 111, 114, 117, 120, 121, 123, 124, 127, 129, 131, 132, 134, 136, 137],
  [140, 142, 144, 147, 148, 150, 152, 154, 157, 159, 160, 163, 164, 166, 168, 170, 174, 176, 179, 181, 182, 185, 187, 189, 191, 193, 195, 196, 199, 201],
  [205, 206, 208, 210, 212, 214, 216, 218, 221, 223, 225, 228, 229, 231, 233, 235, 237, 239, 241, 242, 244, 246, 248, 250, 252, 254, 255, 257, 260, 262],
  [265, 267, 269, 270, 273, 274, 277, 279, 280, 282, 283, 284, 285, 287, 288, 290, 291, 293, 295, 297, 299, 301, 302, 304, 306, 308, 311, 313, 314],
  [317, 318, 320, 321, 323, 324, 326, 328, 329, 331, 333, 335, 336, 338, 340, 342, 343, 345, 346, 348, 349, 351, 353, 355, 356, 358, 360, 362, 364, 367],
  [369, 371, 372, 374, 376, 378, 379, 381, 383, 386, 387, 390, 393, 395, 398, 400, 402, 404, 406, 408, 411, 412, 414, 417, 418, 420, 421, 422, 424, 425],
];

// Attalus prints the Syriac chapters beside Greek ones with a different chapter
// sequence. Chapter III.17 of the Greek letter runs across two HTML pages.
const greekStarts = [[1,13,20,33,42], [1,11,21], [1,17,19,27]];
const syriacStarts = [[1,13,20,32,42], [1,6,13], [1,8,9,18]];
function attalus(syriac, book, chapter, id) {
  const starts = (syriac ? syriacStarts : greekStarts)[book - 1];
  let page = starts.findLastIndex(first => Number.parseInt(chapter) >= first);
  if (book === 3 && !syriac && chapter === '17' && id !== 'oracle') page = 0;
  if (syriac && book === 3 && chapter === '7' && laterSyriac.has(id)) page = 1;
  const anchor = syriac && book === 3 && page === 1 && chapter === '7' ? '17'
    : syriac ? 's' + (book === 1 && chapter === '18' ? '17' : chapter) : chapter;
  const language = syriac ? 'translate' : 'greek';
  return `https://www.attalus.org/${language}/alexander${book}${'abcde'[page]}.html#${anchor}`;
}
const laterSyriac = new Set(['oracle', 'dragon', 'china', 'cloak', 'samarkand', 'hides', 'behli', 'merv']);
const syriacPages = { 'gold-statue': 131, 'river-women': 132, coffin: 141 };
const copticPages = { 1:20, 2:22, 3:33, 4:39, 5:48, 7:57, 8:67, 9:71 };
const roman = ['', 'I','II','III','IV','V','VI','VII','VIII','IX','X'];
const shahnameh = { 'Дб': ['darab','Дараб'], 'Д': ['dara','Дара'], 'И': ['eskandar','Искандер'] };
const efrosin = 'https://upload.wikimedia.org/wikipedia/commons/9/97/Александрия._Роман_об_Александре_Македонском_по_русской_рукописи._Иеромонах_Ефросин._Ботвинник_М%2C_Лурье_Я%2C_Творогов_О._(1966).pdf';
const lemm = 'https://de.cdn-website.com/3e823bf7e8654767a06a86d670bf72af/files/uploaded/Lemm-Alexanderroman.pdf';

// Check the notation before deriving a URL from the first location. A malformed
// range, a wrong book or a folio in a paginated edition should break the build.
const castilian = new Map([
  [109, '4.htm'], [111, '4.htm'], [112, '4.htm'], [115, '4.htm'],
  [2088, '15.htm'], [2093, '15.htm'], [2305, '17.html'], [2497, '18.html'],
]);
const epsilonPages = { '4.1': 76, '4.2': 75, '36.6': 77, '46.4': 77 };
const spans = (s, min = 1, max = 9999) => /^[1-9]\d*(?:–[1-9]\d*)?(?:,[1-9]\d*(?:–[1-9]\d*)?)*$/.test(s)
  && s.split(',').every(item => {
    const [start, end = start] = item.split('–').map(Number);
    return start >= min && start <= end && end <= max;
  });

export function validPlace(id, place) {
  if (typeof place !== 'string' || !place) return false;
  const [book, range, ...rest] = place.split('.');
  const byBook = (first, last, limit) => !rest.length && /^[1-9]\d*$/.test(book)
    && +book >= first && +book <= last && spans(range, 1, limit);
  switch (id) {
    case 'alpha': return byBook(1, 3, [0,47,22,35][book]);
    case 'beta': return byBook(2, 2, 41);
    case 'leiden': return place === '2.38B' || place.split(',').every(item => /^[1-3]\.[1-9]\d?$/.test(item));
    case 'epsilon': return Object.hasOwn(epsilonPages, place) || place === '20' || spans(place, 48, 50);
    case 'gamma': return place === '75' || place === '2.24.10–13';
    case 'zonaras': return byBook(4, 4, 23);
    case 'gymnosophists': return byBook(2, 2, 29);
    case 'potter': return place === '19813';
    case 'dream': return place === '1.81';
    case 'ovid': return place === '11.172–193';
    case 'sallam': return place === '133';
    case 'seneca': return byBook(1, 1, 16);
    case 'gorgona': return place === 'финал';
    case 'flight-note': return place === '502';
    case 'gemstones': return spans(place, 163, 195);
    case 'syriac': return byBook(1, 3, [0,47,14,24][book]);
    case 'arrian': return place === 'предисловие' || byBook(1, 7, chinnock[book - 1]?.length);
    case 'curtius': return byBook(3, 10);
    case 'chronicle': return byBook(1, 3) || spans(place, 38, 43);
    case 'malalas': return byBook(7, 8);
    case 'nikiu': return ['51','59'].includes(book) && byBook(51, 59);
    case 'kent': return byBook(1, 1);
    case 'viraz': return byBook(1, 1);
    case 'quran': return byBook(18, 18, 110);
    case 'pliny': return place === '8.154';
    case 'josephus': return place === '11.8.5';
    case 'gellius': return /^5\.2\.[1-5]$/.test(place);
    case 'ludwig': return ['133v','204','226'].includes(place);
    case 'shah-art': return place === '1974.290.32';
    case 'shah-bird': return place === '1974.290.33';
    case 'nobili': return spans(place, 1, 180);
    case 'nobili-a': return spans(place, 25, 27);
    case 'nobili-c': return ['16','106–107','146','160'].includes(place);
    case 'nobili-d': return ['141a–142a','142c','142d'].includes(place);
    case 'strassburg': return spans(place, 7115, 7149);
    case 'enikel': return spans(place, 18923, 19658);
    case 'marco': return place === '1.29';
    case 'malay': return place === '1';
    case 'podsho': return spans(place, 142, 150);
    case 'stavros': return place === '76';
    case 'iskanderkul': return spans(place, 414, 415);
    case 'darvaz': return spans(place, 415, 416);
    case 'yazgulom': return place === '416';
    case 'zeravshan':
    case 'ancestry': return place === '415';
    case 'pamirs': return place === '10';
    case 'hunza': return place === '50';
    case 'kalasha': return place === '57–59';
    case 'ladakh': return place === 'Гаркон';
    case 'fragment-a': return place === '1v–24r';
    case 'fragment-b': return spans(place, 175, 300);
    case 'wars': return spans(place, 1, 276);
    case 'taliesin': return ['под водой','над ветром'].includes(place);
    case 'irish': return spans(place, 1, 8);
    case 'croatian': return spans(place, 81, 85);
    case 'freer': return place === 'F1937.24';
    case 'feast': return place === '321b';
    case 'mughal': return place === '13.228.27';
    case 'tamid': return /^32[ab]\.[1-9]\d?(?:–(?:32b\.)?[1-9]\d?)?$/.test(place);
    case 'yoma': return book === '69a' && !rest.length && spans(range);
    case 'shahnameh': return place.split(/,(?=Д|И)/).every(item => {
      const [chapter, part, ...extra] = item.split('.');
      return !extra.length && Object.hasOwn(shahnameh, chapter) && spans(part);
    });
    case 'royal-a':
    case 'royal-b': return /^[1-9]\d*[rv](?:[,–][1-9]\d*[rv])*$/.test(place);
    case 'walters': return place === '89b';
    case 'walters-life': return place === '258b';
    case 'cpg': return place === '152r';
    case 'emda': return place === '2';
    case 'bonfils': return spans(place, 59, 175);
    case 'heb-london':
    case 'heb-paris': return place === '110–112';
    case 'castile': return spans(place) && castilian.has(Number.parseInt(place));
    case 'epitome': return spans(place, 1, 47);
    case 'coptic': return spans(place, 1, 9) && Object.hasOwn(copticPages, Number.parseInt(place));
    case 'leo': return spans(place, 44, 131);
    case 'julius': return spans(place, 1, 168);
    case 'collatio': return spans(place, 169, 188);
    case 'letter': return spans(place, 190, 219);
    case 'serbian': return spans(place, 73, 137);
    case 'ethiopic': return spans(place, 1, 353);
    default: return spans(place);
  }
}

export function locate(episode, version, place, book) {
  const id = version.id;
  const first = place.split(/[–,]/)[0];
  const [a, b] = first.split('.');
  const num = Number(a);
  const number = place.replaceAll(',', ', ');
  const chapters = number.replace(/(\d+)\./g, (_, n) => roman[n] + '.');
  const paged = 'с. ' + number;
  // A bibliographic record and a direct link to a passage serve different
  // purposes. Leave href empty if only an edition or study can be linked.
  const at = (label, href = '', action = 'К тексту') => ({ label, href: href ? new URL(href).href : '', action });
  const pdf = (file, n, label = paged) => at(label, file.split('#')[0] + '#page=' + n, 'PDF');
  if (version.family === 'art') {
    if (id === 'emda') return pdf(book.url, num, 'илл. на с. ' + number);
    if (id === 'cpg') return at('л. ' + number, book.url, 'К листу');
    const location = ['mughal','shah-art','shah-bird','freer'].includes(id) ? '№ ' : 'л. ';
    return at(location + number, book.url, id.startsWith('royal-') ? 'Опись' : 'Музей');
  }
  switch (id) {
    case 'nobili':
    case 'nobili-c': return pdf(book.url, num + 180);
    case 'nobili-a': return pdf('https://recyt.fecyt.es/index.php/RLM/article/download/95216/70290/350819', num - 12, 'Томмази, ' + paged);
    case 'nobili-d': return pdf('https://recyt.fecyt.es/index.php/RLM/article/download/95216/70290/350819', 2, 'л. ' + place + ' · Томмази, с. 14');
    case 'strassburg': return at('ст. ' + number, book.url.replace('a_str001.htm', 'a_str090.htm'));
    case 'enikel': return at('ст. ' + number, book.url);
    case 'marco': return at('кн. I, гл. XXIX', 'https://www.gutenberg.org/files/10636/old/10636-h/10636-h.htm', 'К тому I');
    case 'malay': return at('гл. I', book.url, 'К главе');
    case 'podsho': return pdf('https://journal.fledu.uz/wp-content/uploads/sites/3/2023/03/iskandar-podsho-qissasi-%E2%80%94-iskandar-haqidagi-xalqona-asar-1.pdf', num - 141);
    case 'iskanderkul':
    case 'zeravshan':
    case 'darvaz':
    case 'yazgulom':
    case 'ancestry': return pdf(book.url, num - 412);
    case 'pamirs': return pdf(book.url, num + 4);
    case 'hunza':
    case 'kalasha': return pdf('https://journals.uio.no/actaorientalia/article/download/4847/4229/14572', num - 46);
    case 'ladakh': return at(place + ', 2024', book.url, 'К репортажу');
    case 'fragment-a':
      return book.id === 'w-a-guide' ? at('обзор · л. ' + number, book.url, 'К обзору') : null;
    case 'fragment-b': return at('ст. ' + number, book.url);
    case 'wars':
      // Printed p. 276 ends the Ashmole fragment. Skeat's subsequent
      // paraphrase of the Latin is not part of the Middle English poem.
      return pdf('https://archive.org/download/warsofalexandera00leoarich/warsofalexandera00leoarich.pdf', num + 30);
    case 'taliesin': return at('Rhyfeddaf · ' + place, book.url);
    case 'irish': return pdf(book.url, num + 2);
    case 'croatian': return pdf(book.url, num - 78);
    case 'bonfils': return pdf(book.url, num + 10);
    case 'heb-london':
    case 'heb-paris': return book.id === 'o-gate-study' ? pdf(book.url, num - 100, 'Кленчар, ' + paged) : null;
    case 'zonaras': return at(chapters, 'https://fontes.page/#greek-zonaras-epitome-4/' + b, 'К главе');
    case 'gymnosophists':
      return pdf('https://upload.wikimedia.org/wikipedia/commons/a/a2/Wilcken_-_Alexander_der_Gro%C3%9Fe_und_die_indischen_Gymnosophisten.pdf', 8, 'стб. II, строки ' + number.slice(2) + ' · с. 161');
    case 'potter': return at('P. Rainer ' + number, book.url);
    case 'dream': return at('UPZ I 81', book.url + '#B');
    case 'theon': return pdf(book.url, num + 18);
    case 'libanius': return pdf(book.url, num + 30, 'хрия 1, ' + paged);
    case 'ovid': return at('XI, ст. ' + number.slice(3), book.url, 'К книге');
    case 'sallam': return at('ван Донзел, Шмидт, ' + paged, book.url, 'К изданию');
    case 'seneca': return at(chapters, book.url + '#' + b);
    case 'dio': return at('IV, § ' + number, book.url + '#' + num);
    case 'sayings': return at('Александр, ' + number, book.url + '#t26-1');
    case 'samaria': return at('гл. ' + number, book.url, 'К хронике');
    case 'leopoldov': return at('№ ' + number, book.url);
    case 'gorgona': return at(place, book.url);
    case 'flight-note':
      return at('л. ' + number, 'https://expositions.nlr.ru/EfrosinManuscripts/_Project/page_Manuscripts.php?izo=07549CB2-ECA1-4E7C-8360-3BE1288E0ACA&nCodeList=502', 'К листу');
    case 'gemstones': return at('Торрес Прието, ' + paged, book.url, 'К статье');
    case 'gamma':
      if (book.id === 's-jerusalem-study' && place === '2.24.10–13')
        return at('II.24.10–13 · с. 172', book.url, 'К статье');
      if (book.id !== 'g-nolan' || place !== '75') return null;
      return pdf('https://ex-position.org/wp-content/uploads/2025/01/04.-Edward-Nolan.pdf', num - 62);
    case 'epsilon': {
      if (book.id === 'g-bot' && spans(place, 48, 50)) return pdf(book.url, num + 1, 'Ботвинник, ' + paged);
      if (book.id === 'g-magness' && place === '20') return at('гл. ' + number, book.url, 'К обзору');
      if (book.id !== 'g-nolan' || !Object.hasOwn(epsilonPages, place)) return null;
      const page = epsilonPages[first];
      return pdf('https://ex-position.org/wp-content/uploads/2025/01/04.-Edward-Nolan.pdf', page - 62, '§ ' + number + ' · Nolan, с. ' + page);
    }
    case 'castile': {
      const page = castilian.get(num);
      return at((place === first ? 'строфа ' : 'строфы ') + number, 'https://www.cervantesvirtual.com/obra-visor/libro-de-alexandre--0/html/ff1d1018-82b1-11df-acc7-002185ce6064_' + page, 'К разделу');
    }
    case 'leo': return pdf(book.url, num + 14);
    case 'thaalibi': return pdf(book.url, num - 768);
    case 'secret': return at('гл. ' + number, book.url, 'К статье');
    case 'ahmedi': return pdf('https://kirj.ee/wp-content/plugins/kirj/pub/TRAMES-1-2026-93-114_20260518132606.pdf', num - 92);
    case 'abai': return at('строки ' + number, book.url);
    case 'zhao': return pdf('https://www.calicutheritage.com/E-books%20calicut%20heritage/chau-ju-kua.pdf', num + 16, 'I.37, ' + paged);
    case 'ethiopic': return pdf(book.url, num + 82);
    case 'kent':
      return at('т. ' + roman[num] + ', с. ' + number.slice(2), book.url + '#' + a + '_' + b);
    case 'gellius':
      return at('V.2, § ' + first.split('.')[2], book.url.split('#')[0] + '#2.' + first.split('.')[2]);
    case 'pliny':
      return at('VIII.64, § ' + b, book.url);
    case 'josephus':
      return at('XI.8, § ' + first.split('.')[2], book.url + '#Глава_восьмая');
    case 'yoma':
      return at('Йома ' + number, 'https://www.sefaria.org/Yoma.' + first);
    case 'tamid':
      return at('Тамид ' + number, 'https://www.sefaria.org/Tamid.' + first);
    case 'iter': return pdf(book.url, num + 5);
    case 'masson': return pdf(book.url, num - 8);
    case 'khem': return pdf('https://arar.sci.am/Content/289052/168-184.pdf', num - 166);
    case 'stavros':
    case 'grevena':
      return pdf('https://interface.org.tw/index.php/if/article/download/77/352', num - 68);
    case 'alpha':
    case 'beta':
      return at(chapters, attalus(false, num, b, episode));
    case 'leiden':
      return at(chapters, ['2.38B', '2.41'].includes(first) ? attalus(false, num, b, episode) : '');
    case 'syriac':
      // III.17 continues under Greek III.27 on Attalus. The full translation
      // also preserves the directions for the coffin absent from its abridgment.
      if (syriacPages[episode]) return pdf('https://www.attalus.org/armenian/Budge_Syriac_Alexander.pdf',
        syriacPages[episode] + 117, chapters + ', с. ' + syriacPages[episode]);
      return at(chapters, attalus(true, num, b, episode));
    case 'epitome':
      return { label: 'I.' + number, href: 'zacher-1.html#c' + num, action: 'Глава' };
    case 'julius':
    case 'letter':
    case 'collatio':
      return pdf('https://archive.org/download/iulivalerialexan00vale/iulivalerialexan00vale.pdf', num + 36);
    case 'armenian':
    case 'short-arm':
      return pdf(book.url, num + 3);
    case 'coptic':
      return pdf(lemm, copticPages[num], 'фр. ' + number);
    case 'chronicle':
      return at(b ? chapters : 'после I.35, ' + paged, 'https://byzantinorossica.ponomar.net/sources/paleoslavistics/Publications/Istrin_Alex_bkm.djvu', 'DjVu');
    case 'serbian':
    case 'panoria':
      return pdf(efrosin, num);
    case 'shahnameh':
      return at(number.replace(/(Дб|Д|И)\./g, (_, key) => shahnameh[key][1] + ', § '),
        `https://ganjoor.net/ferdousi/shahname/${shahnameh[a][0]}/sh${b}`);
    case 'iskander':
      return book.id === version.secondary ? pdf('https://era.ed.ac.uk/server/api/core/bitstreams/b1d0662f-91d9-427b-88b4-1130958acca3/content', num + 6) : at(paged);
    case 'quran':
      return at('18, ' + number.slice(3), book.url.replace(/verse=\d+/, 'verse=' + b));
    case 'viraz':
      return at('гл. ' + number, book.url);
    case 'legends':
      return pdf(book.url, num + 2);
    case 'arrian':
      return at(b ? chapters : number, 'https://www.gutenberg.org/files/46976/old/46976-h/46976-h.htm#Page_' +
        (b ? chinnock[num - 1][Number(b) - 1] : 6));
    case 'plutarch':
    case 'diodorus':
      return at((id === 'diodorus' ? 'XVII.' : 'гл. ') + number, book.url + '#' + num);
    case 'curtius':
      return at(chapters, book.url.replace('index.html', '0' + (num - 2) + '.html'), 'К книге');
    case 'malalas':
      return pdf(book.url, num === 7 || b === '1' ? 5 : 6, chapters);
    case 'nikiu':
      return at(number, book.url + (num === 51 ? '#p42' : '#p47'));
    default:
      throw Error('Нет привязки к изданию ' + id);
  }
}
