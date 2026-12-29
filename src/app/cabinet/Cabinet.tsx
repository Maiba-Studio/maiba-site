"use client";

import { useEffect, useState } from "react";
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
      <input value={line} onChange={e=>setLine(e.target.value)} autoComplete="off" maxLength={120}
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
        <div className={"object-study "+(lit && id==="chapel"?"burning":"")} data-object={id} aria-hidden="true"/>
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
