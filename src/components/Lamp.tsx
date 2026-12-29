"use client";

import Link from "next/link";
import { interpret, oracle } from "@/lib/rooms";
import { createPortal } from "react-dom";
import { useState, useRef, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LAMP_QUOTES } from "@/data/lamp-quotes";
import MothSvg from "./MothSvg";
import { X, Flame } from "lucide-react";

function renderQuote(text: string) {
  const parts = text.split(/(\*'[^']*'\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("*'") && part.endsWith("'*")) {
      return (
        <em key={i} className="text-maiba-red">
          {part.slice(2, -2)}
        </em>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Lamp() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [destination,setDestination] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || checking) return;

    setChecking(true);
    setDestination("");

    try {
      const res = await fetch("/api/auth/lamp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: input.trim() }),
      });
      const data = await res.json();

      if (data.valid && data.link) {
        setIsAdmin(true);
        setResponse("The light recognizes you. Welcome home, keeper.");
        setInput("");
        setTimeout(() => {
          const link = data.link as string;
          if (link.startsWith("http://") || link.startsWith("https://")) {
            window.location.href = link;
          } else {
            router.push(link);
          }
        }, 2000);
      } else {
        setIsAdmin(false);
        const idx = Math.floor(Math.random() * LAMP_QUOTES.length);
        const content = await fetch("/api/site-content").then(r=>r.json()).catch(()=>null);
        const answer = interpret(input, content?.oracle ?? oracle);
        setResponse(answer?.reply || LAMP_QUOTES[idx]);
        setDestination(answer?.room?.id || "");
        setInput("");
      }
    } catch {
      setResponse("The flame flickers... try again.");
      setInput("");
    } finally {
      setChecking(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setDestination("");
    setResponse(null);
    setIsAdmin(false);
    setInput("");
  };

  return (
    <>
      {/* Lamp button */}
      <button
        onClick={() => setOpen(true)}
        className="group flex min-h-11 items-center gap-2 text-bone hover:text-maiba-red transition-colors duration-500"
      >
        <Flame size={21} className="text-[#ffb45b] group-hover:fill-current" />
        <span className="text-[10px] tracking-[0.3em] uppercase">Lamp</span>
      </button>

      {/* Popup overlay */}
      {typeof document !== "undefined" && createPortal(<AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog" aria-label="Lamp" aria-modal="true"
            onKeyDown={(e) => { if (e.key === "Escape") handleClose(); }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex overflow-y-auto px-5 py-16"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" as const }}
              className="relative m-auto w-full max-w-md"
            >
              <button
                onClick={handleClose}
                className="absolute -top-8 right-0 text-malamaya hover:text-maiba-red text-xs tracking-widest uppercase transition-colors"
              >
                <X className="w-3.5 h-3.5 inline-block mr-1" strokeWidth={1.5} />
                Close
              </button>

              <div className="ritual-surface border-y border-bone/40 p-6 md:p-9">
                <motion.div
                  className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, #f23d3d11, transparent 70%)",
                  }}
                  animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" as const }}
                />

                <div className="mb-6 text-center"><MothSvg size={68} /></div>
                <p className="font-display text-3xl text-center mb-5 text-foreground">
                  Do you know the light?
                </p>

                <form onSubmit={handleSubmit} className="mb-6">
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      disabled={checking || isAdmin}
                      className="w-full bg-transparent border-b border-malamaya-border px-0 py-3 text-foreground focus:border-maiba-red focus:outline-none transition-colors placeholder:text-malamaya text-center disabled:opacity-50"
                      aria-label="Your answer" placeholder="Speak…"
                      autoComplete="off"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={checking || isAdmin}
                    whileHover={!checking && !isAdmin ? { scale: 1.02 } : {}}
                    whileTap={!checking && !isAdmin ? { scale: 0.98 } : {}}
                    className="mt-6 w-full text-xs tracking-[0.3em] uppercase text-malamaya hover:text-maiba-red transition-colors py-3 border border-bone/40 rounded-sm hover:border-maiba-red/30 disabled:opacity-50"
                  >
                    {checking ? "Reading the flame..." : "Offer your answer"}
                  </motion.button>
                </form>

                <AnimatePresence mode="wait">
                  {response && (
                    <motion.div
                      key={response}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.6 }}
                      className={`pt-6 border-t border-malamaya-border/20 ${
                        isAdmin ? "text-center" : ""
                      }`}
                    >
                      {isAdmin ? (
                        <div>
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" as const }}
                            className="text-maiba-red text-3xl mb-4"
                          >
                            <Flame className="w-8 h-8 text-maiba-red mx-auto" strokeWidth={1.5} />
                          </motion.div>
                          <p className="font-display text-lg text-maiba-red mb-2">
                            {response}
                          </p>
                          <p className="text-malamaya text-xs tracking-widest uppercase mt-4">
                            Entering the sanctum...
                          </p>
                        </div>
                      ) : (
                        <p className="text-malamaya-light text-sm leading-7 font-accent italic">
                          {renderQuote(response)}
                        </p>
                      )}
                      {destination && !isAdmin && <Link className="thread-link" href={"/cabinet#"+destination} onClick={e=>{
                        handleClose();
                        if(location.pathname==="/cabinet"){
                          e.preventDefault();
                          location.hash=destination;
                        }
                      }}>Follow the flame ↗</Link>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  );
}
