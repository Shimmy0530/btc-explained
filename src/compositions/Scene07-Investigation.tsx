import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring, gentleSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  color: string;
  size: number;
  flagged?: boolean;
}

const GRAPH_NODES: GraphNode[] = [
  { id: "source",   x: 200,  y: 400,  label: "Address",        sublabel: "3Kf7...a91b", color: colors.textMono, size: 28, },
  { id: "wallet1",  x: 500,  y: 280,  label: "Address",        sublabel: "1Ac2...b7d4", color: colors.blue,     size: 22, },
  { id: "wallet2",  x: 500,  y: 520,  label: "Address",        sublabel: "bc1q...f3e2", color: colors.blue,     size: 22, },
  { id: "exchange", x: 860,  y: 380,  label: "Exchange",       sublabel: "Coinbase", color: colors.amber,    size: 30, flagged: true },
  { id: "unknown",  x: 1180, y: 240,  label: "Unknown",        sublabel: "1Xr9...c02f", color: colors.red,      size: 24, },
  { id: "cluster1", x: 820,  y: 620,  label: "Address",        sublabel: "3Mb4...e81d", color: colors.blue,     size: 18, },
  { id: "cluster2", x: 980,  y: 700,  label: "Address",        sublabel: "1Kz5...f94c", color: colors.blue,     size: 18, },
  { id: "cluster3", x: 1060, y: 560,  label: "Address",        sublabel: "bc1p...a77b", color: colors.blue,     size: 18, },
  { id: "final",    x: 1420, y: 400,  label: "Under Investigation", sublabel: "?", color: colors.red, size: 26, },
];

interface GraphEdge {
  from: string;
  to: string;
  amount: string;
  highlighted?: boolean;
}

const GRAPH_EDGES: GraphEdge[] = [
  { from: "source",   to: "wallet1",  amount: "2.1 BTC" },
  { from: "source",   to: "wallet2",  amount: "0.8 BTC" },
  { from: "wallet1",  to: "exchange", amount: "1.9 BTC", highlighted: true },
  { from: "wallet2",  to: "cluster1", amount: "0.7 BTC" },
  { from: "exchange", to: "unknown",  amount: "1.5 BTC", highlighted: true },
  { from: "unknown",  to: "final",    amount: "1.2 BTC", highlighted: true },
  { from: "cluster1", to: "cluster2", amount: "0.4 BTC" },
  { from: "cluster2", to: "cluster3", amount: "0.3 BTC" },
  { from: "cluster3", to: "exchange", amount: "0.3 BTC" },
];

const nodeMap = new Map(GRAPH_NODES.map((n) => [n.id, n]));

export const Scene07Investigation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const graphStart = sec(5);
  const clusterStart = sec(18);
  const trailStart = sec(30);
  const overlayStart = sec(42);
  const captionStart = sec(50);

  const graphOpacity = interpolate(frame - graphStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const getNodeScale = (i: number) =>
    spring({ frame: Math.max(0, frame - graphStart - i * 8), fps, config: standardSpring, from: 0, to: 1 });

  const getEdgeProgress = (i: number) =>
    interpolate(frame - graphStart - i * 6, [0, 25], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });

  const clusterOpacity = interpolate(frame - clusterStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const clusterPulse = clusterOpacity > 0
    ? 0.7 + 0.3 * Math.sin(((frame - clusterStart) / fps) * Math.PI * 2)
    : 0;

  const trailOpacity = interpolate(frame - trailStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const overlayOpacity = interpolate(frame - overlayStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const HIGHLIGHT_IDS = ["wallet1", "exchange", "unknown", "final"];

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="The Investigative View" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>

        {/* Edges */}
        {GRAPH_EDGES.map((edge, i) => {
          const a = nodeMap.get(edge.from)!;
          const b = nodeMap.get(edge.to)!;
          const progress = getEdgeProgress(i);
          const isHighlighted = edge.highlighted && frame > trailStart;
          const cx = a.x + (b.x - a.x) * progress;
          const cy = a.y + (b.y - a.y) * progress;
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;

          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={cx} y2={cy}
                stroke={isHighlighted ? colors.orange : colors.border}
                strokeWidth={isHighlighted ? 3 : 1.5}
                opacity={isHighlighted ? trailOpacity : 0.5}
                filter={isHighlighted ? `drop-shadow(0 0 4px ${colors.orange})` : undefined}
              />
              {progress > 0.6 && (
                <text x={midX} y={midY - 8} textAnchor="middle"
                  fill={isHighlighted ? colors.orange : colors.textMono}
                  fontFamily={monoFamily} fontSize={10} opacity={progress}>
                  {edge.amount}
                </text>
              )}
            </g>
          );
        })}

        {/* Cluster circle */}
        {frame > clusterStart && (
          <g opacity={clusterOpacity}>
            <ellipse cx={970} cy={630} rx={180} ry={100}
              fill="none" stroke={colors.blue} strokeWidth={2}
              strokeDasharray="8 5" opacity={clusterPulse * 0.7} />
            <text x={970} y={770} textAnchor="middle" fill={colors.blue}
              fontFamily={fontFamily} fontSize={12} fontWeight={600}>
              Common ownership cluster — possible single controller
            </text>
          </g>
        )}

        {/* Nodes */}
        {GRAPH_NODES.map((node, i) => {
          const scale = getNodeScale(i);
          const isTrailNode = HIGHLIGHT_IDS.includes(node.id) && frame > trailStart;
          const nodeColor = isTrailNode ? colors.orange : node.color;

          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y}) scale(${scale})`}>
              <circle r={node.size} fill={nodeColor} opacity={0.2} />
              <circle r={node.size * 0.55} fill={nodeColor}
                filter={`drop-shadow(0 0 ${node.size * 0.4}px ${nodeColor})`} />
              <text textAnchor="middle" y={-node.size - 10} fill={colors.textPrimary}
                fontFamily={fontFamily} fontSize={11} fontWeight={600}>
                {node.label}
              </text>
              {node.sublabel && (
                <text textAnchor="middle" y={node.size + 18} fill={colors.textMono}
                  fontFamily={monoFamily} fontSize={9}>
                  {node.sublabel}
                </text>
              )}
              {node.flagged && frame > trailStart && (
                <g opacity={trailOpacity}>
                  <circle r={12} cx={node.size * 0.7} cy={-node.size * 0.7}
                    fill={colors.amber} />
                  <text x={node.size * 0.7} y={-node.size * 0.7 + 4}
                    textAnchor="middle" fill={colors.bg} fontSize={10} fontWeight={700}>
                    ⚑
                  </text>
                  <text textAnchor="middle" y={node.size + 34} fill={colors.amber}
                    fontFamily={fontFamily} fontSize={9}>
                    Legal process may reveal identity
                  </text>
                </g>
              )}
              {node.id === "final" && frame > trailStart && (
                <text textAnchor="middle" y={node.size + 34} fill={colors.red}
                  fontFamily={fontFamily} fontSize={9} opacity={trailOpacity}>
                  Under investigation
                </text>
              )}
            </g>
          );
        })}

        {/* Data overlay panel */}
        {frame > overlayStart && (
          <g opacity={overlayOpacity}>
            <rect x={1540} y={200} width={340} height={280} rx={12}
              fill={colors.blockFace} stroke={colors.border} strokeWidth={1.5} />
            <rect x={1540} y={200} width={340} height={4} rx={2} fill={colors.blue} />
            <text x={1710} y={228} textAnchor="middle" fill={colors.textPrimary}
              fontFamily={fontFamily} fontSize={13} fontWeight={700}>
              Transaction Record
            </text>

            {[
              ["Address",    "3Kf7...a91b"],
              ["Amount",     "2.1 BTC"],
              ["Block",      "#840,003"],
              ["Timestamp",  "2024-03-15 14:32 UTC"],
              ["Conf.",      "847 blocks"],
            ].map(([k, v], i) => (
              <g key={i}>
                <text x={1558} y={258 + i * 36} fill={colors.textMono}
                  fontFamily={fontFamily} fontSize={11}>
                  {k}
                </text>
                <text x={1860} y={258 + i * 36} textAnchor="end" fill={colors.textPrimary}
                  fontFamily={monoFamily} fontSize={11}>
                  {v}
                </text>
                {i < 4 && <line x1={1554} y1={270 + i * 36} x2={1866} y2={270 + i * 36}
                  stroke={colors.border} strokeWidth={0.5} opacity={0.5} />}
              </g>
            ))}
          </g>
        )}
      </svg>

      <Caption
        text="Blockchain data is public. But an address is not an identity — attribution requires corroboration."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.amber}
      />
    </AbsoluteFill>
  );
};
