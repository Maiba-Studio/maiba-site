"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { rooms } from "@/lib/rooms";
import { remember, useWorld } from "@/components/Theatre";
import MothSvg from "@/components/MothSvg";
import Lamp from "@/components/Lamp";

const questions = [
  rooms[1].line, "What would you make if you couldn’t sign it?",
  "Which part of yourself did you leave in the last room?",
  "What would you regret never beginning?"
];
type Item = {title:string;href:string;tags:string[]};

function Fragment({id}:{id:string}){
  const [line,setLine]=useState("");
  const [released,setReleased]=useState(false);
  const [page,setPage]=useState(0);
  const dreams=[
    "A moth lands on the ceiling. The room turns over.",
    "Rain falls inside a lamp. Each drop casts a shadow on the wall.",
    "At the end of the street, a door opens onto the same street at dawn."
  ];
  if(id==="dreams") return <div className="mt-6 border-l border-bone/40 pl-5">
    <span className="inscription">Imagined fragment / 0{page+1}</span>
    <p aria-live="polite" className="mt-3 font-display text-xl">{dreams[page]}</p>
    <button className="thread-link" onClick={()=>setPage((page+1)%dreams.length)}>Another dream ↻</button>
  </div>;
  if(id==="ash") return <div className="mt-6">
    {released ? <p role="status" className="font-accent italic">Let the ash settle.</p> :
    <label>What can you leave behind?
      <input data-ember={!!line.trim()} value={line} onChange={e=>setLine(e.target.value)} autoComplete="off" maxLength={120}
        className="block w-full border-b border-bone/40 py-3" placeholder="A word, a habit, a doubt…" />
      <small className="text-malamaya">This line is never saved or sent.</small>
    </label>}
    <button disabled={!released && !line.trim()} className="thread-link block disabled:opacity-40"
      onClick={()=>{setLine("");setReleased(!released)}}>{released?"Begin again":"Let it go"} ↗</button>
  </div>;
  if(id==="cocoon") return <div className="mt-6">
    <p aria-live="polite" className="font-accent italic">{["Draw a shape without lifting your hand.","Repeat it from memory. Let the mistakes stay.","Put the two drawings together. What lives between them?"][page]}</p>
    <button className="thread-link" onClick={()=>setPage((page+1)%3)}>Studio exercise / {page+1} of 3 ↻</button>
  </div>;
  return null;
}

function Cocoon(){
  const thread=useRef<HTMLSpanElement>(null);
  const grip=useRef<{pointer:number;x:number;angle:number;start:number}|null>(null);

  function settle(angle:number){
    const silk=thread.current;
    if(!silk) return;
    silk.style.transform="";
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    silk.animate([1,-.5,.24,-.1,.035,0].map(factor=>({
      transform:"rotate("+angle*factor+"deg)", easing:"ease-in-out"
    })),{duration:2100});
  }
  function release(pointer:number){
    const drag=grip.current;
    if(!drag || pointer!==drag.pointer) return;
    grip.current=null;
    settle(Math.abs(drag.angle)<1 ? 12 : drag.angle);
  }
  return <button className="object-study silk-frame" data-object="cocoon"
    aria-label="Swing the cocoon" title="Tap or drag the cocoon"
    onPointerDown={e=>{
      if(e.button!==0 || grip.current || !thread.current) return;
      const silk=thread.current;
      const start=Math.asin(new DOMMatrix(getComputedStyle(silk).transform==="none" ? undefined : getComputedStyle(silk).transform).b)*180/Math.PI;
      silk.getAnimations().forEach(a=>a.cancel());
      silk.style.transform="rotate("+start+"deg)";
      e.currentTarget.setPointerCapture(e.pointerId);
      grip.current={pointer:e.pointerId,x:e.clientX,angle:start,start};
    }}
    onPointerMove={e=>{
      const drag=grip.current;
      if(!drag || drag.pointer!==e.pointerId || !thread.current) return;
      const delta=(drag.x-e.clientX)*100/e.currentTarget.clientWidth;
      drag.angle=Math.max(-27,Math.min(27,drag.start+delta));
      thread.current.style.transform="rotate("+drag.angle+"deg)";
    }}
    onLostPointerCapture={e=>release(e.pointerId)}
    onPointerUp={e=>release(e.pointerId)}
    onPointerCancel={e=>release(e.pointerId)}
    onClick={e=>{if(e.detail===0) settle(14)}}>
    <span ref={thread} aria-hidden="true"/>
  </button>;
}

function RoomArt({id,lit,reflected}:{id:string;lit:boolean;reflected:boolean}){
  if(id==="cocoon") return <Cocoon/>;
  if(id==="specimen" || id==="dreams") return (
    <button className="object-study aura" data-object={id}
      aria-label={id==="dreams"?"Illuminate the moon":"Illuminate the moth"}
      onClick={e=>{
        const art=e.currentTarget;
        art.querySelector("span")?.getAnimations().filter(a=>!(a instanceof CSSAnimation)).forEach(a=>a.cancel());
        const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
        art.animate([{filter:"brightness(1)"},{filter:"brightness(1.3)",transform:still?"none":"scale(1.018)"},{filter:"brightness(1)"}],850);
        art.querySelector("span")?.animate([{}, {opacity:.85,offset:.25}, {}],1200);
      }}>
      <span aria-hidden="true"/>
    </button>
  );
  return <div className={"object-study "+(lit && id==="chapel"?"burning":"")} data-object={id} aria-hidden="true">
    {id==="mirror" && <svg className="reflection" data-visible={reflected} viewBox="0 0 640 640">
      <defs>
        <clipPath id="glass"><ellipse cx="320" cy="317" rx="108" ry="154"/></clipPath>
        <radialGradient id="mist"><stop stopColor="#99796d"/><stop offset="1" stopColor="#241b27"/></radialGradient>
      </defs>
      <g clipPath="url(#glass)">
        <path fill="url(#mist)" d="M200 150H440V480H200Z"/>
        <g transform="translate(0 34)"><path fill="#0d0b11" d="M199 450Q215 363 268 326L257 311Q266 219 314 208Q362 210 379 310L367 323Q425 357 441 450Z"/>
        <path fill="#030305" d="M278 285Q288 247 315 232Q351 256 355 288L329 342Q291 322 278 285"/>
        <path fill="#98847b" d="M260 309Q271 210 318 208Q278 221 260 309M279 282L314 230L343 258L315 236ZM235 372L276 325L264 349L269 337ZM366 343L396 389L370 359Z"/>
        <path stroke="#ffedd4" opacity=".35" strokeWidth="3" d="M232 267l82-98m-70 104 34-41m62 132 69-82"/>
        <path fill="#f03a24" d="M318 269l4 14 10 3-10 2-4 15-3-15-11-2 11-3Z"/></g>
      </g>
    </svg>}
  </div>;
}

function Shelf({items}:{items:Item[]}) {
  return <ul className="mt-8 divide-y divide-bone/25 border-y border-bone/25">
    {items.map(item=><li key={item.href}><Link className="block py-4 hover:text-maiba-red" href={item.href}>{item.title} ↗</Link></li>)}
  </ul>;
}

export default function Cabinet({items}:{items:Item[]}) {
  const {seeker,cross,midnight} = useWorld();
  const [id,setId] = useState("");
  const [found,setFound] = useState<string[]>([]);
  const [lit,setLit] = useState(false);
  const [question,setQuestion] = useState(0);
  const [list,setList] = useState(false);
  const [study,setStudy] = useState(false);
  useEffect(()=>{
    const visit=()=>{
      const key=location.hash.slice(1);
      setStudy(false);
      const saved=(remember("rooms")||"").split(",").filter(k=>rooms.some(r=>r.id===k));
      if(rooms.some(r=>r.id===key) && !saved.includes(key)) saved.push(key);
      remember("rooms",saved.join(","));
      setFound(saved);
      setLit(remember("candle")==="lit");
      setId(key);
      window.scrollTo({top:0,behavior:"instant"});
    };
    const frame=requestAnimationFrame(visit);
    window.addEventListener("hashchange",visit);

    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("hashchange",visit);};
  },[]);
  useEffect(()=>{
    if(!id)return;
    document.getElementById("room-title")?.focus({preventScroll:true});
  },[id]);
  const room=rooms.find(r=>r.id===id);
  const work=items.filter(item=>item.tags.includes("work"));
  if(room){
    const related=items.filter(item=>item.tags.some(t=>t.toLowerCase()===room.tag));
    return <article className="room mx-auto max-w-5xl px-6 pt-28 pb-20" key={room.id}>
      <a href="#index" className="inscription">← Cabinet / {found.length} of six</a>
      <div className="grid items-center gap-10 pt-10 md:grid-cols-2">
        <RoomArt id={id} lit={lit} reflected={question%2===1}/>
        <div>
          <h1 tabIndex={-1} id="room-title" className="font-display text-5xl tracking-tight md:text-6xl">{room.title}</h1>
          <p aria-live="polite" className="my-6 font-accent text-2xl italic text-bone">{id==="mirror"?questions[question]:room.line}</p>
          <p className="leading-7 text-malamaya-light">{room.text}</p>
          <Fragment id={id}/>
          {id==="chapel" && <>
            <button className="thread-link" aria-pressed={lit} onClick={()=>{remember("candle",lit?"out":"lit");setLit(!lit)}}>{lit?"Extinguish the candle":"Light a candle"}</button>
            <p className="mt-3 text-xs text-malamaya">This flame stays on this device.</p>
          </>}
          {id==="mirror" && <button className="thread-link" onClick={()=>setQuestion((question+1)%questions.length)}>Turn the glass ↻</button>}
          {id==="specimen" && <button className="thread-link" onClick={()=>setStudy(!study)}>{study?"Close plate":"Examine the engraving"} ↓</button>}
          {related.length>0 ? <Shelf items={related}/> : <div className="mt-6"><Link className="text-bone underline underline-offset-4" href={({ash:"/#origin",cocoon:"/projects",dreams:"/#archive",mirror:"/el",specimen:"/#home",chapel:"/ritual"} as Record<string,string>)[id]}>
            {({ash:"The origin of Maiba",cocoon:"The work",dreams:"Read the journal",mirror:"Meet EL",specimen:"Return to the light",chapel:"Read the manifesto"} as Record<string,string>)[id]} ↗
          </Link></div>}
        </div>
      </div>
      {study && id==="specimen" && <Image src="/images/moth.webp" alt="Lyssa zampa with ivory bands and long hindwing tails" width={1536} height={1024} className="mt-10 w-full mix-blend-screen"/>}
      <div className="mt-14 flex justify-between border-t border-bone/30 pt-5"><Lamp/><a href={"#"+rooms[(rooms.indexOf(room)+1)%rooms.length].id}>Next room →</a></div>
    </article>;
  }
  return <section className="room mx-auto max-w-5xl px-6 pt-28 pb-20">
    <div className="imprint"><MothSvg/> {midnight?"You shouldn’t be awake either.":"Maiba Studio / Private collection"}</div>
    <h1 className="font-display text-5xl tracking-tight md:text-7xl">{seeker?"The Other Side":"Cabinet of Curiosities"}</h1>
    <div className="my-6 flex flex-wrap items-center justify-between gap-3">
      <span className="text-bone">{found.length===6?"All six fragments found.":"Choose an object."} {found.length} / 6</span>
      <button className="inscription min-h-11" onClick={()=>setList(!list)}>{list?"Illustrated view":"List view"} ↔</button>
    </div>
    <div className={list?"shelf-list":"shelves"}>
      {rooms.map((r,i)=><a key={r.id} href={"#"+r.id} data-object={r.id} className={lit && r.id==="chapel" ? "burning" : undefined}>
        <span>{found.includes(r.id)?"✓ ":""}{list?"0"+(i+1)+" / "+r.title:r.label}</span>
      </a>)}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 py-8">
      <button className="thread-link" onClick={cross}>{seeker?"Return to the Founder":"Enter the Other Side"} ↔</button>
      <Link href="/#archive" className="thread-link">The living archive ↗</Link>
    </div>
    {found.length===6 && <div className="ritual-surface my-8 p-10 text-center">
      <MothSvg size={84}/><p className="my-5 font-display text-3xl">Ang liwanag ay nasa iyo.</p>
      <Link href="/ritual">Read the final fragment ↗</Link>
    </div>}
    {work.length>0 && <><h2 className="font-display text-4xl">The artifacts</h2><Shelf items={work}/></>}
    <button className="mt-8 text-sm text-malamaya" onClick={()=>{remember("rooms","");remember("candle","out");setFound([]);setLit(false)}}>Reset discoveries and candle on this device</button>
  </section>;
}
