import {HeritageFrame,artworkTheme} from './components/heritage/HeritageFrame';
import AdminPage from './pages/AdminPage';
import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,useLocation,Navigate} from 'react-router-dom';
import {MotionConfig,motion,useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import ScrollNavigation from './components/ScrollNavigation';
import {Language} from './context';
import {Header,Footer} from './components';
import {pages,objects,galleries} from './data';
import StudioPage from './pages/StudioPage';
import Home from './pages/Home';
import ExplorePage from './pages/ExplorePage';
import {ObjectPage,GalleryPage,SearchPage,NotFound} from './pages/DetailPages';
import './style.css';
import './cinematic.css';
gsap.registerPlugin(ScrollTrigger);
function App(){const [contentLoaded,setContentLoaded]=useState(import.meta.env.VITE_CONTENT_API!=='1');const [lang,setLanguage]=useState(()=>{try{return localStorage.getItem('museum-language')==='hi'?'hi':'en'}catch{return 'en'}});const location=useLocation(),reduced=useReducedMotion();const setLang=l=>{setLanguage(l);try{localStorage.setItem('museum-language',l)}catch{}};const t=(en,hi)=>lang==='hi'?hi:en;
useEffect(()=>{if(import.meta.env.VITE_CONTENT_API!=='1')return;let live=true;fetch('/api/catalogue').then(r=>{if(!r.ok)throw Error('Content service unavailable');return r.json()}).then(({items})=>{if(!live)return;for(const item of items){if(['page','visitor'].includes(item.kind)&&item.payload.title?.en&&item.payload.title?.hi){const old=pages[item.slug]||{};pages[item.slug]={...old,...item.payload,lead:item.payload.lead||old.lead||item.payload.title,body:item.payload.body||old.body||{en:'',hi:''},image:item.payload.image||old.image||'architecture',source:item.payload.source||old.source||'museum'};}}}).catch(()=>{}).finally(()=>{if(live)setContentLoaded(true)});return()=>{live=false}},[]);
useEffect(()=>{document.documentElement.lang=lang;const route=location.pathname.split('/')[1];const item=location.pathname.startsWith('/collections/')?objects.find(o=>o.id===location.pathname.split('/')[2]):location.pathname.startsWith('/galleries/')?galleries.find(g=>g.id===location.pathname.split('/')[2]):pages[route];document.title=`${item?.title[lang]||t('Bihar — A Living Civilisation','अतीत यहाँ जीवित है।')} | Bihar Museum`;document.querySelector('meta[name="description"]').content=item?.lead?.[lang]||item?.body?.[lang]||t('Explore Bihar through art, archaeology, living traditions and extraordinary stories.','कला, पुरातत्व, जीवित परंपराओं और कथाओं से बिहार को जानें।')},[location,lang]);
useEffect(()=>{let context;const timer=setTimeout(()=>{context=gsap.context(()=>{if(!reduced){gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));if(document.querySelector('.hero-photo'))gsap.to('.hero-photo',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}});ScrollTrigger.refresh();if(location.key!=='default'&&location.pathname!=='/search'){const heading=document.querySelector('main h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}},40);return()=>{clearTimeout(timer);context?.revert()}},[location.pathname,reduced]);
return <Language.Provider value={{lang,setLang,t}}><MotionConfig reducedMotion="user"><a href="#main" className="skip-link">{t('Skip to content','मुख्य सामग्री पर जाएँ')}</a><Header/><ScrollNavigation/><motion.div key={location.pathname} initial={reduced?false:{opacity:.3}} animate={{opacity:1}} transition={{duration:.3}}><HeritageFrame variant={artworkTheme(location.pathname)} className="heritage-page-frame"><Routes><Route path="/" element={<Home/>}/>{Object.keys(pages).filter(id=>id!=='search').map(id=><Route key={id} path={`/${id}`} element={<ExplorePage id={id}/>}/>)}{Object.entries({'about-museum':'about','history-of-bihar':'history','ancient-bihar':'ancient','mauryan-empire':'mauryan','gupta-period':'gupta','pala-dynasty':'pala','medieval-bihar':'medieval','modern-bihar':'modern','heritage-atlas':'map','interactive-bihar-map':'map','all-collections':'collections','virtual-museum-tour':'virtual','digital-exhibitions':'exhibitions','childrens-discovery':'children','plan-your-visit':'visit','privacy-policy':'privacy','terms-and-conditions':'terms'}).map(([from,to])=><Route key={from} path={'/'+from} element={<Navigate to={'/'+to} replace/>}/>)}<Route path="/admin" element={<AdminPage/>}/><Route path="/studio" element={<StudioPage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/galleries/:id" element={<GalleryPage/>}/><Route path="/collections/:id" element={<ObjectPage/>}/><Route path="/yakshi" element={<Navigate to="/collections/yakshi" replace/>}/><Route path="/gallery-a" element={<Navigate to="/galleries/gallery-a" replace/>}/><Route path="*" element={contentLoaded?<NotFound/>:<main id="main" className="section"><h1>{t('Loading the collection…','संग्रह खुल रहा है।')}</h1></main>}/></Routes></HeritageFrame></motion.div><Footer/></MotionConfig></Language.Provider>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);

import './heritage.css';

import './styles/heritage-artwork.css';

import './styles/responsive-images.css';
