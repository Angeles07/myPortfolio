#!/usr/bin/env bash
# Regenerate root Muntasir_Utto_Angeles_CV.pdf from HTML/CSS (Long Bond 8.5×13 in).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/Muntasir_Utto_Angeles_CV.pdf"
HTML="file://${ROOT}/cv/index.html"
CHROME="${CHROME:-google-chrome}"

# Chrome can linger after writing the PDF; bound runtime and ignore the timeout exit.
timeout 45s "$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --run-all-compositor-stages-before-draw --virtual-time-budget=5000 \
  --print-to-pdf="$OUT" "$HTML" || true

python3 - <<PY
from pypdf import PdfReader
r = PdfReader("$OUT")
assert len(r.pages) >= 1
for i, p in enumerate(r.pages):
    w, h = float(p.mediabox.width), float(p.mediabox.height)
    print(f"page {i+1}: {w} x {h} pt")
    assert abs(w - 612) < 0.5 and abs(h - 936) < 0.5, (w, h)
    assert len((p.extract_text() or "").strip()) > 100
print("OK: Long Bond 612×936 pt, selectable text → $OUT")
PY
