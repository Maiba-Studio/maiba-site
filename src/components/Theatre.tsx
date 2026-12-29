"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { MotionConfig, motion, useScroll, useReducedMotion } from "framer-motion";
import MothSvg from "./MothSvg";

const World = createContext({ seeker: false, cross: () => {}, midnight: false });
export const useWorld = () => useContext(World);

export function remember(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem("maiba:" + key, value);
    return localStorage.getItem("maiba:" + key);
  } catch { return null; }
}

// A slowly beating fifth under a sparse, struck overtone.
function soundscape() {
  const ctx = new AudioContext();
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.gain.linearRampToValueAtTime(0.034, ctx.currentTime + 1.4);
  gain.connect(ctx.destination);
  const tones = [110, 110.3, 165].map(freq => {
    const tone = ctx.createOscillator();
    tone.frequency.value = freq;
    tone.connect(gain);
    tone.start();
    return tone;
  });
  function bell(freq: number) {
    const tone = ctx.createOscillator();
    const env = ctx.createGain();
    tone.frequency.value = freq;
    const now = ctx.currentTime;
    env.gain.value = 0;
    env.gain.linearRampToValueAtTime(0.45, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.001, now + 5);
    tone.connect(env).connect(gain);
    tone.start();
    tone.stop(now + 5);
  }
  const timer = setInterval(() => bell([330,440,495,660][Math.floor(Math.random()*4)]), 8500);
  const visibility = () => { if (document.hidden) void ctx.suspend(); else void ctx.resume(); };
  document.addEventListener("visibilitychange", visibility);
  return {
    tune(dark: boolean, path: string) {
      const root = dark ? 98 : path === "/ritual" ? 82.4 : path.startsWith("/field-notes") ? 130.8 : 110;
      tones.forEach((tone,i) => tone.frequency.setTargetAtTime([root,root+.3,root*1.5][i],ctx.currentTime,.6));
      bell(root*4);
    },
    stop() {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0,ctx.currentTime,.025);
      setTimeout(() => void ctx.close(), 180);
    }
  };
}

function Arrival() {
  const [line,setLine] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (location.pathname !== "/" || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = dialog.current!;
    const first = requestAnimationFrame(() => {
      try {
        if (sessionStorage.getItem("maiba:curtain")) return;
        sessionStorage.setItem("maiba:curtain","seen");
      } catch { return; }
      setLine(remember("visit") ? "The light remembers you." : "Some things can only be seen in the dark.");
      remember("visit","yes");
      el.showModal();
    });
    const end = setTimeout(() => el.close(), 3000);
    return () => { cancelAnimationFrame(first); clearTimeout(end); el.close(); };
  },[]);
  return <dialog ref={dialog} className="arrival" aria-label="Opening ceremony">
    <button onClick={()=>dialog.current?.close()}>
      <i className="wick" aria-hidden="true" />
      <MothSvg size={110}/>
      <span className="mt-6 block text-balance font-display text-3xl md:text-5xl">{line}</span>
      <span className="mt-12 block font-mono text-xs uppercase tracking-widest">Skip introduction ↓</span>
    </button>
  </dialog>;
}

export function Theatre({children}:{children:ReactNode}) {
  const [seeker,setSeeker] = useState(false);
  const [hour,setHour] = useState(12);
  const {scrollYProgress} = useScroll();
  const path = usePathname();
  const reduced = useReducedMotion();
  useEffect(()=>{
    const tick = () => setHour(new Date().getHours());
    const frame = requestAnimationFrame(tick);
    const timer = setInterval(tick,60000);
    return ()=>{cancelAnimationFrame(frame);clearInterval(timer)};
  },[]);
  const midnight = hour < 5;
  return <World.Provider value={{seeker, midnight, cross:()=>setSeeker(v=>!v)}}>
    <MotionConfig reducedMotion="user">
      <div className="theatre" data-world={seeker?"seeker":"founder"} data-hour={midnight?"midnight":hour<11?"dawn":hour<18?"day":"dusk"}>
        <Arrival/>
        {!reduced && <motion.div aria-hidden className="thread" style={{scaleX:scrollYProgress}}/>}
        <div key={path+seeker} className="blink" aria-hidden/>
        {children}
      </div>
    </MotionConfig>
  </World.Provider>;
}

export function Controls() {
  const {seeker,cross} = useWorld();
  const path = usePathname();
  const [playing,setPlaying] = useState(false);
  const [error,setError] = useState(false);
  const audio = useRef<ReturnType<typeof soundscape>|null>(null);
  useEffect(()=>()=>audio.current?.stop(),[]);
  useEffect(()=>{audio.current?.tune(seeker,path)},[seeker,path]);
  function toggle(){
    if(audio.current){audio.current.stop();audio.current=null;setPlaying(false);return}
    try {
      audio.current = soundscape();
      audio.current.tune(seeker,path);
      setPlaying(true);
    } catch {setError(true)}
  }
  return <div className="flex items-center gap-1">
    <button className="p-3" onClick={cross} title={seeker?"Return to EL":"Become the Seeker"} aria-label="Gamotwox mode" aria-pressed={seeker}>
      {seeker?<Sun size={20}/>:<Moon size={20}/>}
    </button>
    <button className="p-3" onClick={toggle} title={playing?"Mute":"Listen"} aria-label="Ambient sound" aria-pressed={playing}>
      {playing?<Volume2 size={20}/>:<VolumeX size={20}/>}
    </button>
    {error && <span role="status">Audio unavailable</span>}
  </div>;
}
