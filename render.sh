#!/bin/bash
set -e

SCENES=(
  "Scene01-Network"
  "Scene02-Wallets"
  "Scene03-Transaction"
  "Scene04-Broadcast"
  "Scene05-Blockchain"
  "Scene06-Confirmations"
  "Scene07-Investigation"
  "Scene08-Takeaway"
)

mkdir -p out

echo "=== Rendering 8 scenes ==="
for scene in "${SCENES[@]}"; do
  echo "→ Rendering $scene..."
  npx remotion render src/index.ts "$scene" "out/${scene}.mp4" \
    --codec=h264 \
    --image-format=jpeg \
    --jpeg-quality=90 \
    --concurrency=4
done

echo ""
echo "=== Concatenating into single file ==="
printf "file '%s'\n" out/Scene0*.mp4 > out/concat-list.txt
ffmpeg -y -f concat -safe 0 -i out/concat-list.txt -c copy out/BTC-Explained-Full.mp4

echo ""
echo "Done. Output files:"
ls -lh out/*.mp4
