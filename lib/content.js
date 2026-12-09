const pdf = (name) => `/${encodeURIComponent(name)}`;

export const thesisPdf = pdf("thesis-main.pdf");
export const thesisPoster = pdf("thesis-poster.pdf");
export const lockInPdf = pdf("06066818_06069202_ELEC70130_C3 (1).pdf");
export const memsReport = pdf("ELEC70102_Stiffness_Matrix_Report.pdf");
export const memsSimulator = "/mems-simulator.html";

export const projects = [
  {
    id: "fragments",
    title: "Fragments",
    role: "Software Engineer",
    dates: "Present",
    media: "fragments",
    links: [
      {
        href: "https://fragments-demo.vercel.app/",
        label: "Demo",
      },
    ],
    summary:
      "Fragments is a digital library and reading platform that manages what you want to read, and keeps safely the fragments you loved, providing a beautiful reading experience for online content. Send articles, websites, tweets, or any form of text-based content to Fragments and read without distractions, highlight and jot down notes along the way and keep an organized collection of the fragments that moved you and the wisdom you do not want to forget. If you used to underline, you will again. Fragments alive and a work in progress, but you can find a rudientary demo here.",
    embed: null,
  },
  {
    id: "cleo",
    title: "Cleo",
    role: "Software Engineer",
    dates: "Present",
    media: "figure",
    icon: "/imgs/cleo.svg",
    iconAlt: "",
    links: [
      {
        href: "https://cleo-health.lovable.app",
        label: "Live preview",
      },
    ],
    summary:
      "Due to a struggle with my health, I built a mobile app to track my food and blood glucose levels, with a PostgreSQL backend on Supabase. You can take a look at my MVP below :).",
    embed: "cleo",
  },
  {
    id: "appaloosa",
    title: "Appaloosa",
    role: "Writing",
    dates: "Present",
    media: "icon",
    icon: "/imgs/nopalito.png",
    iconAlt: "",
    links: [
      {
        href: "https://adrivcc.substack.com/?r=kbds&utm_campaign=pub-share-checklist",
        label: "Publication",
      },
    ],
    summary:
      "A publication in English where I will be writing articles that investigate Mexican society, politics and economics, making Mexico a little bit more accessible for the English-speaking world.",
    embed: null,
  },
  {
    id: "portfolio",
    title: "Portfolio",
    role: "GitHub",
    dates: "2023–Present",
    media: "empty",
    links: [
      {
        href: "https://github.com/adrivcccc?tab=repositories",
        label: "GitHub repositories",
      },
    ],
    summary:
      "I'm familiar with different languages including Python, C, C++, Javascript, Typescript, Matlab, SQL, HTML, and CSS. I am also familiar with libraries including TensorFlow, OpenCV, scikit-learn, Matplotlib, pandas, and Jupyter Notebooks.",
    embed: null,
  },
  {
    id: "masters",
    title: "Signal processing algorithms for ultrasound imaging",
    role: "Researcher",
    dates: "2025–2026",
    media: "figure",
    icon: "/imgs/clip_vs_fold_line37_ff30_no-grid-transparent.svg",
    iconAlt: "",
    links: [
      { href: thesisPdf, label: "Thesis" },
      { href: thesisPoster, label: "Poster" },
    ],
    summary:
      "For my Master's thesis, I implemented a novel framework consisting of a special signal-acquisition technique and digital-signal-processing algorithms to circumvent the loss of information caused by ADC saturation when digitising high-dynamic-range signals. The framework successfully mitigated signal clipping in ultrasound echoes, yielding higher-quality ultrasound images. A short summary poster can be found here.",
    embed: "poster",
  },
  {
    id: "lock-in",
    title: "Lock-in Amplifier",
    role: "Imperial College London",
    dates: "2025",
    media: "icon",
    icon: "/imgs/heart.png",
    iconAlt: "",
    links: [{ href: lockInPdf, label: "Report" }],
    summary:
      "For my advanced instrumentation course, I built a full-digital lock-in amplifier and digital signal processing chain with early-stage analogue signal processing. A report can be found here.",
    embed: "lock-in",
  },
  {
    id: "mems",
    title: "MEMS Suspension Simulator",
    role: "Imperial College London",
    dates: "2026",
    media: "icon",
    icon: "/imgs/heart.png",
    iconAlt: "",
    links: [
      { href: memsSimulator, label: "Open simulator" },
      { href: memsReport, label: "Report" },
    ],
    summary:
      "Studied MEMS suspension behaviour and built a stiffness matrix solver to predict deformation and reaction forces. Try the interactive browser version below, or find the report here.",
    embed: "mems",
  },
  {
    id: "operations",
    title: "Operations",
    role: "Scale AI",
    dates: "2024",
    media: "icon",
    icon: "/imgs/bear.png",
    iconAlt: "",
    links: [{ href: "https://scale.com/", label: "Scale AI" }],
    summary:
      "Oversaw the production of machine learning data for a car manufacturer client. Was in charge of overseeing the full chain of operation, from training and managing a team of hundreds of annotators, to ensuring the quality of the data produced, to delivering the final product to the client. Managed very large databases so learned SQL and queried A LOT.",
    embed: null,
  },
  {
    id: "tutor",
    title: "Tutor",
    role: "H.A.N.D.S",
    dates: "June–December 2023",
    media: "icon",
    icon: "/imgs/pencil.png",
    iconAlt: "",
    links: [
      {
        href: "https://jeromehands.com/clasesdeged",
        label: "H.A.N.D.S",
      },
    ],
    summary:
      "Taught math classes weekly, in Spanish, to adult Mexican immigrants who were striving to complete their high school education in The Bronx, New York City.",
    embed: null,
  },
  {
    id: "ml",
    title: "ML Researcher",
    role: "Universidad Iberoamericana",
    dates: "June–December 2023",
    media: "icon",
    icon: "/imgs/NN.png",
    iconAlt: "",
    links: [],
    summary:
      "Researched breast cancer diagnosis using Convolutional Neural Networks. Connected our academic lab with a local non-profit to access a dataset of mammograms of Mexican women, an important step in the research of underserved populations.",
    embed: null,
  },
  {
    id: "materials",
    title: "Materials Science Lab Assistant",
    role: "Universidad Iberoamericana",
    dates: "January–June 2022",
    media: "icon",
    icon: "/imgs/flask.png",
    iconAlt: "",
    links: [],
    summary:
      "Synthesized nanomaterials for research purposes in their use as catalysts for hydrogen production.",
    embed: null,
  },
];

export const cvEntries = [
  {
    id: "masters",
    role: "Master’s Research — Imperial College London",
    dates: "2025–2026",
    projectId: "masters",
  },
  {
    id: "lock-in",
    role: "Lock-in Amplifier — Imperial College London",
    dates: "2025",
    projectId: "lock-in",
  },
  {
    id: "mems",
    role: "MEMS Suspension Simulator — Imperial College London",
    dates: "2026",
    projectId: "mems",
  },
  {
    id: "fragments",
    role: "Solo Dev — Fragments",
    dates: "Present",
    projectId: "fragments",
  },
  {
    id: "cleo",
    role: "Founder & Solo Dev — Cleo",
    dates: "Present",
    projectId: "cleo",
  },
  {
    id: "appaloosa",
    role: "Writer — Appaloosa",
    dates: "Present",
    projectId: "appaloosa",
  },
  {
    id: "portfolio",
    role: "Portfolio / technical skills",
    dates: "2023–Present",
    projectId: "portfolio",
  },
  {
    id: "operations",
    role: "Operations — Scale AI",
    dates: "2024",
    projectId: "operations",
  },
  {
    id: "tutor",
    role: "Tutor — H.A.N.D.S",
    dates: "June–December 2023",
    projectId: "tutor",
  },
  {
    id: "ml",
    role: "ML Researcher — Universidad Iberoamericana",
    dates: "June–December 2023",
    projectId: "ml",
  },
  {
    id: "materials",
    role: "Materials Science Lab Assistant — Universidad Iberoamericana",
    dates: "January–June 2022",
    projectId: "materials",
  },
];

export function projectById(id) {
  return projects.find((project) => project.id === id);
}
