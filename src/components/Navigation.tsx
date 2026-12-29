"use client";

import { Controls, useWorld } from "./Theatre";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import MothModeToggle from "./MothModeToggle";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/#about", label: "Studio" },
  { href: "/#archive", label: "Field Notes" },
  { href: "/cabinet", label: "Cabinet" },
  { href: "/#contact", label: "Contact ↗" },
];

export default function Navigation() {
  const {seeker} = useWorld();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <nav className="fixed inset-x-0 top-0 z-[100] max-h-dvh overflow-y-auto bg-midnight" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        close();
        menu.current?.focus();
      }
    }}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-3 sm:px-6 py-4">
        <Link href="/#home" onClick={close} aria-label="Maiba Studio home">
          <Image src="/logo-light.png" alt="" width={142} height={64} className="h-9 w-auto sm:h-11" preload />
        </Link>
        <div className="ml-auto lg:order-last lg:ml-3"><Controls/></div>
        <button ref={menu} className="flex min-h-11 min-w-11 items-center gap-2 lg:hidden" aria-expanded={open}
          aria-controls="studio-nav" onClick={() => setOpen(!open)}>
          {open ? <>Close <X size={20} /></> : <>Menu <Menu size={20} /></>}
        </button>
        <div id="studio-nav" className={(open ? "flex" : "hidden") + " w-full flex-col items-start lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5"}>
          {links.map(({ href, label },i) => (
            <Link key={href} href={href} onClick={e=>{
              close();
              if(href==="/cabinet" && location.pathname===href && location.hash){
                e.preventDefault();
                location.hash="index";
              }
            }} className="flex min-h-11 items-center hover:text-maiba-red focus-visible:text-maiba-red">
              {seeker ? ["Works","Sanctuary","Fragments","Cabinet","Leave an offering ↗"][i] : label}
            </Link>
          ))}
          <div className="flex items-center"><MothModeToggle /></div>
        </div>
      </div>
    </nav>
  );
}
