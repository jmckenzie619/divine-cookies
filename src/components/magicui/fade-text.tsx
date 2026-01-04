"use client";

import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

type FadeTextProps = {
  text: string;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
};

export function FadeText({
  text,
  className,
  direction = "up",
}: FadeTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const { initial, animate } = useMemo(() => {
    const offset = direction === "up" || direction === "left" ? 10 : -10;

    if (direction === "up" || direction === "down") {
      return {
        initial: { opacity: 0, y: offset, filter: "blur(8px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      };
    }
    return {
      initial: { opacity: 0, x: offset, filter: "blur(8px)" },
      animate: { opacity: 1, x: 0, filter: "blur(0px)" },
    };
  }, [direction]);

  return (
    <motion.span
      ref={ref}
      initial={initial}
      animate={isInView ? animate : initial}
      transition={{
        duration: 0.5,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn("inline-block", className)}
    >
      {text}
    </motion.span>
  );
}
