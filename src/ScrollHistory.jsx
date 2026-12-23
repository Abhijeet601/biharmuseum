import ResponsiveImage from './components/media/ResponsiveImage';
import React,{useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useReducedMotion} from 'framer-motion';
import {eras,pages,img} from './data';
import {useLanguage} from './context';
import {Action,Eyebrow} from './components';
gsap.registerPlugin(ScrollTrigger);
export default function ScrollHistory(){const {lang,t}=useLanguage();const ref=useRef();const [active,setActive]=useState(0);const reduced=useReducedMotion();useEffect(()=>{const ctx=gsap.context(()=>{gsap.utils.toArray('.scroll-chapter').forEach((el,i)=>{ScrollTrigger.create({trigger:el,start:'top 55%',end:'bottom 55%',onEnter:()=>setActive(i),onEnterBack:()=>setActive(i)});if(!reduced)gsap.from(el.querySelector('img'),{clipPath:'inset(12% 0 12% 0)',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'center center',scrub:true}})})},ref);return()=>ctx.revert()},[reduced]);return <div className="scroll-history" ref={ref}><aside><Eyebrow>{t('FOLLOW THE CENTURIES','सदियों की यात्रा')}</Eyebrow><nav aria-label={t('History chapters','इतिहास के अध्याय')}>{eras.map((era,i)=><a href={`#chapter-${era.id}`} key={era.id} aria-current={active===i?'step':undefined} className={active===i?'active':''}><span>0{i+1}</span><strong>{era.title[lang]}</strong><small>{era.date}</small></a>)}</nav><p>{t('Scroll through each chapter, or choose an era.','स्क्रॉल करें या एक काल चुनें।')}</p></aside><div>{eras.map((era,i)=><article className="scroll-chapter" id={`chapter-${era.id}`} key={era.id}><ResponsiveImage mode="editorial" loading="lazy" src={img(pages[era.id].image)} alt={t('Collection overview from Bihar Museum','बिहार संग्रहालय संग्रह का दृश्य')}/><p className="eyebrow">0{i+1} / {era.date}</p><h3>{era.title[lang]}</h3><p>{pages[era.id].body[lang]}</p><Action to={`/${era.id}`}>{t('Explore this era','यह काल जानें')}</Action></article>)}</div></div>}
