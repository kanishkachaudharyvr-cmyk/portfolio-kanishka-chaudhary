import { motion } from "motion/react";
import { MapPin, Compass, Layers } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative z-20 mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            About
          </h2>
          <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
            (clarity, grounded impact &amp; craft)
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="glass-panel rounded-xl border border-border p-6 sm:col-span-2">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <MapPin className="h-3 w-3 text-amber-500" />
              Mumbai, India · RGIT Information Technology &apos;28
            </div>
            <p className="text-base leading-relaxed text-foreground/90">
              Having studied across more than five Indian states and six Kendriya Vidyalayas, I care
              deeply about building technology anchored in real-world impact—from voice-first
              agritech for farmers in{" "}
              <span className="font-semibold text-foreground">KrishiSync</span> to zero-trust
              firewalls for AI agents in{" "}
              <span className="font-semibold text-foreground">Aegis Gateway</span>.
            </p>
          </div>

          <div className="glass-panel rounded-xl border border-border p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              <Layers className="h-3.5 w-3.5 text-amber-500" />
              Engineering &amp; AI
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Third-year IT engineering student at RGIT Mumbai (8.76 CGPA), 5x national hackathon
              finalist/shortlisted builder shipping full-stack web apps, FastAPI services, and AI
              systems.
            </p>
          </div>

          <div className="glass-panel rounded-xl border border-border p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              <Compass className="h-3.5 w-3.5 text-emerald-500" />
              Leadership &amp; Story
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              E-Cell IIT Bombay Campus Ambassador who formed RGIT&apos;s Ideation Lab (NEC Team) as
              Associate Leader, President of LEAD Club, NSS Secretary, poet since 2020, and
              exhibited documentary photographer.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
