import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

const LockIcon: React.FC<{ x: number; y: number; size: number; color: string; locked: boolean; opacity: number }> = ({
  x, y, size, color, locked, opacity,
}) => {
  const shackleY = locked ? 0 : -size * 0.3;
  return (
    <g transform={`translate(${x - size / 2}, ${y - size / 2})`} opacity={opacity}>
      <rect x={0} y={size * 0.35} width={size} height={size * 0.6} rx={size * 0.1}
        fill={color} opacity={0.2} stroke={color} strokeWidth={2} />
      <rect x={size * 0.35} y={size * 0.55} width={size * 0.3} height={size * 0.25} rx={size * 0.05}
        fill={colors.bg} />
      <path
        d={`M ${size * 0.25} ${size * 0.35 + shackleY}
           a ${size * 0.25} ${size * 0.28} 0 0 1 ${size * 0.5} 0
           v ${size * 0.2 - shackleY}`}
        fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round"
        style={{ transition: "all 0.3s" }}
      />
    </g>
  );
};

export const Scene02Wallets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const walletStart = sec(5);
  const openStart = sec(15);
  const signingStart = sec(28);
  const coinsStart = sec(40);
  const captionStart = sec(50);

  const walletScale = spring({ frame: Math.max(0, frame - walletStart), fps, config: standardSpring, from: 0, to: 1 });
  const lidAngle = interpolate(frame - openStart, [0, 20], [0, -35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const itemsOpacity = interpolate(frame - openStart, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signingPulse = frame > signingStart ? 0.5 + 0.5 * Math.sin(((frame - signingStart) / fps) * Math.PI * 4) : 0;
  const coinsOpacity = interpolate(frame - coinsStart, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const locked = frame < signingStart + 15;

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="Wallets and Keys" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Background network hint for coins-on-network concept */}
        {frame > coinsStart && (
          <g opacity={coinsOpacity * 0.4}>
            {[200, 400, 1520, 1720, 960, 200, 1720].map((cx, i) => (
              <circle key={i} cx={cx} cy={[200, 900, 200, 900, 900, 550, 550][i]} r={4}
                fill={colors.orange} filter={`drop-shadow(0 0 6px ${colors.orange})`} />
            ))}
            {[[200, 960], [960, 1720], [200, 1720], [400, 1520]].map(([a, b], i) => (
              <line key={i} x1={[200, 960, 200, 400][i]} y1={[550, 900, 200, 900][i]}
                x2={[960, 1720, 1720, 1520][i]} y2={[900, 550, 900, 200][i]}
                stroke={colors.orange} strokeWidth={0.8} strokeOpacity={0.3} />
            ))}
          </g>
        )}

        {/* Wallet body */}
        <g transform={`translate(960, 500) scale(${walletScale})`} style={{ transformOrigin: "0 0" }}>
          {/* Lid */}
          <g transform={`rotate(${lidAngle}, 0, -80)`}>
            <path d="M -100 -80 L 100 -80 L 100 -40 Q 100 -30 90 -30 L -90 -30 Q -100 -30 -100 -40 Z"
              fill={colors.blockFace} stroke={colors.blue} strokeWidth={2} />
          </g>
          {/* Body */}
          <rect x={-100} y={-30} width={200} height={130} rx={10}
            fill={colors.blockFace} stroke={colors.blue} strokeWidth={2} />
          {/* Clasp */}
          <rect x={60} y={10} width={50} height={40} rx={8}
            fill={colors.bg} stroke={colors.blue} strokeWidth={1.5} />
          <circle cx={85} cy={30} r={6} fill={colors.blue} />
        </g>

        {/* Private Key — left */}
        <g opacity={itemsOpacity}>
          <g transform={`translate(520, 420)`}>
            <rect x={-130} y={-90} width={260} height={180} rx={12}
              fill={colors.blockFace} stroke={colors.amber} strokeWidth={2} />
            <rect x={-130} y={-90} width={260} height={4} rx={2} fill={colors.amber} />
            <LockIcon x={0} y={-15} size={52} color={colors.amber} locked={locked} opacity={1} />
            <text x={0} y={52} textAnchor="middle" fill={colors.amber} fontFamily={fontFamily} fontSize={15} fontWeight={700}>
              Private Key
            </text>
            <text x={0} y={74} textAnchor="middle" fill={colors.textMono} fontFamily={fontFamily} fontSize={11}>
              Never shared
            </text>
            {/* Glow on signing */}
            {frame > signingStart && (
              <rect x={-130} y={-90} width={260} height={180} rx={12}
                fill="none" stroke={colors.amber} strokeWidth={3}
                opacity={signingPulse}
                filter={`drop-shadow(0 0 12px ${colors.amber})`} />
            )}
          </g>

          {/* Public Address — right */}
          <g transform={`translate(1400, 420)`}>
            <rect x={-130} y={-90} width={260} height={180} rx={12}
              fill={colors.blockFace} stroke={colors.blue} strokeWidth={2} />
            <rect x={-130} y={-90} width={260} height={4} rx={2} fill={colors.blue} />
            <text x={0} y={-20} textAnchor="middle" fill={colors.blue} fontFamily={fontFamily} fontSize={13} fontWeight={700}>
              Public Address
            </text>
            <text x={0} y={10} textAnchor="middle" fill={colors.textMono} fontFamily={monoFamily} fontSize={10}>
              1A2b3C4d5E6f7G8h
            </text>
            <text x={0} y={30} textAnchor="middle" fill={colors.textMono} fontFamily={monoFamily} fontSize={10}>
              9I0j1K2l3M4n5O6p
            </text>
            <text x={0} y={52} textAnchor="middle" fill={colors.blue} fontFamily={fontFamily} fontSize={15} fontWeight={700}>
              Public Address
            </text>
            <text x={0} y={74} textAnchor="middle" fill={colors.textMono} fontFamily={fontFamily} fontSize={11}>
              Shared to receive funds
            </text>
          </g>

          {/* Dotted line from key to wallet center */}
          {frame > signingStart && (
            <>
              <line x1={650} y1={420} x2={860} y2={480} stroke={colors.amber}
                strokeWidth={1.5} strokeDasharray="6 4" opacity={signingPulse * 0.8} />
              <text x={760} y={470} textAnchor="middle" fill={colors.amber}
                fontFamily={fontFamily} fontSize={12} opacity={signingPulse}>
                Signs transactions
              </text>
            </>
          )}
        </g>

        {/* Coins on network label */}
        {frame > coinsStart && (
          <g opacity={coinsOpacity}>
            <text x={960} y={980} textAnchor="middle" fill={colors.textMono}
              fontFamily={fontFamily} fontSize={18}>
              Bitcoin exists on the network — not inside the wallet
            </text>
          </g>
        )}
      </svg>

      <Caption
        text="A wallet holds keys, not Bitcoin. Whoever controls the private key controls the funds."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.amber}
      />
    </AbsoluteFill>
  );
};
