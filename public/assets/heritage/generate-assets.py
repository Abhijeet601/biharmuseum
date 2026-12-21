from pathlib import Path
import math, json
root=Path('public/assets/heritage')
T='#A6533D';G='#C4A56B';S='#D9C7A9';O='#B88A46';B='#713D32';F='#526346'
assets=[]
def svg(path,w,h,body,description):
    text=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="none"><title>{description}</title>{body}</svg>'
    (root/path).write_text(text,encoding='utf-8')
    assets.append({'path':str(path).replace('\\','/'),'title':description,'source':'Original project-authored SVG decorative interpretation','license':'CC0-1.0','historical_status':'Contemporary decorative artwork; not an archaeological facsimile or attributed traditional artwork'})
def group(body,stroke=G,width=1,other=''):
    return f'<g stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" {other}>{body}</g>'
def path(d,other=''):
    return f'<path d="{d}" {other}/>'
def circ(x,y,r,other=''):
    return f'<circle cx="{x}" cy="{y}" r="{r}" {other}/>'
def rot(body,angle,x,y):
    return f'<g transform="rotate({angle} {x} {y})">{body}</g>'
# Dense radial manuscript ornament, intended to be cropped by the consuming corner.
x=y=120
rings=''.join(circ(x,y,r, f'stroke="{c}" stroke-width="{sw}"') for r,c,sw in [(9,T,1.2),(13,G,.7),(24,T,.8),(28,G,.6),(45,T,.8),(48,G,.7),(71,T,.8),(76,G,.7),(99,T,.85),(103,G,.6)])
petals=[]
for i in range(24):
    p=path('M120 17C112 25 110 33 120 44C130 33 128 25 120 17Z')+path('M120 22C116 30 117 35 120 39C123 35 124 30 120 22Z',f'stroke="{G}" stroke-width=".6"')
    p+=path('M120 0C114 7 110 14 111 21M120 0C126 7 130 14 129 21')
    p+=circ(120,11,1.3,f'fill="{O}" stroke="none"')
    petals.append(rot(p,i*15,x,y))
for i in range(16):
    p=path('M120 47C111 52 111 62 120 70C129 62 129 52 120 47Z')+path('M120 50L120 66')
    petals.append(rot(p,i*22.5,x,y))
for i in range(12):
    petals.append(rot(path('M120 29Q113 34 120 43Q127 34 120 29Z'),i*30,x,y))
beads=''.join(rot(circ(120,39,1.2,f'fill="{G}" stroke="none"'),i*10,x,y) for i in range(36))
svg(Path('corners/mandala-top-left.svg'),240,240,rings+group(''.join(petals),T,.9)+beads,'Lotus and manuscript inspired radial corner ornament')
# An engraved wheel with 24 spokes, an open stone-like double rim and restrained hatchwork.
wheel=''.join(circ(180,180,r,f'stroke-width="{w}"') for r,w in [(14,1.2),(20,.75),(27,.9),(139,1.5),(145,.6),(151,.9),(165,1),(170,.5)])
for i in range(24):
    spoke=path('M180 153L176.5 45M180 153L183.5 45M178 95L182 95M177.6 76L182.4 76')
    spoke+=path('M175 39Q180 34 185 39M178 31L182 31')
    wheel+=rot(spoke,i*15,180,180)
for i in range(72):
    wheel+=rot(path('M180 13L180 23'),i*5,180,180)
wheel+=path('M37 225C30 210 28 195 28 183M235 42C252 49 266 58 279 70M295 277C284 292 270 303 255 312',f'stroke="{O}" stroke-width=".6" opacity=".55"')
svg(Path('motifs/ashokan-wheel.svg'),360,360,group(wheel,S,.85),'Twenty-four spoke engraved wheel watermark')
# Fine organic foliage. Leaf shapes alternate direction and use a double curved vein.
branches=path('M11 492C52 424 26 355 88 293C137 244 91 152 167 63C187 39 198 15 205 1')
branches+=path('M43 427C84 407 125 422 162 373M67 329C24 301 27 251 15 212M107 260C156 255 197 215 218 174M123 181C87 157 87 120 65 93M157 83C200 103 235 85 274 45')
def leaf(cx,cy,angle,scale=1):
    d=path('M0 0C-19-10-32-29-25-49C-2-40 8-18 0 0Z')+path('M0-2Q-14-24-25-49M-10-21L-22-25M-16-31L-24-35',f'stroke-width=".6"')
    return f'<g transform="translate({cx} {cy}) rotate({angle}) scale({scale})">{d}</g>'
for a in [(37,451,-48,.9),(47,411,75,.85),(40,377,-35,.8),(55,350,85,.9),(77,307,-44,1),(97,273,75,.85),(107,235,-50,.8),(110,205,58,.85),(129,161,-42,.9),(151,111,68,.8),(170,63,-25,.75),(101,413,92,.75),(137,398,-5,.75),(30,274,5,.7),(20,236,-65,.6),(174,225,70,.8),(202,191,-8,.75),(95,141,-25,.7),(76,112,-40,.6),(219,97,80,.7),(247,71,45,.6)]:
    branches+=leaf(*a)
for cx,cy,sc in [(160,370,.75),(217,171,.65),(65,91,.58),(276,44,.6)]:
    flower=''.join(rot(path('M0 0C-7-8-7-17 0-20C7-17 7-8 0 0Z'),i*72,0,0) for i in range(5))+circ(0,-2,3,f'fill="{G}"')
    branches+=f'<g transform="translate({cx} {cy}) scale({sc})">{flower}</g>'
svg(Path('botanical/golden-leaves.svg'),300,500,group(branches,G,1),'Organic golden manuscript foliage with flowers')
# A horizontal branching variant is independently useful at section/footer edges.
svg(Path('botanical/heritage-branches.svg'),500,260,f'<g transform="translate(0 260) rotate(-90) scale(.5 1)">{group(branches,G,1)}</g>','Fine golden botanical branch for section edges')
# Gold corner of curling stems, lotus petals and fine textile dots.
corner=path('M8 246C58 229 59 179 102 158C148 136 149 82 200 28M18 250C61 237 91 240 132 207C173 175 209 197 244 152')
for cx,cy,ang,sc in [(48,223,-30,.55),(77,185,30,.5),(122,145,-20,.55),(151,101,35,.5),(191,46,-25,.55),(109,220,40,.55),(158,197,-20,.45),(207,180,50,.5)]:corner+=leaf(cx,cy,ang,sc)
lotus=''.join(rot(path('M0 0C-13-14-13-31 0-45C13-31 13-14 0 0Z'),a,0,0) for a in [-58,-30,0,30,58])+path('M-37-3Q0 12 37-3M-30 4Q0 18 30 4')
corner+=f'<g transform="translate(212 45) rotate(36) scale(.65)">{lotus}</g>'
corner+=''.join(circ(xx,yy,1.1,f'fill="{G}" stroke="none"') for xx,yy in [(29,233),(55,199),(93,166),(144,122),(178,76),(77,239),(123,227),(178,208),(227,183)])
svg(Path('corners/gold-corner-right.svg'),260,260,group(corner,G,.9),'Golden botanical and lotus corner ornament')
svg(Path('corners/lotus-corner.svg'),260,200,group(f'<g transform="translate(132 148) scale(1.9)">{lotus}</g>'+path('M20 166Q130 183 240 166M55 176Q130 188 205 176'),G,.8),'Lotus petals and jewellery-like corner lines')
svg(Path('motifs/lotus-motif.svg'),180,110,group(f'<g transform="translate(90 83) scale(1.35)">{lotus}</g>',G,1),'Fine lotus motif')
# Chapter separators use tapered hairlines and restrained botanical centrepieces.
divider=path('M0 30H255M425 30H680M65 34H230M450 34H615',f'stroke-width=".65"')+f'<g transform="translate(340 35) scale(.6)">{lotus}</g>'
for cx in [270,410]:divider+=path(f'M{cx-5} 30L{cx} 25L{cx+5} 30L{cx} 35Z')
svg(Path('dividers/lotus-divider.svg'),680,56,group(divider,G,1),'Lotus manuscript chapter divider')
orn=path('M0 25H278M442 25H720M20 29H260M460 29H700',f'stroke-width=".65"')
orn+=path('M288 25Q306 8 326 25Q340 42 360 25Q379 8 394 25Q412 42 432 25M288 25Q306 42 326 25Q340 8 360 25Q379 42 394 25Q412 8 432 25')
orn+=circ(360,25,4)+circ(306,25,2)+circ(414,25,2)
svg(Path('dividers/manuscript-divider.svg'),720,50,group(orn,G,.8),'Interlaced manuscript divider')
svg(Path('dividers/gold-line.svg'),720,30,group(path('M0 15H345M375 15H720',f'stroke-width=".65"')+path('M350 15L360 5L370 15L360 25Z')+circ(360,15,2),G,.8),'Antique gold line and small diamond divider')
# Compass rose: eight primary points and secondary hairline bearings.
compass=circ(100,100,55,f'stroke="{G}" stroke-width=".8"')+circ(100,100,48,f'stroke-width=".65"')+circ(100,100,6,f'fill="{G}" stroke="{B}" stroke-width=".8"')
for i in range(8):
    L=68 if i%2==0 else 48
    needle=path(f'M100 {100-L}L108 100L100 110L92 100Z',f'fill="{G if i%2 else S}" fill-opacity=".35"')+path(f'M100 {100-L}V110',f'stroke-width=".6"')
    compass+=rot(needle,i*45,100,100)
for i in range(16):compass+=rot(path('M100 41V46',f'stroke="{G}" stroke-width=".6"'),i*22.5,100,100)
compass+=path('M100 23V13M100 177V187M23 100H13M177 100H187',f'stroke-width=".5"')
labels=''.join(f'<text x="{x}" y="{y}" font-family="Georgia,serif" font-size="13" font-style="italic" text-anchor="middle" fill="{B}">{txt}</text>' for x,y,txt in [(100,12,'N'),(100,199,'S'),(8,104,'W'),(191,104,'E')])
svg(Path('cartography/compass-rose.svg'),200,205,group(compass,B,.85)+labels,'Antique eight-point cartographic compass rose')
river=path('M0 96C59 63 85 127 147 95S241 55 299 89S390 118 450 74S524 68 600 85',f'stroke="#8AA5A3" stroke-width="3"')+path('M0 104C59 71 85 135 147 103S241 63 299 97S390 126 450 82S524 76 600 93',f'stroke="#8AA5A3" stroke-width=".8"')
river+=path('M18 142Q80 134 127 145M295 145Q350 132 388 145M452 31Q500 19 555 31',f'stroke="{S}" stroke-width=".8"')
svg(Path('cartography/river-decoration.svg'),600,175,river,'Fine river and terrain cartographic ornament')
# Palm leaf manuscripts: original illustrative ruled strips, not readable inscriptions.
manus=path('M32 41Q160 27 291 41L285 72Q160 63 27 78ZM27 91Q158 77 286 90L281 122Q157 111 23 129ZM23 142Q155 128 282 141L276 173Q152 162 18 180Z',f'fill="{S}" fill-opacity=".12"')
for yy in [54,104,155]:
    manus+=path(f'M54 {yy}Q155 {yy-10} 259 {yy-2}M56 {yy+6}Q155 {yy-3} 258 {yy+4}',f'stroke-width=".6"')
    manus+=circ(80,yy,2.4)+circ(235,yy-3,2.4)
manus+=path('M80 29V180M235 29V176',f'stroke="{O}" stroke-width=".7"')
manus+=path('M66 191Q158 180 250 186M53 196Q159 186 261 191',f'stroke-width=".6"')
svg(Path('motifs/palm-leaf-manuscript.svg'),320,220,group(manus,G,1),'Palm-leaf manuscript decorative study')
# Monastic brick silhouette with etched masonry: an interpretation, not surveyed architecture.
monastery=path('M19 215H462M42 211V146H122V113H188V76H225V39H253V76H290V113H356V146H439V211M225 39L239 23L253 39M223 79H256M186 117H293M120 151H360M36 205H445')
monastery+=path('M211 211V152Q239 122 267 152V211M222 211V159Q239 138 256 159V211M59 211V169H94V211M386 211V169H421V211M138 211V139H169V211M308 211V139H339V211')
for yy,lo,hi in [(88,197,280),(98,197,280),(126,128,347),(135,128,347),(159,48,432),(181,48,432),(194,48,432)]:
    monastery+=path(f'M{lo} {yy}H{hi}',f'stroke-width=".45" opacity=".7"')
    for xx in range(lo+8,hi,22):monastery+=path(f'M{xx} {yy-7}V{yy}',f'stroke-width=".45" opacity=".55"')
svg(Path('architecture/monastic-linework.svg'),480,240,group(monastery,G,.9),'Interpretative monastic brick architecture line drawing')
# Carving-inspired architectural panel.
carving=path('M25 294V107Q25 20 150 13Q275 20 275 107V294M38 294V109Q38 35 150 26Q262 35 262 109V294M56 294V113Q56 57 150 44Q244 57 244 113V294M18 297H282M14 305H286')
for xx in [70,94,118,142,166,190,214,238]:
    carving+=path(f'M{xx} 285V122M{xx-4} 281H{xx+4}M{xx-4} 128H{xx+4}',f'stroke-width=".6"')
carving+=f'<g transform="translate(150 106) scale(.6)">{lotus}</g>'
svg(Path('architecture/carved-arch.svg'),300,320,group(carving,G,.8),'Architectural arch and carving inspired line ornament')
# Coin-inspired rosette with beaded edge; contains no fabricated legends or attribution.
coin=''.join(circ(140,140,r,f'stroke-width="{sw}"') for r,sw in [(125,.8),(119,.6),(110,.8),(101,.5)])
for i in range(64):coin+=rot(circ(140,26,1.7,f'fill="{G}" stroke="none"'),i*360/64,140,140)
for i in range(8):coin+=rot(path('M140 53Q122 77 140 102Q158 77 140 53Z'),i*45,140,140)
coin+=f'<g transform="translate(140 173) scale(1.3)">{lotus}</g>'+path('M84 197H196M100 203H180',f'stroke-width=".6"')
svg(Path('motifs/coin-rosette.svg'),280,280,group(coin,G,.8),'Decorative coin-inspired lotus rosette without inscription')
# Traditional textile / hand embroidery inspired rhythm.
textile=''
for i in range(12):
    xx=12+i*24
    textile+=path(f'M{xx} 15L{xx+12} 3L{xx+24} 15L{xx+12} 27Z M{xx+6} 15L{xx+12} 9L{xx+18} 15L{xx+12} 21Z')
textile+=path('M0 34H300M0 39H300',f'stroke-width=".5"')
svg(Path('motifs/textile-border.svg'),300,44,group(textile,G,.65),'Stitched textile-inspired ornamental border')
# Transparent, low-contrast paper texture and a separate sandstone hatch impression.
grain='<defs><filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".08"/></feComponentTransfer></filter></defs><path d="M0 0H200V200H0Z" fill="#713D32" opacity=".35" filter="url(#paper)"/>'
svg(Path('textures/parchment-grain.svg'),200,200,grain,'Subtle transparent paper grain texture')
hatch=''.join(path(f'M{x} 0L{x+80} 160',f'opacity="{.2 if x%30==0 else .1}"') for x in range(-80,241,10))
svg(Path('textures/sandstone-hatch.svg'),240,160,group(hatch,S,.5),'Faint archaeological sandstone hatch texture')
# Canonical motif paths consumed by the reusable React frame.
for target, source in [('motifs/manuscript-ornament.svg','dividers/manuscript-divider.svg'),('motifs/monastery-linework.svg','architecture/monastic-linework.svg'),('motifs/architecture-linework.svg','architecture/carved-arch.svg')]:
    (root/target).write_text((root/source).read_text(encoding='utf-8'),encoding='utf-8')
    item=next(x.copy() for x in assets if x['path']==source)
    item['path']=target
    item['alias_of']=source
    assets.append(item)
manifest={'collection':'The Living Heritage Frame','description':'Original contemporary vector ornamentation informed by Indian manuscript, lotus, botanical and cartographic visual vocabulary. These assets do not claim to reproduce identified historical artefacts or attributed Mithila paintings.','license':'CC0-1.0','external_sources':[],'assets':assets}
(root/'manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
print(f'Created {len(assets)} standalone SVG assets and manifest.json')
