import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { colors } from "../lib/colors";
import { sec } from "../lib/timing";
import { standardSpring, gentleSpring } from "../lib/springs";
import { SceneTitle } from "../components/SceneTitle";
import { Caption } from "../components/Caption";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"] });

const BLOCK_W = 160;
const BLOCK_H = 110;
const BLOCK_GAP = 24;
const CHAIN_Y = 420;

interface ChainBlockProps {
  index: number;
  label: string;
  isTx: boolean;
  confirmationNumber?: number;
  delay: number;
}

const ChainBlock: React.FC<ChainBlockProps> = ({ index, label, isTx, confirmationNumber, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const x = 120 + index * (BLOCK_W + BLOCK_GAP);

  const scaleIn = spring({ frame: Math.max(0, frame - delay), fps, config: standardSpring, from: 0, to: 1 });

  const isConfirmed = confirmationNumber !== undefined && confirmationNumber >= 6;
  const glowOpacity = isConfirmed
    ? interpolate(Math.max(0, frame - delay - 10), [0, 20], [0, 1], { extrapolateRight: "clamp" })
    : 0;

  let borderColor = colors.border;
  let accentColor = colors.blue;
  if (isTx) {
    if (confirmationNumber === undefined) { borderColor = colors.orange; accentColor = colors.orange; }
    else if (confirmationNumber < 2) { borderColor = colors.amber; accentColor = colors.amber; }
    else if (confirmationNumber < 6) { borderColor = colors.orange; accentColor = colors.orange; }
    else { borderColor = colors.green; accentColor = colors.green; }
  }

  return (
    <g transform={`translate(${x}, ${CHAIN_Y}) scale(${scaleIn})`}
       style={{ transformOrigin: `${BLOCK_W / 2}px ${BLOCK_H / 2}px` }}>
      {/* Glow border for confirmed tx */}
      {glowOpacity > 0 && isTx && (
        <rect x={-4} y={-4} width={BLOCK_W + 8} height={BLOCK_H + 8} rx={10}
          fill="none" stroke={colors.green} strokeWidth={2.5} opacity={glowOpacity}
          filter={`drop-shadow(0 0 10px ${colors.green})`} />
      )}
      <rect width={BLOCK_W} height={BLOCK_H} rx={8}
        fill={colors.blockFace} stroke={borderColor} strokeWidth={isTx ? 2 : 1.5} />
      <rect width={BLOCK_W} height={4} rx={2} fill={accentColor} />
      <text x={BLOCK_W / 2} y={28} textAnchor="middle" fill={colors.textPrimary}
        fontFamily={fontFamily} fontSize={11} fontWeight={700}>
        {label}
      </text>
      {isTx && confirmationNumber !== undefined && (
        <text x={BLOCK_W / 2} y={BLOCK_H - 14} textAnchor="middle"
          fill={isConfirmed ? colors.green : colors.amber}
          fontFamily={fontFamily} fontSize={10} fontWeight={600}>
          {isConfirmed ? "✓ Final" : `${confirmationNumber} conf.`}
        </text>
      )}
    </g>
  );
};

const CONF_TIMESTAMPS = ["~0 min", "~10 min", "~20 min", "~30 min", "~40 min", "~50 min", "~60 min"];

export const Scene06Confirmations: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chainInitialStart = sec(5);
  const blocksStart = sec(15);
  const captionStart = sec(50);

  const confirmsVisible = Math.max(
    0,
    Math.floor((frame - blocksStart) / (fps * 1.5))
  );

  const confirmedFully = confirmsVisible >= 6;

  const solidifyScale = confirmedFully
    ? spring({ frame: Math.max(0, frame - (blocksStart + fps * 9)), fps, config: gentleSpring, from: 1, to: 1.05 })
    : 1;

  const counterOpacity = interpolate(frame - blocksStart, [0, 10], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const finalTextOpacity = confirmedFully
    ? interpolate(frame - (blocksStart + fps * 9.5), [0, 20], [0, 1], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
      })
    : 0;

  const fadeOut = interpolate(frame, [sec(58), sec(60)], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const txBlockX = 120 + 2 * (BLOCK_W + BLOCK_GAP);

  return (
    <AbsoluteFill style={{ background: colors.bg, opacity: fadeOut }}>
      <SceneTitle title="Confirmations" />

      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>

        {/* Prior blocks (gray) */}
        {frame > chainInitialStart && (
          <>
            <ChainBlock index={0} label="Block #840,001" isTx={false} delay={chainInitialStart} />
            <ChainBlock index={1} label="Block #840,002" isTx={false} delay={chainInitialStart + 10} />
          </>
        )}

        {/* Transaction block */}
        {frame > chainInitialStart + 20 && (
          <g transform={`scale(${solidifyScale})`} style={{ transformOrigin: `${txBlockX + BLOCK_W / 2}px ${CHAIN_Y + BLOCK_H / 2}px` }}>
            <ChainBlock
              index={2}
              label="Block #840,003"
              isTx={true}
              confirmationNumber={confirmsVisible}
              delay={chainInitialStart + 20}
            />
            {/* TX label */}
            <text x={txBlockX + BLOCK_W / 2} y={CHAIN_Y + BLOCK_H + 26} textAnchor="middle"
              fill={colors.orange} fontFamily={fontFamily} fontSize={12} fontWeight={700}>
              ← Your Transaction
            </text>
          </g>
        )}

        {/* Subsequent blocks */}
        {[3, 4, 5, 6, 7, 8].map((i) => {
          const blockIndex = i;
          const blockDelay = blocksStart + (i - 3) * fps * 1.5;
          if (frame < blockDelay) return null;
          return (
            <ChainBlock
              key={i}
              index={blockIndex}
              label={`Block #840,${String(3 + (i - 2)).padStart(3, "0")}`}
              isTx={false}
              delay={blockDelay}
            />
          );
        })}

        {/* Chain connectors */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const connX = 120 + i * (BLOCK_W + BLOCK_GAP) - BLOCK_GAP;
          const connDelay = i <= 2 ? chainInitialStart + (i - 1) * 10 : blocksStart + (i - 3) * fps * 1.5;
          const connOpacity = interpolate(frame - connDelay, [5, 20], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          return (
            <line key={i} x1={connX} y1={CHAIN_Y + BLOCK_H / 2}
              x2={connX + BLOCK_GAP} y2={CHAIN_Y + BLOCK_H / 2}
              stroke={colors.border} strokeWidth={2} opacity={connOpacity} />
          );
        })}

        {/* Confirmation counter */}
        {frame > blocksStart && (
          <g opacity={counterOpacity}>
            <rect x={680} y={600} width={560} height={120} rx={14}
              fill={colors.blockFace} stroke={confirmedFully ? colors.green : colors.amber} strokeWidth={2} />
            <text x={960} y={645} textAnchor="middle" fill={colors.textMono}
              fontFamily={fontFamily} fontSize={14} letterSpacing="0.08em">
              CONFIRMATIONS
            </text>
            <text x={960} y={700} textAnchor="middle"
              fill={confirmedFully ? colors.green : colors.amber}
              fontFamily={fontFamily} fontSize={48} fontWeight={700}>
              {Math.min(confirmsVisible, 6)}
            </text>
            <text x={1070} y={700} fill={colors.textMono} fontFamily={fontFamily} fontSize={18}>
              / 6
            </text>
            <text x={960} y={730} textAnchor="middle" fill={colors.textMono}
              fontFamily={fontFamily} fontSize={12}>
              {CONF_TIMESTAMPS[Math.min(confirmsVisible, 6)]} elapsed
            </text>
          </g>
        )}

        {/* Final confirmation text */}
        <text x={960} y={840} textAnchor="middle" fill={colors.green}
          fontFamily={fontFamily} fontSize={22} fontWeight={700} opacity={finalTextOpacity}
          filter={`drop-shadow(0 0 12px ${colors.green})`}>
          Widely accepted as final
        </text>
      </svg>

      <Caption
        text="Each new block makes the transaction harder to alter. After six confirmations, reversal is practically impossible."
        startFrame={captionStart}
        endFrame={sec(58)}
        accent={colors.green}
      />
    </AbsoluteFill>
  );
};
