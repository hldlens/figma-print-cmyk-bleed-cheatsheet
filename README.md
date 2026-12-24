# Figma 300 DPI Print Size, Bleed & CMYK PDF Cheatsheet

A practical, copy-ready prepress reference for designers and teams preparing flyers, brochures, posters, business cards, and multi-page catalogs in **Figma**.

- **Interactive Calculator (free, no signup, 12 languages):** [Figma Print Size, DPI & Bleed Calculator](https://www.hldlens.com/tools/print-size-calculator)
- **Machine-Readable Datasets:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Step-by-Step Guide:** [How to Export 300 DPI CMYK PDF with Bleed & Crop Marks in Figma](https://www.hldlens.com/guides/figma-cmyk-print-pdf)

---

## 1. Exact Pixel Conversion Formulas

Figma frames work in RGB pixels where `1 px = 1 pt` at **72 DPI**. To design a print-ready artboard at **300 DPI** (or 150 DPI for drafts and large-format banners):

```text
trim_px            = round((millimeters / 25.4) * DPI)
bleed_px_per_side  = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

Common bleed pixel offsets at **300 DPI**:

| Standard Bleed | Millimeters | Inches | Pixels per Side (300 DPI) | Total Added to Width & Height |
| --- | --- | --- | --- | --- |
| **ISO / EU / Asia standard** | `3 mm` | `0.118 in` | **`35 px`** | `+70 px` |
| **US / North America standard** | `3.175 mm` | `0.125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Heavy stock / packaging** | `5 mm` | `0.197 in` | **`59 px`** | `+118 px` |

> Tip: Need a custom paper size (up to 5,000 mm), landscape toggle, or instant copy button? Use the free [Figma Print Size & Bleed Calculator](https://www.hldlens.com/tools/print-size-calculator).

---

## 2. Standard ISO, ANSI, Card & Poster Pixel Table (72 / 150 / 300 DPI)

| Paper Format | Physical Size (mm) | Physical Size (in) | 72 DPI (Figma 1×) | 150 DPI | 300 DPI Trim | 300 DPI + 3 mm Bleed | 300 DPI + 0.125 in Bleed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **ISO A0** | 841 × 1189 mm | 33.11 × 46.81 in | 2,384 × 3,370 px | 4,967 × 7,022 px | **9,933 × 14,043 px** | 10,003 × 14,113 px | 10,009 × 14,119 px |
| **ISO A1** | 594 × 841 mm | 23.39 × 33.11 in | 1,684 × 2,384 px | 3,508 × 4,967 px | **7,016 × 9,933 px** | 7,086 × 10,003 px | 7,092 × 10,009 px |
| **ISO A2** | 420 × 594 mm | 16.54 × 23.39 in | 1,191 × 1,684 px | 2,480 × 3,508 px | **4,961 × 7,016 px** | 5,031 × 7,086 px | 5,037 × 7,092 px |
| **ISO A3** | 297 × 420 mm | 11.69 × 16.54 in | 842 × 1,191 px | 1,754 × 2,480 px | **3,508 × 4,961 px** | 3,578 × 5,031 px | 3,584 × 5,037 px |
| **ISO A4** | 210 × 297 mm | 8.27 × 11.69 in | 595 × 842 px | 1,240 × 1,754 px | **2,480 × 3,508 px** | 2,550 × 3,578 px | 2,556 × 3,584 px |
| **ISO A5** | 148 × 210 mm | 5.83 × 8.27 in | 420 × 595 px | 874 × 1,240 px | **1,748 × 2,480 px** | 1,818 × 2,550 px | 1,824 × 2,556 px |
| **ISO A6** | 105 × 148 mm | 4.13 × 5.83 in | 298 × 420 px | 620 × 874 px | **1,240 × 1,748 px** | 1,310 × 1,818 px | 1,316 × 1,824 px |
| **ISO A7** | 74 × 105 mm | 2.91 × 4.13 in | 210 × 298 px | 437 × 620 px | **874 × 1,240 px** | 944 × 1,310 px | 950 × 1,316 px |
| **ISO B4** | 250 × 353 mm | 9.84 × 13.9 in | 709 × 1,001 px | 1,476 × 2,085 px | **2,953 × 4,169 px** | 3,023 × 4,239 px | 3,029 × 4,245 px |
| **ISO B5** | 176 × 250 mm | 6.93 × 9.84 in | 499 × 709 px | 1,039 × 1,476 px | **2,079 × 2,953 px** | 2,149 × 3,023 px | 2,155 × 3,029 px |
| **DL Flyer** | 99 × 210 mm | 3.9 × 8.27 in | 281 × 595 px | 585 × 1,240 px | **1,169 × 2,480 px** | 1,239 × 2,550 px | 1,245 × 2,556 px |
| **US Letter** | 215.9 × 279.4 mm | 8.5 × 11 in | 612 × 792 px | 1,275 × 1,650 px | **2,550 × 3,300 px** | 2,620 × 3,370 px | 2,626 × 3,376 px |
| **US Legal** | 215.9 × 355.6 mm | 8.5 × 14 in | 612 × 1,008 px | 1,275 × 2,100 px | **2,550 × 4,200 px** | 2,620 × 4,270 px | 2,626 × 4,276 px |
| **US Tabloid / Ledger** | 279.4 × 431.8 mm | 11 × 17 in | 792 × 1,224 px | 1,650 × 2,550 px | **3,300 × 5,100 px** | 3,370 × 5,170 px | 3,376 × 5,176 px |
| **EU Business Card** | 85 × 55 mm | 3.35 × 2.17 in | 241 × 156 px | 502 × 325 px | **1,004 × 650 px** | 1,074 × 720 px | 1,080 × 726 px |
| **US Business Card** | 88.9 × 50.8 mm | 3.5 × 2 in | 252 × 144 px | 525 × 300 px | **1,050 × 600 px** | 1,120 × 670 px | 1,126 × 676 px |
| **Japan Business Card (Meishi)** | 91 × 55 mm | 3.58 × 2.17 in | 258 × 156 px | 537 × 325 px | **1,075 × 650 px** | 1,145 × 720 px | 1,151 × 726 px |
| **Postcard (4 × 6 in)** | 101.6 × 152.4 mm | 4 × 6 in | 288 × 432 px | 600 × 900 px | **1,200 × 1,800 px** | 1,270 × 1,870 px | 1,276 × 1,876 px |
| **Poster (18 × 24 in)** | 457.2 × 609.6 mm | 18 × 24 in | 1,296 × 1,728 px | 2,700 × 3,600 px | **5,400 × 7,200 px** | 5,470 × 7,270 px | 5,476 × 7,276 px |
| **Poster (24 × 36 in)** | 609.6 × 914.4 mm | 24 × 36 in | 1,728 × 2,592 px | 3,600 × 5,400 px | **7,200 × 10,800 px** | 7,270 × 10,870 px | 7,276 × 10,876 px |

---

## 3. Prepress Checklist Before Sending a Figma PDF to a Print Shop

1. **Extend backgrounds past the trim line:** Photos, gradients, and edge-to-edge color fills must reach the outer bleed edge (`3 mm` or `0.125 in`) so guillotine cutting never leaves a white hairline border.
2. **Keep text & logos inside the safe margin:** Leave at least `5–10 mm` inside the trim line (`3–5 mm` for business cards) so critical typography is never clipped.
3. **Check embedded photo resolution:** Avoid placing upscaled low-res screenshots inside 300 DPI frames. Conversely, oversized 4,000–8,000 px photos inside small UI cards slow down Figma and bloat exports—downsize canvas fills to 2×–4× display density before exporting.
4. **Verify PDF geometry boxes:** Commercial RIPs expect explicit **`TrimBox`** (final cut size) and **`BleedBox`** (trim + bleed) metadata plus crop marks outside the bleed area—native Figma `Export PDF` outputs RGB without CMYK conversion or prepress boxes.
5. **Convert RGB to CMYK (or vector-preserving Hybrid Grayscale):** Neon RGB blues, greens, and magentas shift noticeably in CMYK ink. For monochrome print documents, prefer vector-preserving Hybrid Grayscale so body copy and hairlines stay crisp rather than rasterized.
6. **Confirm fold panels before layout:** For bi-fold or tri-fold brochures, mark fold guides early—on a standard roll-fold tri-fold, the inner tucked panel is typically `2–3 mm` narrower than the front and back panels so it closes flat without buckling.

---

## 4. Figma Print & Export Plugin Comparison (Local-First vs Single-Purpose)

| Requirement | Native Figma | FrameParcel (HLDLens) | TinyImage Compressor |
| --- | --- | --- | --- |
| Cross-page batch WebP / AVIF + target KB | Basic single-page PNG/JPG/SVG/PDF | Yes (11 naming variables, 11 PNG ICC profiles, multi-part ZIP) | Yes |
| Downsize oversized canvas image fills | Manual | **Free forever** (unlimited, 0.5×–4× density, atomic Undo) | Free layer downsizing |
| Editable 300 DPI print frames (bleed, crop, fold) | Manual pixel math | **Free forever** (25 ISO/ANSI presets + 20 custom presets) | Not a print frame builder |
| 300 DPI CMYK / Hybrid Grayscale PDF + TrimBox | RGB PDF only | Yes (0–25 mm bleed, crop marks, password; tested to 2,636 pages) | PDF compression |
| Local animation & native Motion video export | No | GIF, APNG, WebP, 4K VP9 WebM, up to 8K HEVC MP4 + audio | Animated exports |
| Creative file privacy | Cloud canvas | **100% local inside Figma Desktop (0 server uploads)** | In-plugin |
| UI languages | 6 | **12 official languages** | English |
| Pro annual price (per seat) | Included | **$94.80/yr ($7.90/mo, taxes included, 13 months in year 1)** | $199/yr public rate |

*Pricing reflects publicly listed standard rates at the time of writing and may change. Native Figma alone is sufficient for basic single-page RGB PNG/SVG/PDF exports that do not require target-KB compression, CMYK prepress boxes, or video encoding.*

---

## 5. Related Free Resources

- [Free Figma Print Size, DPI & Bleed Calculator](https://www.hldlens.com/tools/print-size-calculator)
- [Fix Laggy Figma Files with Free Image Fill Downsizing](https://www.hldlens.com/guides/fix-laggy-figma-files)
- [Cross-Page Batch Image Export in Figma (AVIF, WebP, Target KB)](https://www.hldlens.com/guides/figma-batch-export)
- [Export 4K/8K Video, GIF & WebM Locally from Figma](https://www.hldlens.com/guides/figma-export-video)
- [FrameParcel vs TinyImage Compressor](https://www.hldlens.com/compare/tinyimage)
- [Install FrameParcel on Figma Community](https://www.figma.com/community/plugin/1659560060521291661) · [Product Overview](https://www.hldlens.com/frameparcel)

## License

The reference tables and datasets in this repository are dedicated to the public domain under [CC0 1.0 Universal](./LICENSE). Feel free to reuse them in design systems, scripts, or internal prepress docs.
