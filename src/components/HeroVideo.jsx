import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from 'framer-motion';
import {Pause,Play,Volume2,VolumeX} from 'lucide-react';
import {useLanguage} from '../context';

export default function HeroVideo(){
  const {t}=useLanguage();
  const videoRef=useRef(null);
  const reducedMotion=useReducedMotion();
  const [playing,setPlaying]=useState(false);
  const [muted,setMuted]=useState(true);
  const [failed,setFailed]=useState(false);

  useEffect(()=>{
    const video=videoRef.current;
    if(!video)return;
    if(reducedMotion){video.pause();return;}
    video.play().catch(()=>setPlaying(false));
  },[reducedMotion]);

  async function togglePlayback(){
    const video=videoRef.current;
    if(!video)return;
    if(video.paused){
      try{await video.play();}catch{setPlaying(false);}
    }else video.pause();
  }

  return <div className="heritage-video-panel">
    <video
      ref={videoRef}
      className="heritage-hero-video"
      src="/video.mp4"
      poster="/images/hero-video-poster.webp"
      width="1280"
      height="720"
      autoPlay={!reducedMotion}
      muted={muted}
      loop
      playsInline
      preload="metadata"
      aria-label={t('Bihar Museum introduction video','बिहार संग्रहालय का परिचय वीडियो')}
      onPlay={()=>setPlaying(true)}
      onPause={()=>setPlaying(false)}
      onError={()=>setFailed(true)}
    >
      {t('Your browser does not support video playback.','आपका ब्राउज़र वीडियो चलाने का समर्थन नहीं करता।')}
    </video>
    {failed?<p role="status" className="heritage-video-error">
      {t('The video could not be played.','वीडियो चलाया नहीं जा सका।')} <a href="/video.mp4">{t('Open the video','वीडियो खोलें')}</a>
    </p>:<div className="heritage-video-controls">
      <button type="button" onClick={togglePlayback}>
        {playing?<Pause size={16}/>:<Play size={16}/>}
        {playing?t('Pause video','वीडियो रोकें'):t('Play video','वीडियो चलाएँ')}
      </button>
      <button type="button" onClick={()=>setMuted(value=>!value)}>
        {muted?<VolumeX size={16}/>:<Volume2 size={16}/>}
        {muted?t('Unmute video','वीडियो की आवाज़ चालू करें'):t('Mute video','वीडियो की आवाज़ बंद करें')}
      </button>
    </div>}
  </div>;
}
