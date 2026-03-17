import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket } from "lucide-react";

const ScrollRocket = () => {
  const [show, setShow] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(progress);
      setShow(window.scrollY > 260);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    if (launching) {
      return;
    }

    setLaunching(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => setLaunching(false), 1100);
  };

  const smokeOffsets = [-12, -7, -3, 2, 7, 13];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 14 }}
          className="fixed right-[2px] z-[60] h-14 w-14"
          style={{ top: `${12 + scrollProgress * 72}vh` }}
        >
          <motion.button
            type="button"
            onClick={handleClick}
            animate={
              launching
                ? {
                    y: [0, -120, -260],
                    opacity: [1, 1, 0],
                    rotate: [-45, -42, -35],
                    scale: [1, 1.06, 0.9],
                  }
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={
              launching
                ? { duration: 0.9, ease: "easeInOut" }
                : {
                    y: { duration: 2.1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                  }
            }
            className="group absolute right-0 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/40 bg-[#09081d]/90 shadow-[0_0_24px_rgba(56,189,248,0.4)] backdrop-blur-md transition hover:border-cyan-200/70 hover:shadow-[0_0_36px_rgba(56,189,248,0.65)]"
            aria-label="Scroll to top"
            title="Back to top"
          >
            <Rocket className="h-6 w-6 -rotate-45 text-cyan-200 transition group-hover:text-cyan-100" />
            <span className="pointer-events-none absolute -bottom-2 h-5 w-5 rounded-full bg-cyan-300/40 blur-md" />

            <motion.span
              className="pointer-events-none absolute bottom-1 h-5 w-1.5 rounded-full bg-gradient-to-b from-amber-300/95 via-orange-400/80 to-transparent"
              animate={
                launching
                  ? { opacity: [0.95, 1, 0], scaleY: [1, 2.4, 0.2], y: [0, 3, 14] }
                  : { opacity: [0.35, 0.85, 0.35], scaleY: [0.8, 1.3, 0.8] }
              }
              transition={
                launching
                  ? { duration: 0.55, repeat: 1, ease: "easeOut" }
                  : { duration: 0.75, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
              }
            />

            <AnimatePresence>
              {launching &&
                smokeOffsets.map((offset, index) => (
                  <motion.span
                    key={`smoke-${index}`}
                    initial={{ opacity: 0.45, scale: 0.3, x: offset, y: 6 }}
                    animate={{ opacity: 0, scale: 1.3, x: offset * 1.4, y: 34 + index * 6 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.04, ease: "easeOut" }}
                    className="pointer-events-none absolute bottom-0 h-3 w-3 rounded-full bg-slate-200/55 blur-[1px]"
                  />
                ))}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollRocket;