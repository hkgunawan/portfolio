import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";
import { TerminalWindow } from "./terminal";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <Reveal>
        <SectionHeader index="05" title="Contact" />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-10">
          <TerminalWindow title="bash — contact">
            <div className="mono space-y-3 text-sm">
              <div>
                <span className="text-muted-2">$ </span>
                <span className="text-foreground">./say-hello.sh</span>
              </div>
              <p className="leading-relaxed text-muted">
                <span className="text-accent">{"> "}</span>
                Questions about my work or one of these projects? Email is the best way to
                reach me.
              </p>
            </div>
          </TerminalWindow>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail size={16} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              LinkedIn <ArrowUpRight size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
