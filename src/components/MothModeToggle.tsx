"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";

export default function MothModeToggle() {
  const [mothMode, setMothMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("moth-mode", mothMode);
  }, [mothMode]);

  return (
    <button
      onClick={() => setMothMode(!mothMode)}
      className="min-h-11 min-w-11 justify-center text-xs tracking-widest uppercase text-malamaya hover:text-maiba-red transition-colors duration-300 flex items-center gap-2"
      aria-pressed={mothMode}
      aria-label="Toggle moth mode"
      title="Moth Mode: reduced contrast for light sensitivity"
    >
      {mothMode ? <EyeOff size={23} /> : <Eye size={23} />}
      <span className="md:sr-only">Moth mode {mothMode ? "on" : "off"}</span>
    </button>
  );
}
