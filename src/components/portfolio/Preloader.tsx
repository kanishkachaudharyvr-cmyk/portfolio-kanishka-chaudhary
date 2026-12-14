import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let val = 0;
    const timer = window.setInterval(() => {
      val += Math.floor(Math.random() * 14) + 10;
      if (val >= 100) {
        setProgress(100);
        window.clearInterval(timer);
        window.setTimeout(() => setDone(true), 240);
      } else {
        setProgress(val);
      }
    }, 36);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-end justify-end bg-background p-8 sm:p-14"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-display text-6xl font-bold tracking-tight text-foreground tabular-nums sm:text-8xl">
              {progress}
            </span>
            <span className="font-mono text-xl text-muted-foreground sm:text-2xl">%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
