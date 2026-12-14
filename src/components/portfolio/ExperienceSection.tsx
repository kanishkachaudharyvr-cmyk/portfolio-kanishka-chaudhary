import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES, type ExperienceGroup, type ExperienceItem } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound-effects";

type FilterOption = "All" | ExperienceGroup;

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="glass-panel relative rounded-xl border border-border p-6 shadow-xs transition duration-300 hover:border-foreground/25 hover:shadow-md"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {item.group}
          </div>
          <h3 className="text-lg font-bold leading-snug text-foreground sm:text-xl">{item.role}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>{item.organization}</span>
            {item.link && (
              <a
                href={item.link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground transition hover:border-foreground/40"
              >
                {item.link.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        {/* Mini timeline date badge with emerald dot matching nareshkhatri.dev step_80.png */}
        <div className="flex shrink-0 items-center gap-2.5 font-mono text-xs text-muted-foreground tabular-nums sm:pt-1">
          <span>{item.period}</span>
          <span
            className={`h-2 w-2 rounded-full ${
              item.isCurrent
                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]"
                : "border border-muted-foreground/60 bg-background"
            }`}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {item.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/45" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-surface/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const visibleItems =
    filter === "All" ? EXPERIENCES : EXPERIENCES.filter((e) => e.group === filter);

  return (
    <section
      id="experience"
      className="relative z-20 mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Centered Heading matching nareshkhatri.dev */}
      <div className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Experience
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Campus leadership, entrepreneurship &amp; industry fellowships.
        </p>

        <div className="mt-6 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter experience"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-xl border border-border bg-card/85 p-1.5 backdrop-blur-md"
          >
            {(["All", "Campus Leadership", "Industry & Fellowships"] as FilterOption[]).map(
              (tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      soundEngine.playClick();
                      setFilter(tab);
                    }}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-foreground text-background shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                );
              },
            )}
          </div>
        </div>
      </div>

      {/* Centered Single-Column Timeline Stack over 1px center line (step_80.png) */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-border md:block"
        />
        <div className="relative flex flex-col gap-6 md:gap-8">
          {visibleItems.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
