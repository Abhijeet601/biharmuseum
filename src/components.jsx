import ResponsiveImage from './components/media/ResponsiveImage';
import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Clock,MapPin} from 'lucide-react';
import {useLanguage} from './context';
import {galleries,img} from './data';
import {nameFor} from './navigation';
export function Action({to,children,light=false}){return <Link className={`action ${light?'light':''}`} to={to}>{children}<ArrowUpRight size={17}/></Link>}
export function Eyebrow({children}){return <p className="eyebrow"><span/>{children}</p>}
export {default as Brand} from './components/AnimatedBrandLogo';
export {default as Header} from './components/PremiumNavbar';
export {default as Footer} from './components/MuseumFooter';
export function PageName({id}){const {lang}=useLanguage();return nameFor(id,lang)}
export function PageHero({id,data}){const {t,lang}=useLanguage();return <><div className="breadcrumb"><Link to="/">{t('Home','मुखपृष्ठ')}</Link><span>/</span>{id?<PageName id={id}/>:data.title[lang]}</div><section className="page-hero"><div><Eyebrow>{t('A LIVING LEGACY','एक जीवित विरासत')}</Eyebrow><h1>{data.title[lang]}</h1><p>{data.lead?.[lang]||data.body?.[lang]}</p></div><figure><ResponsiveImage mode={data.image==='yakshi'?'full':'editorial'} loading="eager" src={img(data.image)} alt={t('Bihar Museum: published museum photograph','बिहार संग्रहालय की प्रकाशित तस्वीर')}/><figcaption>{t('Photograph: Bihar Museum','तस्वीर: बिहार संग्रहालय')}</figcaption></figure></section></>}
export function Related({ids=['history','collections','visit']}){const {t}=useLanguage();return <section className="related section"><Eyebrow>{t('CONTINUE YOUR JOURNEY','यात्रा जारी रखें')}</Eyebrow><div className="related-links">{ids.map(id=><Link key={id} to={`/${id}`}><PageName id={id}/><ArrowUpRight/></Link>)}</div></section>}
export function GalleryCards({limit}){const {lang}=useLanguage();return <div className="gallery-grid">{galleries.slice(0,limit).map((g,i)=><Link to={`/galleries/${g.id}`} className="gallery-card" key={g.id}><div className="card-image"><ResponsiveImage mode="editorial" loading="lazy" src={img(g.image)} alt={g.title[lang]}/><span>0{i+1}</span></div><h3>{g.title[lang]}<ArrowUpRight size={18}/></h3><p>{g.body[lang]}</p></Link>)}</div>}
export function VisitBanner(){const {t}=useLanguage();return <section className="visit-banner"><div><Eyebrow>{t('YOUR NEXT DISCOVERY','आपकी अगली खोज')}</Eyebrow><h2>{t('Make a day','एक दिन बिताएँ')}<br/><em>{t('of wonder.','विस्मय के साथ।')}</em></h2><Action to="/visit">{t('Plan your visit','यात्रा की योजना')}</Action></div><div className="visit-info"><div><Clock size={18}/><span>{t('GALLERY HOURS','दीर्घा समय')}<strong>{t('Tuesday–Sunday','मंगलवार–रविवार')}<br/>10:00 — 17:00</strong><small>{t('Closed on Mondays','सोमवार को बंद')}</small></span></div><div><MapPin size={18}/><span>{t('FIND US','यहाँ आएँ')}<strong>{t('Nehru Path, Patna','नेहरू पथ, पटना')}<br/>{t('Bihar, India','बिहार, भारत')}</strong></span></div></div><ResponsiveImage mode="editorial" loading="lazy" src={img('courtyard')} alt={t('The museum courtyard','संग्रहालय का आँगन')}/></section>}
