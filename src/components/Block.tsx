import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { standardSpring } from "../lib/springs";

const { fontFamily } = loadFont("normal", { weights: ["600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

interface BlockProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  label: string;
  hash?: string;
  delay?: number;
  accentColor?: string;
  confirmed?: boolean;
}

export const Block: React.FC<BlockProps> = ({
  x,
  y,
  width = 180,
  height = 120,
  label,
  hash,
  delay = 0,
  accentColor = colors.blue,
  confirmed = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: standardSpring,
    from: 0,
    to: 1,
  });

  const glowOpacity = confirmed
    ? interpolate(Math.max(0, frame - delay - 10), [0, 20], [0, 1], {
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      style={{ transformOrigin: `${width / 2}px ${height / 2}px` }}
    >
      {confirmed && (
        <rect
          x={-4}
          y={-4}
          width={width + 8}
          height={height + 8}
          rx={10}
          fill="none"
          stroke={colors.green}
          strokeWidth={2}
          opacity={glowOpacity}
          filter={`drop-shadow(0 0 8px ${colors.green})`}
        />
      )}
      <rect
        width={width}
        height={height}
        rx={8}
        fill={colors.blockFace}
        stroke={confirmed ? colors.green : colors.border}
        strokeWidth={1.5}
      />
      <rect
        width={width}
        height={4}
        rx={2}
        fill={accentColor}
        opacity={0.9}
      />
      <text
        x={width / 2}
        y={32}
        textAnchor="middle"
        fill={colors.textPrimary}
        fontFamily={fontFamily}
        fontSize={13}
        fontWeight={700}
      >
        {label}
      </text>
      {hash && (
        <text
          x={width / 2}
          y={54}
          textAnchor="middle"
          fill={colors.textMono}
          fontFamily={monoFamily}
          fontSize={9}
        >
          {hash}
        </text>
      )}
      {confirmed && (
        <text
          x={width / 2}
          y={height - 16}
          textAnchor="middle"
          fill={colors.green}
          fontFamily={fontFamily}
          fontSize={11}
          fontWeight={600}
          opacity={glowOpacity}
        >
          ✓ Confirmed
        </text>
      )}
    </g>
  );
};
