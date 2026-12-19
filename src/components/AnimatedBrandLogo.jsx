import {Link} from 'react-router-dom';
import {useLanguage} from '../context';
export default function AnimatedBrandLogo(){const {t}=useLanguage();return <Link to="/" className="brand animated-brand" aria-label={t('Bihar Museum home','बिहार संग्रहालय मुखपृष्ठ')}><img className="brand-image" src="/bihar-museum-logo.png" alt="" /></Link>}
