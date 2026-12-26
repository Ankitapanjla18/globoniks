import Image from "next/image";
import Link from "next/link";
import { liveSites, type Project } from "@/data/projects";

/*
 * Brand carousel (owner, 2026-12-26). A slow, endless strip of the brands
 * running on software we built -- live sites only, demos left out, so the
 * strip never claims more than the work page shows. Each links to its case
 * study.
 *
 * CSS only (`.marquee` in globals.css): the track holds the list twice and
 * slides by exactly half its width, so the loop has no seam. Each half
 * repeats the list enough times to outrun a wide screen. Hover or keyboard
 * focus pauses it; with reduced motion it stops and shows one centred,
 * wrapping row instead. Only the first pass of the list is in the accessibility tree.
 *
 * Logos sit on small white chips: the marks were drawn for light
 * backgrounds (Homekrafted's green, EduMapping's navy) and vanish on the
 * dark theme otherwise. Brands without a logo show their name alone.
 */

const REPEAT = 2;

function Brand({ project, hidden }: { project: Project; hidden: boolean }) {
  const logo = project.logo;
  const src = logo ? logo.onLight ?? logo.mark ?? logo.src : null;

  return (
    <li className="shrink-0 pr-12 md:pr-16" aria-hidden={hidden ? true : undefined}>
      <Link
        href={`/projects/${project.slug}/`}
        tabIndex={hidden ? -1 : undefined}
        className="group flex items-center gap-3.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
      >
        {src && (
          <span className="flex h-11 items-center justify-center rounded-xl bg-white/95 px-2.5 py-1.5 opacity-90 transition-opacity group-hover:opacity-100">
            <Image
              src={src}
              alt=""
              width={88}
              height={32}
              unoptimized
              className="h-8 w-auto max-w-[88px] object-contain"
            />
          </span>
        )}
        <span className="whitespace-nowrap font-heading text-2xl text-muted-foreground transition-colors group-hover:text-foreground md:text-[1.7rem]">
          {project.title}
        </span>
      </Link>
    </li>
  );
}

export function BrandMarquee() {
  const brands = liveSites;
  if (brands.length === 0) return null;

  // One list per half; the second is a visual copy for the loop.
  const half = (copy: number) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy > 0 ? true : undefined}>
      {Array.from({ length: REPEAT }, (_, r) =>
        brands.map((p) => (
          <Brand key={`${r}-${p.slug}`} project={p} hidden={copy > 0 || r > 0} />
        )),
      )}
    </ul>
  );

  return (
    <section aria-labelledby="brands-heading" className="relative border-y rule py-10 md:py-12">
      <div className="container mx-auto mb-7 px-4 sm:px-6 lg:px-8">
        <h2 id="brands-heading" className="eyebrow">
          Running on software we built
        </h2>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {half(0)}
          <div className="marquee-dup flex shrink-0">{half(1)}</div>
        </div>
      </div>
    </section>
  );
}
