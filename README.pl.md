> **Języki:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · **Polski** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Ściągawka Figma: rozmiary druku 300 DPI, spad i PDF CMYK

Figma natywnie operuje na pikselach RGB — co utrudnia przygotowanie ulotek, broszur, plakatów i katalogów do drukarni. Zobacz, jak za darmo tworzyć dokładne ramki druku w milimetrach lub calach i lokalnie eksportować PDF-y CMYK gotowe do druku.

- **Kalkulator online (darmowy, bez rejestracji, 12 języków):** [Kalkulator druku](https://www.hldlens.com/pl/tools/print-size-calculator)
- **Zbiory danych (CSV / JSON):** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Poradnik krok po kroku:** [PDF CMYK](https://www.hldlens.com/pl/guides/figma-cmyk-print-pdf)

---

## 1. Dokładne wzory przeliczania na piksele

Figma działa w pikselach RGB przy **72 DPI** (`1 px = 1 pt`). Użyj tych wzorów, aby wyliczyć dokładne wymiary **300 DPI** ze spadem:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Standardowy spad | Milimetry | Cale | Piksele na stronę (300 DPI) | Dodatek do szerokości i wysokości |
| --- | --- | --- | --- | --- |
| **Standard ISO / UE / Azja** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **Standard USA / Ameryka Płn.** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Gruby karton / opakowania** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Tabela pikseli ISO, ANSI, wizytówek i plakatów (72 / 150 / 300 DPI)

| Format papieru | Wymiar (mm) | Wymiar (in) | 72 DPI (1×) | 150 DPI | 300 DPI netto | 300 DPI + 3 mm spad | 300 DPI + 0,125 in spad |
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

## 3. Przygotowanie do druku i PDF CMYK w Figmie

1. **Utwórz edytowalne ramki druku 300 DPI (darmowe na zawsze)** — Otwórz FrameParcel → Print. Wybierz format taki jak A4, US Letter lub wizytówka (albo podaj własne wymiary w mm/in), ustaw 300 DPI, włącz marginesy bezpieczeństwa, 3 mm spadu zewnętrznego, zablokowane znaczniki cięcia oraz linie zgięcia na pół lub na trzy, a następnie kliknij Create frames.
2. **Projektuj bezpośrednio wewnątrz linii pomocniczych** — Wyciągnij zdjęcia i kolory tła aż do linii spadu, a teksty i logotypy utrzymuj w strefie bezpieczeństwa. Możesz lokalnie zapisać do 20 własnych szablonów druku dla powtarzalnych specyfikacji klientów.
3. **Ułóż strony z jednej lub wielu stron Figma** — Kliknij Export PDF lub przełącz się na obszar roboczy PDF. Zaznacz ramki z wielu stron — albo wskaż grupę najwyższego poziomu, aby utrzymać całą grupę na jednej stronie PDF — i przeciągnij, aby zmienić kolejność.
4. **Eksportuj CMYK lub hybrydową skalę szarości z TrimBox i BleedBox** — Wybierz CMYK (lub hybrydową skalę szarości zachowującą wektory, aby tekst i obrysy pozostały ostre), potwierdź próbkowanie obrazów do 300 DPI, włącz spad (0–25 mm), znaczniki cięcia oraz opcjonalne hasło otwarcia. Całość przetwarza się lokalnie na Twoim komputerze.

> Prywatność przede wszystkim lokalnie: Twoje pliki projektowe, obrazy, wypełnienia, pliki PDF, audio i wideo są przetwarzane lokalnie w Figma Desktop i nigdy nie są przesyłane na zdalne serwery.

---

## 4. Porównanie funkcji i cen

Porównaj, co zawiera jedno stanowisko Figma, aby nie łączyć osobnych subskrypcji do kompresji, druku i wideo.

| Możliwość | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Cena Pro miesięcznie (za stanowisko) | $9.90 / mies. (z uwzględnieniem należnych podatków) | $20 / mies. (publiczna stawka standardowa) |
| Cena Pro rocznie (za stanowisko) | $94.80 / rok ($7.90/mies., z podatkami + 1 miesiąc gratis = 13 mies. w 1. roku) | $199 / rok (publiczna stawka standardowa) |
| Narzędzia darmowe na zawsze | Nielimitowane zmniejszanie Image Fills + nielimitowane tworzenie ramek druku (25 formatów papieru) | Nielimitowane zmniejszanie warstw + ograniczone uruchomienia próbne Pro |
| Wsadowy eksport obrazów między stronami | Połącz wybrane strony Figma w 1 pliku ZIP z 11 zmiennymi nazw, docelowym KB, 11 profilami ICC PNG i plikami zapasowymi PNG/JPEG | Kompresja obrazów i formaty eksportu |
| Kreator ramek druku (spady, znaczniki cięcia, linie bigowania) | W zestawie i darmowy na zawsze (25 formatów ISO/ANSI, 72/150/300 DPI, 20 własnych szablonów) | Brak dedykowanego kreatora ramek druku |
| PDF gotowy do druku (CMYK, hybrydowa skala szarości, TrimBox/BleedBox) | W zestawie (72–300 DPI, spady, znaczniki cięcia, hasło otwarcia; przetestowano do 2,636 stron) | Kompresja i eksport PDF |
| Natywny eksport wideo i Motion z Figma | GIF, APNG, animowany WebP, VP9 WebM i H.264/HEVC MP4 do 8K + lokalne/natywne audio | Animowany GIF / WebP / WebM / MP4 z warstw |
| Prywatność plików projektowych | Przetwarzanie lokalne w Figma Desktop — zero wysyłania projektów | Kompresja wewnątrz wtyczki |
| Języki interfejsu | 12 oficjalnych języków (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Angielski |

*Ceny konkurencji odzwierciedlają publicznie podawane stawki standardowe w chwili pisania i mogą ulec zmianie. Dostępność funkcji w FrameParcel zależy od planu, danych wejściowych, zgodności hosta i dostępnej pamięci.*

---

## 5. Najczęstsze pytania (FAQ)

### Czy muszę płacić za tworzenie ramek 300 DPI ze spadem i liniami zgięcia?

Nie. Tworzenie ramek druku w FrameParcel (wszystkie 25 formatów papieru, własne wymiary w mm/in, marginesy bezpieczeństwa, spad, znaczniki cięcia, linie bigowania i 20 zapisanych szablonów) jest darmowe na zawsze i bez ograniczeń.

### Czy FrameParcel obsługuje duże wielostronicowe katalogi lub lookbooki?

Tak. FrameParcel został przetestowany na wielostronicowych plikach PDF o objętości 2,636 stron oraz plikach PDF do druku o objętości 1,960 stron ze spadem, znacznikami cięcia i ochroną hasłem (rzeczywista wydajność zależy od złożoności dokumentu i dostępnej pamięci RAM).

### Potrzebujesz dokładnych wymiarów w pikselach przed instalacją?

Skorzystaj z naszego darmowego kalkulatora rozmiaru druku, DPI i spadu w przeglądarce, aby jednym kliknięciem przeliczyć milimetry lub cale na dokładne piksele formatu netto i spadu.

---

## 6. Powiązane darmowe materiały

- [Kalkulator druku](https://www.hldlens.com/pl/tools/print-size-calculator)
- [Przyspiesz Figmę](https://www.hldlens.com/pl/guides/fix-laggy-figma-files)
- [Eksport zbiorczy](https://www.hldlens.com/pl/guides/figma-batch-export)
- [Wideo 8K](https://www.hldlens.com/pl/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/pl/compare/tinyimage)
- [FrameParcel (Polski)](https://www.hldlens.com/pl/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Licencja

Tabele referencyjne i dane w tym repozytorium udostępniono w domenie publicznej na licencji [CC0 1.0 Universal](./LICENSE).
