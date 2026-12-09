import Image from "next/image";
import { ArrowUpRight, Code2, Check } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <Reveal>
        <SectionHeader index="02" title="Projects" />
      </Reveal>

      <Reveal>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          Side projects I designed and built with Claude Code. Written specs, tests, CI and evals decide when something
          is done. All the code is public, and Markets and Game Ranker run live.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="card flex h-full flex-col overflow-hidden">
              {/* The first link under the text goes to the same page, so this one is hidden from keyboards and screen readers. */}
              <a
                href={p.live ?? p.repo}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="-mx-6 -mt-6 mb-5 block border-b border-border"
              >
                <Image
                  src={p.image}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </a>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                {p.live && <span className="mono inline-flex items-center gap-1 text-xs text-accent-2">live ●</span>}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>

              {p.highlights && (
                <ul className="mt-4 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <Check size={15} className="mt-0.5 shrink-0 text-accent-2" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono inline-flex items-center gap-1 text-sm text-accent hover:underline"
                  >
                    {p.live.replace(/^https?:\/\//, "")} <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    p.live
                      ? "mono inline-flex items-center gap-1 text-sm text-muted hover:text-accent"
                      : "mono inline-flex items-center gap-1 text-sm text-accent hover:underline"
                  }
                >
                  <Code2 size={14} /> Code
                </a>
                {p.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono inline-flex items-center gap-1 text-sm text-muted hover:text-accent"
                  >
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
