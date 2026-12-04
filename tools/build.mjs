import { cp, mkdir, rm } from 'node:fs/promises';

await import('./standalone.mjs');
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await Promise.all([
  cp('index.html','dist/index.html'),
  cp('styles.css','dist/styles.css'),
  cp('src','dist/src',{recursive:true,filter:(file)=>!file.endsWith('/embedded.js')}),
  cp('public','dist/public',{recursive:true}),
  cp('standalone.js','dist/standalone.js'),
]);
console.log('Static site built in dist/');
