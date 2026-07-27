"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  layer: number; // Depth layer 1 (background) to 3 (foreground)
}

interface Packet {
  sourceIdx: number;
  targetIdx: number;
  progress: number;
  speed: number;
  color: string;
}

/**
 * 60 FPS High-Performance Canvas background engine rendering floating network nodes,
 * animated packet streams along edges, depth layers, and inverse mouse parallax.
 */
export function GlobalBackgroundEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const NODE_COUNT = Math.min(65, Math.floor((width * height) / 25000));
    const nodes: NodePoint[] = [];
    const packets: Packet[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const layer = (i % 3) + 1; // 1, 2, or 3
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35 * layer,
        vy: (Math.random() - 0.5) * 0.35 * layer,
        radius: 1.2 * layer,
        alpha: 0.15 * layer,
        layer,
      });
    }

    const maxDistance = 160;
    let frameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const parallaxX = (mouseX - width / 2) * 0.02;
      const parallaxY = (mouseY - height / 2) * 0.02;

      // Update & render nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const drawX = n.x + parallaxX * n.layer;
        const drawY = n.y + parallaxY * n.layer;

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const drawX2 = n2.x + parallaxX * n2.layer;
          const drawY2 = n2.y + parallaxY * n2.layer;

          const dx = drawX2 - drawX;
          const dy = drawY2 - drawY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const lineAlpha = (1 - dist / maxDistance) * 0.14;
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(drawX2, drawY2);
            ctx.strokeStyle = `rgba(79, 172, 254, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Randomly spawn traveling packet
            if (
              Math.random() < 0.0015 &&
              packets.length < 18 &&
              n.layer === n2.layer
            ) {
              const isThreat = Math.random() < 0.15;
              packets.push({
                sourceIdx: i,
                targetIdx: j,
                progress: 0,
                speed: 0.012 + Math.random() * 0.008,
                color: isThreat
                  ? "rgba(239, 68, 68, 0.95)" // Threat Red (#ef4444)
                  : "rgba(16, 185, 129, 0.85)", // Benign Emerald (#10b981)
              });
            }
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(drawX, drawY, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79, 172, 254, ${n.alpha})`;
        ctx.fill();
      }

      // Update & render traveling packets
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        p.progress += p.speed;

        if (p.progress >= 1) {
          packets.splice(k, 1);
          continue;
        }

        const src = nodes[p.sourceIdx];
        const tgt = nodes[p.targetIdx];

        if (!src || !tgt) {
          packets.splice(k, 1);
          continue;
        }

        const px1 = src.x + parallaxX * src.layer;
        const py1 = src.y + parallaxY * src.layer;
        const px2 = tgt.x + parallaxX * tgt.layer;
        const py2 = tgt.y + parallaxY * tgt.layer;

        const currX = px1 + (px2 - px1) * p.progress;
        const currY = py1 + (py2 - py1) * p.progress;

        ctx.beginPath();
        ctx.arc(currX, currY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
    />
  );
}
