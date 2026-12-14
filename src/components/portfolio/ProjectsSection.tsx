import { motion } from "motion/react";
import { ArrowUpRight, Award, Globe } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound-effects";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Projects
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Selected builds, ventures &amp; national hackathon finalists.
        </p>
      </div>

      {/* 2-Column Selected Projects Grid with nareshkhatri.dev-style elevated window preview */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            onMouseEnter={() => soundEngine.playHover()}
            className="glass-panel group flex flex-col overflow-hidden rounded-xl border border-border shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lg"
          >
            {/* Visual Window Preview Banner modeled on step_82.png */}
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="relative block aspect-[16/9] overflow-hidden border-b border-border"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90 transition duration-500 group-hover:scale-105`}
              />

              {/* Floating Inset App Frame */}
              <div className="absolute inset-x-3 top-3 bottom-0 overflow-hidden rounded-t-xl border border-white/20 bg-[#0b101b]/95 p-3 text-white shadow-2xl transition duration-300 group-hover:-translate-y-0.5 sm:inset-x-5 sm:top-5 sm:p-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 sm:pb-2.5">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="flex max-w-[175px] items-center gap-1 truncate rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/80 sm:max-w-none">
                    <Globe className="h-2.5 w-2.5 shrink-0" />
                    <span className="truncate">{project.domain}</span>
                  </span>
                </div>

                <div className="mt-3 sm:mt-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber-300">
                    {project.role}
                  </span>
                  <div className="mt-0.5 font-display text-lg font-bold tracking-tight sm:mt-1 sm:text-2xl">
                    {project.name}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-300 sm:mt-1">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Bottom gradient fade */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-card via-card/70 to-transparent" />
            </a>

            {/* Card Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      {project.name}
                    </h3>
                    <span className="mt-1 inline-block rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[10px] font-medium text-background">
                      {project.role}
                    </span>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundEngine.playClick()}
                    aria-label={`Open ${project.name}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-foreground transition hover:bg-foreground hover:text-background"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                {project.badges.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-accent px-2.5 py-1 text-[11px] font-medium text-foreground"
                      >
                        <Award className="h-3 w-3 shrink-0 text-amber-500" />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
