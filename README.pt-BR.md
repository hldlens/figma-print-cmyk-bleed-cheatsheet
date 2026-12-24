> **Idiomas:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · **Português (BR)** · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Guia rápido de Figma: tamanhos de impressão 300 DPI, sangria e PDF CMYK

O Figma trabalha nativamente em pixels RGB — o que torna trabalhoso preparar panfletos, catálogos, pôsteres e lookbooks para gráfica. Veja como criar gratuitamente frames precisos em milímetros ou polegadas e exportar PDFs CMYK prontos para impressão localmente.

- **Calculadora interativa (grátis, sem cadastro, 12 idiomas):** [Calculadora de impressão](https://www.hldlens.com/pt-br/tools/print-size-calculator)
- **Conjuntos de dados (CSV / JSON):** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Guia passo a passo:** [PDF CMYK](https://www.hldlens.com/pt-br/guides/figma-cmyk-print-pdf)

---

## 1. Fórmulas exatas de conversão para pixels

O Figma trabalha em pixels RGB a **72 DPI** (`1 px = 1 pt`). Use estas fórmulas para calcular dimensões exatas em **300 DPI** com sangria:

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Sangria padrão | Milímetros | Polegadas | Pixels por lado (300 DPI) | Total somado à largura e altura |
| --- | --- | --- | --- | --- |
| **Padrão ISO / Brasil / Europa** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **Padrão EUA / América do Norte** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Papel grosso / embalagens** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Tabela de pixels ISO, ANSI, cartões e pôsteres (72 / 150 / 300 DPI)

| Formato do papel | Tamanho (mm) | Tamanho (in) | 72 DPI (1×) | 150 DPI | 300 DPI corte | 300 DPI + 3 mm sangria | 300 DPI + 0,125 in sangria |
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

## 3. Fluxo de pré-impressão e PDF CMYK no Figma

1. **Crie frames de impressão editáveis a 300 DPI (grátis para sempre)** — Abra o FrameParcel → Print. Escolha um formato como A4, US Letter ou cartão de visita (ou digite medidas personalizadas em mm/in), selecione 300 DPI, ative margens de segurança, sangria externa de 3 mm, marcas de corte bloqueadas e guias de dobra dupla ou tripla, e clique em Create frames.
2. **Crie o layout diretamente dentro das guias** — Estenda fotos e cores de fundo até a guia de sangria enquanto mantém textos e logotipos dentro da margem de segurança. Você pode salvar localmente até 20 predefinições de impressão personalizadas para especificações recorrentes de clientes.
3. **Organize páginas em uma ou várias páginas do Figma** — Clique em Export PDF ou mude para a área de trabalho de PDF. Selecione frames em várias páginas — ou selecione um grupo de nível superior para manter todo o grupo em uma única página do PDF — e arraste para reordenar.
4. **Exporte em CMYK ou escala de cinza híbrida com TrimBox e BleedBox** — Escolha CMYK (ou escala de cinza híbrida que preserva vetores para manter textos e traços nítidos), confirme a redução de amostragem de imagem para 300 DPI e ative sangria (0–25 mm), marcas de corte e senha de abertura opcional. Tudo é processado localmente no seu computador.

> Privacidade local em primeiro lugar: seus arquivos de design, imagens, preenchimentos, PDFs, áudios e vídeos são processados localmente dentro do Figma Desktop e nunca são enviados para servidores remotos.

---

## 4. Comparação de recursos e preços

Compare o que vem incluso por assento do Figma para evitar acumular assinaturas separadas de compressão, impressão e vídeo.

| Recurso | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Preço mensal Pro (por assento) | $9.90 / mês (impostos aplicáveis inclusos) | $20 / mês (valor público tabelado) |
| Preço anual Pro (por assento) | $94.80 / ano ($7.90/mês, impostos inclusos + 1 mês bônus = 13 meses no primeiro ano) | $199 / ano (valor público tabelado) |
| Ferramentas gratuitas para sempre | Redução ilimitada de preenchimentos de imagem + criação ilimitada de frames de impressão (25 formatos de papel) | Redução ilimitada de camadas + testes limitados do Pro |
| Exportação em lote de imagens entre páginas | Escolha várias páginas do Figma em 1 ZIP com 11 variáveis de nome, KB alvo, 11 perfis ICC PNG e fallbacks PNG/JPEG | Compressão de imagens e formatos de exportação |
| Criador de frames de impressão (sangria, marcas de corte, guias de dobra) | Incluso e gratuito para sempre (25 tamanhos ISO/ANSI, 72/150/300 DPI, 20 predefinições personalizadas) | Não é um criador dedicado de frames de impressão |
| PDF pronto para gráfica (CMYK, escala de cinza híbrida, TrimBox/BleedBox) | Incluso (72–300 DPI, sangria, marcas de corte, senha de abertura; testado até 2,636 páginas) | Compressão e exportação de PDF |
| Exportação nativa de vídeo e Motion no Figma | GIF, APNG, WebP animado, VP9 WebM e H.264/HEVC MP4 até 8K + áudio local ou nativo | GIF / WebP / WebM / MP4 animados a partir de camadas |
| Privacidade dos arquivos criativos | Processado localmente dentro do Figma Desktop — zero envio de designs | Compressão dentro do plugin |
| Idiomas da interface | 12 idiomas oficiais (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Inglês |

*Os preços da concorrência refletem as tarifas padrão divulgadas publicamente no momento da redação e podem mudar. A disponibilidade de recursos no FrameParcel depende do seu plano, dos arquivos de entrada, da compatibilidade da máquina e da memória disponível.*

---

## 5. Perguntas frequentes

### Preciso pagar para criar frames a 300 DPI com sangria e guias de dobra?

Não. Criar frames de impressão no FrameParcel (todos os 25 formatos de papel, medidas personalizadas em mm/in, margens de segurança, sangria, marcas de corte, guias de dobra e 20 predefinições salvas) é gratuito para sempre, sem limite de uso.

### O FrameParcel aguenta catálogos ou lookbooks multipágina grandes?

Sim. O FrameParcel foi testado com PDFs multipágina de 2,636 páginas e PDFs de impressão de 1,960 páginas com sangria, marcas de corte e proteção por senha (a capacidade real depende da complexidade do documento e da RAM disponível).

### Precisa das dimensões exatas em pixels do Figma antes de instalar?

Use nossa calculadora gratuita no navegador de tamanho de impressão, DPI e sangria para Figma para converter milímetros ou polegadas em dimensões exatas de corte e sangria em pixels com um clique.

---

## 6. Recursos gratuitos relacionados

- [Calculadora de impressão](https://www.hldlens.com/pt-br/tools/print-size-calculator)
- [Acelerar Figma](https://www.hldlens.com/pt-br/guides/fix-laggy-figma-files)
- [Exportação em lote](https://www.hldlens.com/pt-br/guides/figma-batch-export)
- [Vídeo 8K](https://www.hldlens.com/pt-br/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/pt-br/compare/tinyimage)
- [FrameParcel (Português (BR))](https://www.hldlens.com/pt-br/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Licença

As tabelas de referência e dados deste repositório estão em domínio público sob [CC0 1.0 Universal](./LICENSE).
