import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";

const { fontFamily } = loadFont("normal", { weights: ["400", "600"] });

interface CaptionProps {
  text: string;
  startFrame: number;
  endFrame: number;
  accent?: string;
}

export const Caption: React.FC<CaptionProps> = ({
  text,
  startFrame,
  endFrame,
  accent = colors.orange,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15, endFrame - 15, endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 72,
        left: 160,
        right: 160,
        textAlign: "center",
        opacity,
        fontFamily,
        fontSize: 28,
        fontWeight: 400,
        color: colors.textPrimary,
        lineHeight: 1.5,
        padding: "20px 40px",
        background: "rgba(13,17,23,0.85)",
        borderRadius: 12,
        borderLeft: `4px solid ${accent}`,
        backdropFilter: "blur(4px)",
      }}
    >
      {text}
    </div>
  );
};
