import Link from "next/link";
import MothSvg from "@/components/MothSvg";

export default function NotFound() {
  return (
    <section className="ritual-surface px-6 py-40 text-center">
      <MothSvg size={100} />
      <p className="my-6 font-mono tracking-widest text-bone">404 / MAIBA STUDIO</p>
      <h1 className="font-display text-5xl">The trail goes dark.</h1>
      <div><Link href="/cabinet#mirror" className="thread-link">Look in the mirror ↗</Link></div>
      <Link href="/" className="mt-10 inline-block border-b border-maiba-red py-2">Return to the light ↗</Link>
    </section>
  );
}
