"use client";

import Link from "next/link";
import { useWorld } from "../Theatre";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import MothSvg from "@/components/MothSvg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

interface AboutContent {
  originTitle: string;
  originLines: string;
  eyeTitle: string;
  eyeParagraphs: string;
  founderTitle: string;
  founderParagraphs: string;
  founderName: string;
  founderRole: string;
  founderImage: string;
  alterEgoName: string;
  alterEgoRole: string;
  alterEgoImage: string;
  ethosTitle: string;
  ethosList: string[];
}

const defaults: AboutContent = {
  originTitle: 'The Origin of "Maiba"',
  originLines:
    "<p>Maiba means to change, to differ, to deviate.</p><p>It is a word with motion, like flame.</p><p>We don't create to fit in—we create to remember who we are becoming.</p>",
  eyeTitle: "The Eye",
  eyeParagraphs:
    "<p>In 2024, I lost sight in my left eye due to a severe infection—blinding me for a week.</p><p>Then my right eye began to drift inward. Doctors feared a tumor.</p><p>I lived in a world too bright to bear. I couldn't see without pain.</p><p>It was the wake-up call I didn't know I needed.</p><p>So I stopped. I left my roles, paused the projects, and finally chose to build something for me.</p><p>Maiba is that choice. No more delays. No more excuses. Just truth, in the time I have left to see it.</p>",
  founderTitle: "The Founder",
  founderParagraphs: "",
  founderName: "EL Bonuan",
  founderRole: "Founder · Imagineer",
  founderImage: "",
  alterEgoName: "Gamotwox",
  alterEgoRole: "The Seeker · Moth Cultist",
  alterEgoImage: "",
  ethosTitle: "Studio Ethos",
  ethosList: [
    "Finish what matters.",
    "Burn bright, not fast.",
    "Create what you would regret not doing.",
    "Build deviant.",
    "Be moth. Seek light.",
  ],
};

export default function AboutSection() {
  const { seeker: showAlterEgo, cross } = useWorld();
  const [content, setContent] = useState<AboutContent>(defaults);

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!data.about) return;
        setContent({
          ...defaults,
          ...data.about,
          originLines:
            typeof data.about.originLines === "string"
              ? data.about.originLines
              : defaults.originLines,
          eyeParagraphs:
            typeof data.about.eyeParagraphs === "string"
              ? data.about.eyeParagraphs
              : defaults.eyeParagraphs,
          founderParagraphs:
            typeof data.about.founderParagraphs === "string"
              ? data.about.founderParagraphs
              : defaults.founderParagraphs,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="relative pb-16">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-malamaya-border to-transparent" />

      <div className="mb-16 grid bg-[#f3dfc6] text-[#130f0c] md:grid-cols-[58%_42%]">
        <div className="awakening min-h-48 bg-[url('/images/eye.webp')] bg-cover bg-center" />
        <div className="p-8 md:p-[4vw]">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-[#952511]">The Studio</p>
          <h2 className="font-display text-5xl leading-[0.98] tracking-tight md:text-[min(5.5vw,6rem)]">
            To change.<br />To differ.<br /><span className="deviate">To deviate.</span>
          </h2>
          <a className="mt-6 inline-block underline underline-offset-4" href="#origin">Our story ↓</a>
        </div>
      </div>

      {/* Origin */}
      <div id="origin" className="max-w-3xl mx-auto px-6 mb-16">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-8">
            {content.originTitle}
          </p>
          <div
            className="site-rich-text site-rich-text--accent font-accent italic text-bone/80 text-lg md:text-xl leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content.originLines }}
          />
        </motion.div>
      </div>

      {/* The Eye */}
      <div className="max-w-3xl mx-auto px-6 mb-16">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-8">
            {content.eyeTitle}
          </p>
          <div
            className="site-rich-text text-malamaya-light text-base md:text-lg leading-relaxed border-l-2 border-malamaya-border pl-6"
            dangerouslySetInnerHTML={{ __html: content.eyeParagraphs }}
          />
        </motion.div>
      </div>

      {/* The Founder */}
      <div id="who" className="max-w-3xl mx-auto px-6 mb-16">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-10">
            {showAlterEgo ? "The Seeker" : content.founderTitle}
          </p>

          <button
            type="button"
            onClick={cross}
            aria-pressed={showAlterEgo}
            aria-label={content.alterEgoName + " alter ego"}
            className="group mb-8 grid w-full items-center gap-6 border-y border-bone/40 py-9 text-center sm:text-left sm:grid-cols-[42%_1fr]"
          >
            <span className="relative mx-auto block aspect-square w-56 max-w-full overflow-hidden rounded-full ring-1 ring-maiba-red/65 ring-offset-8 ring-offset-midnight sm:w-64">
              {[content.founderImage, content.alterEgoImage].map((src, index) => (
                <span key={index} className={"absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 " +
                  (index === Number(showAlterEgo) ? "opacity-100" : "opacity-0")}
                  style={{ background: index ? "center / contain no-repeat url(/images/moth.webp)" : "center / cover url(/images/eye.webp)" }}>
                  {src && src !== "/images/founder-placeholder.png" && src !== "/images/alter-ego-placeholder.png" && (
                    <Image key={src} src={src} alt="" fill unoptimized
                      onLoad={(event) => { event.currentTarget.style.opacity = "1"; }}
                      className="object-cover opacity-0 motion-safe:transition-opacity" />
                  )}
                </span>
              ))}
            </span>
            <span aria-live="polite">
              <span className="block font-display text-4xl md:text-5xl">
                {showAlterEgo ? content.alterEgoName : content.founderName}
              </span>
              <span className="mt-2 block text-sm tracking-widest uppercase text-bone">
                {showAlterEgo ? content.alterEgoRole : content.founderRole}
              </span>
              <span className="mt-5 inline-block underline decoration-maiba-red underline-offset-8 group-hover:text-maiba-red">
                {showAlterEgo ? "Return to " + content.founderName : "Reveal " + content.alterEgoName} ↔
              </span>
            </span>
          </button>

          {/* Bio text */}
          {content.founderParagraphs.trim() ? (
            <div
              className="site-rich-text text-malamaya-light text-base md:text-lg leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: content.founderParagraphs,
              }}
            />
          ) : (
            <div className="space-y-6 text-malamaya-light text-base md:text-lg leading-relaxed">
              <p>
                <strong className="text-foreground">{content.founderName}</strong>{" "}
                is the founder and imagineer of Maiba Studio. A cultural deviant
                working across art, AI, Web3, and interior space, he builds at
                the bleeding edge of creative technology.
              </p>
              <p>
                His alter ego,{" "}
                <strong className="text-foreground">{content.alterEgoName}</strong>,
                is the seeker—a moth cultist following light through shadow.
              </p>
            </div>
          )}
          <Link href="/el" className="mt-6 inline-block border-b border-maiba-red py-2">Meet {showAlterEgo ? content.alterEgoName : content.founderName} ↗</Link>
        </motion.div>
      </div>

      {/* Studio Ethos */}
      <div className="max-w-3xl mx-auto px-6">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-6 font-mono">
            {content.ethosTitle}
          </p>
          <div className="divide-y divide-bone/20 border-y border-bone/25">
            {content.ethosList.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="flex items-center gap-6 py-5"
              >
                <MothSvg size={36} />
                <span className="font-display text-bone text-2xl md:text-3xl">
                  {line}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
