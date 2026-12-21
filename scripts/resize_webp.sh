#!/usr/bin/env bash
# Shrinks an image in place to at most 480,000 pixels, keeping its aspect ratio.
# Usage: scripts/resize_webp.sh path/to/image.webp
set -euo pipefail

file="${1:?usage: resize_webp.sh <image>}"
echo "$file"
tmp="${file%.*}.small.webp"
convert "$file" -resize '480000@>' "$tmp"
mv "$tmp" "$file"
