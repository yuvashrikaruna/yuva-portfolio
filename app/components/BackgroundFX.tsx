
"use client";

import { useEffect, useRef } from "react";
import TinyRobot from "./TinyRobot";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

export default function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let time = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles: Particle[] = [];
    let stars: Particle[] = [];

    const createParticles = (count: number): Particle[] =>
      Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.8 + 0.6,
        alpha: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        65,
        Math.max(25, Math.floor((width * height) / 18000))
      );

      particles = createParticles(count);
      stars = createParticles(45);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. TWINKLING STARS
      stars.forEach((star) => {
        const twinkle =
          0.2 +
          Math.abs(Math.sin(time * 0.0007 + star.phase)) * 0.5;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190, 190, 255, ${twinkle})`;
        ctx.fill();
      });

      // 2. FLOATING PURPLE PARTICLES
      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(168, 85, 247, ${particle.alpha})`;
        ctx.fill();
      });

      // 3. CYAN NETWORK CONNECTIONS
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 125) {
            const opacity = (1 - distance / 125) * 0.16;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = `rgba(56, 217, 255, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      time += 16;

      // Keep the animation running continuously
      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      cancelAnimationFrame(animationId);
      resize();
      draw();
    };

    resize();
    draw();

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="background-fx" aria-hidden="true">
    <div className="background-gradient" />
    <canvas ref={canvasRef} />

    <div className="robot-wander-layer">
      <TinyRobot className="wander-robot robot-one" />
      <TinyRobot className="wander-robot robot-two" />
      <TinyRobot className="wander-robot robot-three" />
      <TinyRobot className="wander-robot robot-four" />
    </div>
  </div>
);
  
}
