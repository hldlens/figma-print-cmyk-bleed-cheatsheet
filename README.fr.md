> **Langues:** [English](./README.md) · [Deutsch](./README.de.md) · **Français** · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Aide-mémoire Figma : formats d’impression 300 DPI, fonds perdus et PDF CMJN

Figma travaille nativement en pixels RGB — ce qui complique la préparation des flyers, brochures, affiches et lookbooks pour l’imprimeur. Voici comment créer gratuitement des cadres d’impression précis en millimètres ou pouces et exporter localement des PDF CMYK prêts pour l’impression.

- **Calculateur interactif (gratuit, sans inscription, 12 langues):** [Calculateur d’impression](https://www.hldlens.com/fr/tools/print-size-calculator)
- **Jeux de données exploitables:** [`data/paper-sizes-300dpi.csv`](./data/paper-sizes-300dpi.csv) · [`data/paper-sizes-300dpi.json`](./data/paper-sizes-300dpi.json)
- **Guide étape par étape:** [PDF CMJN](https://www.hldlens.com/fr/guides/figma-cmyk-print-pdf)

---

## 1. Formules exactes de conversion en pixels

Figma fonctionne en pixels RVB à **72 DPI** (`1 px = 1 pt`). Utilisez ces formules pour calculer les dimensions exactes en **300 DPI** avec fonds perdus :

```text
trim_px             = round((millimeters / 25.4) * DPI)
bleed_px_per_side   = round((bleed_mm / 25.4) * DPI)
total_px_with_bleed = trim_px + (2 * bleed_px_per_side)
```

| Fond perdu standard | Millimètres | Pouces | Pixels par côté (300 DPI) | Ajout largeur & hauteur |
| --- | --- | --- | --- | --- |
| **Standard ISO / Europe / Asie** | `3 mm` | `0,118 in` | **`35 px`** | `+70 px` |
| **Standard US / Amérique du Nord** | `3,175 mm` | `0,125 in (1/8 in)` | **`38 px`** | `+76 px` |
| **Papier épais / packaging** | `5 mm` | `0,197 in` | **`59 px`** | `+118 px` |

---

## 2. Tableau des formats ISO, ANSI, cartes et affiches (72 / 150 / 300 DPI)

| Format papier | Dimensions (mm) | Dimensions (in) | 72 DPI (1×) | 150 DPI | 300 DPI fini | 300 DPI + 3 mm fond perdu | 300 DPI + 0,125 in fond perdu |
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

## 3. Flux prépresse et export PDF CMJN dans Figma

1. **Créer des cadres d’impression modifiables à 300 DPI (gratuit à vie)** — Ouvrez FrameParcel → Print. Choisissez un préréglage comme A4, US Letter ou carte de visite (ou saisissez vos dimensions en mm/in), sélectionnez 300 DPI, activez les marges de sécurité, 3 mm de fond perdu extérieur, les traits de coupe verrouillés et les repères de pliage en 2 ou 3 volets, puis cliquez sur Create frames.
2. **Composer directement à l’intérieur des repères** — Prolongez les photos et aplats d’arrière-plan jusqu’au repère de fond perdu tout en gardant textes et logos dans la zone de sécurité. Vous pouvez enregistrer localement jusqu’à 20 préréglages d’impression personnalisés pour vos formats clients récurrents.
3. **Organiser les pages sur une ou plusieurs pages Figma** — Cliquez sur Export PDF ou passez à l’espace PDF. Sélectionnez des frames sur plusieurs pages — ou sélectionnez un groupe de premier niveau pour garder tout le groupe sur une seule page PDF — puis glissez-déposez pour réordonner.
4. **Exporter en CMYK ou niveaux de gris hybrides avec TrimBox & BleedBox** — Choisissez CMYK (ou les niveaux de gris hybrides qui préservent les vecteurs pour garder textes et contours nets), confirmez le sous-échantillonnage d’image à 300 DPI, activez le fond perdu (0–25 mm), les traits de coupe et un mot de passe d’ouverture facultatif. Tout s’exécute localement sur votre ordinateur.

> Confidentialité locale d’abord : vos fichiers de design, images, fills, PDF, pistes audio et vidéos sont traités localement dans Figma Desktop et ne sont jamais envoyés vers des serveurs distants.

---

## 4. Comparatif des fonctionnalités et tarifs

Comparez ce qui est inclus par poste Figma pour éviter de cumuler des abonnements séparés pour la compression, l’impression et la vidéo.

| Capacité | FrameParcel | TinyImage Compressor |
| --- | --- | --- |
| Tarif Pro mensuel (par poste) | $9.90 / mois (taxes applicables comprises) | $20 / mois (tarif public affiché) |
| Tarif Pro annuel (par poste) | $94.80 / an ($7.90/mois, taxes comprises + 1 mois offert = 13 mois la 1re année) | $199 / an (tarif public affiché) |
| Outils gratuits à vie | Réduction illimitée des Image Fills + création illimitée de cadres d’impression (25 formats papier) | Réduction illimitée de calques + essais Pro limités |
| Export d’images par lot multipage | Réunissez plusieurs pages Figma dans 1 ZIP avec 11 variables de nommage, poids cible en KB, 11 profils ICC PNG & solutions de repli PNG/JPEG | Compression d’images & formats d’export |
| Générateur de cadres d’impression (fond perdu, repères de coupe, plis) | Inclus & gratuit à vie (25 formats ISO/ANSI, 72/150/300 DPI, 20 préréglages personnalisés) | Pas de générateur dédié de cadres d’impression |
| PDF prêt pour l’impression (CMYK, niveaux de gris hybrides, TrimBox/BleedBox) | Inclus (72–300 DPI, fond perdu, repères de coupe, mot de passe d’ouverture ; testé jusqu’à 2,636 pages) | Compression & export PDF |
| Export vidéo & Motion natif Figma | GIF, APNG, WebP animé, VP9 WebM & H.264/HEVC MP4 jusqu’en 8K + audio local/natif | GIF / WebP / WebM / MP4 animés depuis des calques |
| Confidentialité des fichiers créatifs | Traité localement dans Figma Desktop — aucun envoi de vos designs | Compression dans le plugin |
| Langues de l’interface | 12 langues officielles (EN, DE, FR, NL, ES, PT, PL, JA, KO, ZH) | Anglais |

*Les tarifs concurrents reflètent les prix publics standard affichés au moment de la rédaction et peuvent évoluer. La disponibilité des fonctionnalités dans FrameParcel dépend de votre offre, des fichiers source, de la compatibilité de l’hôte et de la mémoire disponible.*

---

## 5. Questions fréquentes

### Faut-il payer pour créer des cadres à 300 DPI avec fond perdu et repères de pliage ?

Non. La création de cadres d’impression dans FrameParcel (les 25 formats papier, dimensions personnalisées en mm/in, marges de sécurité, fond perdu, traits de coupe, repères de pliage et 20 préréglages enregistrés) est gratuite à vie et sans limite d’utilisation.

### FrameParcel peut-il gérer de grands catalogues ou lookbooks multipages ?

Oui. FrameParcel a été testé sur des PDF multipages de 2,636 pages et des PDF d’impression de 1,960 pages avec fond perdu, traits de coupe et protection par mot de passe (la capacité réelle dépend de la complexité du document et de la RAM disponible).

### Besoin des dimensions exactes en pixels Figma avant d’installer le plugin ?

Utilisez notre calculateur en ligne gratuit de taille d’impression, DPI et fond perdu pour convertir d’un clic les millimètres ou pouces en dimensions exactes de coupe et de fond perdu en pixels.

---

## 6. Ressources gratuites associées

- [Calculateur d’impression](https://www.hldlens.com/fr/tools/print-size-calculator)
- [Alléger Figma](https://www.hldlens.com/fr/guides/fix-laggy-figma-files)
- [Export par lot](https://www.hldlens.com/fr/guides/figma-batch-export)
- [Export vidéo 8K](https://www.hldlens.com/fr/guides/figma-export-video)
- [vs TinyImage](https://www.hldlens.com/fr/compare/tinyimage)
- [FrameParcel (Français)](https://www.hldlens.com/fr/frameparcel) · [Figma Community](https://www.figma.com/community/plugin/1659560060521291661)

## Licence

Les tableaux de référence et jeux de données de ce dépôt sont dédiés au domaine public sous licence [CC0 1.0 Universal](./LICENSE).
