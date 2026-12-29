import MothSvg from "@/components/MothSvg";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProjectsPageContent, getPublishedProjects } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getProjectsPageContent();
  return {
    title: page.title || "Projects",
    description: page.subtitle || "Selected works from Maiba Studio.",
  };
}

export default async function ProjectsPage() {
  const [page, projects] = await Promise.all([
    getProjectsPageContent(),
    getPublishedProjects(),
  ]);

  return (
    <main className="min-h-screen px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <div className="imprint"><MothSvg /> Maiba Studio / Work</div>
          <h1 className="font-display text-6xl tracking-tight md:text-8xl text-foreground">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="mt-5 font-accent italic text-lg text-malamaya-light leading-relaxed">
              {page.subtitle}
            </p>
          )}
        <Link href="/cabinet" className="thread-link">Explore the illustrated cabinet ↗</Link>
        </header>

        {projects.length === 0 ? (
          <Link href="/#archive" className="group grid items-center gap-6 border-y border-bone/30 py-8 sm:grid-cols-2">
            <Image src="/images/eye.webp" alt="" width={900} height={450} />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-maiba-red">From the studio</p>
              <h2 className="my-3 font-display text-4xl">Before the work</h2>
              <p className="max-w-md text-bone">The first projects are still taking shape. Explore the notes behind the practice.</p>
              <span className="mt-6 inline-block border-b border-maiba-red group-hover:text-maiba-red">Read Field Notes ↗</span>
            </div>
          </Link>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group block border-t border-bone/40 pt-4"
              >
                <div className="relative aspect-[4/3] bg-malamaya-border/20 overflow-hidden">
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      unoptimized={project.thumbnail.startsWith("http")}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-bone text-xs tracking-widest uppercase">
                      <MothSvg size={100} />
                    </div>
                  )}
                </div>
                <div className="pt-4">
                  <h2 className="font-display text-3xl text-foreground group-hover:text-maiba-red transition-colors duration-500">
                    {project.title}
                  </h2>
                  {project.excerpt && (
                    <p className="mt-2 text-sm text-malamaya leading-relaxed line-clamp-3">
                      {project.excerpt}
                    </p>
                  )}
                  <span className="inline-block mt-4 text-[10px] tracking-[0.3em] uppercase text-bone group-hover:text-maiba-red transition-colors">
                    View project ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
