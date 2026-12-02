"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Route transition: content eases in, with a thin signal sweep along the top edge. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-16 z-40 h-[2px] origin-left bg-signal"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", opacity: { delay: 0.5, duration: 0.3 } }}
      />
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
