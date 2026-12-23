import ResponsiveImage from './media/ResponsiveImage';
import {Link} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
import {useLanguage} from '../context';
import {pages,img} from '../data';
import {nameFor} from '../navigation';
export default function MegaMenu({item,onNavigate}){const {lang,t}=useLanguage();const reduced=useReducedMotion();return <motion.div id="museum-mega-menu" className="mega-menu premium-mega" role="region" aria-label={t(item.en,item.hi)} initial={reduced?false:{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}><div className="mega-editorial"><p className="eyebrow">{t('YOUR NEXT CHAPTER','आपका अगला अध्याय')}</p><h2>{t(item.en,item.hi)}</h2><p>{t('Every doorway opens a new perspective. Follow your curiosity.','हर द्वार एक नया दृष्टिकोण देता है। अपनी जिज्ञासा का साथ दें।')}</p><span className="heritage-divider" aria-hidden="true">◇ ── ◇ ── ◇</span></div><div className="mega-card-grid">{item.links.map((id,i)=>{const data=pages[id]||pages.culture;return <Link to={`/${id}`} key={id} onClick={onNavigate}><ResponsiveImage mode="editorial" src={img(data.image)} alt=""/><div><span>{nameFor(id,lang)}</span><small>{data.lead[lang]}</small></div><ArrowUpRight size={15}/></Link>})}</div></motion.div>}
