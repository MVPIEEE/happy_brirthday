"""Local pencil studies: preserve source geometry, add paper and pencil texture."""
from pathlib import Path
from PIL import Image,ImageOps,ImageFilter,ImageChops,ImageDraw
import json,math,random
manifest=json.loads(Path('src/photos.json').read_text())
output=Path('public/assets/art')
for index,photo in enumerate(manifest):
    with Image.open(photo['original']) as source:
        original=ImageOps.exif_transpose(source).convert('RGB')
        original.thumbnail((800,1200),Image.Resampling.LANCZOS)
        gray=ImageOps.grayscale(original)
        inverse=ImageOps.invert(gray).filter(ImageFilter.GaussianBlur(5))
        denominator=ImageOps.invert(inverse)
        pencil=Image.new('L',gray.size)
        pencil.putdata([min(255,int(a*256/max(1,b))) for a,b in zip(gray.getdata(),denominator.getdata())])
        pencil=Image.blend(pencil,gray,.21)
        paper=Image.new('L',gray.size)
        rng=random.Random(103+index)
        paper.putdata([min(255,max(205,int(246+rng.gauss(0,5)))) for _ in range(gray.width*gray.height)])
        graphite=ImageChops.multiply(pencil,paper)
        color=Image.blend(original,Image.merge('RGB',(pencil,pencil,pencil)),.23)
        color=ImageChops.multiply(color,Image.merge('RGB',(paper,paper,paper)))
        hatch=Image.new('RGB',gray.size,'white')
        draw=ImageDraw.Draw(hatch)
        for y in range(-gray.width,gray.height,7):
            draw.line((0,y,gray.width,y+gray.width),fill=(246,242,237),width=1)
        color=ImageChops.multiply(color,hatch)
        paths={}
        for kind,image in [('color',color),('graphite',graphite.convert('RGB'))]:
            name=f'assets/art/{photo["id"].lower()}-{kind}-pencil.webp'
            image.save('public/'+name,quality=85,method=6)
            paths[kind]=name
        photo['pencil']={**paths,'method':'Local pencil shading, source-color blending, directional hatch and paper grain','source':photo['original']}
    if photo['id']=='P07':
        for mode in ('color','graphite'):
            with Image.open('public/'+photo['pencil'][mode]) as texture:
                texture.thumbnail((480,720))
                target=f'assets/art/p07-{mode}-texture.webp'
                texture.save('public/'+target,quality=83,method=6)
                photo['pencil'][mode+'Texture']=target
# Edge contours come from selected source crops, with no facial geometry edits.
crops={'P01':(.32,.10,.66,.37),'P05':(.30,.04,.72,.40),'P08':(.35,.06,.80,.42)}
for photo in manifest:
    if photo['id'] not in crops: continue
    with Image.open(photo['original']) as source:
        image=ImageOps.exif_transpose(source).convert('L')
        crop=crops[photo['id']]
        image=image.crop(tuple(round(v*(image.width if i%2==0 else image.height)) for i,v in enumerate(crop)))
        image.thumbnail((150,190))
        image=image.filter(ImageFilter.GaussianBlur(1.1)).filter(ImageFilter.FIND_EDGES)
        w,h=image.size
        points={(x,y) for y in range(3,h-3) for x in range(3,w-3) if image.getpixel((x,y))>34 and (x+y)%2==0}
        paths=[]
        for start in sorted(points):
            if start not in points: continue
            chain=[start];points.remove(start)
            for _ in range(120):
                x,y=chain[-1]
                options=[(x+dx,y+dy) for dx,dy in [(1,1),(-1,1),(2,0),(0,2),(-2,0),(0,-2),(1,-1),(-1,-1)] if (x+dx,y+dy) in points]
                if not options:break
                next_point=options[0];points.remove(next_point);chain.append(next_point)
            if len(chain)>5:
                d='M'+' L'.join(f'{x} {y}' for x,y in chain[::2])
                paths.append(f'<path pathLength="1" d="{d}"/>')
        svg=f'<svg class="facial-contour" viewBox="0 0 {w} {h}" fill="none" aria-hidden="true">' + ''.join(paths[:85])+'</svg>'
        target=f'assets/art/{photo["id"].lower()}-contour.svg'
        Path('public/'+target).write_text(svg)
        photo['pencil']['contour']=target
Path('src/photos.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Prepared eight color-pencil portraits, eight graphite sketches and three source-derived contour drawings.')
