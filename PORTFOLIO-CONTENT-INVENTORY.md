# Portfolio content inventory

Inventory of the content currently present in `legacy-static/index.html` and its related files. All listed content is intended to be retained; this is a reference for reorganizing and redesigning it in Figma.

## Site identity and introduction

| Item | Current content | Related assets / links |
|---|---|---|
| Page title | Adriana Vasquez | Browser title in `legacy-static/index.html` |
| Name / hero | Adriana Vasquez | Styled with a blue highlight; no dedicated image |
| Introduction / bio | From Oaxaca, Mexico; based in London; background in Physics and a Master's in Electrical Engineering at Imperial College London; enjoys museums, parks, restaurants, climbing, the outdoors, animals, and hopes to own a farm | Text in `legacy-static/index.html`; Bodoni Moda is loaded from Google Fonts |
| Contact email | adrivcc@gmail.com (assembled visually from text and symbols) | `public/imgs/at-symbol.png`; `public/imgs/dot-symbol.png` |
| Favicon | Bow icon | `images/bow.svg` is referenced in HTML; verify this file exists (it did not appear in the asset file listing) |

## Current projects

| Item / title | Current content | Related assets / links |
|---|---|---|
| Fragments — Solo Dev (Present) | Digital library and reading platform for saving online text, reading without distractions, highlighting, taking notes, and organizing saved passages; work in progress with a demo | Project/demo: [fragments-demo.vercel.app](https://fragments-demo.vercel.app/); scroll-driven canvas word animation in `legacy-static/fragments-title.js`; no separate image is referenced |
| Cleo — Founder & Solo Dev (Present) | Mobile app for tracking blood glucose, with a PostgreSQL backend on Supabase; MVP preview invitation | Project and live iframe: [cleo-health.lovable.app](https://cleo-health.lovable.app); icon `public/imgs/tomato.png` |
| Appaloosa — Writing (Present) | English-language publication about Mexican society, politics, and economics, making Mexico more accessible to English-speaking readers | Publication: [adrivcc.substack.com](https://adrivcc.substack.com/?r=kbds&utm_campaign=pub-share-checklist); icon `public/imgs/nopalito.png` |
| Portfolio — GitHub (2023–Present) | Familiar with Python, C, C++, JavaScript, TypeScript, MATLAB, SQL, HTML, and CSS; TensorFlow, OpenCV, scikit-learn, Matplotlib, pandas, and Jupyter Notebooks | [GitHub repositories](https://github.com/adrivcccc?tab=repositories); no project-specific image |

## Past projects and experience

| Item / title | Current content | Related assets / links |
|---|---|---|
| Master's Research — Imperial College London (2025–2026) | Developed signal-acquisition and digital signal-processing methods to mitigate ADC saturation when digitizing high-dynamic-range ultrasound echoes, producing higher-quality images | Main thesis: `public/thesis-main.pdf`; summary poster: `public/thesis-poster.pdf` (also embedded as a PDF preview); icon `public/imgs/us-probe.png` |
| Lock-in Amplifier — Imperial College London (2025) | Built a fully digital lock-in amplifier and signal-processing chain with early-stage analogue signal processing | Report and embedded PDF preview: `public/06066818_06069202_ELEC70130_C3 (1).pdf`; icon `public/imgs/heart.png` |
| MEMS Suspension Simulator — Imperial College London (2026) | Studied MEMS suspension behaviour and built a stiffness-matrix solver to predict deformation and reaction forces | Interactive page and embedded preview: `legacy-static/mems-simulator.html`; report: `public/ELEC70102_Stiffness_Matrix_Report.pdf`; icon `public/imgs/heart.png` |
| Operations — Scale AI (2024) | Oversaw machine-learning data production for an automotive client; trained and managed annotators, ensured data quality, delivered the product, and used SQL to query large databases | Organization: [Scale AI](https://scale.com/); icon `public/imgs/bear.png` |
| Tutor — H.A.N.D.S (June–December 2023) | Taught weekly maths classes in Spanish to adult Mexican immigrants working toward high-school completion in the Bronx, New York City | [H.A.N.D.S. / Clases de GED](https://jeromehands.com/clasesdeged); icon `public/imgs/pencil.png` |
| ML Researcher — Universidad Iberoamericana (June–December 2023) | Researched breast-cancer diagnosis using convolutional neural networks; connected the academic lab with a local nonprofit to access mammograms of Mexican women | Icon `public/imgs/NN.png`; no external project link in the current page |
| Materials Science Lab Assistant — Universidad Iberoamericana (January–June 2022) | Synthesized nanomaterials for research into catalysts for hydrogen production | Icon `public/imgs/flask.png`; no external project link in the current page |

## Footer and attribution

| Item | Current content | Related assets / links |
|---|---|---|
| Template credit | “Template adapted from © 2026 Coco Hernandez.” | [cocohernandez GitHub repository](https://github.com/cocohernandez/cocohernandez) |

## Existing local assets and implementation files

These are present in the repository. Some are not currently referenced from `legacy-static/index.html`; keep them in the inventory until you decide whether they belong in the redesign.

- **Images in use:** `public/imgs/NN.png`, `public/imgs/at-symbol.png`, `public/imgs/bear.png`, `public/imgs/dot-symbol.png`, `public/imgs/flask.png`, `public/imgs/heart.png`, `public/imgs/nopalito.png`, `public/imgs/pencil.png`, `public/imgs/potrito-dormido.png`, `public/imgs/potrito.png`, `public/imgs/tomato.png`, `public/imgs/us-probe.png`.
- **Images present but not referenced in the page:** `public/imgs/cottage.png`, `public/imgs/substack.png`.
- **PDF present but not currently linked from the page:** `public/ELEC70132_Sensor_Nodes_Datasheet (3).pdf`.
- **Page styling:** `legacy-static/style.css`.
- **Fragments title animation:** `legacy-static/fragments-title.js` (canvas animation; respects the reduced-motion preference).
- **Interactive simulator:** `legacy-static/mems-simulator.html`.
- **Documents:** `public/thesis-main.pdf`, `public/thesis-poster.pdf`, `public/06066818_06069202_ELEC70130_C3 (1).pdf`, `public/ELEC70102_Stiffness_Matrix_Report.pdf`, and the currently unlinked sensor-nodes datasheet above.

## Notes for the Figma redesign

- The current visible groupings are “Current Projects” and “(Some) Past Projects”; this inventory does not prescribe new groupings.
- The Cleo page, thesis poster, lock-in report, and MEMS simulator are currently shown in embedded frames/previews.
- The site has no explicit navigation menu or social-media links in the current HTML.
