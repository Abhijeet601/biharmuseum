import ResponsiveImage from '../media/ResponsiveImage';
import {useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronLeft,ChevronRight,ArrowRight} from 'lucide-react';
import {useReducedMotion} from 'framer-motion';
import {useLanguage} from '../../context';
import {HeritageFrame} from './HeritageFrame';

export const journeyChapters=[
  {id:'ancient',en:'Ancient Bihar',hi:'प्राचीन बिहार',sub:'Early civilisation',shi:'प्रारंभिक सभ्यता',date:'Before c. 600 BCE',dhi:'लगभग 600 ईसा पूर्व से पहले',art:0},
  {id:'magadha',en:'Magadha',hi:'मगध',sub:'Rise of a power',shi:'एक शक्ति का उदय',date:'c. 600–323 BCE',dhi:'लगभग 600–323 ईसा पूर्व',art:1},
  {id:'mauryan',en:'Mauryan Empire',hi:'मौर्य साम्राज्य',sub:'An imperial chapter',shi:'साम्राज्य का अध्याय',date:'c. 323–185 BCE',dhi:'लगभग 323–185 ईसा पूर्व',art:2},
  {id:'gupta',en:'Gupta Period',hi:'गुप्त काल',sub:'Art & discovery',shi:'कला और खोज',date:'c. 320–550 CE',dhi:'लगभग 320–550 ईस्वी',art:3},
  {id:'pala',en:'Pala Dynasty',hi:'पाल राजवंश',sub:'Networks of learning',shi:'ज्ञान के संबंध',date:'8th–12th centuries',dhi:'8वीं–12वीं शताब्दी',art:4},
  {id:'medieval',en:'Medieval Bihar',hi:'मध्यकालीन बिहार',sub:'Changing worlds',shi:'बदलती दुनिया',date:'13th–18th centuries',dhi:'13वीं–18वीं शताब्दी',motif:'architecture-linework'},
  {id:'modern',en:'Modern Bihar',hi:'आधुनिक बिहार',sub:'A living legacy',shi:'जीवित विरासत',date:'19th century–present',dhi:'19वीं शताब्दी–वर्तमान',motif:'manuscript-ornament'}
];

export default function IllustratedJourney(){
  const {lang,t}=useLanguage(),reduced=useReducedMotion();
  const track=useRef(null),drag=useRef(null),suppressClick=useRef(false);
  const [active,setActive]=useState(0),[dragging,setDragging]=useState(false);
  function reveal(index,focus=false){
    const next=Math.max(0,Math.min(journeyChapters.length-1,index));
    const container=track.current,node=container?.children[next];
    if(!node)return;
    setActive(next);
    if(focus)node.focus({preventScroll:true});
    container.scrollTo({left:Math.max(0,node.offsetLeft-(container.clientWidth-node.offsetWidth)/2),behavior:reduced?'instant':'smooth'});
  }
  function keyboard(event){
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const index=Array.from(track.current.children).indexOf(document.activeElement);
    if(index<0)return;
    event.preventDefault();
    reveal(event.key==='Home'?0:event.key==='End'?journeyChapters.length-1:index+(event.key==='ArrowRight'?1:-1),true);
  }
  function pointerDown(event){
    if(event.pointerType!=='mouse'||event.button!==0)return;
    suppressClick.current=false;
    drag.current={id:event.pointerId,x:event.clientX,scroll:track.current.scrollLeft,moved:false};
  }
  function pointerMove(event){
    const start=drag.current;if(!start)return;
    const distance=event.clientX-start.x;
    if(Math.abs(distance)>7&&!start.moved){start.moved=true;suppressClick.current=true;setDragging(true);track.current.setPointerCapture(event.pointerId);}
    if(start.moved){event.preventDefault();track.current.scrollLeft=start.scroll-distance;}
  }
  function pointerUp(event){
    if(!drag.current)return;
    if(track.current.hasPointerCapture(event.pointerId))track.current.releasePointerCapture(event.pointerId);
    drag.current=null;setDragging(false);
  }
  function updateActive(){
    const container=track.current;
    if(!container||container.scrollWidth<=container.clientWidth)return;
    const left=container.scrollLeft;
    const children=Array.from(container.children);
    if(left<2){setActive(0);return;}
    if(left+container.clientWidth>=container.scrollWidth-2){setActive(children.length-1);return;}
    const nearest=children.reduce((best,node,i)=>Math.abs(node.offsetLeft-left)<Math.abs(children[best].offsetLeft-left)?i:best,0);
    setActive(nearest);
  }
  return <section className="heritage-timeline" aria-labelledby="journey-heading">
    <HeritageFrame variant="manuscript" className="journey-manuscript" artwork={[["mithila","bottom-left"],["corner","bottom-right"]]}>
      <div className="journey-layout">
        <div className="timeline-introduction">
          <p className="atlas-kicker">{t('A JOURNEY THROUGH TIME','समय की यात्रा')}</p>
          <h2 id="journey-heading">{t('The Story of Bihar','बिहार की कहानी')}</h2>
          <p>{t('From ancient settlements to global centres of knowledge, explore Bihar’s remarkable journey across millennia.','प्राचीन बस्तियों से विश्व के ज्ञान केन्द्रों तक, सहस्राब्दियों की बिहार की अद्भुत यात्रा जानें।')}</p>
          <Link className="terracotta-button" to="/history">{t('Explore the Timeline','समयरेखा देखें')}<ArrowRight size={18}/></Link>
          <p className="timeline-dating-note">{t('A broader history of Bihar. Dates are approximate, and traditions overlap across these chapters.','बिहार का व्यापक इतिहास। तिथियाँ अनुमानित हैं और परंपराएँ विभिन्न कालों में जारी रहती हैं।')}</p>
        </div>
        <div className="journey-viewport">
          <div className={`journey-track ${dragging?'is-dragging':''}`} ref={track} onKeyDown={keyboard} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onScroll={updateActive} onClickCapture={event=>{if(suppressClick.current){event.preventDefault();event.stopPropagation();suppressClick.current=false;}}} aria-label={t('Historical chapters. Swipe, drag or use arrow keys.','ऐतिहासिक अध्याय। स्वाइप, ड्रैग या तीर कुंजियाँ प्रयोग करें।')}>
            {journeyChapters.map((chapter,i)=><Link className={`journey-card ${active===i?'is-active':''}`} key={chapter.id} to={'/'+chapter.id} draggable="false" onDragStart={event=>event.preventDefault()} onFocus={()=>setActive(i)}>
              <div className="era-illustration" aria-hidden="true" style={chapter.motif?{backgroundImage:`url(/assets/heritage/motifs/${chapter.motif}.svg)`,backgroundSize:'85% auto',backgroundPosition:'center',backgroundColor:'#eee0c1'}:{backgroundImage:'url(/images/timeline-vignettes.webp)',backgroundPosition:`${chapter.art*25}% center`}}><ResponsiveImage className="journey-full-illustration" src={chapter.motif?`/assets/heritage/motifs/${chapter.motif}.svg`:`/images/timeline/${chapter.id}.webp`} alt="" sizes="(max-width: 767px) 72vw, 1px"/></div>
              <h3>{t(chapter.en,chapter.hi)}</h3><span className="journey-date">{t(chapter.date,chapter.dhi)}</span><span className="era-thread"/>
              <p>{t(chapter.sub,chapter.shi)}</p>
            </Link>)}
          </div>
          <div className="journey-navigation">
            <div className="journey-progress" aria-label={t('Choose a chapter','अध्याय चुनें')}>{journeyChapters.map((chapter,i)=><button key={chapter.id} type="button" aria-label={t('Show '+chapter.en,chapter.hi+' दिखाएँ')} aria-current={active===i?'true':undefined} onClick={()=>reveal(i)}/>)}</div>
            <div className="journey-controls"><button type="button" aria-label={t('Previous periods','पिछले काल')} onClick={()=>reveal(active-1)} disabled={active===0}><ChevronLeft/></button><button type="button" aria-label={t('Next periods','अगले काल')} onClick={()=>reveal(active+1)} disabled={active===journeyChapters.length-1}><ChevronRight/></button></div>
          </div>
          <p className="journey-footnote">{t('Interpretative chapter illustrations. The museum’s gallery sequence is distinct: Gallery A reaches the Mauryas; Gallery B includes Kushana, Gupta and Pala art; Gallery C explores later histories.','अध्यायों की कलात्मक कल्पना। संग्रहालय का क्रम अलग है: दीर्घा अ मौर्य काल तक, दीर्घा ब में कुषाण, गुप्त और पाल कला तथा दीर्घा स में बाद का इतिहास है।')} <Link to="/galleries">{t('Explore the galleries','दीर्घाएँ देखें')}</Link></p>
        </div>
      </div>
    </HeritageFrame>
  </section>;
}
