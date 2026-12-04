"""Create local publishing copies and procedural art studies without changing originals."""
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageChops, ImageEnhance, ImageDraw
import json

assignments = [
    ('Kunju1.png','prologue','A woman in a yellow and green dress outdoors in warm sunlight.'),
    ('Serene Garden Portrait in a Mint Sari.png','ink','A woman standing in a pale green sari beside flowering trees.'),
    ('image copy.png','ink','A woman seated in a pale green sari beneath green foliage.'),
    ('image copy 3.png','atelier','A woman in a pink sari in a supplied portrait collage.'),
    ('image copy 2.png','atelier','A woman in a purple dress seated beneath a tree.'),
    ('image copy 5.png','atelier','A woman in a dark embroidered outfit seated by a carved doorway.'),
    ('image copy 4.png','rain','A woman smiling outdoors at night in a dark embroidered outfit.'),
    ('image.png','finale','A woman smiling in a white floral dress indoors.'),
]
out=Path('public/assets/images')
out.mkdir(parents=True,exist_ok=True)
manifest=[]
for number,(filename,chapter,alt) in enumerate(assignments,1):
    source=Path('photos')/filename
    with Image.open(source) as original:
        image=ImageOps.exif_transpose(original).convert('RGB')
        width,height=image.size
        variants=[]
        for target in (480,800,1200):
            size=min(target,width)
            if any(v['width']==size for v in variants): continue
            copy=image.copy()
            copy.thumbnail((size,round(height*size/width)),Image.Resampling.LANCZOS)
            output=f'assets/images/p{number:02d}-{copy.width}.webp'
            copy.save('public/'+output,quality=84,method=6)
            variants.append({'width':copy.width,'path':output})
        manifest.append({
            'id':f'P{number:02d}','original':str(source),'width':width,'height':height,
            'alt':alt,'focal':[.5,.42],'chapter':chapter,
            'output':variants[-1]['path'],'variants':variants,'art':None,
        })
        if number in (4,5,6):
            study=image.copy()
            study.thumbnail((640,900),Image.Resampling.LANCZOS)
            if number==4:
                # Extract a supplemental silhouette study from the supplied collage.
                # The full original collage remains the primary photograph.
                mask=Image.new('L',study.size,0)
                points=[(.48,.125),(.57,.13),(.60,.16),(.60,.23),(.58,.27),(.70,.29),(.72,.33),(.71,.48),(.71,.74),(.73,.95),(.65,1),(.34,1),(.32,.83),(.30,.68),(.30,.51),(.28,.41),(.29,.34),(.31,.31),(.34,.30),(.38,.25),(.40,.20),(.42,.15)]
                ImageDraw.Draw(mask).polygon([(int(x*study.width),int(y*study.height)) for x,y in points],fill=255)
                mask=mask.filter(ImageFilter.GaussianBlur(4))
                ground=Image.new('RGB',study.size,'#ead8b8')
                ground.paste(study,(0,0),mask)
                study=ground
            if number==5:
                gray=ImageOps.grayscale(study)
                blur=ImageOps.invert(gray).filter(ImageFilter.GaussianBlur(8))
                denominator=ImageOps.invert(blur)
                sketch=Image.new('L',gray.size)
                sketch.putdata([min(255,int(a*256/max(1,b))) for a,b in zip(gray.getdata(),denominator.getdata())])
                sketch=ImageOps.colorize(sketch,'#362d27','#eee2c9').convert('RGB')
                study=Image.blend(study.convert('RGB'),sketch,.94)
                kind='Procedural pencil study'
            elif number==4:
                study=study.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.SMOOTH_MORE)
                study=ImageEnhance.Color(study).enhance(.82)
                kind='Procedural pigment study'
            else:
                small=study.resize((max(1,study.width//5),max(1,study.height//5)),Image.Resampling.BOX)
                study=small.resize(study.size,Image.Resampling.NEAREST)
                kind='Procedural textile study'
            pixels=study.load()
            for y in range(study.height):
                for x in range(study.width):
                    shade=.90 if (y%5==0 or (number==6 and x%5==0)) else 1
                    pixels[x,y]=tuple(int(v*shade) for v in pixels[x,y])
            path=f'assets/art/p{number:02d}-study.webp'
            study.save('public/'+path,quality=85,method=6)
            manifest[-1]['art']={'path':path,'method':kind,'source':str(source)}
Path('src/photos.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Prepared',len(manifest),'originals and 3 procedural studies.')
