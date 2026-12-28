"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

interface ProjectCard {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail?: string;
}

const POLL_INTERVAL = 15000;

export default function ProjectsSection({ onAvailability }: { onAvailability: (available: boolean) => void }) {
  const [projects, setProjects] = useState<ProjectCard[]>([]);
  const fetchProjects = useCallback(() => {
    fetch("/api/projects", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
          onAvailability(data.length > 0);
        }
      })
      .catch(() => {});
  }, [onAvailability]);

  useEffect(() => {
    fetchProjects();
    const poll = setInterval(fetchProjects, POLL_INTERVAL);
    return () => clearInterval(poll);
  }, [fetchProjects]);


  return (
    <section id="home-projects" className="mx-auto max-w-7xl px-6">
      {projects.length > 0 && (
        <div className="border-t border-bone/60 pt-6 pb-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-4xl tracking-tight md:text-6xl">Selected Works</h2>
            <Link href="/projects" className="hover:text-maiba-red">View all work ↗</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
            {projects.slice(0, 2).map((project) => (
              <Link key={project.id} href={"/projects/" + project.slug} className="group min-w-0 only:col-span-full">
                {project.thumbnail && (
                  <Image src={project.thumbnail} alt="" width={960} height={640}
                    unoptimized={project.thumbnail.startsWith("http")}
                    className="h-64 w-full object-cover md:h-[min(32vw,26rem)]" />
                )}
                <h3 className="mt-3 font-display text-3xl group-hover:text-maiba-red">{project.title} ↗</h3>
                <p className="line-clamp-2 text-bone">{project.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
