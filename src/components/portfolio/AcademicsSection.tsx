import { motion } from "motion/react";
import { ACADEMICS } from "@/data/portfolio";

export function AcademicsSection() {
  return (
    <section id="academics" className="relative z-20 mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28">
      <div className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Academics
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Engineering rigor at RGIT Mumbai &amp; Kendriya Vidyalaya foundation.
        </p>
      </div>

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-border md:block"
        />

        <div className="relative flex flex-col gap-6 md:gap-8">
          {ACADEMICS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel rounded-xl border border-border p-6 shadow-xs transition hover:border-foreground/25 hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-bold text-foreground sm:text-xl">{item.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.institution}</p>
                  {item.highlight && (
                    <span className="mt-2 inline-block rounded-full border border-border bg-accent px-3 py-0.5 font-mono text-xs font-medium text-foreground">
                      {item.highlight}
                    </span>
                  )}
                </div>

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
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/45" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-border bg-surface/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
