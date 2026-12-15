import { useEffect, useState } from "react";
import { Moon, Sun, X, Equal, Sparkles, Volume2, VolumeX, Github, Star, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_LINKS, PORTFOLIO_REPO_URL } from "@/data/portfolio";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { soundEngine } from "@/lib/sound-effects";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeHintOpen, setThemeHintOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { isDark, toggleTheme, soundEnabled, toggleSound, reduceMotion, toggleReduceMotion } =
    usePortfolioUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleThemeBtnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDark) {
      // Going from Light -> Dark immediately, or show playful popover on Dark -> Light
      toggleTheme({ x: e.clientX, y: e.clientY });
      setThemeHintOpen(false);
    } else {
      soundEngine.playClick();
      setThemeHintOpen((prev) => !prev);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-background/80 py-2.5 backdrop-blur-xl sm:py-3"
            : "bg-transparent py-3.5 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={() => soundEngine.playClick()}
            className="flex min-w-0 items-center gap-2 text-[13px] font-semibold tracking-tight text-foreground sm:gap-2.5 sm:text-sm"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border bg-card font-mono text-[11px] font-bold text-foreground">
              KC
            </span>
            <span className="whitespace-nowrap">Kanishka Chaudhary</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "border border-border bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="relative flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
              title={soundEnabled ? "Sound effects on" : "Sound effects muted"}
              className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card/80 text-foreground backdrop-blur transition hover:border-foreground/30 sm:h-9 sm:w-9"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-muted-foreground" />
              )}
            </button>

            {/* Theme Toggle with nareshkhatri.dev-style playful popover */}
            <div className="relative">
              <button
                type="button"
                onClick={handleThemeBtnClick}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card/80 text-foreground backdrop-blur transition hover:border-foreground/30 sm:h-9 sm:w-9"
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>

              <AnimatePresence>
                {themeHintOpen && isDark && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-card p-3.5 text-xs shadow-xl backdrop-blur-xl"
                  >
                    <p className="font-medium text-foreground">
                      Warning: Light mode emits a gazillion lumens of pure radiance!
                    </p>
                    <div className="mt-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setThemeHintOpen(false)}
                        className="rounded-md px-2.5 py-1 text-muted-foreground hover:text-foreground"
                      >
                        Stay Dark
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          toggleTheme({ x: e.clientX, y: e.clientY });
                          setThemeHintOpen(false);
                        }}
                        className="rounded-md bg-foreground px-3 py-1 font-medium text-background transition hover:opacity-90"
                      >
                        Go Light
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* GitHub Portfolio Repo Badge matching nareshkhatri.dev */}
            <a
              href={PORTFOLIO_REPO_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              title="View portfolio repository on GitHub"
              className="hidden items-center gap-1.5 rounded-lg border border-border bg-card/80 px-3 py-2 font-mono text-xs font-medium text-foreground backdrop-blur transition hover:border-foreground/35 sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Source</span>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </a>

            {/* Fullscreen Menu Trigger */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setDrawerOpen((prev) => !prev);
              }}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card/80 px-2.5 text-xs font-medium text-foreground backdrop-blur transition hover:border-foreground/30 sm:h-9 sm:gap-2 sm:px-3"
            >
              <span>{drawerOpen ? "Close" : "Menu"}</span>
              {drawerOpen ? <X className="h-4 w-4" /> : <Equal className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Unbounded Editorial Drawer matching nareshkhatri.dev */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-background/95 px-5 pt-24 pb-8 backdrop-blur-2xl sm:px-12 sm:pt-28 sm:pb-10"
          >
            <div className="mx-auto w-full max-w-7xl">
              <div className="flex flex-col gap-y-3 sm:flex-row sm:flex-wrap sm:gap-x-12 sm:gap-y-6">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => soundEngine.playHover()}
                    onClick={() => {
                      soundEngine.playClick();
                      setDrawerOpen(false);
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="group font-display text-2xl font-bold uppercase tracking-tight text-muted-foreground/70 transition hover:text-foreground sm:text-5xl md:text-6xl"
                  >
                    <span className="border-b-4 border-transparent pb-1 transition-all group-hover:border-foreground">
                      {item.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 font-mono">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Kanishka Chaudhary — Mumbai, India</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleReduceMotion}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-xs transition ${
                    reduceMotion
                      ? "border-amber-500/60 bg-amber-500/15 text-foreground"
                      : "border-border bg-card text-foreground hover:border-foreground/40"
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" />
                  {reduceMotion ? "Motion reduced" : "Reduce motion"}
                </button>
                <button
                  type="button"
                  onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs text-foreground transition hover:border-foreground/40"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" />
                      Dark Mode
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
