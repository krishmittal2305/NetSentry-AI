"use client";

import { create } from "zustand";
import {
  type TopologyNodeData,
  type TopologyEdgeData,
  TOPOLOGY_NODES,
  TOPOLOGY_EDGES,
} from "@/mock/topology-mock";

interface TopologyState {
  nodes: readonly TopologyNodeData[];
  edges: readonly TopologyEdgeData[];
  selectedNodeId: string;
  hoveredNodeId: string | null;

  // Actions
  setSelectedNodeId: (id: string) => void;
  setHoveredNodeId: (id: string | null) => void;
}

export const useTopologyStore = create<TopologyState>((set) => ({
  nodes: TOPOLOGY_NODES,
  edges: TOPOLOGY_EDGES,
  selectedNodeId: "INET",
  hoveredNodeId: null,

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setHoveredNodeId: (id) => set({ hoveredNodeId: id }),
}));
