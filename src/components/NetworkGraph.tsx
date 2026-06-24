import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors } from "../lib/colors";
import { AnimatedNode } from "./AnimatedNode";

interface Node {
  id: number;
  x: number;
  y: number;
  label?: string;
  color?: string;
  pulse?: boolean;
}

interface Edge {
  from: number;
  to: number;
  delay?: number;
}

interface NetworkGraphProps {
  nodes: Node[];
  edges: Edge[];
  nodeDelay?: number;
  edgeDelay?: number;
  nodeSize?: number;
  packetActive?: boolean;
  highlightPath?: number[];
  baseDelay?: number;
}

export const NetworkGraph: React.FC<NetworkGraphProps> = ({
  nodes,
  edges,
  nodeDelay = 8,
  edgeDelay = 4,
  nodeSize = 22,
  packetActive = false,
  highlightPath = [],
  baseDelay = 0,
}) => {
  const frame = useCurrentFrame();

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <g>
      {edges.map((edge, i) => {
        const a = nodeMap.get(edge.from)!;
        const b = nodeMap.get(edge.to)!;
        const edgeStart = (edge.delay ?? i * edgeDelay) + baseDelay;
        const progress = interpolate(frame - edgeStart, [0, 25], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const isHighlighted =
          highlightPath.includes(edge.from) &&
          highlightPath.includes(edge.to);

        return (
          <line
            key={`edge-${i}`}
            x1={a.x}
            y1={a.y}
            x2={a.x + (b.x - a.x) * progress}
            y2={a.y + (b.y - a.y) * progress}
            stroke={isHighlighted ? colors.orange : colors.blue}
            strokeWidth={isHighlighted ? 2.5 : 1}
            strokeOpacity={isHighlighted ? 0.9 : 0.35}
            strokeLinecap="round"
          />
        );
      })}

      {nodes.map((node, i) => (
        <AnimatedNode
          key={node.id}
          x={node.x}
          y={node.y}
          delay={i * nodeDelay}
          baseDelay={baseDelay}
          size={nodeSize}
          color={node.color ?? colors.blue}
          label={node.label}
          pulse={node.pulse}
        />
      ))}
    </g>
  );
};
