import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Github, Instagram, Linkedin, BookOpen, Feather, AtSign } from "lucide-react";
import { HERO_BIO, QUICK_STATS, ROLE_PILLS, SOCIAL_LINKS } from "@/data/portfolio";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { soundEngine } from "@/lib/sound-effects";
import { Keyboard3DInline } from "@/components/portfolio/Keyboard3DInline";

function SocialIcon({ label }: { label: string }) {
  if (label === "LinkedIn") return <Linkedin className="h-4 w-4" />;
  if (label === "GitHub") return <Github className="h-4 w-4" />;
  if (label === "Instagram") return <Instagram className="h-4 w-4" />;
  if (label === "Substack") return <BookOpen className="h-4 w-4" />;
  if (label === "Medium") return <Feather className="h-4 w-4" />;
  return <AtSign className="h-4 w-4" />;
}

export function Hero() {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { activeSkill, reduceMotion } = usePortfolioUI();

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveRoleIdx((prev) => (prev + 1) % ROLE_PILLS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="top"
      className="relative z-20 flex min-h-screen flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-28 sm:pb-10"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        {/* Left Column — Exact nareshkhatri.dev Hero hierarchy */}
        <div className="flex flex-col items-start">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm font-medium text-muted-foreground sm:text-lg"
          >
            Hi, I am
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-2 font-display text-[clamp(2.25rem,10.5vw,5.4rem)] font-bold leading-[0.95] tracking-tight text-foreground"
          >
            <span className="block">Kanishka</span>
            <span className="block">Chaudhary</span>
          </motion.h1>

          {/* Dynamic Subtitle / Role Rotator */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 flex flex-wrap items-center gap-2.5"
          >
            <span className="text-base font-medium text-muted-foreground sm:text-lg">
              Engineer. Builder. Storyteller.
            </span>
            <span className="hidden h-7 items-center overflow-hidden rounded-full border border-border bg-card/85 px-3 backdrop-blur sm:inline-flex">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLE_PILLS[activeRoleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono text-xs font-medium text-foreground"
                >
                  {ROLE_PILLS[activeRoleIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Cycling Role Pills */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-3 flex flex-wrap gap-1.5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {ROLE_PILLS.map((role, idx) => {
              const active = idx === activeRoleIdx;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveRoleIdx(idx);
                  }}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card/75 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
          >
            {HERO_BIO}
          </motion.p>

          {/* CTA Stack modeled on nareshkhatri.dev (full-width primary Resume + secondary row) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-6 w-full max-w-md space-y-2.5"
          >
            <a
              href="/resume/Resume_Kanishka_Chaudhary.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <a
                href="#contact"
                onClick={() => soundEngine.playClick()}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-border bg-card/90 px-4 text-sm font-medium text-foreground backdrop-blur transition hover:border-foreground/40 sm:w-auto sm:flex-1"
              >
                Let&apos;s Talk
              </a>
              <div className="grid grid-cols-6 gap-2 sm:flex sm:items-center">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noreferrer" : undefined}
                    onMouseEnter={() => soundEngine.playHover()}
                    onClick={() => soundEngine.playClick()}
                    aria-label={`${s.label} (${s.handle})`}
                    title={`${s.label}: ${s.handle}`}
                    className="grid h-10 w-full place-items-center rounded-lg border border-border bg-card/90 text-foreground backdrop-blur transition hover:border-foreground/40 hover:bg-secondary sm:w-10"
                  >
                    <SocialIcon label={s.label} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Inline Three.js 3D Keyboard on Mobile, Desktop uses fixed ScrollTrigger canvas */}
        <div className="flex flex-col items-center justify-end lg:min-h-[420px] lg:pb-4">
          <Keyboard3DInline variant="hero" />
          <div className="pointer-events-none mt-1 max-w-full rounded-full border border-border bg-card/85 px-3.5 py-1.5 text-center font-mono text-[11px] text-muted-foreground backdrop-blur-md">
            {activeSkill ? (
              <span>
                <strong className="text-foreground">{activeSkill.name}</strong> — {activeSkill.note}
              </span>
            ) : (
              <span>Tap any 3D keycap or press [A–Z]</span>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats + Scroll Pill Indicator */}
      <div className="mx-auto mt-6 w-full max-w-7xl px-4 sm:mt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-5 sm:gap-3 sm:pt-6 md:grid-cols-4">
          {QUICK_STATS.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-xl border border-border px-4 py-3">
              <div className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="#about"
            onClick={() => soundEngine.playClick()}
            aria-label="Scroll to About"
            className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground/30 p-1"
          >
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-foreground/70"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
