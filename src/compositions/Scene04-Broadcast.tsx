import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";
import { NetworkGraph } from "../components/NetworkGraph";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });

const NODES = [
  { id: 0,  x: 960,  y: 200,  color: colors.blue },
  { id: 1,  x: 400,  y: 300,  color: colors.blue },
  { id: 2,  x: 1520, y: 300,  color: colors.blue },
  { id: 3,  x: 200,  y: 540,  color: colors.blue },
  { id: 4,  x: 700,  y: 450,  color: colors.blue },
  { id: 5,  x: 1220, y: 450,  color: colors.blue },
  { id: 6,  x: 1760, y: 540,  color: colors.blue },
  { id: 7,  x: 400,  y: 720,  color: colors.blue },
  { id: 8,  x: 700,  y: 820,  color: colors.blue },
  { id: 9,  x: 960,  y: 630,  color: colors.blue, pulse: true },
  { id: 10, x: 1220, y: 820,  color: colors.blue },
  { id: 11, x: 1520, y: 720,  color: colors.blue },
];

const EDGES = [
  { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 4 }, { from: 0, to: 5 },
  { from: 1, to: 3 }, { from: 1, to: 4 }, { from: 1, to: 7 },
  { from: 2, to: 5 }, { from: 2, to: 6 }, { from: 2, to: 11 },
  { from: 3, to: 7 }, { from: 4, to: 5 }, { from: 4, to: 9 },
  { from: 5, to: 9 }, { from: 7, to: 8 }, { from: 8, to: 9 },
  { from: 9, to: 10 }, { from: 9, to: 11 }, { from: 10, to: 11 },
];

const NODE_DISTANCES: Record<number, number> = {
  9: 0, 4: 1, 5: 1, 0: 2, 1: 2, 2: 2, 7: 3, 8: 3, 3: 4, 6: 3, 11: 2, 10: 3,
};

export const Scene04Broadcast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const txAppear = sec(5);
  const rippleStart = sec(15);
  const verifyStart = sec(30);
  const mempoolStart = sec(42);
  const captionStart = sec(52);

  const txScale = spring({ frame: Math.max(0, frame - txAppear), fps, config: standardSpring, from: 0, to: 1 });

  const rippleRadius = interpolate(frame - rippleStart, [0, fps * 4], [0, 900], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(frame - rippleStart, [0, 20, fps * 3, fps * 4], [0, 0.6, 0.2, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const mempoolOpacity = interpolate(frame - mempoolStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const getCheckOpacity = (nodeId: number) => {
    const dist = NODE_DISTANCES[nodeId] ?? 2;
    const checkStart = verifyStart + dist * 12;
    return interpolate(frame - checkStart, [0, 15], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
  };

  const getNodeColor = (nodeId: number) => {
    const dist = NODE_DISTANCES[nodeId] ?? 2;
    const checkStart = verifyStart + dist * 12;
    return frame > checkStart + 5 ? colors.green : colors.blue;
  };

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="Broadcast and Verification" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Ripple rings */}
        {frame > rippleStart && (
          <>
            <circle cx={960} cy={540} r={rippleRadius}
              fill="none" stroke={colors.blue} strokeWidth={2} opacity={rippleOpacity} />
            <circle cx={960} cy={540} r={rippleRadius * 0.6}
              fill="none" stroke={colors.blue} strokeWidth={1} opacity={rippleOpacity * 0.6} />
          </>
        )}

        <NetworkGraph
          nodes={NODES.map((n) => ({ ...n, color: getNodeColor(n.id) }))}
          edges={EDGES}
          nodeDelay={6}
          edgeDelay={3}
          nodeSize={20}
        />

        {/* Transaction packet at center */}
        <g transform={`translate(960, 540) scale(${txScale})`}>
          <rect x={-70} y={-40} width={140} height={80} rx={8}
            fill={colors.blockFace} stroke={colors.orange} strokeWidth={2} />
          <rect x={-70} y={-40} width={140} height={4} rx={2} fill={colors.orange} />
          <text x={0} y={-14} textAnchor="middle" fill={colors.textPrimary}
            fontFamily={fontFamily} fontSize={11} fontWeight={700}>
            Transaction
          </text>
          <text x={0} y={8} textAnchor="middle" fill={colors.orange}
            fontFamily={fontFamily} fontSize={10}>
            🔒 Signed
          </text>
          <text x={0} y={26} textAnchor="middle" fill={colors.textMono}
            fontFamily={fontFamily} fontSize={9}>
            0.45 BTC
          </text>
        </g>

        {/* Checkmarks on verified nodes */}
        {frame > verifyStart && NODES.map((node) => {
          const opacity = getCheckOpacity(node.id);
          if (opacity === 0) return null;
          return (
            <g key={node.id} transform={`translate(${node.x + 14}, ${node.y - 20})`} opacity={opacity}>
              <circle r={9} fill={colors.green} />
              <text textAnchor="middle" y={4} fill={colors.bg} fontSize={10} fontWeight={700}>✓</text>
            </g>
          );
        })}

        {/* Mempool box */}
        {frame > mempoolStart && (
          <g opacity={mempoolOpacity}>
            <rect x={720} y={920} width={480} height={80} rx={10}
              fill={colors.blockFace} stroke={colors.border} strokeWidth={1.5} />
            <text x={960} y={950} textAnchor="middle" fill={colors.textMono}
              fontFamily={fontFamily} fontSize={13} fontWeight={600}>
              Mempool — Pending Transactions
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={750 + i * 80} y={960} width={60} height={24} rx={4}
                fill={colors.amber} opacity={0.25} stroke={colors.amber} strokeWidth={1} />
            ))}
          </g>
        )}

        {/* Verify labels */}
        {frame > verifyStart + 30 && frame < captionStart && (
          <g opacity={interpolate(frame - (verifyStart + 30), [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            <text x={200} y={980} textAnchor="middle" fill={colors.green}
              fontFamily={fontFamily} fontSize={12}>
              Signature valid ✓
            </text>
            <text x={1720} y={980} textAnchor="middle" fill={colors.green}
              fontFamily={fontFamily} fontSize={12}>
              Funds sufficient ✓
            </text>
          </g>
        )}
      </svg>

      <Caption
        text="The network confirms the transaction is legitimate before it enters the queue for recording."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.blue}
      />
    </AbsoluteFill>
  );
};
