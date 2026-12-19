import {ArrowUp} from 'lucide-react';
import {useReducedMotion} from 'framer-motion';
import {useLanguage} from '../context';
export default function BackToTop(){const {t}=useLanguage(),reduced=useReducedMotion();return <button className="back-to-top" aria-label={t('Back to top','शीर्ष पर जाएँ')} onClick={()=>{window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});const heading=document.querySelector('main h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}}><span><ArrowUp size={21}/></span><small>{t('BACK TO TOP','शीर्ष पर जाएँ')}</small></button>}
