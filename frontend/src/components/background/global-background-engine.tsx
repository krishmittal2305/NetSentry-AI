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
  isThreat: boolean;
}

/**
 * High-Performance Canvas background engine rendering floating network nodes,
 * animated packet streams along edges, depth layers, and inverse mouse parallax.
 * Optimized for zero string-allocations in render loop and 32-node max for 60 FPS.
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

    // Cap node count to 32 for smooth O(N^2) connections without CPU thrashing
    const NODE_COUNT = Math.min(32, Math.floor((width * height) / 45000));
    const nodes: NodePoint[] = [];
    const packets: Packet[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const layer = (i % 3) + 1; // 1, 2, or 3
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3 * layer,
        vy: (Math.random() - 0.5) * 0.3 * layer,
        radius: 1.2 * layer,
        alpha: 0.15 * layer,
        layer,
      });
    }

    const maxDistance = 160;
    const maxDistSq = maxDistance * maxDistance;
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
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / maxDistance) * 0.14;
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(drawX2, drawY2);
            ctx.strokeStyle = "#4facfe";
            ctx.globalAlpha = lineAlpha;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Randomly spawn traveling packet
            if (
              Math.random() < 0.0015 &&
              packets.length < 12 &&
              n.layer === n2.layer
            ) {
              packets.push({
                sourceIdx: i,
                targetIdx: j,
                progress: 0,
                speed: 0.012 + Math.random() * 0.008,
                isThreat: Math.random() < 0.15,
              });
            }
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(drawX, drawY, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#4facfe";
        ctx.globalAlpha = n.alpha;
        ctx.fill();
      }

      // Render traveling packets along edges
      for (let p = packets.length - 1; p >= 0; p--) {
        const pkt = packets[p];
        const src = nodes[pkt.sourceIdx];
        const tgt = nodes[pkt.targetIdx];

        if (!src || !tgt) {
          packets.splice(p, 1);
          continue;
        }

        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          packets.splice(p, 1);
          continue;
        }

        const srcX = src.x + parallaxX * src.layer;
        const srcY = src.y + parallaxY * src.layer;
        const tgtX = tgt.x + parallaxX * tgt.layer;
        const tgtY = tgt.y + parallaxY * tgt.layer;

        const currX = srcX + (tgtX - srcX) * pkt.progress;
        const currY = srcY + (tgtY - srcY) * pkt.progress;

        ctx.beginPath();
        ctx.arc(currX, currY, pkt.isThreat ? 2.5 : 1.8, 0, Math.PI * 2);
        ctx.fillStyle = pkt.isThreat ? "#ef4444" : "#10b981";
        ctx.globalAlpha = 0.95;
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      aria-hidden="true"
    />
  );
}
