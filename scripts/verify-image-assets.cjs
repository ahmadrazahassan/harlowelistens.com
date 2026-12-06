const fs=require('fs'),path=require('path');
const sharp=require('C:/Users/Ahmed/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const root=path.resolve(__dirname,'..'), out=path.join(root,'output/imagegen');
const jobs=require('../output/imagegen/prompts.json');
const descriptions=[
'Matte charcoal headphones with a coiled cable on a pale grey background.',
'A graphite phone lying face down with one lime rectangle across its lower corner.',
'Four blank paperbacks stacked in shades of grey and off white.',
'Two dark wired earbuds at the centre of a carefully coiled fabric cable.',
'A translucent smoke grey cassette with visible reels and no printed label.',
'Twelve blank metal tokens in three rows, with the third token in the middle row coloured lime.',
'A blank paper receipt with a naturally curled end.',
'An open, empty headphone storage case with the lid on the left.',
'A charcoal library catalogue drawer filled with blank index cards.',
'Nine blank price tags arranged in three rows, with one lime tag at the centre.',
'A blank hardback book tightly enclosed in transparent shrink wrap.',
'An unbranded charcoal studio microphone held in a suspension shock mount.',
'A generic phone with its screen hidden on a charcoal dashboard vent mount.',
'A charcoal metronome with a blank scale and its pendulum angled to the right.',
'Four unmarked measuring tools with one lime grip on the dividers.',
'Six different pairs of headphones aligned in a horizontal row for comparison.',
'Two matching charcoal headphone sets photographed from above with equal spacing.',
'Seven pairs of wired earbuds arranged in an arc, with the third pair from the left coloured lime.',
''
];
function escape(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');}
(async()=>{
let manifest=[],errors=[];
for(let [i,j] of jobs.entries()){
 const ext=j.id==='S-01'?'.png':'.avif',p=path.join(root,'public/images',j.file+ext),m=await sharp(p).metadata();
 if(m.width!==j.width||m.height!==j.height)errors.push(j.id+' size mismatch');
 let record={id:j.id,title:j.title,src:'/images/'+j.file+ext,alt:descriptions[i],width:m.width,height:m.height,bytes:fs.statSync(p).size};
 if(j.id!=='S-01'){
 record.webp='/images/'+j.file+'.webp';record.widths=[400,800,1200,1920];
 let p1920=path.join(root,'public/images',j.file+'-1920w.avif');if(fs.statSync(p1920).size>180*1024)errors.push(j.id+' exceeds 180 KB at 1920w');
 let {data,info}=await sharp(p).removeAlpha().raw().toBuffer({resolveWithObject:true});
 record.cornerSamples=[[10,10],[info.width-11,10],[10,info.height-11],[info.width-11,info.height-11]].map(([x,y])=>[...data.subarray((y*info.width+x)*info.channels,(y*info.width+x)*info.channels+3)]);
 if(record.cornerSamples.flat().some(v=>Math.abs(v-241)>2))errors.push(j.id+' background corner outside tolerance');
 if(j.id.startsWith('B')){record.thumbnail='/images/'+j.file+'-thumb.avif';let t=await sharp(path.join(root,'public',record.thumbnail)).metadata();if(t.width!==400||t.height!==260)errors.push(j.id+' thumbnail dimensions');record.heroAndThumbnailBytes=record.bytes+fs.statSync(path.join(root,'public',record.thumbnail)).size;if(record.heroAndThumbnailBytes>260*1024)errors.push(j.id+' hero and thumb exceed budget');}
 }
 manifest.push(record);
}
fs.writeFileSync(path.join(root,'public/images/manifest.json'),JSON.stringify(manifest,null,2));
const vectorFiles=['brand/harlowe-lockup.svg','brand/harlowe-lockup-inverse.svg','brand/harlowe-mark.svg','brand/harlowe-mark-accent.svg','brand/harlowe-stacked.svg','brand/icon.svg','images/method/method-01.svg','images/method/method-02.svg','images/method/method-03.svg','images/method/method-04.svg','images/system/not-found.svg'];
let comps=[];for(let [i,p] of vectorFiles.entries()){let inverse=p.includes('inverse');let b=await sharp(path.join(root,'public',p)).resize(380,200,{fit:'contain',background:inverse?'#14150F':'#F1F1F1'}).flatten({background:inverse?'#14150F':'#F1F1F1'}).png().toBuffer();comps.push({input:b,left:10+(i%3)*400,top:10+Math.floor(i/3)*240});comps.push({input:Buffer.from(`<svg width="390" height="30"><text x="5" y="20" font-family="Arial" font-size="12">${p}</text></svg>`),left:10+(i%3)*400,top:215+Math.floor(i/3)*240});}
await sharp({create:{width:1210,height:970,channels:3,background:'#F1F1F1'}}).composite(comps).png().toFile(path.join(out,'brand-and-diagrams.png'));
let cards=manifest.map(m=>`<figure><a href="../../public${m.src}"><img src="../../public${m.webp||m.src}" alt="${escape(m.alt)}" loading="lazy"></a><figcaption><strong>${m.id}</strong> ${escape(m.title)}<small>${m.width} × ${m.height} · ${Math.round(m.bytes/1024)} KB · <a href="../../public${m.src}">${m.src.endsWith('png')?'PNG':'AVIF'}</a>${m.webp?` · <a href="../../public${m.webp}">WebP</a>`:''}${m.thumbnail?` · <a href="../../public${m.thumbnail}">Thumbnail</a>`:''}</small></figcaption></figure>`).join('');
let vectors=vectorFiles.map(p=>`<figure ${p.includes('inverse')?'class="inverse"':''}><a href="../../public/${p}"><img src="../../public/${p}" alt="${p}" loading="lazy"></a><figcaption>${p}</figcaption></figure>`).join('');
fs.writeFileSync(path.join(out,'gallery.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Harlowe image assets</title><style>body{margin:40px;background:#f1f1f1;color:#14150f;font:15px Arial,sans-serif}header{border-bottom:1px solid #c4c6bc;margin-bottom:32px;padding-bottom:24px}h1{font-size:38px}p{line-height:1.6}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px}figure{margin:0;border:1px solid #dcddd6;padding:16px;border-radius:4px}img{width:100%;height:270px;object-fit:contain}figcaption{line-height:1.6;padding-top:12px}small{display:block;color:#64685c}a{color:inherit}.inverse{background:#14150f;color:#f1f1f1}</style><header><h1>HARLOWE / Image assets</h1><p>18 editorial photographs, one paper texture, and the complete brand and diagram exports.<br>Neutral grey, charcoal, and lime. Photography generated with the built-in image tool. SVG geometry and type drawn in code.</p><p>Wordmarks use the approved Outfit Medium fallback because Google Sans was not supplied. Registered symbol uses Inter Tight.</p><a href="contact-sheet.jpg">Photography contact sheet</a> · <a href="../../public/images/manifest.json">Asset manifest and alt text</a></header><div class="grid">${cards}</div><h2>Brand and diagrams</h2><div class="grid">${vectors}</div></html>`);
fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify({assets:manifest.length,vectorAssets:vectorFiles.length,errors,checked:'Dimensions, decoded corner samples, AVIF budgets, thumbnails, and vector rendering'},null,2));
console.log(JSON.stringify({assets:manifest.length,vectorAssets:vectorFiles.length,errors,max1920AvifBytes:Math.max(...jobs.filter(j=>j.id!=='S-01').map(j=>fs.statSync(path.join(root,'public/images',j.file+'-1920w.avif')).size))},null,2));
if(errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
