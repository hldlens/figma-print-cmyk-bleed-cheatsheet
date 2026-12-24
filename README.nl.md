> **Talen:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · **Nederlands** · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma 300 DPI printformaat-, afloop- & CMYK-PDF-spiekbrief

Figma werkt standaard in RGB-pixels — wat flyers, brochures, posters en lookbooks lastig maakt om drukklaar te maken. Zo bouw je gratis nauwkeurige millimeter-/inch-printframes en exporteer je lokaal drukklare CMYK-pdf's.

- **Interactieve calculator (gratis, zonder account, 12 talen):** [Printformaat-calculator](https://www.hldlens.com/nl/tools/print-size-calculator)
- **Machineleesbare datasets:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Stapsgewijze handleiding:** [CMYK-druk-PDF](https://www.hldlens.com/nl/guides/figma-cmyk-print-pdf)

---

## 1. Exacte pixel-omrekenformules

Figma werkt in RGB-pixels op **72 DPI** (`1 px = 1 pt`). Gebruik deze formules voor nauwkeurige **300 DPI**-formaten inclusief afloop:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Standaard afloop | Millimeter | Inches | Pixels per zijde (300 DPI) | Extra breedte & hoogte |
| --- | --- | --- | --- | --- |
| **ISO / EU / Azië standaard** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **VS / Noord-Amerika standaard** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Zwaar papier / verpakking** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Pixeltabel voor ISO-, ANSI-, kaart- & posterformaten (72 / 150 / 300 DPI)

| Papierformaat | Formaat (mm) | Formaat (in) | 72 DPI (1×) | 150 DPI | 300 DPI schoongesneden | 300 DPI + 3 mm afloop | 300 DPI + 0,125 in afloop |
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

## 3. Prepress- & CMYK-workflow in Figma

1. **Bewerkbare 300 DPI-printframes maken (altijd gratis)** — Open FrameParcel → Print. Kies een preset zoals A4, US Letter of visitekaartje (of vul eigen mm/in-maten in), selecteer 300 DPI, schakel veiligheidsmarges, 3 mm afloop rondom, vergrendelde snijtekens en tweeluik/drieluik-vouwlijnen in, en klik op Create frames.
2. **Direct binnen de hulplijnen ontwerpen** — Trek achtergrondfoto's en kleurvlakken door tot aan de aflooplijn terwijl tekst en logo's binnen de veiligheidsmarge blijven. Je kunt lokaal tot 20 eigen printpresets opslaan voor terugkerende klantspecificaties.
3. **Pagina's indelen over een of meerdere Figma-pagina's** — Klik op Export PDF of ga naar de PDF-werkruimte. Selecteer frames verspreid over meerdere pagina's — of selecteer een topniveau-groep om de hele groep op één pdf-pagina te houden — en sleep om de volgorde aan te passen.
4. **Exporteren als CMYK of hybride grijstinten met TrimBox & BleedBox** — Kies CMYK (of vectorbehoudende hybride grijstinten zodat tekst en lijnen haarscherp blijven), bevestig 300 DPI-downsampling voor afbeeldingen, en schakel afloop (0–25 mm), snijtekens en optioneel een openingswachtwoord in. Alles wordt lokaal op je computer verwerkt.

> Lokaal-eerst privacy: je ontwerpbestanden, afbeeldingen, fills, pdf's, audio en video's worden lokaal verwerkt in Figma Desktop en nooit naar externe servers geüpload.

---

## 4. Functie- & prijsvergelijking

Vergelijk wat er per Figma-seat is inbegrepen, zodat je geen losse abonnementen voor compressie, drukwerk en video hoeft te stapelen.

| Mogelijkheid | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Pro-maandprijs (per seat) | $9.90 / mnd (inclusief toepasselijke belastingen) | $20 / mnd (publiek vermelde standaardprijs) |
| Pro-jaarprijs (per seat) | $94.80 / jr ($7.90/mnd, incl. belastingen + 1 bonusmaand = 13 mnd in jaar 1) | $199 / jr (publiek vermelde standaardprijs) |
| Altijd gratis tools | Onbeperkt Image Fills verkleinen + onbeperkt printframes maken (25 papierformaten) | Onbeperkt lagen verkleinen + beperkte Pro-proefruns |
| Batch-afbeeldingsexport over meerdere pagina's | Meerdere Figma-pagina's samenvoegen in 1 ZIP met 11 naamvariabelen, doel-KB, 11 PNG ICC-profielen & PNG/JPEG-fallbacks | Afbeeldingscompressie & exportformaten |
| Printframe-bouwer (afloop, snijtekens, vouwlijnen) | Inbegrepen & altijd gratis (25 ISO/ANSI-formaten, 72/150/300 DPI, 20 eigen presets) | Geen speciale printframe-bouwer |
| Drukklare pdf (CMYK, hybride grijstinten, TrimBox/BleedBox) | Inbegrepen (72–300 DPI, afloop, snijtekens, openingswachtwoord; getest tot 2,636 pagina's) | Pdf-compressie & -export |
| Native Figma-video & Motion-export | GIF, APNG, geanimeerde WebP, VP9 WebM & H.264/HEVC MP4 tot 8K + lokale/native audio | Geanimeerde GIF / WebP / WebM / MP4 vanuit lagen |
| Privacy van ontwerpbestanden | Lokaal verwerkt in Figma Desktop — nul uploads van ontwerpen | Compressie binnen de plugin |
| Interfacetalen | 12 officiële talen (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Engels |

*Prijzen van concurrenten weerspiegelen de publiek vermelde standaardtarieven op het moment van schrijven en kunnen wijzigen. Beschikbaarheid van functies in FrameParcel hangt af van je abonnement, invoer, hostcompatibiliteit en beschikbaar werkgeheugen.*

---

## 5. Veelgestelde vragen

### Moet ik betalen om 300 DPI-frames met afloop en vouwlijnen te maken?

Nee. Het maken van printframes in FrameParcel (alle 25 papierformaten, eigen mm/in-afmetingen, veiligheidsmarges, afloop, snijtekens, vouwlijnen en 20 opgeslagen presets) is altijd gratis en onbeperkt te gebruiken.

### Kan FrameParcel grote meerpagina-catalogi of lookbooks verwerken?

Ja. FrameParcel is getest op meerpagina-pdf's van 2,636 pagina's en drukwerk-pdf's van 1,960 pagina's met afloop, snijtekens en wachtwoordbeveiliging (de werkelijke capaciteit hangt af van de documentcomplexiteit en het beschikbare RAM-geheugen).

### Heb je vooraf exacte Figma-pixelafmetingen nodig vóór installatie?

Gebruik onze gratis browsergebaseerde Figma Printformaat-, DPI- & Afloop-calculator om millimeters of inches met één klik om te rekenen naar exacte netto- en afloop-pixelafmetingen.

---

## 6. Meer gratis bronnen

- [Printformaat-calculator](https://www.hldlens.com/nl/tools/print-size-calculator)
- [Bestanden versnellen](https://www.hldlens.com/nl/guides/fix-laggy-figma-files)
- [Batch-export](https://www.hldlens.com/nl/guides/figma-batch-export)
- [8K-video-export](https://www.hldlens.com/nl/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/nl/compare/tinyimage)
- [FrameParcel (Nederlands)](https://www.hldlens.com/nl/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Licentie

De referentietabellen en datasets in deze repository vallen onder het publieke domein via [CC0 1.0 Universal](./LICENSE).
