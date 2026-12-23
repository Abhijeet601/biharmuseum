import {useState} from 'react';
import {useLanguage} from '../../context';
import metadata from '../../data/imageMetadata.json';

export default function ResponsiveImage({src,alt,mode='full',mobileMode='full',srcSet,sizes='(max-width: 767px) 88vw, 45vw',loading='lazy',className='',style,width,height,onLoad,onError,...props}){
  const {t}=useLanguage();
  const [state,setState]=useState({src,status:'loading'});
  const status=state.src===src?state.status:'loading';
  const info=metadata[src];
  if(status==='error')return <span className={`responsive-image-error ${className}`} role="img" aria-label={alt}>
    <span>{alt}</span><small>{t('Image unavailable. Please try again later.','तस्वीर उपलब्ध नहीं है। कृपया बाद में फिर प्रयास करें।')}</small>
  </span>;
  return <img
    {...props}
    src={src}
    srcSet={srcSet||(info?.sources.length>1?info.sources.map(source=>`${source.src} ${source.width}w`).join(', '):undefined)}
    sizes={srcSet||info?.sources.length>1?sizes:undefined}
    width={width||info?.width}
    height={height||info?.height}
    alt={alt}
    loading={loading}
    decoding="async"
    className={`responsive-image image-${mode} ${className}`}
    data-image-mode={mode}
    data-mobile-mode={mobileMode}
    data-image-state={status}
    style={{objectFit:mode==='editorial'?'cover':'contain',...(info?{'--image-ratio':`${info.width} / ${info.height}`} :{}),...style}}
    onLoad={event=>{setState({src,status:'loaded'});onLoad?.(event);}}
    onError={event=>{setState({src,status:'error'});onError?.(event);}}
  />;
}
