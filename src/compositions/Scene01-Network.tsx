import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";
import { NetworkGraph } from "../components/NetworkGraph";

const { fontFamily } = loadFont("normal", { weights: ["400", "700"] });

const NODES = [
  { id: 0,  x: 960,  y: 200 },
  { id: 1,  x: 400,  y: 300 },
  { id: 2,  x: 1520, y: 300 },
  { id: 3,  x: 200,  y: 540 },
  { id: 4,  x: 700,  y: 450 },
  { id: 5,  x: 1220, y: 450 },
  { id: 6,  x: 1760, y: 540 },
  { id: 7,  x: 400,  y: 700 },
  { id: 8,  x: 700,  y: 800 },
  { id: 9,  x: 960,  y: 630 },
  { id: 10, x: 1220, y: 800 },
  { id: 11, x: 1520, y: 700 },
];

const EDGES = [
  { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 4 }, { from: 0, to: 5 },
  { from: 1, to: 3 }, { from: 1, to: 4 }, { from: 1, to: 7 },
  { from: 2, to: 5 }, { from: 2, to: 6 }, { from: 2, to: 11 },
  { from: 3, to: 7 },
  { from: 4, to: 5 }, { from: 4, to: 9 },
  { from: 5, to: 6 }, { from: 5, to: 9 },
  { from: 7, to: 8 }, { from: 7, to: 9 },
  { from: 8, to: 9 }, { from: 8, to: 10 },
  { from: 9, to: 10 }, { from: 9, to: 11 },
  { from: 10, to: 11 },
];

const LedgerIcon: React.FC<{ x: number; y: number; opacity: number }> = ({ x, y, opacity }) => (
  <g transform={`translate(${x - 28}, ${y - 36})`} opacity={opacity}>
    <rect width={56} height={72} rx={6} fill={colors.blockFace} stroke={colors.orange} strokeWidth={1.5} />
    {[12, 26, 40, 54].map((yy, i) => (
      <rect key={i} x={8} y={yy} width={40} height={4} rx={2} fill={colors.orange} opacity={0.5 - i * 0.1} />
    ))}
  </g>
);

const DataPacket: React.FC<{ progress: number; fromNode: number; toNode: number }> = ({
  progress, fromNode, toNode,
}) => {
  const a = NODES[fromNode];
  const b = NODES[toNode];
  const cx = a.x + (b.x - a.x) * progress;
  const cy = a.y + (b.y - a.y) * progress;
  return <circle cx={cx} cy={cy} r={5} fill={colors.orange} filter={`drop-shadow(0 0 6px ${colors.orange})`} />;
};

export const Scene01Network: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const networkStart = sec(5);
  const packetStart = sec(20);
  const ledgerStart = sec(35);
  const captionStart = sec(50);
  const captionEnd = sec(58);

  const ledgerOpacity = interpolate(frame - ledgerStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const ledgerScale = interpolate(frame - ledgerStart, [0, 15, 25, 30], [0, 1.15, 1.05, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const packetProgress = frame > packetStart
    ? ((frame - packetStart) % (fps * 3)) / (fps * 3)
    : 0;

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="What Is Bitcoin?" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>
        <NetworkGraph
          nodes={NODES.map((n, i) => ({ ...n, pulse: i === 9, color: colors.blue }))}
          edges={EDGES}
          nodeDelay={10}
          edgeDelay={5}
          nodeSize={22}
          baseDelay={networkStart}
        />

        {frame > packetStart && frame < ledgerStart && (
          <>
            <DataPacket progress={packetProgress} fromNode={1} toNode={4} />
            <DataPacket progress={(packetProgress + 0.33) % 1} fromNode={5} toNode={9} />
            <DataPacket progress={(packetProgress + 0.66) % 1} fromNode={11} toNode={2} />
          </>
        )}

        {frame > ledgerStart && (
          <g transform={`translate(960, 540) scale(${ledgerScale})`}
             style={{ transformOrigin: "0 0" }}>
            <circle r={60} fill={colors.bg} stroke={colors.blue} strokeWidth={1} opacity={0.6} />
            <LedgerIcon x={0} y={0} opacity={ledgerOpacity} />
          </g>
        )}
      </svg>

      {frame > networkStart && frame < captionStart && (
        <div style={{
          position: "absolute",
          top: 48,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontSize: 20,
          color: colors.textMono,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          opacity: interpolate(frame - networkStart, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}>
          Decentralized Network · No Central Authority
        </div>
      )}

      <Caption
        text="Bitcoin is a shared record — maintained by thousands of computers worldwide, with no central bank or authority."
        startFrame={captionStart}
        endFrame={captionEnd}
      />
    </AbsoluteFill>
  );
};
