import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  BookOpen,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound-effects";
import { Keyboard3DInline } from "@/components/portfolio/Keyboard3DInline";

const FOOTER_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/kanishkachaudharyvr-cmyk",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kanishkachaudhary",
    icon: Linkedin,
  },
  {
    label: "Substack",
    href: "https://substack.com/@kanishkathinksoutloud",
    icon: BookOpen,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kanishkachaudhary.vr/",
    icon: Instagram,
  },
];

// Cursor-tracking radial gradient hover border matching nareshkhatri.dev Contact Form
function GlowField({ children }: { children: ReactNode }) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={{
        background: pos.active
          ? `radial-gradient(140px circle at ${pos.x}px ${pos.y}px, var(--brand), transparent 80%)`
          : "transparent",
      }}
      className="rounded-lg p-[1.5px] transition-colors duration-200"
    >
      {children}
    </div>
  );
}

export function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    soundEngine.playClick();
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Contact from ${name.trim()}`,
          _template: "table",
        }),
      });
      const data = await res.json();
      if (res.ok && (data.success === "true" || data.success === true)) {
        soundEngine.playSuccess();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      soundEngine.playClick();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`,
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  return (
    <footer id="contact" className="relative z-20 pt-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Oversized Centered Display CTA matching nareshkhatri.dev step_47.png */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="mx-auto max-w-4xl font-display text-[clamp(2.2rem,5.8vw,4.75rem)] font-bold leading-[0.98] tracking-tight text-foreground text-balance">
            {CONTACT_INFO.heading}
          </h2>
        </motion.div>

        {/* 2-Column Split: Contact Form Left + Transparent Open Space for Floating 3D Keycaps Right */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div className="glass-panel rounded-xl border border-border p-6 shadow-sm sm:p-8">
            <h3 className="font-display text-2xl font-bold text-foreground">Contact Form</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {CONTACT_INFO.subtext}
            </p>

            {/* Direct Contact Details */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                onClick={() => soundEngine.playClick()}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground transition hover:border-foreground/35"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition hover:text-foreground"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {CONTACT_INFO.location}
              </span>
            </div>

            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 rounded-xl border border-border bg-surface/80 p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check className="h-5 w-5" />
                </div>
                <h4 className="mt-3 font-display text-xl font-bold text-foreground">
                  Message delivered to Kanishka!
                </h4>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Thanks, {name}. Your message has been dispatched directly to{" "}
                  <span className="font-mono text-foreground">{CONTACT_INFO.email}</span>.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setStatus("idle");
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition hover:bg-secondary"
                  >
                    Send another message
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <div className="mt-1.5">
                      <GlowField>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full rounded-[7px] border border-input bg-surface px-3.5 py-2.5 text-base text-foreground outline-none placeholder:text-muted-foreground/60 sm:text-sm"
                        />
                      </GlowField>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <div className="mt-1.5">
                      <GlowField>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-[7px] border border-input bg-surface px-3.5 py-2.5 text-base text-foreground outline-none placeholder:text-muted-foreground/60 sm:text-sm"
                        />
                      </GlowField>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-foreground"
                  >
                    Message
                  </label>
                  <div className="mt-1.5">
                    <GlowField>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the internship, product idea, or invite..."
                        className="w-full resize-y rounded-[7px] border border-input bg-surface px-3.5 py-2.5 text-base text-foreground outline-none placeholder:text-muted-foreground/60 sm:text-sm"
                      />
                    </GlowField>
                  </div>
                </div>

                {status === "error" && (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground">
                    Could not reach the relay from this browser. You can{" "}
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-0.5 font-semibold underline"
                    >
                      send directly via your Mail App
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    .
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Inline mobile levitating 3D keyboard + open desktop stage */}
          <div className="lg:h-[380px]">
            <Keyboard3DInline variant="levitate" />
          </div>
        </div>
      </div>

      {/* 3-Zone Footer Bar matching nareshkhatri.dev step_47.png */}
      <div className="mt-8 border-t border-border bg-card/75 px-4 py-6 backdrop-blur-md sm:px-6 lg:mt-20 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2026 Kanishka Chaudhary. Crafted in Mumbai.
          </p>

          <div className="flex items-center gap-4">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                aria-label={social.label}
                title={social.label}
                className="text-foreground/75 transition hover:text-foreground"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-foreground/85">
            <a href="#about" className="transition hover:text-foreground">
              About
            </a>
            <a href="#projects" className="transition hover:text-foreground">
              Projects
            </a>
            <a
              href="/resume/Resume_Kanishka_Chaudhary.pdf"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-foreground"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
