import ResponsiveImage from '../media/ResponsiveImage';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {useLanguage} from '../../context';
import {HeritageFrame} from './HeritageFrame';

export const yakshiScholarship='https://www.carc.ox.ac.uk/XDB/DMS/Classical%20Art%20and%20Ancient%20India%20e-Book.pdf';

export function YakshiDatingNote(){
  const {t}=useLanguage();
  return <div className="yakshi-dating-note">
    <h3>{t('Reading the date','तिथि को समझना')}</h3>
    <p>{t('Bihar Museum catalogues the sculpture to the third century BCE. Its lustrous surface has supported a Mauryan attribution. Other scholars have argued for a later, Kushan-period date from its posture and style; polish alone does not settle the question.','बिहार संग्रहालय प्रतिमा को तीसरी शताब्दी ईसा पूर्व में रखता है। इसकी चमकदार सतह मौर्य काल की व्याख्या का आधार रही है। मुद्रा और शैली के आधार पर कुछ विद्वान बाद के कुषाण काल का प्रस्ताव करते हैं; केवल चमक तिथि निश्चित नहीं करती।')}</p>
    <a href={yakshiScholarship} target="_blank" rel="noreferrer">{t('Read the scholarly discussion · Oxford PDF','विद्वानों की चर्चा पढ़ें · ऑक्सफ़ोर्ड पीडीएफ')} ↗</a>
  </div>;
}

export default function YakshiSignature(){
  const {t}=useLanguage();
  return <HeritageFrame as="section" variant="sculpture" className="yakshi-signature" artwork={[["lotus","bottom-left"],["corner","top-right"]]}>
    <div className="yakshi-layout" id="yakshi-masterpiece">
      <figure className="yakshi-portrait"><ResponsiveImage src="/images/yakshi.webp" width="1397" height="2100" loading="lazy" alt={t('The actual Didarganj Yakshi, photographed at Bihar Museum','बिहार संग्रहालय की दीदारगंज यक्षी की वास्तविक तस्वीर')}/><figcaption>{t('PHOTOGRAPH · BIHAR MUSEUM','तस्वीर · बिहार संग्रहालय')}</figcaption></figure>
      <div className="yakshi-copy">
        <p className="atlas-kicker">{t('THE MASTERPIECE OF BIHAR MUSEUM','बिहार संग्रहालय की उत्कृष्ट कृति')}</p>
        <h2>{t('Didarganj Yakshi','दीदारगंज यक्षी')}</h2>
        <p className="yakshi-subtitle">{t('The timeless grace of ancient India.','प्राचीन भारत का कालातीत सौंदर्य।')}</p>
        <p>{t('Discovered beside the Ganga at Didarganj, Patna, in 1917, this Chunar sandstone figure holds a chauri, or fly whisk. A luminous polish, gently poised stance and finely carved jewellery reveal the sculptor’s extraordinary command of stone.','1917 में पटना के दीदारगंज में गंगा के किनारे मिली यह चुनार बलुआ पत्थर की प्रतिमा चँवर धारण करती है। चमकदार सतह, सहज मुद्रा और बारीकी से तराशे आभूषण शिल्पकार के असाधारण कौशल को दिखाते हैं।')}</p>
        <dl className="yakshi-facts"><div><dt>{t('MATERIAL','सामग्री')}</dt><dd>{t('Chunar sandstone','चुनार बलुआ पत्थर')}</dd></div><div><dt>{t('DISCOVERED','खोज')}</dt><dd>1917 · {t('Didarganj','दीदारगंज')}</dd></div><div><dt>{t('DATING','काल निर्धारण')}</dt><dd>{t('Scholarly debate','विद्वानों में चर्चा')}</dd></div></dl>
        <div className="yakshi-actions"><Link to="/collections/yakshi" className="terracotta-button">{t('Discover the Masterpiece','उत्कृष्ट कृति जानें')}<ArrowRight size={18}/></Link><Link to="/collections/yakshi#sculpture-detail" className="quiet-link">{t('Explore the Sculpture','प्रतिमा का विवरण देखें')}<ArrowUpRight size={16}/></Link></div>
        <div className="yakshi-source-links"><a href="https://biharmuseum.in/didarganj-yakshi/" target="_blank" rel="noreferrer">{t('Museum object record','संग्रहालय का विवरण')}</a><a href={yakshiScholarship} target="_blank" rel="noreferrer">{t('Mauryan and Kushan dating interpretations','मौर्य और कुषाण तिथि की व्याख्याएँ')}</a></div>
      </div>
    </div>
  </HeritageFrame>;
}
