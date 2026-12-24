> **Languages:** **English** · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma 300 DPI Print Size, Bleed & CMYK PDF Cheatsheet

Figma works in RGB pixels natively — which makes flyers, brochures, posters, and lookbooks painful to prep for print. Here is how to build accurate millimeter/inch print frames for free and export print-ready CMYK PDFs locally.

- **Interactive Calculator (free, no signup, 12 languages):** [Print Size Calculator](https://www.hldlens.com/tools/print-size-calculator)
- **Machine-Readable Datasets:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Step-by-Step Guide:** [CMYK Print PDF](https://www.hldlens.com/guides/figma-cmyk-print-pdf)

---

## 1. Exact Pixel Conversion Formulas

Figma frames work in RGB pixels where `1 px = 1 pt` at **72 DPI**. Use these formulas to compute exact **300 DPI** (or 150 DPI) trim and bleed dimensions:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Standard Bleed | Millimeters | Inches | Pixels per Side (300 DPI) | Added to Width & Height |
| --- | --- | --- | --- | --- |
| **ISO / EU / Asia standard** | `3 mm` | `0.118 in` | **`35 px`** | `+70 px` |
| **US / North America standard** | `3.175 mm` | `0.125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Heavy stock / packaging** | `5 mm` | `0.197 in` | **`59 px`** | `+118 px` |

---

### Zero-Dependency CLI Calculator (Node.js 18+)

```bash
# Calculate ISO A4 at 300 DPI with 3 mm bleed
node scripts/calc-print-px.mjs --preset a4 --dpi 300 --bleed 3mm

# Custom size or JSON output for scripts / CI
node scripts/calc-print-px.mjs --width 8.5in --height 11in --dpi 300 --bleed 0.125in --json
node scripts/calc-print-px.mjs --list
```

---

## 2. Standard ISO, ANSI, Card & Poster Pixel Table (72 / 150 / 300 DPI)

| Paper Format | Size (mm) | Size (in) | 72 DPI (1×) | 150 DPI | 300 DPI Trim | 300 DPI + 3 mm Bleed | 300 DPI + 0.125 in Bleed |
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

## 3. Prepress & CMYK Workflow in Figma

1. **Create editable 300 DPI print frames (Free Forever)** — Open FrameParcel → Print. Pick a preset like A4, US Letter, or Business Card (or enter custom mm/in dimensions), select 300 DPI, toggle safe margins, 3 mm outer bleed, locked crop marks, and bifold/trifold fold guides, then click Create frames.
2. **Design directly inside the guides** — Extend background photos and colors out to the bleed guide while keeping text and logos inside the safe margin. You can save up to 20 custom print presets locally for recurring client specs.
3. **Arrange pages across one or multiple Figma pages** — Click Export PDF or switch to the PDF workspace. Select frames across multiple pages — or select a top-level group to keep the entire group on a single PDF page — and drag to reorder.
4. **Export CMYK or Hybrid Grayscale with TrimBox & BleedBox** — Choose CMYK (or vector-preserving Hybrid Grayscale so text and strokes stay crisp), confirm 300 DPI image downsampling, enable bleed (0–25 mm), crop marks, and an optional opening password. Everything processes locally on your computer.

> Local-first privacy: your design files, images, fills, PDFs, audio, and videos are processed locally inside Figma Desktop and never uploaded to remote servers.

---

## 4. Feature & Pricing Comparison

Compare what is included per Figma seat so you can avoid stacking separate compression, print, and video subscriptions.

| Capability | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Pro monthly price (per seat) | $9.90 / mo (applicable taxes included) | $20 / mo (listed public rate) |
| Pro annual price (per seat) | $94.80 / yr ($7.90/mo, taxes included + 1 bonus month = 13 mo first year) | $199 / yr (listed public rate) |
| Free forever tools | Unlimited Image Fills downsizing + Unlimited Print Frame creation (25 paper presets) | Unlimited layer downsizing + limited Pro trial runs |
| Cross-page batch image export | Choose multiple Figma pages into 1 ZIP with 11 naming variables, target KB, 11 PNG ICC profiles & PNG/JPEG fallbacks | Image compression & export formats |
| Print frame builder (bleed, crop marks, fold guides) | Included & free forever (25 ISO/ANSI sizes, 72/150/300 DPI, 20 custom presets) | Not a dedicated print frame builder |
| Print-ready PDF (CMYK, Hybrid Grayscale, TrimBox/BleedBox) | Included (72–300 DPI, bleed, crop marks, opening password; tested to 2,636 pages) | PDF compression & export |
| Native Figma video & Motion export | GIF, APNG, Animated WebP, VP9 WebM & H.264/HEVC MP4 up to 8K + local/native audio | Animated GIF / WebP / WebM / MP4 from layers |
| Creative file privacy | Processed locally inside Figma Desktop — zero design uploads | In-plugin compression |
| Interface languages | 12 official languages (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | English |

*Competitor pricing reflects publicly listed standard rates at the time of writing and may change. Feature availability in FrameParcel depends on your plan, input, host compatibility, and available memory.*

---

## 5. FAQ

### Do I have to pay to create 300 DPI frames with bleed and fold guides?

No. Creating print frames in FrameParcel (all 25 paper sizes, custom mm/in dimensions, safe margins, bleed, crop marks, fold guides, and 20 saved presets) is free forever with unlimited usage.

### Can FrameParcel handle large multi-page catalogs or lookbooks?

Yes. FrameParcel has been tested on 2,636-page multi-page PDFs and 1,960-page print PDFs with bleed, crop marks, and password protection (actual capacity depends on document complexity and host RAM).

### Need exact Figma pixel dimensions before installing?

Use our free browser-based Figma Print Size, DPI & Bleed Calculator to convert mm or inches into exact trim and bleed pixel dimensions in one click.

---

## 6. Related Free Resources

- [Print Size Calculator](https://www.hldlens.com/tools/print-size-calculator)
- [Fix Laggy Files](https://www.hldlens.com/guides/fix-laggy-figma-files)
- [Batch Export](https://www.hldlens.com/guides/figma-batch-export)
- [8K Video Export](https://www.hldlens.com/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/compare/tinyimage)
- [FrameParcel (English)](https://www.hldlens.com/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## License

The reference tables and datasets in this repository are dedicated to the public domain under [CC0 1.0 Universal](./LICENSE).
