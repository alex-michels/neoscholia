"""Print-ready Russian recording sheets and cut lists for the first book."""
import argparse
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPT = HERE / 'zacher-1-roles.json'
BOOK = HERE.parents[1] / 'src/_data/texts/zacher-1.json'

# Keep complete chapters for the storyteller. I.1 uses the approved recording.
GROUPS = [
    [2,3,5,11], [4,6,7], [8,9,10,12,13], [14,15,17], [18,19,20,21,22],
    [23,24,25,26], [29,30,34,35,36,37,39,40], [41,42,46], [47],
]
STYLES = {
    'ensemble': 'Один мужской актёр читает разные реплики. В начале торжественный голос бога и толкователей снов. Затем доверительная речь, насмешливые вопросы, обращение к царю, мольба музыканта. В конце величавое пророчество.',
    'narrator': 'Зрелый рассказчик, тёплый баритон. Веди древнее предание доверительно и живо. Наращивай напряжение в опасных сценах. Авторские вводные слова коротко, легко, без нажима.',
    'nectaneb': 'Царь и маг, умный и опасный. Низкий зрелый голос. Размеренные, вкрадчивые интонации. Сквозь уверенность в конце проступает боль.',
    'olympias': 'Молодая царица, сдержанная и гордая. Чувствуется тревога, любопытство, затем страх и отчаяние. Разговор с живым собеседником.',
    'philip': 'Царь и воин в расцвете сил. Голос грудной, сдержанный, повелительный. Различай недоверие, любовь к сыну и боль раненого.',
    'alexander': 'Юный Александр. Молодой звонкий мужской голос, быстрый ум, дерзость и уязвимость. Живой разговор с отцом и соперниками.',
    'darius': 'Владыка Персии. Властная, надменная речь, привыкший повелевать зрелый мужчина. Письмо звучит как публичное провозглашение.',
    'ammon': 'Величавый властный голос бога, пророчество во сне. Медленно, веско.',
    'interpreters': 'Пожилой придворный толкователь снов, торжественно и осторожно разъясняет царю знамение.',
    'grooms': 'Конюший. Простая мужская речь, осторожно, с опаской.',
    'oracle': 'Жрец изрекает предсказание. Глубокий голос, чёткий ритм, отрешённо и загадочно.',
    'ptolemy': 'Молодой друг принца. Предостерегает живо, с удивлением.',
    'nicholas': 'Высокомерный молодой царь, обращается к юноше насмешливо и с вызовом.',
    'satraps': 'Знатный персидский вельможа. Уважительно, благородно, старается убедить царя.',
    'flutist': 'Охваченный страхом музыкант призывает царя пощадить родной город. С болью и надеждой.',
}

def prepare(text):
    text = re.sub(r'[«»„“”\[\]]', '', text).strip(' —')
    text = re.sub(r'[,:;]$', '…', text)
    for line in (HERE/'stress-ru.txt').read_text(encoding='utf-8-sig').splitlines():
        if '=' not in line.partition('#')[0]:
            continue
        plain, marked = (v.strip() for v in line.partition('#')[0].split('=',1))
        marked = re.sub(r'\+(.)',r'\1' + '\u0301',marked)
        text = re.sub(r'(?<!\w)' + re.escape(plain),marked,text)
    return text

def record_sheets(out):
    script = json.loads(SCRIPT.read_text(encoding='utf-8-sig'))
    book = json.loads(BOOK.read_text(encoding='utf-8-sig'))
    all_lines = []
    for c in book['chapters']:
        num = c['chapter']
        lines = script['chapters'][str(num)]
        if ' '.join(l['text'] for l in lines).split() != c['ru'].split():
            raise ValueError(f'Текст главы {num} изменился. Сверьте реплики.')
        for i,l in enumerate(lines):
            if num != 1:
                all_lines.append(dict(id=f'{num}-{i}', chapter=num, **l))
    takes = {}
    for i,group in enumerate(GROUPS,1):
        takes[f'n{i}'] = [l for l in all_lines if l['speaker']=='narrator' and l['chapter'] in group]
    for speaker in script['speakers']:
        if speaker == 'narrator':
            continue
        lines = [l for l in all_lines if l['speaker']==speaker]
        if speaker == 'alexander':
            takes['alexander1'] = [l for l in lines if l['chapter'] < 34]
            takes['alexander2'] = [l for l in lines if l['chapter'] >= 34]
        else:
            takes[speaker] = lines
    # The same actor voices the minor male roles. Keep the order of the book.
    secondary = ['ammon','interpreters','grooms','oracle','ptolemy','nicholas','satraps','flutist']
    takes['ensemble'] = [l for l in all_lines if l['speaker'] in secondary]
    for name in secondary:
        del takes[name]
    assert sorted(l['id'] for ls in takes.values() for l in ls) == sorted(l['id'] for l in all_lines)
    out.mkdir(exist_ok=True,parents=True)
    sheet = ['<!doctype html><html lang="ru"><meta charset="utf-8"><title>Эпитома · Листы для записи</title><style>body{max-width:48rem;margin:2em auto;font:20px/1.6 Georgia;padding:1em}section{break-before:page}h2{color:#a63a23}pre{white-space:pre-wrap;font:inherit}p{font:16px/1.5 system-ui;color:#555}</style><h1>Книга I · Текст для записи</h1>']
    for name,lines in takes.items():
        speaker = 'ensemble' if name == 'ensemble' else lines[0]['speaker']
        style = 'Естественная русская литературная речь без акцента. Камерный радиоспектакль. ' + STYLES[speaker] + ' Ровная микрофонная дистанция. Читай все фрагменты точно по тексту. Между фрагментами выдерживай паузу в две секунды.'
        spoken = '\n\n<long pause>\n\n'.join(prepare(l['text']) for l in lines)
        (out/f'{name}.json').write_text(json.dumps(dict(lines=lines,style=style,spoken=spoken),ensure_ascii=False,indent=2),encoding='utf-8')
        sheet.append(f'<section><h2>{name} · {script["speakers"].get(speaker,"Мужские роли")}</h2><p>{html.escape(style)}</p><pre>{html.escape(spoken)}</pre></section>')
        print(name,len(lines),len(spoken))
    (out/'parts.html').write_text('\n'.join(sheet+['</html>']),encoding='utf-8')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('out',type=Path)
    record_sheets(parser.parse_args().out)
