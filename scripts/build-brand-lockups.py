from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'public/brand'
def load(name,weight):
    return instantiateVariableFont(TTFont(ROOT/f'output/imagegen/fonts/{name}.ttf'),{'wght':weight},inplace=False)
def outlines(font,text,height,x,top,color,tracking=0):
    gs=font.getGlyphSet(); cmap=font.getBestCmap(); bounds=BoundsPen(gs);gs[cmap[ord(text[0])]].draw(bounds)
    scale=height/(bounds.bounds[3]-bounds.bounds[1]); baseline=top+bounds.bounds[3]*scale
    cursor=x-bounds.bounds[0]*scale; parts=[]; right=x
    for char in text:
        name=cmap[ord(char)]; pen=SVGPathPen(gs);gs[name].draw(TransformPen(pen,(scale,0,0,-scale,cursor,baseline)))
        parts.append(f'<path d="{pen.getCommands()}" fill="{color}"/>')
        b=BoundsPen(gs);gs[name].draw(b);right=cursor+b.bounds[2]*scale
        cursor+=(font['hmtx'][name][0]+tracking*font['head'].unitsPerEm)*scale
    return ''.join(parts),right
def mark(inverse=False):
    ink='#F1F1F1' if inverse else '#14150F'; knock='#14150F' if inverse else '#F1F1F1'
    return f'<rect width="96" height="96" rx="4" fill="{ink}"/><path d="M20 20h14v56H20zM62 20h14v56H62zM34 44.48h28v22.4H34z" fill="{knock}"/>'
def svg(w,h,body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.3f}" height="{h}" viewBox="0 0 {w:.3f} {h}">{body}</svg>'
outfit=load('Outfit',500); inter=load('InterTight',400)
for inverse in [False,True]:
    words,right=outlines(outfit,'HARLOWE',56,124,20,'#F1F1F1' if inverse else '#14150F',-.005)
    # No registered symbol: the name is not a USPTO registered mark. See Logo.tsx.
    (OUT/('harlowe-lockup-inverse.svg' if inverse else 'harlowe-lockup.svg')).write_text(svg(right+56,96,mark(inverse)+words))
words,right=outlines(outfit,'HARLOWE',28,0,180,'#14150F',-.005)
width=right+112
(OUT/'harlowe-stacked.svg').write_text(svg(width,264,f'<g transform="translate({(width-96)/2} 56)">{mark()}</g><g transform="translate(56 0)">{words}</g>'))
print('Three outlined lockups exported using approved Outfit Medium fallback and Inter Tight Regular.')
