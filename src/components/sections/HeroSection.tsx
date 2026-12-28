"use client";

import Image from "next/image";
import { useEffect, useState } from "react";


interface HeroContent {
  title: string;
  tagline: string;
  hoverText: string;
  scrollCue: string;
}

export default function HeroSection({ hasWork }: { hasWork: boolean }) {
  const [content, setContent] = useState<HeroContent>({
    title: "Maiba Studio",
    tagline: "Deviant Made. Culture-coded. Artist-led.",
    hoverText: "This is Maiba Studio — a ritual, a rebellion, a creative sanctuary.",
    scrollCue: "↓ Enter the Studio",
  });

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.hero) setContent(data.hero);
      })
      .catch(() => {});
  }, []);


  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center px-6 pt-24 pb-12 md:grid-cols-[39%_61%] md:pt-28">
      <div className="relative z-10">
        <h1 className="font-display text-[20vw] leading-[0.88] text-balance tracking-[-0.055em] md:text-[min(11vw,9rem)]">
          {content.title}<span className="text-maiba-red">.</span>
        </h1>
        <p className="mt-5 font-display text-balance text-[clamp(1rem,4.55vw,1.5rem)] md:text-[clamp(1rem,1.94vw,1.5rem)]">{content.tagline.replaceAll("-", "\u2011")}</p>
        <p className="mt-3 max-w-sm text-bone">An independent Filipino studio exploring art, culture and technology.</p>
        <a href={hasWork ? "#home-projects" : "#about"} className="mt-6 inline-block bg-maiba-red px-5 py-3 font-semibold text-black hover:bg-bone">
          {hasWork ? "Explore the work ↓" : content.scrollCue}
        </a>
      </div>
      <figure className="relative mix-blend-screen mt-6 -mx-3 md:mx-0 md:mt-0 md:-ml-[8%]">
        <Image src="/images/moth.webp" alt="An engraved tropical swallowtail moth against a vermilion sun" width={1536} height={1024}
          preload sizes="(min-width: 1280px) 760px, (min-width: 768px) 60vw, 100vw" className="w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.025]" />
        <figcaption className="mt-2 ml-3 font-mono text-xs uppercase tracking-widest md:absolute md:bottom-0 md:ml-4">
          Fig. 01 / Lyssa zampa
        </figcaption>
      </figure>
    </section>
  );
}
