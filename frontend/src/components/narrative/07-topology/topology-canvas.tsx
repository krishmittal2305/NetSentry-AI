"use client";

import React, { useEffect, useRef, useCallback } from "react";
import {
  type TopologyNodeData,
  type TopologyEdgeData,
  type PacketStateColor,
  TOPOLOGY_NODES,
  TOPOLOGY_EDGES,
  COLOR_FOR_PACKET_STATE,
} from "@/mock/topology-mock";
import { useTopologyStore } from "@/stores/topology-store";
import { useSimulationStore } from "@/stores/simulation-store";

interface PacketBead {
  edgeId: string;
  sourceId: string;
  targetId: string;
  progress: number;
  speed: number;
  color: string;
}

/**
 * 60 FPS Interactive Enterprise Network Topology Canvas rendering 16 nodes,
 * glowing data conduits, traveling packet streams, and mouse hit-testing.
 */
export function TopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { selectedNodeId, hoveredNodeId, setSelectedNodeId, setHoveredNodeId } =
    useTopologyStore();
  const { activeType, affectedNodeIds, speed } = useSimulationStore();

  const isAttackActive = activeType !== "NONE";

  // Speed multiplier parsing
  const speedMult =
    speed === "0.5x" ? 0.5 : speed === "2x" ? 2.0 : speed === "5x" ? 4.0 : 1.0;

  // Convert normalised x,y (0-100) to pixel coordinates
  const getPixelCoord = useCallback(
    (x: number, y: number, width: number, height: number) => {
      const padX = 60;
      const padY = 50;
      const drawW = width - padX * 2;
      const drawH = height - padY * 2;
      return {
        px: padX + (x / 100) * drawW,
        py: padY + (y / 100) * drawH,
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let isVisible = false;

    // Intersection Observer to pause heavy Canvas computations when off-screen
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

    // Initialise 45 traveling packet beads
    const packets: PacketBead[] = [];
    for (let i = 0; i < 45; i++) {
      const edge =
        TOPOLOGY_EDGES[Math.floor(Math.random() * TOPOLOGY_EDGES.length)];
      const isAffected =
        isAttackActive &&
        (affectedNodeIds.includes(edge.source) ||
          affectedNodeIds.includes(edge.target));

      const state: PacketStateColor = isAffected
        ? "ACTIVE_THREAT"
        : edge.defaultPacketState;

      packets.push({
        edgeId: edge.id,
        sourceId: edge.source,
        targetId: edge.target,
        progress: Math.random(),
        speed: (0.003 + Math.random() * 0.005) * speedMult,
        color: COLOR_FOR_PACKET_STATE[state],
      });
    }

    let frameCount = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return; // Skip rendering computations completely if not visible

      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Draw Edges (Conduits)
      TOPOLOGY_EDGES.forEach((edge) => {
        const srcNode = TOPOLOGY_NODES.find((n) => n.id === edge.source);
        const tgtNode = TOPOLOGY_NODES.find((n) => n.id === edge.target);
        if (!srcNode || !tgtNode) return;

        const p1 = getPixelCoord(srcNode.x, srcNode.y, width, height);
        const p2 = getPixelCoord(tgtNode.x, tgtNode.y, width, height);

        const isAffected =
          isAttackActive &&
          (affectedNodeIds.includes(edge.source) ||
            affectedNodeIds.includes(edge.target));

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = isAffected
          ? "rgba(239, 68, 68, 0.45)"
          : "rgba(79, 172, 254, 0.2)";
        ctx.lineWidth = isAffected ? 2.5 : 1.2;
        if (isAffected) {
          ctx.setLineDash([6, 4]);
          ctx.lineDashOffset = -frameCount * 0.5 * speedMult;
        }
        ctx.stroke();
        ctx.restore();
      });

      // Update & Draw Traveling Packets
      packets.forEach((pkt) => {
        pkt.progress += pkt.speed * speedMult;
        if (pkt.progress > 1) {
          pkt.progress = 0;
          // Refresh state color in case simulation started/ended
          const isAffected =
            isAttackActive &&
            (affectedNodeIds.includes(pkt.sourceId) ||
              affectedNodeIds.includes(pkt.targetId));
          const state: PacketStateColor = isAffected
            ? "ACTIVE_THREAT"
            : "NORMAL";
          pkt.color = COLOR_FOR_PACKET_STATE[state];
        }

        const srcNode = TOPOLOGY_NODES.find((n) => n.id === pkt.sourceId);
        const tgtNode = TOPOLOGY_NODES.find((n) => n.id === pkt.targetId);
        if (!srcNode || !tgtNode) return;

        const p1 = getPixelCoord(srcNode.x, srcNode.y, width, height);
        const p2 = getPixelCoord(tgtNode.x, tgtNode.y, width, height);

        const x = p1.px + (p2.px - p1.px) * pkt.progress;
        const y = p1.py + (p2.py - p1.py) * pkt.progress;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });

      // Draw Nodes
      TOPOLOGY_NODES.forEach((node) => {
        const { px, py } = getPixelCoord(node.x, node.y, width, height);
        const isSelected = selectedNodeId === node.id;
        const isHovered = hoveredNodeId === node.id;
        const isAffected =
          isAttackActive && affectedNodeIds.includes(node.id);

        const radius = isSelected ? 18 : isHovered ? 16 : 14;

        // Outer Pulse Halo if affected by active attack
        if (isAffected) {
          const pulse = 22 + Math.sin(frameCount * 0.15) * 6;
          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, pulse, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(239, 68, 68, 0.18)";
          ctx.fill();
          ctx.restore();
        }

        // Node Glow Halo
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = isAffected
          ? "rgba(239, 68, 68, 0.25)"
          : isSelected
          ? "rgba(79, 172, 254, 0.4)"
          : "rgba(15, 23, 42, 0.6)";
        ctx.fill();
        ctx.restore();

        // Core Node Circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = isAffected
          ? "#ef4444"
          : isSelected
          ? "#38bdf8"
          : isHovered
          ? "#4facfe"
          : "#1e293b";
        ctx.strokeStyle = isAffected
          ? "#fca5a5"
          : isSelected
          ? "#ffffff"
          : "#4facfe";
        ctx.lineWidth = isSelected || isAffected ? 2.5 : 1.5;
        ctx.shadowColor = isAffected ? "#ef4444" : "#4facfe";
        ctx.shadowBlur = isSelected ? 16 : 8;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Label below node
        ctx.save();
        ctx.font = isSelected
          ? "bold 11px JetBrains Mono, monospace"
          : "10px JetBrains Mono, monospace";
        ctx.fillStyle = isSelected
          ? "#ffffff"
          : isAffected
          ? "#fca5a5"
          : "#cbd5e1";
        ctx.textAlign = "center";
        ctx.fillText(node.label, px, py + radius + 14);
        ctx.restore();
      });

    };

    render();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    getPixelCoord,
    selectedNodeId,
    hoveredNodeId,
    activeType,
    affectedNodeIds,
    speedMult,
    isAttackActive,
  ]);

  // Mouse hit-testing for hover & click
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const hitNode = TOPOLOGY_NODES.find((node) => {
      const { px, py } = getPixelCoord(
        node.x,
        node.y,
        rect.width,
        rect.height
      );
      const dist = Math.hypot(mx - px, my - py);
      return dist <= 22;
    });

    setHoveredNodeId(hitNode ? hitNode.id : null);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const hitNode = TOPOLOGY_NODES.find((node) => {
      const { px, py } = getPixelCoord(
        node.x,
        node.y,
        rect.width,
        rect.height
      );
      const dist = Math.hypot(mx - px, my - py);
      return dist <= 24;
    });

    if (hitNode) {
      setSelectedNodeId(hitNode.id);
    }
  };

  return (
    <div className="relative w-full h-[450px] sm:h-[550px] lg:h-[620px] rounded-widget bg-slate-950/80 border border-slate-800 overflow-hidden shadow-specular">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        className="w-full h-full cursor-pointer"
      />

      {/* Legend Badge Overlay */}
      <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-4 px-3.5 py-2 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md text-[11px] font-mono text-slate-300">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Normal</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span>Active Attack</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
          <span>AI Analysis</span>
        </span>
        <span className="text-slate-500">
          • Click any node to inspect telemetry
        </span>
      </div>
    </div>
  );
}
