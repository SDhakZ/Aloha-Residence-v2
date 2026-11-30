from pathlib import Path
import re,json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
root=Path('/Users/sharnamdhakhwa/PROJECTS/Aloha/Aloha-Residence-v2/aloha-v2/design/brand')
out=root/'private-address-sharp'; fonts=root/'2026-11-30-logo-concepts'
f=instantiateVariableFont(TTFont(fonts/'CormorantGaramond[wght].ttf'),{'wght':500}); f2=instantiateVariableFont(TTFont(fonts/'CormorantGaramond[wght].ttf'),{'wght':600})
def roundpath(s):return re.sub(r'-?\d+\.\d+',lambda m:str(round(float(m[0]),2)),s)
def text(txt,size,track,font=f):
 gs=font.getGlyphSet();mp=font.getBestCmap();scale=size/font['head'].unitsPerEm;x=0;res=[]
 for ch in txt:
  g=gs[mp[ord(ch)]]; pen=SVGPathPen(gs);g.draw(TransformPen(pen,(scale,0,0,-scale,x,0)));res.append('<path d="'+roundpath(pen.getCommands())+'"/>');x+=g.width*scale+track
 return ''.join(res),x-track
left='M102 18L106 34L48 202C43 216 48 220 62 221C40 224 30 224 12 225C30 218 39 208 44 194Z'
right='M102 18L144 122L123 117L94 44Z M127 144L157 150L179 207C185 219 194 224 207 225H139C153 222 156 215 150 203Z'
bowl='M130 69C195 66 238 72 240 101C242 123 218 137 191 140C216 151 229 187 248 210C259 223 273 227 285 221C267 235 244 233 225 216C210 202 197 178 176 158C163 147 149 141 136 139L131 128C148 133 165 136 182 134C208 132 219 120 217 102C215 81 188 72 130 71Z'
bridge='M43 199C59 164 78 142 103 138C117 136 130 138 143 144L148 157C130 145 116 143 103 145C77 149 57 167 43 199Z'
mark=''.join('<path d="'+p+'"/>' for p in [left,right,bowl,bridge])
small=''.join('<path d="'+p+'"/>' for p in [left.replace('L108 38','L113 38').replace('L48 202','L53 202'),right,bowl,bridge.replace('103 146','103 150')])
def svg(body,vb,color='#97713E',title='Aloha Residence — Private Address'):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}"><title>{title}</title><g fill="{color}">{body}</g></svg>'
word,w=text('ALOHA',100,11)
sub,sw=text('RESIDENCE',27,7,font=f2)
stack=f'<g transform="translate(156 4) scale(1)">{mark}</g><g transform="translate({(600-w)/2:.2f} 332)">{word}</g><g transform="translate({(600-sw)/2:.2f} 390)">{sub}</g>'
horizontal=f'<g transform="translate(12 0)">{mark}</g><g transform="translate(340 147)">{word}</g><g transform="translate({340+(w-sw)/2:.2f} 205)">{sub}</g>'
wm=f'<g transform="translate({(600-w)/2:.2f} 100)">{word}</g><g transform="translate({(600-sw)/2:.2f} 155)">{sub}</g>'
for name,body,vb in [('monogram',mark,'0 0 288 256'),('monogram-small',small,'0 0 288 256'),('stacked',stack,'0 0 600 440'),('horizontal',horizontal,'0 0 800 256'),('wordmark',wm,'0 0 600 195')]:
 for variant,color in [('bronze','#97713E'),('espresso','#2C1C16'),('black','#000000'),('ivory','#F7F2E9')]:
  (out/f'aloha-{name}-{variant}.svg').write_text(svg(body,vb,color))
(out/'construction.json').write_text(json.dumps({'direction':'07 — The Private Address','monogram':'Custom drawn A and R; curved shared crossbar; a restrained R terminal','palette':{'bronze':'#97713E','espresso':'#2C1C16','ivory':'#F7F2E9'},'fonts':'Cormorant Garamond Medium / SemiBold, SIL OFL, outlined'},indent=2))
print(out)
