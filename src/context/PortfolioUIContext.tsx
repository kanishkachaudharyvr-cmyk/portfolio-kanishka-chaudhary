import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { soundEngine } from "@/lib/sound-effects";
import type { ToolkitItem } from "@/data/portfolio";

interface PortfolioUIContextValue {
  isDark: boolean;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  reduceMotion: boolean;
  toggleReduceMotion: () => void;
  activeSkill: ToolkitItem | null;
  setActiveSkill: (item: ToolkitItem | null) => void;
  pressCount: number;
  incrementPress: (pitchOffset?: number) => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);

export function PortfolioUIProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeSkill, setActiveSkill] = useState<ToolkitItem | null>(null);
  const [pressCount, setPressCount] = useState(876);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    setSoundEnabled(soundEngine.isEnabled());

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const savedReduce = localStorage.getItem("kc-reduce-motion");
      if (savedReduce === "true" || (savedReduce === null && prefersReduced)) {
        setReduceMotion(true);
      }
    } catch {
      if (prefersReduced) setReduceMotion(true);
    }
  }, []);

  const toggleTheme = (origin?: { x: number; y: number }) => {
    const nextDark = !isDark;
    soundEngine.playThemeToggle(nextDark);

    const applyTheme = () => {
      setIsDark(nextDark);
      document.documentElement.classList.toggle("dark", nextDark);
      try {
        localStorage.setItem("kc-theme", nextDark ? "dark" : "light");
      } catch {
        // Ignore
      }
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!reduceMotion && docWithVT.startViewTransition && origin) {
      const x = origin.x;
      const y = origin.y;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const transition = docWithVT.startViewTransition(applyTheme);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
            },
            {
              duration: 500,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    } else {
      applyTheme();
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
    if (next) soundEngine.playClick();
  };

  const toggleReduceMotion = () => {
    const next = !reduceMotion;
    setReduceMotion(next);
    soundEngine.playClick();
    try {
      localStorage.setItem("kc-reduce-motion", next ? "true" : "false");
    } catch {
      // Ignore
    }
  };

  const incrementPress = (pitchOffset = 0) => {
    soundEngine.playKeyPress(pitchOffset);
    setPressCount((c) => c + 1);
  };

  return (
    <PortfolioUIContext.Provider
      value={{
        isDark,
        toggleTheme,
        soundEnabled,
        toggleSound,
        reduceMotion,
        toggleReduceMotion,
        activeSkill,
        setActiveSkill,
        pressCount,
        incrementPress,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI() {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error("usePortfolioUI must be used inside PortfolioUIProvider");
  }
  return ctx;
}
