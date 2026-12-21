#!/usr/bin/env bash
# Converts an image to a compact WebP: 2px border, 50% quality, normalised.
# Usage: scripts/convert_to_webp.sh path/to/image.jpg
set -euo pipefail

file="${1:?usage: convert_to_webp.sh <image>}"
echo "$file"
convert "$file" -border 2x2 -quality 50 -normalize "${file%.*}.webp"
