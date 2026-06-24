import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring, gentleSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";
import { WalletIcon } from "../components/WalletIcon";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

const TxField: React.FC<{ label: string; value: string; y: number; delay: number; valueColor?: string }> = ({
  label, value, y, delay, valueColor = colors.textPrimary,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <g opacity={opacity}>
      <text x={20} y={y} fill={colors.textMono} fontFamily={fontFamily} fontSize={13} fontWeight={600} textAnchor="start">
        {label}:
      </text>
      <text x={110} y={y} fill={valueColor} fontFamily={monoFamily} fontSize={12} textAnchor="start">
        {value}
      </text>
    </g>
  );
};

export const Scene03Transaction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const walletAppear = sec(5);
  const txBuild = sec(15);
  const signingStart = sec(30);
  const sendStart = sec(40);
  const captionStart = sec(50);

  const packetScale = spring({
    frame: Math.max(0, frame - txBuild),
    fps, config: standardSpring, from: 0, to: 1,
  });

  const packetX = interpolate(frame - sendStart, [0, 40], [0, 520], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const trailOpacity = interpolate(frame - sendStart, [0, 10], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const isSigned = frame > signingStart + 20;

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="Creating a Transaction" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Sender wallet */}
        <WalletIcon x={360} y={540} label="Sender" address="1A2b3C...7G8h" delay={walletAppear} size={100} accentColor={colors.blue} />

        {/* Receiver wallet */}
        <WalletIcon x={1560} y={540} label="Receiver" address="9X8y7Z...2M3n" delay={walletAppear + 10} size={100} accentColor={colors.green} />

        {/* Transaction packet */}
        <g transform={`translate(${960 + packetX - 160}, 440) scale(${packetScale})`}>
          <rect width={320} height={200} rx={12}
            fill={colors.blockFace}
            stroke={isSigned ? colors.amber : colors.border}
            strokeWidth={isSigned ? 2.5 : 1.5}
          />
          <rect width={320} height={4} rx={2} fill={isSigned ? colors.amber : colors.blue} />

          <text x={160} y={30} textAnchor="middle" fill={colors.textPrimary}
            fontFamily={fontFamily} fontSize={14} fontWeight={700}>
            Transaction
          </text>

          <TxField label="From" value="1A2b3C4d...7G8h" y={65} delay={txBuild + 10} valueColor={colors.blue} />
          <TxField label="To" value="9X8y7Z2M...3n4O" y={92} delay={txBuild + 20} valueColor={colors.green} />
          <TxField label="Amount" value="0.45 BTC" y={119} delay={txBuild + 30} valueColor={colors.orange} />

          {/* Signed badge */}
          {isSigned && (
            <g>
              <rect x={90} y={140} width={140} height={36} rx={8}
                fill={colors.amber} opacity={0.15} stroke={colors.amber} strokeWidth={1.5} />
              <text x={160} y={163} textAnchor="middle" fill={colors.amber}
                fontFamily={fontFamily} fontSize={13} fontWeight={700}>
                🔒 Signed
              </text>
            </g>
          )}
        </g>

        {/* Signing indicator */}
        {frame > signingStart && frame < signingStart + 30 && (
          <text x={700} y={630} textAnchor="middle" fill={colors.amber}
            fontFamily={fontFamily} fontSize={13}
            opacity={interpolate(frame - signingStart, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            Private key signing...
          </text>
        )}

        {/* Send trail */}
        {frame > sendStart && (
          <line
            x1={870} y1={540}
            x2={870 + packetX * 0.6} y2={540}
            stroke={colors.orange} strokeWidth={2}
            strokeDasharray="8 4" opacity={trailOpacity * 0.5}
          />
        )}
      </svg>

      <Caption
        text="A transaction is a signed instruction — mathematically provable, but not tied to a real name."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.orange}
      />
    </AbsoluteFill>
  );
};
