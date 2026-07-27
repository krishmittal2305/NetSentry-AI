"use client";

import React, { useEffect, useRef } from "react";

interface FloodParticle {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  radius: number;
  isAnomaly: boolean;
  erraticAngle: number;
  opacity: number;
}

export interface DataFloodEngineProps {
  /** 0 to 4 representing the 5 problem stages (Millions of packets -> Normal -> Hidden attacks -> IDS struggles -> SOC overwhelmed) */
  stageIndex: number;
}

/**
 * High-performance scroll-driven Canvas particle flood engine simulating
 * enterprise network congestion, erratic DDoS/PortScan trajectories,
 * and spreading critical red threat colors.
 */
export function DataFloodEngine({ stageIndex }: DataFloodEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 1000);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 480);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 1000;
      height = canvas.height = canvas.parentElement?.clientHeight || 480;
    };

    window.addEventListener("resize", onResize, { passive: true });

    // Dynamic particle count & anomaly ratio based on stageIndex
    const getStageConfig = (stage: number) => {
      switch (stage) {
        case 0: // Millions of packets (Calm high volume)
          return { count: 80, anomalyRatio: 0.0, speedMult: 1.0, erratic: 0.05 };
        case 1: // Normal traffic (Emerald streams)
          return { count: 110, anomalyRatio: 0.02, speedMult: 1.2, erratic: 0.1 };
        case 2: // Hidden attacks (Red needles emerge)
          return { count: 150, anomalyRatio: 0.18, speedMult: 1.8, erratic: 0.35 };
        case 3: // Traditional IDS struggles (Chaotic collisions)
          return { count: 210, anomalyRatio: 0.38, speedMult: 2.5, erratic: 0.65 };
        case 4: // SOC overwhelmed (Critical volumetric flood)
        default:
          return { count: 280, anomalyRatio: 0.62, speedMult: 3.4, erratic: 0.95 };
      }
    };

    const config = getStageConfig(stageIndex);
    const particles: FloodParticle[] = [];

    for (let i = 0; i < config.count; i++) {
      const isAnomaly = Math.random() < config.anomalyRatio;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speedX: (2 + Math.random() * 4) * config.speedMult,
        speedY: (Math.random() - 0.5) * 1.5 * config.speedMult,
        radius: isAnomaly ? 3.2 : 2.0,
        isAnomaly,
        erraticAngle: Math.random() * Math.PI * 2,
        opacity: isAnomaly ? 0.95 : 0.6,
      });
    }

    let frameId: number;

    const render = () => {
      ctx.fillStyle = "rgba(2, 6, 23, 0.18)";
      ctx.fillRect(0, 0, width, height);

      // Draw SVG-style packet conduits
      ctx.strokeStyle = "rgba(79, 172, 254, 0.08)";
      ctx.lineWidth = 1;
      for (let yLine = 40; yLine < height; yLine += 48) {
        ctx.beginPath();
        ctx.moveTo(0, yLine);
        ctx.lineTo(width, yLine);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.isAnomaly) {
          p.erraticAngle += 0.08 * config.erratic;
          p.x += p.speedX + Math.sin(p.erraticAngle) * 2.5 * config.erratic;
          p.y += p.speedY + Math.cos(p.erraticAngle) * 2.5 * config.erratic;
        } else {
          p.x += p.speedX;
          p.y += p.speedY;
        }

        // Loop boundaries
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.y < -10) p.y = height + 10;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isAnomaly) {
          ctx.fillStyle = `rgba(239, 68, 68, ${p.opacity})`; // Threat Red (#ef4444)
          ctx.shadowColor = "rgba(239, 68, 68, 0.8)";
          ctx.shadowBlur = 12;
        } else {
          ctx.fillStyle = `rgba(16, 185, 129, ${p.opacity})`; // Benign Emerald (#10b981)
          ctx.shadowColor = "rgba(16, 185, 129, 0.4)";
          ctx.shadowBlur = 6;
        }

        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, [stageIndex]);

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px] rounded-panel overflow-hidden border border-sky-400/20 bg-slate-950/80 shadow-2xl">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Top Specular Highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/30 to-transparent pointer-events-none"
      />
    </div>
  );
}
