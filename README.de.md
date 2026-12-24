> **Sprachen:** [English](./README.md) · **Deutsch** · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma 300-DPI-Druckgrößen-, Beschnitt- & CMYK-PDF-Spickzettel

Figma arbeitet nativ mit RGB-Pixeln – das macht Flyer, Broschüren, Poster und Lookbooks bei der Druckvorbereitung mühsam. So erstellen Sie kostenlos präzise Millimeter-/Zoll-Druck-Frames und exportieren druckfertige CMYK-PDFs lokal.

- **Interaktiver Rechner (kostenlos, ohne Anmeldung, 12 Sprachen):** [Druckgrößen-Rechner](https://www.hldlens.com/de/tools/print-size-calculator)
- **Maschinenlesbare Datensätze:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Schritt-für-Schritt-Anleitung:** [CMYK-Druck-PDF](https://www.hldlens.com/de/guides/figma-cmyk-print-pdf)

---

## 1. Exakte Pixel-Umrechnungsformeln

Figma arbeitet mit RGB-Pixeln bei **72 DPI** (`1 px = 1 pt`). Mit diesen Formeln berechnest du exakte **300-DPI**-Endformate inklusive Beschnittzugabe:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Standard-Beschnitt | Millimeter | Zoll | Pixel je Seite (300 DPI) | Zusatz für Breite & Höhe |
| --- | --- | --- | --- | --- |
| **ISO / EU / Asien Standard** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **US / Nordamerika Standard** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Karton / Verpackung** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Pixel-Referenztabelle für ISO-, ANSI-, Karten- & Posterformate (72 / 150 / 300 DPI)

| Papierformat | Größe (mm) | Größe (in) | 72 DPI (1×) | 150 DPI | 300 DPI Endformat | 300 DPI + 3 mm Beschnitt | 300 DPI + 0,125 in Beschnitt |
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

## 3. Druckvorstufe & CMYK-Workflow in Figma

1. **Bearbeitbare 300 DPI-Druck-Frames erstellen (dauerhaft kostenlos)** — Öffnen Sie FrameParcel → Print. Wählen Sie eine Vorgabe wie A4, US Letter oder Visitenkarte (oder geben Sie eigene mm/in-Maße ein), stellen Sie 300 DPI ein, aktivieren Sie Sicherheitsränder, 3 mm Außenanschnitt, gesperrte Schnittmarken sowie Wickel-/Zweibruch-Falzlinien und klicken Sie auf Create frames.
2. **Direkt innerhalb der Hilfslinien gestalten** — Ziehen Sie Hintergrundfotos und -farben bis zur Anschnittlinie heraus, während Texte und Logos innerhalb des Sicherheitsrands bleiben. Sie können bis zu 20 eigene Druckvorgaben lokal für wiederkehrende Kundenformate speichern.
3. **Seiten über eine oder mehrere Figma-Seiten hinweg anordnen** — Klicken Sie auf Export PDF oder wechseln Sie in den PDF-Arbeitsbereich. Wählen Sie Frames über mehrere Seiten hinweg aus – oder eine oberste Gruppe, um die gesamte Gruppe auf einer einzigen PDF-Seite zu halten – und ordnen Sie sie per Drag-and-drop neu an.
4. **CMYK oder Hybrid-Graustufen mit TrimBox & BleedBox exportieren** — Wählen Sie CMYK (oder vektorerhaltende Hybrid-Graustufen, damit Texte und Konturen gestochen scharf bleiben), bestätigen Sie das 300 DPI-Downsampling für Bilder und aktivieren Sie Anschnitt (0–25 mm), Schnittmarken sowie optional ein Öffnungspasswort. Alles läuft lokal auf Ihrem Computer.

> Lokal-zuerst-Datenschutz: Ihre Designdateien, Bilder, Fills, PDFs, Audiodateien und Videos werden lokal in Figma Desktop verarbeitet und niemals auf externe Server hochgeladen.

---

## 4. Funktions- & Preisvergleich

Vergleichen Sie den Leistungsumfang pro Figma-Arbeitsplatz, um separate Abos für Komprimierung, Druck und Video zu vermeiden.

| Funktion | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Pro-Monatspreis (pro Arbeitsplatz) | $9.90 / Monat (inklusive anfallender Steuern) | $20 / Monat (öffentlich gelisteter Standardpreis) |
| Pro-Jahrespreis (pro Arbeitsplatz) | $94.80 / Jahr ($7.90/Monat, inkl. Steuern + 1 Bonusmonat = 13 Monate im 1. Jahr) | $199 / Jahr (öffentlich gelisteter Standardpreis) |
| Dauerhaft kostenlose Tools | Unbegrenzte Image-Fills-Verkleinerung + unbegrenzte Erstellung von Druck-Frames (25 Papierformate) | Unbegrenzte Ebenen-Verkleinerung + begrenzte Pro-Testläufe |
| Seitenübergreifender Stapel-Bildexport | Mehrere Figma-Seiten in 1 ZIP bündeln mit 11 Namensvariablen, Ziel-KB, 11 PNG-ICC-Profilen & PNG/JPEG-Fallbacks | Bildkomprimierung & Exportformate |
| Druck-Frame-Builder (Anschnitt, Schnittmarken, Falzlinien) | Enthalten & dauerhaft kostenlos (25 ISO/ANSI-Formate, 72/150/300 DPI, 20 eigene Vorgaben) | Kein spezialisierter Druck-Frame-Builder |
| Druckfertiges PDF (CMYK, Hybrid-Graustufen, TrimBox/BleedBox) | Enthalten (72–300 DPI, Anschnitt, Schnittmarken, Öffnungspasswort; getestet bis 2,636 Seiten) | PDF-Komprimierung & -Export |
| Nativer Figma-Video- & Motion-Export | GIF, APNG, animiertes WebP, VP9 WebM & H.264/HEVC MP4 bis 8K + lokales/natives Audio | Animiertes GIF / WebP / WebM / MP4 aus Ebenen |
| Schutz kreativer Dateien | Lokale Verarbeitung in Figma Desktop – keinerlei Design-Uploads | Komprimierung im Plugin |
| Oberflächensprachen | 12 offizielle Sprachen (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Englisch |

*Die Preise von Wettbewerbern spiegeln die zum Zeitpunkt der Erstellung öffentlich gelisteten Standardtarife wider und können sich ändern. Die Verfügbarkeit einzelner Funktionen in FrameParcel hängt von Ihrem Tarif, den Eingabedaten, der Host-Kompatibilität und dem verfügbaren Arbeitsspeicher ab.*

---

## 5. Häufige Fragen (FAQ)

### Muss ich bezahlen, um 300 DPI-Frames mit Anschnitt und Falzlinien zu erstellen?

Nein. Das Erstellen von Druck-Frames in FrameParcel (alle 25 Papierformate, benutzerdefinierte mm/in-Maße, Sicherheitsränder, Anschnitt, Schnittmarken, Falzlinien und 20 gespeicherte Vorgaben) ist dauerhaft kostenlos und unbegrenzt nutzbar.

### Bewältigt FrameParcel auch große mehrseitige Kataloge oder Lookbooks?

Ja. FrameParcel wurde mit 2,636-seitigen PDFs sowie 1,960-seitigen Druck-PDFs inklusive Anschnitt, Schnittmarken und Passwortschutz getestet (die tatsächliche Kapazität hängt von der Dokumentkomplexität und dem verfügbaren Arbeitsspeicher ab).

### Sie brauchen vor der Installation exakte Figma-Pixelmaße?

Nutzen Sie unseren kostenlosen browserbasierten Figma-Druckgrößen-, DPI- & Anschnitt-Rechner, um Millimeter oder Zoll mit einem Klick in exakte Beschnitt- und Anschnitt-Pixelmaße umzurechnen.

---

## 6. Weitere kostenlose Ressourcen

- [Druckgrößen-Rechner](https://www.hldlens.com/de/tools/print-size-calculator)
- [Dateien beschleunigen](https://www.hldlens.com/de/guides/fix-laggy-figma-files)
- [Batch-Export](https://www.hldlens.com/de/guides/figma-batch-export)
- [8K-Videoexport](https://www.hldlens.com/de/guides/figma-export-video)
- [vs. TinyImage](https://www.hldlens.com/de/compare/tinyimage)
- [FrameParcel (Deutsch)](https://www.hldlens.com/de/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Lizenz

Die Referenztabellen und Datensätze in diesem Repository stehen unter [CC0 1.0 Universal](./LICENSE) gemeinfrei zur Verfügung.
