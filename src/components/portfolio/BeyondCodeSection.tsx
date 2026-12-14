import { motion } from "motion/react";
import { ArrowUpRight, Camera, Feather, Mic } from "lucide-react";
import { BEYOND_CODE_CARDS } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound-effects";

function CardIcon({ id }: { id: string }) {
  if (id === "writing") return <Feather className="h-4 w-4 text-amber-500" />;
  if (id === "photography") return <Camera className="h-4 w-4 text-amber-500" />;
  return <Mic className="h-4 w-4 text-amber-500" />;
}

export function BeyondCodeSection() {
  return (
    <section
      id="beyond-code"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Beyond Code
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Writing, documentary photography &amp; stage craft.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {BEYOND_CODE_CARDS.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            onMouseEnter={() => soundEngine.playHover()}
            className="glass-panel flex flex-col justify-between rounded-xl border border-border p-6 shadow-xs transition hover:border-foreground/25 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <CardIcon id={card.id} />
                  {card.eyebrow}
                </span>
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-foreground">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {card.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-amber-600 dark:text-amber-400">
                {card.subtitle}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {card.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="font-mono text-xs font-medium text-foreground">{card.metric}</span>

              {card.links && card.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {card.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => soundEngine.playClick()}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1 font-mono text-[11px] font-medium text-foreground transition hover:bg-foreground hover:text-background"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
