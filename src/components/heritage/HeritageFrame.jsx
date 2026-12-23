import {useLanguage} from '../../context';

const base='/assets/heritage/';
const assets={
  mandala:'corners/mandala-top-left.svg',corner:'corners/gold-corner-right.svg',
  wheel:'motifs/ashokan-wheel.svg',lotus:'motifs/lotus-motif.svg',
  botanical:'botanical/golden-leaves.svg',compass:'cartography/compass-rose.svg',
  manuscript:'motifs/manuscript-ornament.svg',coin:'motifs/coin-rosette.svg',
  learning:'motifs/monastery-linework.svg',architecture:'motifs/architecture-linework.svg',
  mithila:'mithila/woman-with-lotus.webp'
};
const pageArt={
  home:[],
  default:[['mandala','top-left'],['botanical','bottom-right']],
  imperial:[['wheel','top-left'],['coin','top-right'],['corner','bottom-right']],
  archaeology:[['coin','top-left'],['botanical','bottom-right']],
  sculpture:[['lotus','top-left'],['corner','top-right'],['botanical','bottom-left']],
  learning:[['manuscript','top-left'],['learning','bottom-right']],
  culture:[['mandala','top-right'],['mithila','left-middle'],['lotus','bottom-right']],
  regional:[['botanical','bottom-left'],['corner','top-right']],
  textile:[['manuscript','top-right'],['botanical','bottom-left']],
  manuscript:[['manuscript','top-right'],['botanical','bottom-left']],
  architecture:[['architecture','top-right'],['corner','bottom-left']],
  atlas:[['compass','top-right'],['botanical','bottom-left']],
  visit:[['corner','top-right'],['botanical','bottom-left']]
};

export function artworkTheme(pathname){
  const slug=pathname.split('/').filter(Boolean)[0]||'home';
  if(slug==='home')return 'home';
  if(pathname==='/collections/yakshi')return 'sculpture';
  if(['mauryan','ashoka'].includes(slug))return 'imperial';
  if(['ancient','archaeological-objects','terracotta','coins'].includes(slug))return 'archaeology';
  if(['nalanda','vikramshila','pala','education','children','educational-resources'].includes(slug))return 'learning';
  if(['culture','madhubani','mithila'].includes(slug))return 'culture';
  if(slug==='sujani')return 'textile';
  if(['manjusha','folk-traditions','traditional-crafts'].includes(slug))return 'regional';
  if(['architecture','galleries'].includes(slug))return 'architecture';
  if(['map','historical-geography','vaishali','rajgir','bodh-gaya','magadha'].includes(slug))return 'atlas';
  if(['research','publications','digital-archives','gupta','medieval','history'].includes(slug))return 'manuscript';
  if(['visit','directions','contact','timings','ticket-information','visitor-facilities','accessibility','accessibility-statement'].includes(slug))return 'visit';
  if(['collections','sculptures','paintings'].includes(slug))return 'sculpture';
  return 'default';
}

export function HeritageSideArt({variant,position='top-left',size,opacity,rotation=0,className='',animate=true}){
  return <img className={`heritage-side-art art-${variant} art-${position} ${animate?'art-entrance':''} ${className}`} src={base+assets[variant]} srcSet={variant==='mithila'?`${base}mithila/woman-with-lotus-240.webp 240w, ${base}mithila/woman-with-lotus-480.webp 480w, ${base}mithila/woman-with-lotus.webp 819w`:undefined} sizes={variant==='mithila'?'(max-width: 767px) 130px, (max-width: 1279px) 190px, 250px':undefined} width={variant==='mithila'?819:240} height={variant==='mithila'?1920:240} alt="" aria-hidden="true" draggable="false" loading={['mithila','learning','architecture'].includes(variant)?'lazy':'eager'} decoding="async" style={{...(size?{'--art-size':size}:{}),...(opacity!==undefined?{'--art-opacity':opacity}:{}),'--art-rotation':rotation+'deg'}}/>;
}

export function HeritageFrame({children,variant='default',className='',as:Element='div',artwork,contentClassName=''}){
  const decorations=artwork||pageArt[variant]||pageArt.default;
  return <Element className={`heritage-frame frame-${variant} ${className}`} data-heritage-theme={variant}>
    <ParchmentBackground/>
    <div className="heritage-decoration-layer" aria-hidden="true">
      {decorations.map(([motif,position],i)=><HeritageSideArt key={motif+position+i} variant={motif} position={position}/>)}
    </div>
    {decorations.some(([motif])=>motif==='mithila')&&<div className="heritage-mobile-artwork" aria-hidden="true"><HeritageSideArt variant="mithila" position="mobile-flow" animate={false}/></div>}
    <div className={`heritage-frame-content ${contentClassName}`}>{children}</div>
  </Element>;
}

export function ParchmentBackground(){return <div className="parchment-background" aria-hidden="true"/>;}
export function MandalaCorner(props){return <HeritageSideArt variant="mandala" {...props}/>;}
export function AshokanWheelWatermark(props){return <HeritageSideArt variant="wheel" {...props}/>;}
export function BotanicalEdge(props){return <HeritageSideArt variant="botanical" {...props}/>;}
export function MithilaSideIllustration(props){return <HeritageSideArt variant="mithila" {...props}/>;}
export function CartographicCompass(props){return <HeritageSideArt variant="compass" {...props}/>;}
export function LotusOrnament(props){return <HeritageSideArt variant="lotus" {...props}/>;}

export function HeritageDivider({variant='lotus',className=''}){
  return <div className={`heritage-divider-art ${className}`} aria-hidden="true"><span/><img src={`${base}dividers/${variant==='lotus'?'lotus-divider':'heritage-divider'}.svg`} alt="" loading="lazy"/><span/></div>;
}

export function DecorativeScrollIndicator({target='#heritage-highlights'}){
  const {t}=useLanguage();
  return <a className="heritage-scroll manuscript-scroll" href={target}>
    <svg width="20" height="70" viewBox="0 0 20 70" fill="none" aria-hidden="true"><rect x="3.5" y="1" width="13" height="25" rx="6.5" stroke="currentColor"/><path className="scroll-mouse-line" d="M10 6V12" stroke="currentColor" strokeLinecap="round"/><circle cx="10" cy="34" r="1.7" fill="currentColor"/><path d="M10 39V69" stroke="currentColor"/></svg>
    <span>{t('SCROLL TO EXPLORE','आगे खोजें')}</span>
  </a>;
}
