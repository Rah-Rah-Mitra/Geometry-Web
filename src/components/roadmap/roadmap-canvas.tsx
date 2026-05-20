"use client";

import {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeMouseHandler,
} from "@xyflow/react";
import { useMemo } from "react";

interface RoadmapCanvasProps {
  nodes: Node[];
  edges: Edge[];
  selectedId: string | null;
  onSelectNode: (id: string) => void;
}

export function RoadmapCanvas({ nodes, edges, selectedId, onSelectNode }: RoadmapCanvasProps) {
  const flowEdges = useMemo(
    () =>
      edges.map((edge) => ({
        ...edge,
        markerEnd: edge.type === "next" ? undefined : { type: MarkerType.ArrowClosed, width: 14, height: 14 },
        style: {
          stroke: edge.type === "next" ? "#94a3b8" : "#64748b",
          strokeDasharray: edge.type === "next" ? "4 6" : undefined,
          strokeWidth: edge.type === "next" ? 1 : 1.4,
        },
      })),
    [edges],
  );

  const handleNodeClick: NodeMouseHandler = (_event, node) => {
    onSelectNode(node.id);
  };

  return (
    <div className="h-[680px] min-h-[520px] overflow-hidden rounded-lg border border-line bg-background shadow-sm md:h-[calc(100vh-220px)]">
      <ReactFlow
        nodes={nodes}
        edges={flowEdges}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 1.1 }}
        minZoom={0.06}
        maxZoom={1.6}
        nodesDraggable={false}
        nodesConnectable={false}
        onNodeClick={handleNodeClick}
        proOptions={{ hideAttribution: true }}
        defaultViewport={{ x: 0, y: 0, zoom: 0.65 }}
      >
        <Background color="#d8e0da" gap={22} />
        <Controls className="!border-line !bg-surface !shadow-sm" position="bottom-left" />
        <MiniMap
          className="!border !border-line !bg-surface !shadow-sm"
          nodeColor={(node) => (node.id === selectedId ? "#087568" : String(node.style?.borderColor ?? "#94a3b8"))}
          nodeStrokeWidth={3}
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
}
