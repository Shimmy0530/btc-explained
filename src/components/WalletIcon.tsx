import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { standardSpring } from "../lib/springs";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

interface WalletIconProps {
  x: number;
  y: number;
  label?: string;
  address?: string;
  delay?: number;
  size?: number;
  accentColor?: string;
}

export const WalletIcon: React.FC<WalletIconProps> = ({
  x,
  y,
  label,
  address,
  delay = 0,
  size = 80,
  accentColor = colors.blue,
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

  const labelOpacity = interpolate(Math.max(0, frame - delay), [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const w = size;
  const h = size * 0.7;

  return (
    <g transform={`translate(${x - w / 2}, ${y - h / 2}) scale(${scale})`}
       style={{ transformOrigin: `${w / 2}px ${h / 2}px` }}>
      <rect
        width={w}
        height={h}
        rx={10}
        fill={colors.blockFace}
        stroke={accentColor}
        strokeWidth={2}
      />
      <rect
        x={w * 0.6}
        y={h * 0.3}
        width={w * 0.35}
        height={h * 0.4}
        rx={6}
        fill={colors.bg}
        stroke={accentColor}
        strokeWidth={1.5}
      />
      <circle
        cx={w * 0.77}
        cy={h * 0.5}
        r={4}
        fill={accentColor}
      />
      {label && (
        <text
          x={w / 2}
          y={h + 28}
          textAnchor="middle"
          fill={colors.textPrimary}
          fontFamily={fontFamily}
          fontSize={16}
          fontWeight={700}
          opacity={labelOpacity}
        >
          {label}
        </text>
      )}
      {address && (
        <text
          x={w / 2}
          y={h + 48}
          textAnchor="middle"
          fill={colors.textMono}
          fontFamily={monoFamily}
          fontSize={10}
          opacity={labelOpacity}
        >
          {address}
        </text>
      )}
    </g>
  );
};
