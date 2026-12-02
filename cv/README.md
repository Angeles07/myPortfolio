# CV source (Modern Split · Long Bond)

Editable HTML/CSS source for `Muntasir_Utto_Angeles_CV.pdf`.

- Page size: Long Bond **8.5 × 13 in** (612 × 936 pt)
- Design: dark-navy left sidebar + white main column
- Output: selectable-text PDF via Chromium headless print

## Regenerate PDF

From the repository root:

```bash
google-chrome --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=Muntasir_Utto_Angeles_CV.pdf \
  "file://$(pwd)/cv/index.html"
```

Then confirm page size is 612 × 936 pt (for example with `pdfinfo` or a PDF library).

Portfolio download links point at the root file `Muntasir_Utto_Angeles_CV.pdf`.
