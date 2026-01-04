"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface LetterPullupProps {
  words: string;
  className?: string;
  delay?: number;
}

export function LetterPullup({
  words,
  className,
  delay = 0.05,
}: LetterPullupProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const letters = words.split("");

  return (
    <span ref={ref} className={cn("inline-flex", className)}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{
            delay: i * delay,
            duration: 0.3,
            ease: [0.21, 0.47, 0.32, 0.98] as const,
          }}
          className={letter === " " ? "w-2" : ""}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
}
