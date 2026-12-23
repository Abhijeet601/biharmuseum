import {Link} from 'react-router-dom';
import {useEffect,useState} from 'react';
import {useLanguage} from '../../context';
import ResponsiveImage from '../media/ResponsiveImage';
import GeographicAtlas from '../GeographicAtlas';

export default function MobileHeroComposition(){
  const {t}=useLanguage();
  const [mobile,setMobile]=useState(()=>window.matchMedia('(max-width: 767px)').matches);
  useEffect(()=>{
    const media=window.matchMedia('(max-width: 767px)');
    const update=()=>setMobile(media.matches);
    media.addEventListener('change',update);
    return()=>media.removeEventListener('change',update);
  },[]);
  if(!mobile)return null;
  return <div className="hero-mobile-composition" aria-label={t('Bihar heritage illustration and geographical map','बिहार की विरासत की कल्पना और भौगोलिक मानचित्र')}>
    <ResponsiveImage className="mobile-hero-landscape" src="/images/heritage-illustration.webp" loading="eager" sizes="(max-width: 767px) 88vw, 1px" alt={t('Complete artistic composition of a sandstone Buddha, Nalanda-inspired ruins, river and landscape','बलुआ पत्थर के बुद्ध, नालंदा से प्रेरित खंडहर, नदी और परिदृश्य की पूर्ण कलात्मक कल्पना')}/>
    <div className="mobile-hero-map"><GeographicAtlas hero/></div>
    <div className="mobile-heritage-caption">
      <img className="mobile-lion-capital" src="/assets/heritage/motifs/lion-capital.svg" width="180" height="300" alt={t('Contemporary Ashokan lion-capital inspired illustration','अशोक के सिंह शीर्ष से प्रेरित समकालीन रेखाचित्र')}/>
      <div><p>{t('Artistic interpretation · modern Bihar boundary · approximate river and site locations.','कलात्मक कल्पना · आधुनिक बिहार की सीमा · नदी और स्थलों के अनुमानित स्थान।')}</p><Link to="/map">{t('Explore the interactive heritage atlas','संवादात्मक विरासत मानचित्र देखें')} ↗</Link></div>
    </div>
  </div>;
}
