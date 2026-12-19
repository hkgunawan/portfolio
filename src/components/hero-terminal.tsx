"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { terminalLines } from "@/lib/data";

type Line = { cmd: string; out: string };

const REDUCED = "(prefers-reduced-motion: reduce)";

function onMotionChange(callback: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function Prompt() {
  return (
    <>
      <span className="text-accent">hendra@portfolio</span>
      <span className="text-muted-2">:</span>
      <span className="text-accent-2">~</span>
      <span className="text-muted-2">$ </span>
    </>
  );
}

function Lines({ lines }: { lines: Line[] }) {
  return lines.map((line, i) => (
    <div key={i} className="space-y-1">
      <div>
        <Prompt />
        <span className="text-foreground">{line.cmd}</span>
      </div>
      <div className="text-muted">
        <span className="text-accent">{"> "}</span>
        {line.out}
      </div>
    </div>
  ));
}

export function HeroTerminal() {
  // The server can't know the setting, so the first render is the same for everyone.
  const reduce = useSyncExternalStore(onMotionChange, () => window.matchMedia(REDUCED).matches, () => false);
  const [done, setDone] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (reduce) return; // all lines show at once

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });

    (async () => {
      await wait(400);
      for (const line of terminalLines) {
        for (let i = 1; i <= line.cmd.length; i++) {
          if (cancelled) return;
          setTyping(line.cmd.slice(0, i));
          await wait(36);
        }
        await wait(240);
        if (cancelled) return;
        setDone((prev) => [...prev, line]);
        setTyping("");
        await wait(380);
      }
      if (!cancelled) setFinished(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <div className="mono grid grid-cols-1 text-[13px] leading-relaxed sm:text-sm">
      {/* An invisible copy of the finished text holds the final height, so the page
          does not jump while the lines are typed. Both blocks share one grid cell. */}
      <div aria-hidden className="invisible col-start-1 row-start-1 space-y-2.5">
        <Lines lines={terminalLines} />
        <div>
          <Prompt />
          <span className="cursor" />
        </div>
      </div>

      <div className="col-start-1 row-start-1 space-y-2.5">
        <Lines lines={reduce ? terminalLines : done} />
        <div>
          <Prompt />
          {!reduce && !finished && <span className="text-foreground">{typing}</span>}
          <span className="cursor" aria-hidden />
        </div>
      </div>
    </div>
  );
}
