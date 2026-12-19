import {useLayoutEffect,useRef} from 'react';
import {useLocation,useNavigationType} from 'react-router-dom';

// Native scrolling handles wheel, touch and nested panels. Only route changes
// need an explicit reset; browser back/forward restores the saved position.
export default function ScrollNavigation(){
  const location=useLocation();
  const navigationType=useNavigationType();
  const positions=useRef(new Map());

  useLayoutEffect(()=>{
    const previous=history.scrollRestoration;
    history.scrollRestoration='manual';
    return()=>{history.scrollRestoration=previous;};
  },[]);

  useLayoutEffect(()=>{
    const key=location.key;
    let anchor=null;
    if(location.hash){
      try{anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{}
    }
    if(anchor)anchor.scrollIntoView({behavior:'instant',block:'start'});
    else window.scrollTo({top:navigationType==='POP'?(positions.current.get(key)||0):0,left:0,behavior:'instant'});

    const remember=()=>{
      // The mobile drawer fixes the body without changing the page position.
      if(document.body.style.position!=='fixed')positions.current.set(key,window.scrollY);
    };
    remember();
    window.addEventListener('scroll',remember,{passive:true});
    return()=>{window.removeEventListener('scroll',remember);};
  },[location.key,location.pathname,location.search,location.hash,navigationType]);

  return null;
}
