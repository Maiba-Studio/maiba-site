"use client";

import { useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ArchiveSection from "@/components/sections/ArchiveSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  const [hasWork, setHasWork] = useState(false);
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Maiba Studio",
    url: "https://maiba.studio",
    logo: "https://maiba.studio/logo-icon.png",
    founder: {
      "@type": "Person",
      name: "EL Bonuan",
    },
    description:
      "A cultural deviant creative studio working across art, AI, Web3, and interior space.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HeroSection hasWork={hasWork} />
      <ProjectsSection onAvailability={setHasWork} />
      <AboutSection />
      <ArchiveSection />
      <ContactSection />
    </>
  );
}
