#!/usr/bin/env bash
# Build a zero-flash, Safari-safe seamless 1080p hero video bundle (.mp4 + .webm + poster.webp)
# Usage: ./scripts/encode-seamless-loop.sh input_4k.mp4 ./public/loops/my-hero
set -euo pipefail

SRC="${1:?Usage: $0 <input.mp4> <output_dir>}"
OUT_DIR="${2:?Usage: $0 <input.mp4> <output_dir>}"
mkdir -p "$OUT_DIR"

DUR=$(ffprobe -v error -show_entries format=duration -of default=nk=1:nw=1 "$SRC")
XFADE="0.45"
OFFSET=$(awk "BEGIN { printf \"%.3f\", $DUR - 2 * $XFADE }")

# 1. Phase-locked 1080p H.264 MP4 fallback (yuv420p required for Safari/iOS)
ffmpeg -y -i "$SRC" -filter_complex \
  "[0:v]scale=1920:1080:flags=lanczos,fps=24,format=yuv420p,split=2[va][vb]; \
   [va]trim=start=${XFADE}:end=${DUR},setpts=PTS-STARTPTS[main]; \
   [vb]trim=start=0:end=${XFADE},setpts=PTS-STARTPTS[head]; \
   [main][head]xfade=transition=fade:duration=${XFADE}:offset=${OFFSET},format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -pix_fmt yuv420p -profile:v high -preset fast -crf 26 \
  -movflags +faststart "$OUT_DIR/loop.mp4"

# 2. Sub-1.5MB VP9 WebM primary stream
ffmpeg -y -i "$OUT_DIR/loop.mp4" \
  -an -c:v libvpx-vp9 -pix_fmt yuv420p -crf 35 -b:v 0 -row-mt 1 -cpu-used 3 \
  "$OUT_DIR/loop.webm"

# 3. Exact Frame-0 WebP poster (~50-160 KB, prevents black-frame flash)
ffmpeg -y -i "$OUT_DIR/loop.mp4" -frames:v 1 -c:v libwebp -quality 84 "$OUT_DIR/poster.webp"

echo "Built seamless hero bundle in $OUT_DIR:"
ls -lh "$OUT_DIR"
