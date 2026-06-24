# BTC Explained

An 8-scene animated explainer about how Bitcoin works, built for law enforcement training, briefings, and investigative education. Each scene is a 60-second Remotion composition (1920×1080, 30 fps) with on-screen captions. The final render is a silent ~8-minute video meant to be narrated live by a presenter.

## Audience

Educated investigators, analysts, supervisors, and prosecutors who need a clear, neutral overview of Bitcoin mechanics — not a deep technical or marketing pitch.

**Core message:** Bitcoin is a decentralized payment system with a public ledger. Addresses are pseudonymous, not anonymous. On-chain activity is traceable; linking an address to a person requires corroborating evidence and legal process.

## Scenes

| # | Composition ID | Topic |
|---|----------------|-------|
| 1 | `Scene01-Network` | What Bitcoin is — decentralized peer-to-peer network |
| 2 | `Scene02-Wallets` | Wallets hold keys, not coins |
| 3 | `Scene03-Transaction` | Creating and signing a transaction |
| 4 | `Scene04-Broadcast` | Broadcast and network verification |
| 5 | `Scene05-Blockchain` | Blocks and the public ledger |
| 6 | `Scene06-Confirmations` | Confirmations and irreversibility |
| 7 | `Scene07-Investigation` | Investigative view — tracing, clustering, attribution |
| 8 | `Scene08-Takeaway` | Key takeaways for investigators |

## Prerequisites

- **Node.js** 18+ (recommended)
- **npm**
- **FFmpeg** — required for `./render.sh` to concatenate scene MP4s into one file
- **Google Chrome** — optional; needed only for `remotion still` frame exports

## Quick start

```bash
npm install
npm start
```

Opens Remotion Studio at [http://localhost:3000](http://localhost:3000). Scrub through compositions, preview timing, and export individual frames or scenes.

## Rendering

**All 8 scenes + full concatenated video:**

```bash
./render.sh
```

Outputs per-scene MP4s and `out/BTC-Explained-Full.mp4`.

**Single scene:**

```bash
npx remotion render src/index.ts Scene04-Broadcast out/Scene04-Broadcast.mp4
```

**Single frame (visual check):**

```bash
npx remotion still src/index.ts Scene01-Network out/preview/scene01.png --frame=300
```

On macOS, if headless Chrome fails, pass an explicit browser path:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
npx remotion still src/index.ts Scene01-Network out/preview/scene01.png \
  --frame=300 --browser-executable="$CHROME"
```

**Type check:**

```bash
npx tsc --noEmit
```

## Project structure

```
src/
  index.ts              # Remotion entry point
  Root.tsx              # Registers all 8 compositions
  compositions/         # One file per scene (self-contained animation)
  components/           # Reusable SVG primitives (NetworkGraph, Block, WalletIcon, …)
  lib/
    colors.ts           # Design palette
    timing.ts           # sec() — seconds → frames
    springs.ts          # Shared spring configs
render.sh               # Batch render + FFmpeg concat
remotion.config.ts      # H.264, CRF 18, JPEG frames
```

## Design notes

- Dark background, high-contrast accents, infographic style — no crypto hype aesthetic
- All motion is frame-driven via `useCurrentFrame()`; scenes do not share state
- Google Fonts: Inter (UI) and JetBrains Mono (addresses, hashes)
- Each scene fades out over the last 2 seconds (58s–60s)

## Disclaimer

This project is **educational material only**. It does not constitute legal advice, operational guidance, or an endorsement of any investigative technique or vendor. Bitcoin addresses, transaction graphs, and block data shown in the animation are **fictional placeholders**.

## License

Source code in this repository is provided as-is for educational use.

This project depends on [Remotion](https://www.remotion.dev/), which has its own [license terms](https://www.remotion.dev/license). Review those terms before commercial redistribution of rendered video.
