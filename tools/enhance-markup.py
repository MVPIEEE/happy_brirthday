from pathlib import Path
import json,re,html
photos=json.loads(Path('src/photos.json').read_text())
notes=['For my favourite girl.','A little colour, just for you.','So glad our paths crossed.','Every shade of lovely.','My favourite kind of quiet.','Made with a little extra care.','A soft place to land.','For all the pages still to come.']
p=Path('index.html');source=p.read_text()
if 'data-portrait=' in source:
    raise SystemExit('Portrait markup is already enhanced; nothing changed.')
counter=[0]
def portrait(match):
    i=counter[0];counter[0]+=1
    photo=photos[i]
    opening=match[1][:-1]+f' data-portrait="{photo["id"]}" data-art-mode="color">'
    original=match[3].replace('<img ','<img class="portrait-original" ',1)
    if i==6:
        # The optical window samples the original photo, not its pencil treatment.
        original=original.replace('loading=lazy','loading=lazy')
    layers=f'<div class="portrait-surfaces">{original}<img class="portrait-color" src="./public/{photo["pencil"]["color"]}" alt="Colour-pencil study of the same portrait." width="{photo["width"]}" height="{photo["height"]}" loading="lazy"><img class="portrait-graphite" src="./public/{photo["pencil"]["graphite"]}" alt="Monochrome graphite study of the same portrait." width="{photo["width"]}" height="{photo["height"]}" loading="lazy"><span class="pencil-sheen" aria-hidden="true"></span></div>'
    return opening+match[2]+layers
source=re.sub(r'(<figure class="(?:first-photo|ink-photo|original [^"]+|window-frame|final-portrait)"[^>]*>)([\s\S]*?)(<img [^>]+>)',portrait,source)
counter=[0]
def caption(match):
    i=counter[0];counter[0]+=1
    photo=photos[i]
    buttons='<div class="portrait-modes" role="group" aria-label="Portrait treatment">'
    for mode,label in [('color','Colour pencil'),('graphite','Graphite'),('original','Photo')]:
        buttons+=f'<button type="button" data-art="{mode}" aria-pressed="{str(mode=="color").lower()}">{label}</button>'
    buttons+='</div>'
    note=f'<span class="portrait-note">{html.escape(notes[i])}<svg viewBox="0 0 160 12" aria-hidden="true"><path pathLength="1" d="M2 7Q75 1 151 7M20 10Q70 5 132 9"/></svg></span>'
    return match[1]+f'<figcaption><span class="caption-text">{match[2]}</span>{note}{buttons}</figcaption>'+match[3]
source=re.sub(r'(<figure[^>]+data-portrait="[^"]+"[\s\S]*?)<figcaption>(.*?)</figcaption>([\s\S]*?</figure>)',caption,source)
# Source-derived contour drawings are integrated only in selected backgrounds.
for target,photo in [('<section class="atelier chapter"',photos[4]),('<section class="letter chapter"',photos[7])]:
    position=source.index('>',source.index(target))+1
    contour=Path('public/'+photo['pencil']['contour']).read_text()
    source=source[:position]+contour+source[position:]
# A small hinged note shares the existing paper and thread vocabulary.
source=source.replace('<header class="atelier-heading">','''<button class="hanging-heart" id="hanging-heart" type="button" aria-expanded="false" aria-controls="secret-note" hidden><svg viewBox="0 0 50 100" fill="none" aria-hidden="true"><path d="M25 0V52M25 91C-8 69 14 49 25 63C36 49 58 69 25 91Z"/></svg><span class="visually-hidden">A little note for you</span></button><p class="hanging-note" id="secret-note" hidden>So glad I found you.<br><i>Happy birthday, kutta.</i></p><header class="atelier-heading">''')
source=source.replace('<div class="letter-heading">','''<div class="letter-heading"><button type="button" class="folded-wish" id="folded-wish" aria-expanded="false" aria-controls="hidden-wish" hidden>A little extra wish</button><p id="hidden-wish" class="hidden-wish" hidden>May you always feel loved, valued and free to be yourself.</p>''')
p.write_text(source)
print('Eight portrait threads now include pencil, graphite, original access, and annotations.')
