"use client";

import React, { useEffect, useRef } from "react";

/**
 * Calmed Cinematic Stage for Section 11 Final CTA.
 * Network stabilizes, threat indicators vanish, nodes pulse softly in emerald green,
 * and data packets glide at a peaceful 60 FPS rhythm.
 */
export function CtaCinematicStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let isVisible = false;

    // Intersection Observer to pause rendering when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0 }
    );
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Create 12 calm stabilized nodes
    const nodes = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 120 + (i % 3) * 30;
      return {
        x: 0.5 + Math.cos(angle) * (radius / 500),
        y: 0.5 + Math.sin(angle) * (radius / 300),
        baseX: 0.5 + Math.cos(angle) * (radius / 500),
        baseY: 0.5 + Math.sin(angle) * (radius / 300),
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Create 15 slow tranquil packets
    const packets = Array.from({ length: 15 }, (_, i) => ({
      fromIdx: i % 12,
      toIdx: (i + 4) % 12,
      progress: Math.random(),
      speed: 0.0015 + Math.random() * 0.001,
    }));

    let frameCount = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return; // Skip drawing computations if not visible

      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Soft ambient cyan/emerald gradient glow in center
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        width * 0.45
      );
      gradient.addColorStop(0, "rgba(16, 185, 129, 0.08)");
      gradient.addColorStop(0.5, "rgba(14, 165, 233, 0.04)");
      gradient.addColorStop(1, "rgba(2, 6, 23, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw calm connecting lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if ((i + j) % 3 === 0) {
            const p1 = {
              x: nodes[i].x * width,
              y: nodes[i].y * height,
            };
            const p2 = {
              x: nodes[j].x * width,
              y: nodes[j].y * height,
            };
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Update & draw tranquil packets
      packets.forEach((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress > 1) pkt.progress = 0;

        const n1 = nodes[pkt.fromIdx];
        const n2 = nodes[pkt.toIdx];
        const x = (n1.x + (n2.x - n1.x) * pkt.progress) * width;
        const y = (n1.y + (n2.y - n1.y) * pkt.progress) * height;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#10b981";
        ctx.shadowColor = "#10b981";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      });

      // Draw stabilized emerald nodes with soft breathing pulse
      nodes.forEach((node) => {
        const px = node.x * width;
        const py = node.y * height;
        const pulse = 10 + Math.sin(frameCount * 0.03 + node.phase) * 3;

        // Outer glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, pulse, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
        ctx.fill();
        ctx.restore();

        // Core dot
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#10b981";
        ctx.shadowColor = "#10b981";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });
    };

    render();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
