"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { useWorld } from "./Theatre";

type Note = {id:string;slug?:string;title:string;tag:string;thumbnail?:string;seoTags?:string[]};
const concepts = [
  {name:"Light",href:"/cabinet#chapel",keywords:["light","vision","flame"]},
  {name:"Origin",href:"/#origin",keywords:["log","origin","birth"]},
  {name:"EL Bonuan",href:"/el",keywords:["el","bonuan","artist"]},
  {name:"Ritual",href:"/ritual",keywords:["ritual","create","manifesto"]},
  {name:"Dreams",href:"/cabinet#dreams",keywords:["dreams","shadow","dream"]},
  {name:"Work",href:"/projects",keywords:["work","code","drawing"]},
];
const url=(n:Note)=>"/field-notes/"+(n.slug||n.id);

export default function ArchiveViews({notes,children}:{notes:Note[];children:ReactNode}){
  const [view,setView]=useState("Journal");
  const [topic,setTopic]=useState(0);
  const {seeker}=useWorld();
  const [thought,setThought]=useState("");
  const choices=[...notes.map(n=>({name:n.title,href:url(n)})),...concepts];
  const match=choices.find(t=>t.href===thought);
  const concept=concepts[topic];
  const related=notes.filter(n=>concept.keywords.some(k=>[n.tag,...(n.seoTags||[]),...n.title.split(/\W+/)].some(tag=>tag.toLowerCase()===k)));
  return <>
    <div className="mb-5 flex flex-wrap items-center gap-x-5">
      {["Journal","Cabinet","Constellation"].map(v=><button className="inscription min-h-11 aria-pressed:underline underline-offset-8" key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{v}</button>)}
      <button className="min-h-11 text-bone italic md:ml-auto" onClick={()=>{
        const pool=choices.filter(t=>t.href!==thought);
        setThought(pool[Math.floor(Math.random()*pool.length)].href);
      }}>{seeker?"Cast another thread":"Random thought"} ↻</button>
    </div>
    <div aria-live="polite">{match && <Link className="mb-6 block border-l border-maiba-red pl-4 font-display text-2xl" href={match.href}>{match.name} ↗</Link>}</div>
    {view==="Journal" ? children : view==="Cabinet" ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((n,i)=><Link key={n.id} href={url(n)} className="group">
        <Image width={640} height={420} unoptimized={n.thumbnail?.startsWith("http")} className="aspect-[3/2] w-full object-cover" alt="" src={n.thumbnail||"/images/eye.webp"}/>
        <p className="inscription my-3">{String(i+1).padStart(2,"0")} / {n.tag}</p>
        <p className="font-display text-2xl group-hover:text-maiba-red">{n.title} ↗</p>
      </Link>)}
      <Link href="/cabinet" className="font-display text-2xl"><Image width={640} height={420} alt="" src="/images/cabinet.webp" className="mb-3"/>Cabinet of Curiosities ↗</Link>
    </div> : <div className="grid items-center gap-6 border-y border-bone/30 py-6 md:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r="34" stroke="#e8e0d444" fill="none" strokeWidth=".2"/>
          {concepts.map((c,i)=><line key={c.name} x1="50" y1="50" x2={50+34*Math.sin(i*Math.PI/3)} y2={50-34*Math.cos(i*Math.PI/3)} stroke={topic===i?"var(--accent)":"#e8e0d455"} strokeWidth=".4"/>)}
        </svg>
        <span className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-[#12101b] p-3 font-display">Maiba</span>
        {concepts.map((c,i)=><button key={c.name} aria-pressed={topic===i} onClick={()=>setTopic(i)}
          className="absolute min-h-11 -translate-1/2 rounded-full bg-[#17141a] px-2 text-xs text-bone aria-pressed:ring-1 aria-pressed:ring-maiba-red md:text-base"
          style={{left:(50+34*Math.sin(i*Math.PI/3)).toFixed(3)+"%",top:(50-34*Math.cos(i*Math.PI/3)).toFixed(3)+"%"}}>{c.name}</button>)}
      </div>
      <div aria-live="polite"><p className="inscription">The Observatory / 0{topic+1}</p>
        <Link href={concept.href} className="thread-link font-display text-4xl">{concept.name} ↗</Link>
        {related.length ? related.map(n=><Link key={n.id} href={url(n)} className="mt-4 block hover:text-maiba-red">{n.title} ↗</Link>) : <p className="mt-4 text-malamaya">Follow the thread to explore this part of the studio.</p>}
      </div>
    </div>}
  </>;
}
