import { readFile, stat, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const photos=JSON.parse(await readFile('src/photos.json','utf8'));
const actual=(await readdir('photos')).filter((name)=>!name.startsWith('.')&&/\.(png|jpe?g|webp)$/i.test(name));
assert.equal(photos.length,actual.length,'Every source photograph needs a manifest entry');
assert.equal(photos.length,8,'The book expects eight supplied originals');
assert.equal(new Set(photos.map((photo)=>photo.id)).size,photos.length);
assert.equal(new Set(photos.map((photo)=>photo.original)).size,photos.length);
assert.equal(new Set(photos.map((photo)=>photo.output)).size,photos.length);
const html=await readFile('index.html','utf8');
for(const [index,photo]of photos.entries()){
 assert.equal(photo.id,'P'+String(index+1).padStart(2,'0'));
 await stat(photo.original);
 await stat('public/'+photo.output);
 assert.ok(photo.width>0&&photo.height>0);
 assert.ok(html.includes(photo.output));
 for(const variant of photo.variants)await stat('public/'+variant.path);
 if(photo.art)await stat('public/'+photo.art.path);
 if(photo.pencil){
  assert.equal(photo.pencil.source,photo.original);
  await stat('public/'+photo.pencil.color);
  await stat('public/'+photo.pencil.graphite);
  if(photo.pencil.contour)await stat('public/'+photo.pencil.contour);
 }
}
const {runInNewContext}=await import('node:vm');
const settings={};
runInNewContext(await readFile('src/config.js','utf8'),settings);
const birthday=settings.birthdaySettings;
assert.ok(birthday.wishes.length>0);
assert.equal((html.match(/class="wish-object/g)||[]).length,birthday.wishes.length);
assert.equal((html.match(/data-memory="/g)||[]).length,photos.length);
assert.ok(!html.includes('memory-01.webp'),'Old demo imagery must be absent');
assert.equal((html.match(/data-portrait="/g)||[]).length,photos.length);
assert.equal((html.match(/data-art="/g)||[]).length,0);
assert.equal((html.match(/<figcaption/g)||[]).length,0);
assert.ok(html.includes('id="portrait-weave"'));
assert.ok(!html.includes('type="module"'));
assert.ok(html.includes('standalone.js'));
await stat('standalone.js');
await stat('public/assets/audio/birthday-music.mp3');
console.log('Eight integrated portraits, no treatment menus or captions, live loom, local audio and direct-file entry verified.');
