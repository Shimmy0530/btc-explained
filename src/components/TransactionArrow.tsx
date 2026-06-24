import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";
import { standardSpring } from "../lib/springs";

const { fontFamily } = loadFont("normal", { weights: ["400", "600"] });

interface TransactionArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  amount?: string;
  delay?: number;
  color?: string;
  animated?: boolean;
}

export const TransactionArrow: React.FC<TransactionArrowProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  amount,
  delay = 0,
  color = colors.orange,
  animated = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animated
    ? spring({
        frame: Math.max(0, frame - delay),
        fps,
        config: standardSpring,
        from: 0,
        to: 1,
      })
    : 1;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);

  const cx = x1 + dx * progress;
  const cy = y1 + dy * progress;

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  const labelOpacity = interpolate(progress, [0.5, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={cx}
        y2={cy}
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        filter={`drop-shadow(0 0 4px ${color}80)`}
      />
      {progress > 0.05 && (
        <circle
          cx={cx}
          cy={cy}
          r={6}
          fill={color}
          filter={`drop-shadow(0 0 8px ${color})`}
        />
      )}
      {label && (
        <text
          x={midX}
          y={midY - 12}
          textAnchor="middle"
          fill={colors.textPrimary}
          fontFamily={fontFamily}
          fontSize={13}
          fontWeight={600}
          opacity={labelOpacity}
        >
          {label}
        </text>
      )}
      {amount && (
        <text
          x={midX}
          y={midY + 18}
          textAnchor="middle"
          fill={color}
          fontFamily={fontFamily}
          fontSize={16}
          fontWeight={600}
          opacity={labelOpacity}
        >
          {amount}
        </text>
      )}
    </g>
  );
};
