const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const ink='#14150F', bg='#F1F1F1', lime='#B0DF3B';
function write(p,s){p=path.join(root,p);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s);}
function svg(w,h,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;}
function mark(accent=false,inverse=false){return `<rect width="96" height="96" rx="4" fill="${inverse?bg:ink}"/><path d="M20 20h14v56H20zM62 20h14v56H62zM34 44.48h28v22.4H34z" fill="${inverse?ink:bg}"/>${accent?`<path d="M34 44.48h28v22.4H34z" fill="${lime}"/>`:''}`;}
write('public/brand/harlowe-mark.svg',svg(96,96,mark()));
write('public/brand/harlowe-mark-accent.svg',svg(96,96,mark(true)));
write('public/brand/icon.svg',svg(96,96,mark(true)));
function diagram(body,size=400){return svg(size,size,`<rect width="100%" height="100%" fill="${bg}"/><g fill="none" stroke="${ink}" stroke-width="1.25" stroke-linecap="butt" stroke-linejoin="round">${body}</g>`);}
function circle(x,y,r,fill='none'){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;}
let m='';for(let i=0;i<7;i++){let x=64+i*45.333333;if(i<6)m+=`<path d="M${x+14} 200h${45.333333-28}"/>`;m+=circle(x,200,14,i===3?lime:'none');}write('public/images/method/method-01.svg',diagram(m));
let venn=[[158,176],[242,176],[200,248]];
let defs='<defs>'+venn.map(([x,y],i)=>`<clipPath id="c${i}">${circle(x,y,78)}</clipPath>`).join('')+'</defs>';
write('public/images/method/method-02.svg',diagram(defs+`<g clip-path="url(#c0)"><g clip-path="url(#c1)"><g clip-path="url(#c2)"><rect width="400" height="400" fill="${lime}" stroke="none"/></g></g></g>`+venn.map(([x,y])=>circle(x,y,78)).join('')));
write('public/images/method/method-03.svg',diagram(`<defs><clipPath id="p"><path d="M128 150h192l-48 140H80z"/></clipPath></defs><g clip-path="url(#p)">${[100,148,196,244].map(x=>`<path d="M${x} 120l130 200"/>`).join('')}</g><path d="M128 150h192l-48 140H80z"/><path d="M140 112h192l-7 20H133z" fill="${lime}"/>`));
const nodes=[[68,212,13],[150,126,13],[155,266,13],[229,192,13],[308,107,23],[306,284,31]];
const edges=[[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[3,5]];
let graph=edges.map(([a,b])=>{let [x,y,r]=nodes[a],[X,Y,R]=nodes[b],d=Math.hypot(X-x,Y-y),dx=(X-x)/d,dy=(Y-y)/d;return `<path d="M${x+dx*r} ${y+dy*r}L${X-dx*R} ${Y-dy*R}"/>`;}).join('')+nodes.map(([x,y,r],i)=>circle(x,y,r,i===5?lime:'none')).join('');
write('public/images/method/method-04.svg',diagram(graph));
let grid='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)if(!(r===1&&c===2))grid+=circle(150+c*100,200+r*100,25);
write('public/images/system/not-found.svg',diagram(grid,600));
const source=fs.readFileSync(path.join(root,'IMAGE_PROMPTS.md'),'utf8');
const paragraphs=source.split(/\r?\n/);
const style=paragraphs.find(x=>x.startsWith('> Editorial still life')).slice(2);
const negative=paragraphs.find(x=>x.startsWith('> no gradient')).slice(2);
const slugs=['audiobook-credits','audiobook-subscription-worth-it','audiobooks-after-cancellation','free-audiobooks-library-card','audiobook-prices-compared','audiobook-ownership-drm','narration-quality','offline-listening-car','listening-speed-comprehension','harlowe-scoring'];
let jobs=[];for(let i=0;i<paragraphs.length;i++){
 const match=paragraphs[i].match(/^### `(H-\d+|B-\d+|E-0[123]|S-01)`/);if(!match)continue;
 const id=match[1];let p=i+1;while(p<paragraphs.length&&!paragraphs[p].startsWith('> '))p++;
 const subject=paragraphs[p].slice(2).replace(/^STYLE A\. /,'');let file,width,height;
 if(id.startsWith('H')){file=`hero/hero-${id.slice(2)}`;width=1200;height=1500;}
 if(id.startsWith('B')){file='blog/'+slugs[Number(id.slice(2))-1];width=1920;height=1080;}
 if(id==='E-01'){file='about/test-bench';width=2400;height=1030;}
 if(id==='E-02'){file='compare/hub';width=1920;height=1080;}
 if(id==='E-03'){file='alternatives/hub';width=1920;height=1080;}
 if(id==='S-01'){file='system/grain';width=512;height=512;}
 const prompt=id==='S-01'?subject+` Output a seamless square 512 x 512 monochrome texture. No text, no objects. Background tone #F1F1F1.`:`Use case: photorealistic-natural. Asset ID ${id}. Generate ONE editorial photograph, no collage. Output aspect ratio ${width}:${height}, target ${width} x ${height}.\n${style}\nSubject: ${subject}\nConsistency: neutral grey background RGB 241,241,241, uniform to every border. All non-lime surfaces strictly neutral greyscale. Only explicitly requested lime material is #B0DF3B. No cast colour. All objects fully inside frame with generous margins suitable for responsive crops.\nAvoid: ${negative}`;
 jobs.push({id,title:paragraphs[i].split(' · ')[1],file,width,height,prompt});
}
write('output/imagegen/prompts.json',JSON.stringify(jobs,null,2));
console.log(`Wrote 8 vector assets and ${jobs.length} image prompts.`);
