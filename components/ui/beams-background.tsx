"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface Beam {
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  opacity: number;
  speed: number;
  hue: number;
  progress: number;
}

function createBeam(width: number, height: number): Beam {
  const isGold = Math.random() > 0.4;
  return {
    x: Math.random() * width,
    y: -200,
    width: 1.5 + Math.random() * 3,
    height: 80 + Math.random() * 200,
    angle: -10 + Math.random() * 20,
    opacity: 0.15 + Math.random() * 0.35,
    speed: 0.4 + Math.random() * 1.2,
    hue: isGold ? 42 + Math.random() * 15 : 270 + Math.random() * 30,
    progress: Math.random(),
  };
}

interface BeamsBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  intensity?: "low" | "medium" | "high";
}

export function BeamsBackground({
  children,
  className,
  intensity = "medium",
}: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animFrameRef = useRef<number>(0);
  const [isReady, setIsReady] = useState(false);

  const beamCount = { low: 8, medium: 16, high: 28 }[intensity];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      beamsRef.current = Array.from({ length: beamCount }, () =>
        createBeam(canvas.width, canvas.height)
      );
      beamsRef.current.forEach((b) => {
        b.progress = Math.random();
        b.y = b.progress * (canvas.height + 400) - 200;
      });
    };

    handleResize();
    setIsReady(true);

    const ro = new ResizeObserver(handleResize);
    ro.observe(canvas);

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      beamsRef.current.forEach((beam) => {
        beam.y += beam.speed;
        if (beam.y > canvas.height + 200) {
          const fresh = createBeam(canvas.width, canvas.height);
          fresh.y = -200;
          Object.assign(beam, fresh);
        }

        ctx.save();
        ctx.translate(beam.x, beam.y);
        ctx.rotate((beam.angle * Math.PI) / 180);

        const grad = ctx.createLinearGradient(0, 0, 0, beam.height);
        grad.addColorStop(0, `hsla(${beam.hue}, 80%, 65%, 0)`);
        grad.addColorStop(
          0.3,
          `hsla(${beam.hue}, 80%, 65%, ${beam.opacity})`
        );
        grad.addColorStop(
          0.7,
          `hsla(${beam.hue}, 80%, 65%, ${beam.opacity * 0.6})`
        );
        grad.addColorStop(1, `hsla(${beam.hue}, 80%, 65%, 0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(-beam.width / 2, 0, beam.width, beam.height);
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      ro.disconnect();
    };
  }, [beamCount]);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: "screen" }}
      />
      <AnimatePresence>
        {isReady && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full h-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
