"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, {
    stiffness: 100,
    damping: 25,
  });

  const springY = useSpring(mouseY, {
    stiffness: 100,
    damping: 25,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="cursor-glow"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
