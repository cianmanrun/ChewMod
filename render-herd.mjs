// Regenerate the contact sheet from the same geometry used for the interactive viewer.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const load = name => readFileSync(new URL('web/'+name,import.meta.url),'utf8');
const renderer = new Function(load('giraffe.js')+'\n'+load('renderer.js')+'\nreturn Bawk;')();
const {items, counts} = renderer.collection();
const manifest=JSON.parse(readFileSync(new URL('site/content/'+JSON.parse(readFileSync(new URL('routes.json',import.meta.url))).manifest,import.meta.url)));
assert.equal(items.length,1000);
assert.deepEqual(items.map(t=>renderer.encode(t)), JSON.parse(load('trait-codes.json')), 'stale ChewMod trait registry');
assert.equal(new Set(manifest.ids).size,items.length);
assert.equal(counts.length,8);
const size=88, columns=40, width=columns*size, height=25*size;
const rgb=Buffer.alloc(width*height*3), codes=new Set(), portraits=new Set();
for (const [idx,traits] of items.entries()) {
  const encoded=renderer.encode(traits);
  assert.deepEqual(renderer.decode(encoded),traits);
  assert.equal(traits.length,8);
  assert.equal(Object.keys(renderer.attributes(traits)).length,8);
  traits.forEach((t,i)=>assert.ok(renderer.names[i][t]));
  codes.add(encoded);
  const draw=renderer.bird(traits);
  const tile=draw(size);
  portraits.add(createHash('sha256').update(tile).digest('hex'));
  const x=idx%columns*size, y=Math.floor(idx/columns)*size;
  for(let j=0;j<size;j++) for(let i=0;i<size;i++){
    const to=((y+j)*width+i+x)*3,from=(j*size+i)*4;
    rgb[to]=tile[from];rgb[to+1]=tile[from+1];rgb[to+2]=tile[from+2];
  }
  const turn=draw(40,Math.PI*.55);
  assert.equal(turn.length,6400);
}
// Exercise the interactive pose without modifying the gallery projection.
const cover = renderer.bird(items[0],true);
const paint = (peek,x,y,tx=0,ty=0) => Buffer.from(cover(256,-.42,0,.115,0,0,peek,
  {eyeX:x,eyeY:y,headX:tx,headY:ty}));
const still = paint(true,0,0);
assert.notDeepEqual(paint(true,1,0),still);
assert.notDeepEqual(paint(true,0,1),still);
assert.notDeepEqual(paint(true,0,0,0,.8),still);
assert.deepEqual(paint(true,0,0),still);
assert.deepEqual(paint(false,1,1,.5,1),paint(false,0,0));
assert.equal(codes.size,1000);
assert.equal(portraits.size,1000);
console.log('Distinct trait sets:', codes.size, 'Unique rendered portraits:', portraits.size);
console.log(renderer.labels.map((label,i)=>[label,counts[i].filter(n=>n>0).length]));
if(!process.argv.includes('--test')){
 const result=spawnSync('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',width+'x'+height,
    '-i','pipe:0','-frames:v','1','-c:v','libwebp','-quality','90','-f','webp','pipe:1'],
    {input:rgb,maxBuffer:16*1024*1024});
 if(result.status!==0)throw new Error(String(result.stderr||result.error));
 writeFileSync(new URL('web/herd.webp',import.meta.url),result.stdout);
 console.log('Saved preview atlas:', result.stdout.length,'bytes');
}
