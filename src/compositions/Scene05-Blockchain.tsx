import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";
import { Block } from "../components/Block";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });
const { fontFamily: monoFamily } = loadMono("normal", { weights: ["400"] });

const EXISTING_BLOCKS = [
  { label: "Block #840,000", hash: "0000a3f2...b81c", x: 160, accentColor: colors.blue },
  { label: "Block #840,001", hash: "0000f7d9...c43a", x: 380, accentColor: colors.blue },
  { label: "Block #840,002", hash: "00001a8e...d96f", x: 600, accentColor: colors.blue },
];

const HEX_CHARS = "0123456789abcdef";
const pseudoHex = (seed: number, len: number) =>
  Array.from({ length: len }, (_, i) => HEX_CHARS[(seed * 7 + i * 13) % 16]).join("");

export const Scene05Blockchain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mempoolStart = sec(5);
  const minerStart = sec(15);
  const sealStart = sec(28);
  const chainStart = sec(38);
  const captionStart = sec(50);

  const mempoolOpacity = interpolate(frame - mempoolStart, [0, 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const minerScale = spring({ frame: Math.max(0, frame - minerStart), fps, config: standardSpring, from: 0, to: 1 });

  const txPulled = interpolate(frame - minerStart, [0, fps * 1.5], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const hashScroll = frame > sealStart
    ? Math.floor((frame - sealStart) / 2) % 32
    : -1;

  const hashResolvedProgress = interpolate(frame - (sealStart + fps), [0, 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const newBlockX = interpolate(frame - chainStart, [0, fps * 1.2], [1600, 840], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const chainLinkOpacity = interpolate(frame - chainStart, [fps * 0.8, fps * 1.2], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const existingBlocksOpacity = interpolate(frame - chainStart, [0, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const validatorOpacity = interpolate(frame - chainStart, [0, 20], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const isSealed = frame > sealStart + fps;

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="The Blockchain" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>

        {/* Mempool — pending transactions left side */}
        <g opacity={mempoolOpacity}>
          <text x={260} y={380} textAnchor="middle" fill={colors.textMono}
            fontFamily={fontFamily} fontSize={13} fontWeight={600} letterSpacing="0.1em">
            MEMPOOL
          </text>
          {[0, 1, 2, 3, 4].map((i) => {
            const pulled = txPulled > (i / 5) && frame > minerStart;
            const txOpacity = pulled ? interpolate(txPulled - i / 5, [0, 0.2], [1, 0], { extrapolateRight: "clamp" }) : 1;
            return (
              <g key={i} opacity={txOpacity}>
                <rect x={100 + (i % 3) * 90} y={410 + Math.floor(i / 3) * 70} width={70} height={50} rx={6}
                  fill={colors.blockFace} stroke={colors.amber} strokeWidth={1} />
                <text x={135 + (i % 3) * 90} y={442 + Math.floor(i / 3) * 70} textAnchor="middle"
                  fill={colors.amber} fontFamily={monoFamily} fontSize={9}>
                  TX {i + 1}
                </text>
              </g>
            );
          })}
        </g>

        {/* Miner / Validator node */}
        <g transform={`translate(700, 540) scale(${minerScale})`} style={{ transformOrigin: "0 0" }} opacity={validatorOpacity}>
          <circle r={60} fill={colors.blockFace} stroke={colors.blue} strokeWidth={2} />
          <text textAnchor="middle" y={-10} fill={colors.blue} fontFamily={fontFamily} fontSize={12} fontWeight={700}>
            Validator
          </text>
          <text textAnchor="middle" y={10} fill={colors.textMono} fontFamily={fontFamily} fontSize={10}>
            Node
          </text>
          {/* Collecting arrows */}
          {frame > minerStart && txPulled < 1 && (
            <line x1={-60} y1={0} x2={-220} y2={-80}
              stroke={colors.amber} strokeWidth={1.5} strokeDasharray="6 3"
              opacity={0.6} />
          )}
        </g>

        {/* New block being assembled */}
        {frame > minerStart + 10 && (
          <g transform={`translate(${newBlockX}, 480)`}>
            <rect width={220} height={180} rx={10}
              fill={colors.blockFace}
              stroke={isSealed ? colors.orange : colors.border}
              strokeWidth={isSealed ? 2.5 : 1.5} />
            <rect width={220} height={4} rx={2} fill={isSealed ? colors.orange : colors.blue} />

            <text x={110} y={30} textAnchor="middle" fill={colors.textPrimary}
              fontFamily={fontFamily} fontSize={13} fontWeight={700}>
              Block #840,003
            </text>

            {/* Transactions inside block */}
            {[0, 1, 2].map((i) => {
              const appear = interpolate(txPulled - i * 0.25, [0, 0.15], [0, 1], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              });
              return (
                <g key={i} opacity={appear}>
                  <rect x={16} y={44 + i * 30} width={188} height={22} rx={4}
                    fill={colors.amber} opacity={0.12} stroke={colors.amber} strokeWidth={0.8} />
                  <text x={110} y={59 + i * 30} textAnchor="middle" fill={colors.textMono}
                    fontFamily={monoFamily} fontSize={9}>
                    {pseudoHex(i * 3, 24)}
                  </text>
                </g>
              );
            })}

            {/* Hash scrolling or resolved */}
            <rect x={0} y={142} width={220} height={38} rx={4} fill={colors.bg} opacity={0.5} />
            {hashScroll >= 0 && !isSealed && (
              <text x={110} y={165} textAnchor="middle" fill={colors.textMono}
                fontFamily={monoFamily} fontSize={9} opacity={0.8}>
                {pseudoHex(hashScroll, 28)}
              </text>
            )}
            {isSealed && (
              <text x={110} y={165} textAnchor="middle" fill={colors.orange}
                fontFamily={monoFamily} fontSize={9}>
                0000f3a1{pseudoHex(42, 12)}
              </text>
            )}
          </g>
        )}

        {/* Chain of existing blocks */}
        {frame > chainStart && (
          <g opacity={existingBlocksOpacity}>
            {EXISTING_BLOCKS.map((b, i) => (
              <Block
                key={i}
                x={b.x}
                y={480}
                width={200}
                height={120}
                label={b.label}
                hash={b.hash}
                accentColor={b.accentColor}
              />
            ))}

            {/* Chain connectors */}
            {[380, 600].map((x, i) => (
              <g key={i}>
                <line x1={x - 20} y1={540} x2={x} y2={540}
                  stroke={colors.border} strokeWidth={2} />
                <polygon points={`${x},535 ${x},545 ${x + 8},540`} fill={colors.border} />
              </g>
            ))}

            {/* New block connector */}
            <line x1={800} y1={540} x2={Math.min(newBlockX, 840)} y2={540}
              stroke={colors.orange} strokeWidth={2} opacity={chainLinkOpacity} />
          </g>
        )}

        {/* Public ledger label */}
        {frame > chainStart + fps && (
          <text x={960} y={760} textAnchor="middle" fill={colors.textMono}
            fontFamily={fontFamily} fontSize={16} letterSpacing="0.12em"
            opacity={interpolate(frame - (chainStart + fps), [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            PUBLIC LEDGER · IMMUTABLE · TRANSPARENT
          </text>
        )}
      </svg>

      <Caption
        text="Once recorded in a block, the transaction becomes part of a permanent, public ledger."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.orange}
      />
    </AbsoluteFill>
  );
};
