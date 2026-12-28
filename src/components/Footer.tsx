"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MothSvg from "./MothSvg";
import Lamp from "./Lamp";
import { X } from "lucide-react";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
];

interface RitualPreview {
  title: string;
  lines: string[];
  accentLines: string[];
  closingAttribution: string;
}

const defaultRitual: RitualPreview = {
  title: ":: The Ritual ::",
  lines: [
    "We are the moths who chose the flame.",
    "Not because we are blind,",
    "but because we refuse to live in the dark.",
    "",
    "Every deviation is an act of devotion.",
    "Every creation is a prayer we refuse to whisper.",
  ],
  accentLines: [],
  closingAttribution: "— Maiba Manifesto, Fragment I",
};

export default function Footer() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [ritualUnlocked, setRitualUnlocked] = useState(false);
  const [secretsRevealed, setSecretsRevealed] = useState(false);
  const [ritual, setRitual] = useState<RitualPreview>(defaultRitual);
  const footerRef = useRef<HTMLElement>(null);
  const hasReachedBottom = useRef(false);

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.ritual) {
          const first6 = data.ritual.lines.slice(0, 6);
          setRitual({
            title: data.ritual.title || defaultRitual.title,
            lines: first6,
            accentLines: data.ritual.accentLines || [],
            closingAttribution: data.ritual.closingAttribution || defaultRitual.closingAttribution,
          });
        }
      })
      .catch(() => {});
  }, []);

  const advanceSequence = useCallback(
    (key: string) => {
      if (key === KONAMI[konamiIndex]) {
        const next = konamiIndex + 1;
        if (next === KONAMI.length) {
          setRitualUnlocked(true);
          setKonamiIndex(0);
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(0);
      }
    },
    [konamiIndex]
  );

  useEffect(() => {
    const listen = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input,textarea,[contenteditable]")) return;
      if (e.key === "Escape") setRitualUnlocked(false);
      if (KONAMI.includes(e.key)) {
        if (secretsRevealed && footerRef.current?.contains(document.activeElement)) e.preventDefault();
        advanceSequence(e.key);
      }
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [advanceSequence, secretsRevealed]);

  useEffect(() => {
    if (secretsRevealed) return;

    let scrollAttempts = 0;

    const handleScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = scrollBottom >= docHeight - 2;

      if (atBottom && !hasReachedBottom.current) {
        hasReachedBottom.current = true;
        scrollAttempts = 0;
      }

      if (hasReachedBottom.current && atBottom) {
        scrollAttempts++;
        if (scrollAttempts > 3) {
          setSecretsRevealed(true);
        }
      }

      if (!atBottom) {
        hasReachedBottom.current = false;
        scrollAttempts = 0;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (secretsRevealed) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = scrollBottom >= docHeight - 2;

      if (atBottom && e.deltaY > 0) {
        if (!hasReachedBottom.current) {
          hasReachedBottom.current = true;
        }
        scrollAttempts++;
        if (scrollAttempts >= 2) {
          setSecretsRevealed(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [secretsRevealed]);

  return (
    <footer ref={footerRef} className="relative border-t border-malamaya-border mt-auto">
      {/* Visible footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <button aria-label="Follow the moth" aria-expanded={secretsRevealed} onClick={() => setSecretsRevealed(!secretsRevealed)} className="min-h-12 px-5 motion-safe:transition-transform hover:scale-110"><MothSvg size={64} /></button>
          <div className="text-malamaya text-sm">
            &copy; {new Date().getFullYear()} Maiba Studio. Deviant Made.
          </div>
        </div>
      </div>

      {/* Hidden secrets — revealed on overscroll past footer */}
      <AnimatePresence>
        {secretsRevealed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            onAnimationComplete={() => {
              if (secretsRevealed) footerRef.current?.scrollIntoView({ block: "end" });
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-malamaya-border/20 max-w-7xl mx-auto px-6 py-10">
              {/* Konami hint */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mx-auto grid max-w-sm grid-cols-4 justify-items-center gap-1 sm:grid-cols-8"
              >
                {KONAMI.map((key, i) => (
                  <button
                    aria-label={key}
                    onClick={() => advanceSequence(key)}
                    key={i}
                    className={`text-lg min-w-0 w-11 h-11 flex items-center justify-center border-b hover:text-maiba-red ${
                      i < konamiIndex
                        ? "border-maiba-red text-maiba-red"
                        : "border-bone/30 text-malamaya"
                    } transition-colors duration-300`}
                  >
                    {key === "ArrowUp" ? "↑" : key === "ArrowDown" ? "↓" : key === "ArrowLeft" ? "←" : "→"}
                  </button>
                ))}
              </motion.div>

              {/* Lamp */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-6 flex justify-center"
              >
                <Lamp />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret ritual overlay */}
      <AnimatePresence>
        {ritualUnlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="ritual-surface fixed inset-0 z-[200] overflow-y-auto px-6 py-20"
          >
            <button
              autoFocus onClick={() => setRitualUnlocked(false)}
              className="absolute top-6 right-6 text-malamaya hover:text-maiba-red text-sm"
            >
              <X className="w-3.5 h-3.5 inline-block mr-1" strokeWidth={1.5} />
              Close
            </button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mx-auto max-w-xl text-center"
            >
              <MothSvg size={96} />
              <p className="mt-6 font-mono text-maiba-red text-xs tracking-widest uppercase mb-8">
                {ritual.title}
              </p>
              <div className="font-display text-bone text-2xl md:text-3xl leading-snug">
                {ritual.lines.map((line, i) =>
                  line === "" ? (
                    <div key={i} className="h-4" />
                  ) : (
                    <p
                      key={i}
                      className={ritual.accentLines.includes(line) ? "text-maiba-red" : ""}
                    >
                      {line}
                    </p>
                  )
                )}
                <p className="mt-8 font-mono text-sm text-malamaya">{ritual.closingAttribution}</p>
              </div>
              <Link
                href="/ritual"
                onClick={() => setRitualUnlocked(false)}
                className="inline-block border-b border-maiba-red py-3 mt-8 text-xs text-bone hover:text-maiba-red transition-colors tracking-widest uppercase"
              >
                Go deeper →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
