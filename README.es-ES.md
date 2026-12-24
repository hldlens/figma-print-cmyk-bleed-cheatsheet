> **Idiomas:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · **Español (ES)** · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Guía rápida de Figma: tamaños de impresión a 300 DPI, sangrado y PDF CMYK

Figma trabaja de forma nativa en píxeles RGB, lo que complica preparar folletos, catálogos, carteles y lookbooks para imprenta. Aquí tienes cómo crear marcos precisos en milímetros o pulgadas gratis y exportar PDF CMYK listos para imprenta de forma local.

- **Calculadora interactiva (gratis, sin registro, 12 idiomas):** [Calculadora de impresión](https://www.hldlens.com/es-es/tools/print-size-calculator)
- **Conjuntos de datos legibles por máquina:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Guía paso a paso:** [PDF CMYK](https://www.hldlens.com/es-es/guides/figma-cmyk-print-pdf)

---

## 1. Fórmulas exactas de conversión a píxeles

Figma trabaja en píxeles RGB a **72 DPI** (`1 px = 1 pt`). Usa estas fórmulas para calcular dimensiones exactas a **300 DPI** con sangrado:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Sangrado estándar | Milímetros | Pulgadas | Píxeles por lado (300 DPI) | Total añadido a ancho y alto |
| --- | --- | --- | --- | --- |
| **Estándar ISO / UE / Asia** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **Estándar EE. UU. / Norteamérica** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Cartulina / packaging** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Tabla de píxeles ISO, ANSI, tarjetas y pósteres (72 / 150 / 300 DPI)

| Formato de papel | Tamaño (mm) | Tamaño (in) | 72 DPI (1×) | 150 DPI | 300 DPI corte | 300 DPI + 3 mm sangrado | 300 DPI + 0,125 in sangrado |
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

## 3. Flujo de preimpresión y PDF CMYK en Figma

1. **Crea marcos de impresión editables a 300 DPI (gratis para siempre)** — Abre FrameParcel → Print. Elige un formato como A4, US Letter o tarjeta de visita (o introduce medidas personalizadas en mm/in), selecciona 300 DPI, activa márgenes de seguridad, sangrado exterior de 3 mm, marcas de corte bloqueadas y guías de plegado díptico/tríptico, y haz clic en Create frames.
2. **Diseña directamente dentro de las guías** — Extiende las fotos y colores de fondo hasta la guía de sangrado mientras mantienes textos y logotipos dentro del margen de seguridad. Puedes guardar localmente hasta 20 ajustes de impresión personalizados para especificaciones recurrentes de clientes.
3. **Ordena páginas en una o varias páginas de Figma** — Haz clic en Export PDF o cambia al espacio de trabajo de PDF. Selecciona marcos de varias páginas —o selecciona un grupo de nivel superior para mantener todo el grupo en una sola página del PDF— y arrastra para reordenar.
4. **Exporta en CMYK o escala de grises híbrida con TrimBox y BleedBox** — Elige CMYK (o escala de grises híbrida que conserva vectores para mantener nítidos textos y trazos), confirma el submuestreo de imagen a 300 DPI y activa el sangrado (0–25 mm), marcas de corte y una contraseña de apertura opcional. Todo se procesa localmente en tu ordenador.

> Privacidad local primero: tus archivos de diseño, imágenes, rellenos, PDF, audio y vídeos se procesan localmente dentro de Figma Desktop y nunca se suben a servidores remotos.

---

## 4. Comparativa de funciones y precios

Compara lo que incluye cada puesto de Figma para evitar acumular suscripciones separadas de compresión, impresión y vídeo.

| Capacidad | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Precio mensual Pro (por puesto) | $9.90 / mes (impuestos aplicables incluidos) | $20 / mes (tarifa pública publicada) |
| Precio anual Pro (por puesto) | $94.80 / año ($7.90/mes, impuestos incluidos + 1 mes extra = 13 meses el primer año) | $199 / año (tarifa pública publicada) |
| Herramientas gratuitas para siempre | Reducción ilimitada de rellenos de imagen + creación ilimitada de marcos de impresión (25 formatos de papel) | Reducción ilimitada de capas + pruebas limitadas de Pro |
| Exportación de imágenes por lotes entre páginas | Elige varias páginas de Figma en 1 ZIP con 11 variables de nombre, KB objetivo, 11 perfiles ICC PNG y respaldos PNG/JPEG | Compresión de imágenes y formatos de exportación |
| Creador de marcos de impresión (sangrado, marcas de corte, guías de plegado) | Incluido y gratis para siempre (25 tamaños ISO/ANSI, 72/150/300 DPI, 20 ajustes personalizados) | No es un creador dedicado de marcos de impresión |
| PDF listo para imprenta (CMYK, escala de grises híbrida, TrimBox/BleedBox) | Incluido (72–300 DPI, sangrado, marcas de corte, contraseña de apertura; probado hasta 2,636 páginas) | Compresión y exportación de PDF |
| Exportación nativa de vídeo y Motion en Figma | GIF, APNG, WebP animado, VP9 WebM y H.264/HEVC MP4 hasta 8K + audio local o nativo | GIF / WebP / WebM / MP4 animados desde capas |
| Privacidad de los archivos creativos | Procesado localmente dentro de Figma Desktop — cero subidas de diseños | Compresión dentro del plugin |
| Idiomas de la interfaz | 12 idiomas oficiales (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Inglés |

*Los precios de la competencia reflejan las tarifas estándar publicadas en el momento de redactar esta comparativa y pueden variar. La disponibilidad de funciones en FrameParcel depende de tu plan, los archivos de entrada, la compatibilidad del equipo y la memoria disponible.*

---

## 5. Preguntas frecuentes

### ¿Tengo que pagar para crear marcos a 300 DPI con sangrado y guías de plegado?

No. Crear marcos de impresión en FrameParcel (los 25 tamaños de papel, medidas personalizadas en mm/in, márgenes de seguridad, sangrado, marcas de corte, guías de plegado y 20 ajustes guardados) es gratis para siempre y sin límite de uso.

### ¿Puede FrameParcel con catálogos o lookbooks multipágina grandes?

Sí. FrameParcel se ha probado con PDF multipágina de 2,636 páginas y PDF de impresión de 1,960 páginas con sangrado, marcas de corte y protección por contraseña (la capacidad real depende de la complejidad del documento y la RAM disponible).

### ¿Necesitas las medidas exactas en píxeles de Figma antes de instalar?

Usa nuestra calculadora gratuita en el navegador de tamaño de impresión, DPI y sangrado para Figma y convierte milímetros o pulgadas en dimensiones exactas de corte y sangrado en píxeles con un clic.

---

## 6. Recursos gratuitos relacionados

- [Calculadora de impresión](https://www.hldlens.com/es-es/tools/print-size-calculator)
- [Aligerar Figma](https://www.hldlens.com/es-es/guides/fix-laggy-figma-files)
- [Exportación por lotes](https://www.hldlens.com/es-es/guides/figma-batch-export)
- [Vídeo 8K](https://www.hldlens.com/es-es/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/es-es/compare/tinyimage)
- [FrameParcel (Español (ES))](https://www.hldlens.com/es-es/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Licencia

Las tablas de referencia y datos de este repositorio están dedicados al dominio público bajo [CC0 1.0 Universal](./LICENSE).
