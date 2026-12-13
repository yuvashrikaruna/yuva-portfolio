"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
}

export default function Parallax({
  children,
  speed = 1,
}: ParallaxProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [35 * speed, -35 * speed]
  );

  const y = useSpring(rawY, {
    stiffness: 80,
    damping: 22,
    mass: 0.5,
  });

  return (
    <motion.div
      ref={sectionRef}
      className="parallax-wrapper"
      style={{ y }}
    >
      {children}
    </motion.div>
  );
}
