import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring, gentleSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });

interface TakeawayRowProps {
  icon: string;
  text: string;
  delay: number;
  iconColor: string;
}

const TakeawayRow: React.FC<TakeawayRowProps> = ({ icon, text, delay, iconColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame: Math.max(0, frame - delay), fps, config: standardSpring, from: 0, to: 1 });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const translateX = interpolate(frame - delay, [0, 20], [-60, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 32,
      opacity,
      transform: `translateX(${translateX}px)`,
      marginBottom: 36,
    }}>
      <div style={{
        width: 72,
        height: 72,
        borderRadius: "50%",
        background: `${iconColor}18`,
        border: `2px solid ${iconColor}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 30,
        flexShrink: 0,
        transform: `scale(${scale})`,
        filter: `drop-shadow(0 0 8px ${iconColor}60)`,
      }}>
        {icon}
      </div>
      <div style={{
        fontFamily,
        fontSize: 28,
        fontWeight: 600,
        color: colors.textPrimary,
        lineHeight: 1.3,
      }}>
        {text}
      </div>
    </div>
  );
};

const ROWS = [
  { icon: "📋", text: "Transactions are public and permanent", delay: sec(5),  color: colors.blue },
  { icon: "🎭", text: "Addresses are pseudonymous, not anonymous",   delay: sec(15), color: colors.amber },
  { icon: "🔍", text: "Flows can be traced; clusters can be identified", delay: sec(25), color: colors.orange },
  { icon: "⚖️", text: "Attribution requires corroboration: exchanges, IP logs, legal process", delay: sec(35), color: colors.green },
];

export const Scene08Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const finalTextStart = sec(45);
  const captionFade = sec(55);

  const rowsFadeOut = interpolate(frame, [finalTextStart - 10, finalTextStart], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const finalOpacity = interpolate(frame - finalTextStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const finalScale = spring({
    frame: Math.max(0, frame - finalTextStart),
    fps,
    config: gentleSpring,
    from: 0.92,
    to: 1,
  });

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="Key Takeaways" />

      {/* Rows */}
      <div style={{
        position: "absolute",
        top: 200,
        left: 240,
        right: 240,
        opacity: rowsFadeOut,
      }}>
        {ROWS.map((row, i) => (
          <TakeawayRow
            key={i}
            icon={row.icon}
            text={row.text}
            delay={row.delay}
            iconColor={row.color}
          />
        ))}
      </div>

      {/* Final statement */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: finalOpacity,
        transform: `scale(${finalScale})`,
      }}>
        <svg width={1920} height={2} style={{ position: "absolute", top: "38%" }}>
          <line x1={320} y1={0} x2={1600} y2={0}
            stroke={colors.orange} strokeWidth={1.5} opacity={0.4} />
        </svg>

        <div style={{
          fontFamily,
          fontSize: 44,
          fontWeight: 700,
          color: colors.textPrimary,
          textAlign: "center",
          lineHeight: 1.3,
          maxWidth: 1200,
          letterSpacing: "-0.01em",
        }}>
          Bitcoin is not invisible money.
        </div>

        <div style={{
          fontFamily,
          fontSize: 44,
          fontWeight: 700,
          color: colors.orange,
          textAlign: "center",
          lineHeight: 1.3,
          maxWidth: 1200,
          marginTop: 16,
          letterSpacing: "-0.01em",
          filter: `drop-shadow(0 0 20px ${colors.orange}60)`,
        }}>
          It is a permanent public record.
        </div>

        <svg width={1920} height={2} style={{ position: "absolute", top: "62%" }}>
          <line x1={320} y1={0} x2={1600} y2={0}
            stroke={colors.orange} strokeWidth={1.5} opacity={0.4} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
