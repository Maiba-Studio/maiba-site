"use client";

import Link from "next/link";
import MothSvg from "@/components/MothSvg";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface RitualContent {
  title: string;
  lines: string[];
  accentLines: string[];
  highlightLines: string[];
  closingAttribution: string;
}

const defaults: RitualContent = {
  title: ":: Maiba Manifesto ::",
  lines: [
    "We are the moths who chose the flame.",
    "Not because we are blind,",
    "but because we refuse to live in the dark.",
    "",
    "Every deviation is an act of devotion.",
    "Every creation is a prayer we refuse to whisper.",
    "",
    "We build what the world did not ask for.",
    "We make what we would regret not making.",
    "We follow the light—not because it is safe,",
    "but because it is ours.",
    "",
    "This is the Maiba way.",
    "Deviant. Sacred. Unfinished.",
    "",
    "Burn bright.",
    "Be moth.",
    "Seek light.",
  ],
  accentLines: ["Burn bright.", "Be moth.", "Seek light."],
  highlightLines: ["This is the Maiba way."],
  closingAttribution: "— Fragment I · Written in the dark",
};

export default function RitualPage() {
  const reduce = useReducedMotion();
  const [content, setContent] = useState<RitualContent>(defaults);

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.ritual) setContent({ ...defaults, ...data.ritual });
      })
      .catch(() => {});
  }, []);

  return (
    <div className="ritual-surface min-h-screen px-6 pt-32 pb-20">
      <div className="mx-auto max-w-3xl text-center">
        <MothSvg size={105} />
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-display text-5xl md:text-7xl tracking-tight mt-8 mb-14"
        >
          {content.title.replaceAll("::", "").trim()}
        </motion.h1>

        <div className="space-y-2 border-y border-bone/30 py-12">
          {content.lines.map((line, i) => {
            const isAccent = content.accentLines.includes(line);
            const isHighlight = content.highlightLines.includes(line);
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : Math.min(i * 0.09, 1.6), duration: reduce ? 0 : 0.6 }}
                className={`font-accent text-balance text-lg md:text-2xl leading-relaxed ${
                  line === ""
                    ? "h-8"
                    : isAccent
                      ? "text-maiba-red font-display text-4xl md:text-6xl"
                      : isHighlight
                        ? "text-foreground italic"
                        : "text-malamaya-light"
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 1.8, duration: 0.6 }}
          className="mt-10 font-mono text-malamaya text-xs tracking-widest"
        >
          {content.closingAttribution}
        </motion.p>
        <div><Link className="thread-link" href="/cabinet#chapel">Light a candle in the chapel ↗</Link></div>
        <Link href="/el" className="mt-12 inline-block border-b border-maiba-red py-2">EL Bonuan · Imagineer ↗</Link>
      </div>
    </div>
  );
}
