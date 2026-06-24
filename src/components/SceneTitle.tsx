import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";

const { fontFamily } = loadFont("normal", { weights: ["700"] });

export const SceneTitle: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 100, 130], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        fontFamily,
        fontSize: 52,
        fontWeight: 700,
        color: colors.textPrimary,
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        pointerEvents: "none",
      }}
    >
      {title}
    </div>
  );
};
