import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { standardSpring } from "../lib/springs";

const { fontFamily } = loadFont("normal", { weights: ["400"] });

interface AnimatedNodeProps {
  x: number;
  y: number;
  delay?: number;
  baseDelay?: number;
  size?: number;
  color?: string;
  label?: string;
  pulse?: boolean;
  glowIntensity?: number;
}

export const AnimatedNode: React.FC<AnimatedNodeProps> = ({
  x,
  y,
  delay = 0,
  baseDelay = 0,
  size = 22,
  color = colors.blue,
  label,
  pulse = false,
  glowIntensity = 0.4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const effectiveDelay = delay + baseDelay;

  const scale = spring({
    frame: Math.max(0, frame - effectiveDelay),
    fps,
    config: standardSpring,
    from: 0,
    to: 1,
  });

  const pulseScale = pulse
    ? 1 + 0.08 * Math.sin((frame / fps) * Math.PI * 2)
    : 1;

  const labelOpacity = interpolate(frame - effectiveDelay, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        r={size * scale * pulseScale}
        fill={color}
        opacity={0.15}
      />
      <circle
        r={(size * 0.55) * scale * pulseScale}
        fill={color}
        filter={`drop-shadow(0 0 ${size * glowIntensity}px ${color})`}
      />
      {label && (
        <text
          textAnchor="middle"
          y={size + 18}
          fill={colors.textMono}
          fontFamily={fontFamily}
          fontSize={11}
          opacity={labelOpacity}
        >
          {label}
        </text>
      )}
    </g>
  );
};
