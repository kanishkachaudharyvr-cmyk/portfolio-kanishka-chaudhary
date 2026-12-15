import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Keyboard } from "lucide-react";
import {
  TOOLKIT_ITEMS,
  TOOLKIT_TABS,
  type ToolkitCategory,
  type ToolkitItem,
} from "@/data/portfolio";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import { soundEngine } from "@/lib/sound-effects";
import { Keyboard3DInline } from "@/components/portfolio/Keyboard3DInline";

export function ToolkitSection() {
  const [activeTab, setActiveTab] = useState<"All" | ToolkitCategory>("All");
  const { activeSkill, setActiveSkill, pressCount, incrementPress } = usePortfolioUI();

  const visibleItems = useMemo(() => {
    if (activeTab === "All") return TOOLKIT_ITEMS;
    return TOOLKIT_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const selectSkill = (item: ToolkitItem, idx: number) => {
    setActiveSkill(item);
    incrementPress(idx % 7);
  };

  return (
    <section id="toolkit" className="relative z-20 overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header matching nareshkhatri.dev "Tech Stack (hint: press a key)" */}
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Tech Stack &amp; Craft
          </h2>
          <p className="mt-2 font-mono text-xs text-muted-foreground sm:text-sm">
            (hint: hover, tap, or press a key)
          </p>

          {/* Category Filter Tabs (2x2 balanced grid on mobile, inline row on sm+) */}
          <div className="mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label="Toolkit categories"
              className="grid w-full max-w-md grid-cols-2 gap-1.5 rounded-xl border border-border bg-card/85 p-1.5 backdrop-blur-md sm:inline-flex sm:w-auto sm:max-w-none"
            >
              {TOOLKIT_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTab(tab);
                      const first =
                        tab === "All"
                          ? null
                          : TOOLKIT_ITEMS.find((i) => i.category === tab) || null;
                      setActiveSkill(first);
                    }}
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition sm:px-3.5 sm:py-1.5 ${
                      active
                        ? "bg-foreground text-background shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Left Floating Readout + Inline Mobile / Fixed Desktop 3D Stage */}
        <div className="mt-8 grid items-center gap-4 sm:mt-10 sm:gap-6 lg:min-h-[340px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <div className="glass-panel rounded-2xl border border-border p-5 text-center sm:p-6 lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {activeSkill ? activeSkill.category : "Interactive 3D Deck"}
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-600 tabular-nums dark:text-amber-400">
                #{String(pressCount).padStart(6, "0")}
              </span>
            </div>

            <motion.h3
              key={activeSkill ? activeSkill.name : "default-title"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              {activeSkill ? activeSkill.name : "Explore my skills"}
            </motion.h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-2.5 sm:text-base">
              {activeSkill
                ? activeSkill.note
                : "Hover, tap, or press a keycap on the 3D keyboard to inspect my engineering, AI workflow, and creative craft stack."}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
              <Keyboard className="h-3.5 w-3.5" />
              <span>
                {activeSkill
                  ? `Shortcut key: [${activeSkill.keyHint}]`
                  : "Tap a keycap below or press [A–Z]"}
              </span>
            </div>
          </div>

          {/* Inline mobile stage + open desktop stage for the Three.js keyboard */}
          <div className="lg:h-[320px]">
            <Keyboard3DInline variant="showcase" />
          </div>
        </div>

        {/* Complete Kinetic Pill Strip for all 33 tools & disciplines */}
        <motion.div layout className="mt-8 flex flex-wrap justify-center gap-2">
          {visibleItems.map((item, idx) => {
            const active = activeSkill?.name === item.name;
            return (
              <motion.button
                key={item.name}
                layout
                type="button"
                onMouseEnter={() => {
                  soundEngine.playHover();
                  setActiveSkill(item);
                }}
                onClick={() => selectSkill(item, idx)}
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.97 }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                  active
                    ? "border-foreground bg-foreground text-background shadow-sm"
                    : "border-border bg-card/85 text-foreground/85 hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-background/70" : "text-muted-foreground"
                  }`}
                >
                  {item.keyHint}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
