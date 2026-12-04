// Development helper only. The generated classic script runs without Node or a server.
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';

const photos=JSON.parse(await readFile('src/photos.json','utf8'));
const vertexShader=await readFile('src/shaders/world.vert.glsl','utf8');
const fragmentShader=await readFile('src/shaders/world.frag.glsl','utf8');
// The rain window refracts whichever photo sits in it (P08 after the photo swaps).
const rainPhoto=photos.find((photo)=>photo.id==='P08');
const texturePaths={original:rainPhoto.variants[0].path,color:rainPhoto.pencil.colorTexture??rainPhoto.pencil.color,graphite:rainPhoto.pencil.graphiteTexture??rainPhoto.pencil.graphite};
const rainTextures={};
for(const [mode,path] of Object.entries(texturePaths)){
 const data=await readFile('public/'+path);
 rainTextures[mode]='data:image/webp;base64,'+data.toString('base64');
}
const weavingPhoto=photos.find((photo)=>photo.id==='P03');
const weaveBytes=await readFile('public/'+weavingPhoto.variants[0].path);
const weaveTexture='data:image/webp;base64,'+weaveBytes.toString('base64');
const embedded={photoManifest:photos,vertexShader,fragmentShader,rainTextures,weaveTexture};
await writeFile('src/embedded.js',Object.entries(embedded).map(([key,value])=>'export const '+key+' = '+JSON.stringify(value)+';').join('\n')+'\n');

const illustrationDirectory='public/assets/illustrations';
const birthdayIllustrations={};
for(const name of await readdir(illustrationDirectory)){
 if(name.endsWith('.svg'))birthdayIllustrations[name.slice(0,-4)]=await readFile(illustrationDirectory+'/'+name,'utf8');
}
await writeFile('src/birthday-art.js','export const birthdayIllustrations = '+JSON.stringify(birthdayIllustrations)+';\n');

const root=resolve('.');
const registry=new Map();
async function compile(filename){
 const full=resolve(filename);
 const key=full.slice(root.length+1).replaceAll('\\','/');
 if(registry.has(key))return key;
 if(key==='src/config.js'){
  registry.set(key,'modules["src/config.js"] = { birthday: globalThis.birthdaySettings };');
  return key;
 }
 let source=await readFile(full,'utf8');
 const imports=[...source.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?/g)];
 for(const match of imports){
  const dependency=await compile(resolve(dirname(full),match[2]));
  source=source.replace(match[0],'const {'+match[1]+'} = modules['+JSON.stringify(dependency)+'];');
 }
 const exports=[...source.matchAll(/export\s+(?:async\s+)?(?:function|const|let|class)\s+(\w+)/g)].map((match)=>match[1]);
 source=source.replace(/export\s+(?=(?:async\s+)?(?:function|const|let|class))/g,'');
 registry.set(key,'modules['+JSON.stringify(key)+'] = (() => {\n'+source+'\nreturn { '+exports.join(', ')+' };\n})();');
 return key;
}
await compile('src/main.js');
await writeFile('standalone.js','// Generated from src/. No network imports or runtime fetches.\n(() => {\n"use strict";\nconst modules = {};\n'+[...registry.values()].join('\n\n')+'\n})();\n');
console.log('Created standalone.js for direct-file and hosted use.');
