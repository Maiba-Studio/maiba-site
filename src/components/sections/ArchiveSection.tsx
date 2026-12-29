"use client";

import { useState, useEffect, useCallback } from "react";
import ArchiveViews from "../ArchiveViews";
import { useWorld } from "../Theatre";
import Link from "next/link";

interface Entry {
  id: string;
  slug?: string;
  title: string;
  headline: string;
  excerpt: string;
  tag: string;
  date: string;
  thumbnail?: string;
}

interface ArchiveContent {
  title: string;
  subtitle: string;
  emptyText: string;
  noTagText: string;
  tags: string[];
}

const POLL_INTERVAL = 15000;
const defaultArchive: ArchiveContent = {
  title: "Field Notes",
  subtitle:
    "<p>What doesn't make it into the work... becomes the work.</p><p>These are the scattered sparks. The light between things.</p>",
  emptyText: "No field notes yet. The sparks are gathering...",
  noTagText: "No notes found for this tag.",
  tags: ["drawing", "log", "code", "create", "vision", "shadow"],
};

export default function ArchiveSection() {
  const {seeker}=useWorld();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [content, setContent] = useState<ArchiveContent>(defaultArchive);
  const [activeTag, setActiveTag] = useState("all");
  const [loaded, setLoaded] = useState(false);

  const fetchEntries = useCallback(() => {
    fetch("/api/entries", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setEntries(data);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    fetchEntries();
    const poll = setInterval(fetchEntries, POLL_INTERVAL);
    return () => clearInterval(poll);
  }, [fetchEntries]);

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data.archive) setContent({ ...defaultArchive, ...data.archive });
      })
      .catch(() => {});
  }, []);


  const tags = content.tags.filter((tag) => entries.some((entry) => entry.tag === tag));
  const selected = tags.includes(activeTag) ? activeTag : "all";
  const visible = entries.filter((entry) => selected === "all" || entry.tag === selected);

  return (
    <section id="archive" className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-6 font-display text-5xl tracking-tight md:text-6xl">{seeker ? "Fragments of Light" : content.title}</h2>
      {tags.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-5">
          {["all", ...tags].map((tag) => (
            <button key={tag} onClick={() => setActiveTag(tag)} aria-pressed={tag === selected}
              className="min-h-11 uppercase tracking-widest aria-pressed:text-maiba-red">
              {tag}
            </button>
          ))}
        </div>
      )}
      {entries.length === 0 && <p role="status">{loaded ? content.emptyText : "Loading field notes…"}</p>}
      <ArchiveViews notes={visible}>
      <ol className="divide-y divide-bone/50 border-y border-bone/50">
        {visible.map((entry) => (
          <li key={entry.id}>
            <Link href={"/field-notes/" + (entry.slug || entry.id)}
              className="grid grid-cols-[1fr_auto] items-center gap-2 py-5 hover:text-maiba-red md:grid-cols-[25%_1fr_auto]">
              <span className="col-span-2 font-mono text-xs uppercase tracking-widest md:col-span-1">
                {entry.date} / {entry.tag}
              </span>
              <span className="text-xl">{entry.title}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ol>
      </ArchiveViews>
    </section>
  );
}
