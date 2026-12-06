const fs=require('fs');const path=require('path');
const sharp=require('C:/Users/Ahmed/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
sharp.concurrency(2);
const root=path.resolve(__dirname,'..');const jobs=require('../output/imagegen/prompts.json');
const bg={r:241,g:241,b:241};
const out=path.join(root,'output/imagegen');fs.mkdirSync(path.join(out,'masters'),{recursive:true});
function median(arr){arr.sort((a,b)=>a-b);return arr[Math.floor(arr.length/2)];}
async function prepare(j){
 let {data,info}=await sharp(path.join(out,'originals',j.id+'.png')).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
 let w=info.width,h=info.height,n=w*h,grey=new Uint8Array(n),lime=new Uint8Array(n),samples=[];
 for(let i=0;i<n;i++){let p=i*3,r=data[p],g=data[p+1],b=data[p+2];grey[i]=Math.round(.2126*r+.7152*g+.0722*b);if(g>r+5&&r>b+25&&g-b>45){lime[i]=1;samples.push(grey[i]);}}
 const limemed=samples.length?median(samples):0;
 let corners=[];for(let y of [10,h-11])for(let x of [10,w-11])corners.push(grey[y*w+x]);
 const base=median(corners), seen=new Uint8Array(n),queue=new Int32Array(n);let start=0,end=0;
 function add(i){if(i<0||i>=n||seen[i]||lime[i]||Math.abs(grey[i]-base)>7)return;seen[i]=1;queue[end++]=i;}
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
 while(start<end){let i=queue[start++],x=i%w; if(x)add(i-1);if(x<w-1)add(i+1);add(i-w);add(i+w);}
 for(let i=0;i<n;i++){
  let p=i*3,g=grey[i];
  if(j.id==='S-01'){data[p]=data[p+1]=data[p+2]=g;continue;}
  if(lime[i]){let d=(g-limemed)*.2;data[p]=Math.max(0,Math.min(255,176+d));data[p+1]=Math.max(0,Math.min(255,223+d));data[p+2]=Math.max(0,Math.min(255,59+d));}
  else {if(seen[i]){let weight=Math.max(0,Math.min(1,(g-(base-7))/5));g=Math.round(g*(1-weight)+241*weight);}data[p]=data[p+1]=data[p+2]=g;}
 }
 let target=path.join(out,'masters',j.id+'.png');
 await sharp(data,{raw:{width:w,height:h,channels:3}}).resize(j.width,j.height,{fit:'contain',background:bg}).png().toFile(target);
 return {id:j.id,originalWidth:w,originalHeight:h,width:j.width,height:j.height,backgroundOriginal:base,backgroundMaskPixels:end,limePixels:samples.length};
}
async function encode(j){
 const master=path.join(out,'masters',j.id+'.png'),file=path.join(root,'public/images',j.file);fs.mkdirSync(path.dirname(file),{recursive:true});
 if(j.id==='S-01'){await sharp(master).greyscale().png({palette:true,colours:32}).toFile(file+'.png');return {id:j.id,files:[file+'.png']};}
 let files=[];let widths=[...new Set([j.width,400,800,1200,1920])];
 for(const width of widths){
  let height=Math.round(width*j.height/j.width);let stem=width===j.width?file:file+`-${width}w`;
  let image=sharp(master).resize(width,height);let avif=await image.clone().avif({quality:65,effort:4,chromaSubsampling:'4:2:0'}).toBuffer();let quality=65;
  if(width===1920&&avif.length>180*1024){quality=60;avif=await image.clone().avif({quality,effort:7,chromaSubsampling:'4:2:0'}).toBuffer();}
  fs.writeFileSync(stem+'.avif',avif);await image.clone().webp({quality:78,effort:5}).toFile(stem+'.webp');
  files.push({width,height,avif:path.relative(root,stem+'.avif').replaceAll('\\','/'),webp:path.relative(root,stem+'.webp').replaceAll('\\','/'),bytes:avif.length,quality});
  if(width===j.width){fs.copyFileSync(stem+'.avif',file+`-${width}w.avif`);fs.copyFileSync(stem+'.webp',file+`-${width}w.webp`);}
 }
 if(j.id.startsWith('B')){await sharp(master).resize(400,260,{fit:'cover'}).avif({quality:65,effort:4}).toFile(file+'-thumb.avif');await sharp(master).resize(400,260,{fit:'cover'}).webp({quality:78}).toFile(file+'-thumb.webp');}
 console.log(j.id+' exported');return {id:j.id,files};
}
function label(text,w=400,h=32){return Buffer.from(`<svg width="${w}" height="${h}"><rect width="100%" height="100%" fill="#F1F1F1"/><text x="12" y="22" font-family="Arial" font-size="13" fill="#14150F">${text.replaceAll('&','&amp;')}</text></svg>`);}
async function contact(){let items=[];for(let i=0;i<18;i++){let j=jobs[i],x=(i%3)*416+16,y=Math.floor(i/3)*282+16;items.push({input:await sharp(path.join(out,'masters',j.id+'.png')).resize(400,240,{fit:'contain',background:bg}).toBuffer(),left:x,top:y});items.push({input:label(j.id+' / '+j.title),left:x,top:y+240});}await sharp({create:{width:1264,height:1708,channels:3,background:bg}}).composite(items).jpeg({quality:92}).toFile(path.join(out,'contact-sheet.jpg'));}
async function brand(){const mark=fs.readFileSync(path.join(root,'public/brand/harlowe-mark-accent.svg'),'utf8').replace(/<svg[^>]*>/,'').replace('</svg>','');for(let size of [180,512]){let doc=Buffer.from(`<svg width="${size}" height="${size}" viewBox="0 0 140 140"><rect width="140" height="140" fill="#F1F1F1"/><g transform="translate(22 22)">${mark}</g></svg>`);await sharp(doc).png().toFile(path.join(root,'public/brand',size===180?'apple-icon.png':'icon-512.png'));}for(let size of [16,32,48])await sharp(path.join(root,'public/brand/icon.svg')).resize(size,size).png().toFile(path.join(out,`favicon-${size}.png`));}
(async()=>{if(process.argv.includes('--prepare')){let qa=[];for(let j of jobs)qa.push(await prepare(j));fs.writeFileSync(path.join(out,'preparation.json'),JSON.stringify(qa,null,2));await contact();await brand();console.log('Masters, contact sheet and brand icons ready.');}else{let result=[];for(let i=0;i<jobs.length;i+=3)result.push(...await Promise.all(jobs.slice(i,i+3).map(encode)));fs.writeFileSync(path.join(out,'exports.json'),JSON.stringify(result,null,2));}})().catch(e=>{console.error(e);process.exit(1)});
