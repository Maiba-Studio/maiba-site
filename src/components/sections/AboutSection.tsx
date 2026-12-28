"use client";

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
  const [showAlterEgo, setShowAlterEgo] = useState(false);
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
        <div className="min-h-48 bg-[url('/images/eye.webp')] bg-cover bg-center" />
        <div className="p-8 md:p-[4vw]">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-[#952511]">The Studio</p>
          <h2 className="font-display text-5xl leading-[0.98] tracking-tight md:text-[min(5.5vw,6rem)]">
            To change.<br />To differ.<br />To deviate.
          </h2>
          <a className="mt-6 inline-block underline underline-offset-4" href="#origin">Our story ↓</a>
        </div>
      </div>

      {/* Origin */}
      <div id="origin" className="max-w-3xl mx-auto px-6 mb-32">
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
      <div className="max-w-3xl mx-auto px-6 mb-32">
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
      <div id="who" className="max-w-3xl mx-auto px-6 mb-32 scroll-mt-28">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-10">
            {content.founderTitle}
          </p>

          {/* Character card — photo, name, title */}
          <motion.button
            onClick={() => setShowAlterEgo(!showAlterEgo)}
            className="w-full mb-10 group relative"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="border border-malamaya-border rounded-sm relative overflow-hidden py-8 px-6">
              <motion.div
                className="absolute inset-0 bg-maiba-red/5"
                animate={{ opacity: showAlterEgo ? 1 : 0 }}
              />
              <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="relative">
                  {(showAlterEgo ? content.alterEgoImage : content.founderImage) && (
                    <motion.img
                      key={showAlterEgo ? "alter-img" : "founder-img"}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      src={showAlterEgo ? content.alterEgoImage : content.founderImage}
                      alt={
                        showAlterEgo
                          ? `${content.alterEgoName} — ${content.alterEgoRole}`
                          : `${content.founderName} — ${content.founderRole}`
                      }
                      className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-2 border-malamaya-border/40"
                    />
                  )}
                  <motion.div
                    className="absolute -inset-2 rounded-full border border-maiba-red/20"
                    animate={{ opacity: showAlterEgo ? 0.6 : 0, scale: showAlterEgo ? 1 : 0.95 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <div>
                  <motion.h3
                    key={showAlterEgo ? "alter-name" : "founder-name"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-2xl md:text-3xl"
                  >
                    {showAlterEgo ? content.alterEgoName : content.founderName}
                  </motion.h3>
                  <motion.p
                    key={showAlterEgo ? "alter-role" : "founder-role"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="text-malamaya text-xs tracking-widest uppercase mt-2"
                  >
                    {showAlterEgo ? content.alterEgoRole : content.founderRole}
                  </motion.p>
                </div>
                <span className="text-malamaya-border text-[10px] tracking-widest uppercase mt-1 group-hover:text-maiba-red transition-colors">
                  Click to {showAlterEgo ? "return" : "transform"}
                </span>
              </div>
            </div>
          </motion.button>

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
        </motion.div>
      </div>

      {/* Studio Ethos */}
      <div className="max-w-3xl mx-auto px-6">
        <motion.div {...fadeUp}>
          <p className="text-maiba-red text-xs tracking-[0.3em] uppercase mb-12 text-center">
            {content.ethosTitle}
          </p>
          <div className="flex flex-col items-center gap-6">
            {content.ethosList.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="flex items-center gap-4"
              >
                <MothSvg size={16} animate={false} />
                <span className="font-accent italic text-bone/90 text-lg md:text-xl">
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
