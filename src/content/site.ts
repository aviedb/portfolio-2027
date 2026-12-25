import { cv } from "./cv";

/**
 * All editable copy for the portfolio lives here.
 *
 * Rich text (headlines, highlighted phrases) uses `Rich` segments:
 *   "plain text"
 *   { text: "…", tone: "dim" | "accent" | "mark" }
 *   { br: true }  // line break
 *
 */

export type Tone = "dim" | "accent" | "mark";
export type Segment = string | { text: string; tone: Tone } | { br: true };
export type Rich = Segment[];

export type IconName =
  | "campus"
  | "pin"
  | "language"
  | "code"
  | "mail"
  | "linkedin"
  | "instagram"
  | "download"
  | "arrow-right"
  | "arrow-up-right"
  | "upload"
  | "file"
  | "chevron-right";

export type Link = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Profile & global                                                    */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Avied Bachmid",
  initials: "AB",
  photo: { src: "/profile.webp", alt: "Portrait of Avied Bachmid" } as
    | { src: string; alt: string }
    | undefined,
  handle: "aviedb",
  path: "~/portfolio-2027",
  role: "Software Engineer | Lecturer",
  email: "hello@avied-tias.love",
  availability: "Open to collaborations",
  location: {
    label: "Kendari, ID",
    timeZoneLabel: "WITA",
    timeZone: "Asia/Makassar",
  },
  facts: [
    { icon: "campus", text: "Faculty of Engineering, UM Kendari" },
    { icon: "pin", text: "Kendari, Indonesia" },
    { icon: "language", text: "English, Bahasa Indonesia" },
    { icon: "code", text: "github.com/aviedb", href: "https://github.com/aviedb" },
    { icon: "linkedin", text: "linkedin.com/in/aviedb", href: "https://linkedin.com/in/aviedb" },
    { icon: "instagram", text: "instagram.com/aviedb", href: "https://instagram.com/aviedb" },
    { icon: "mail", text: "hello@avied-tias.love", href: "mailto:hello@avied-tias.love" },
  ] satisfies { icon: IconName; text: string; href?: string }[],
  cv, // see src/content/cv.ts
};

export const meta = {
  title: "Avied Bachmid",
  description:
    "Software engineer and lecturer. I build things, and teach the next batch of engineers how to build things.",
  /** Picture shown when a page is shared (LinkedIn, WhatsApp…). 1200×630, in /public. */
  previewImage: {
    url: "/og.png",
    width: 1200,
    height: 630,
    alt: "Avied Bachmid, software engineer and lecturer. The card is styled like a code editor, with a photo of Avied on the right.",
  },
};

/**
 * "Files" shown as editor tabs in the top bar. Each one is its own page.
 * `href: "/"` is this homepage; every other entry gets a page generated at
 * build time from `app/[file]/page.tsx` (path = href without the slash).
 */
export type EditorFile = { name: string; href: string };

export const files: EditorFile[] = [
  { name: "aviedb.info", href: "/" },
  { name: "things.shipped", href: "/things-shipped" },
  { name: "my.lectures", href: "/my-lectures" },
  { name: "my.publications", href: "/my-publications" },
];

/**
 * What search results and link previews show for each file, keyed by its `href`.
 * Keep titles under about 60 characters and descriptions under about 160. Every page
 * except the homepage gets " · Avied Bachmid" added to its title.
 */
export const seo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Avied Bachmid – Software Engineer & Lecturer in Indonesia",
    description:
      "Avied Bachmid is a software engineer and lecturer in Kendari, Indonesia, building mobile, desktop and web apps and teaching at UM Kendari.",
  },
  "/things-shipped": {
    title: "Projects: Mac, Mobile & Web Apps",
    description:
      "Apps, platforms and algorithms by Avied Bachmid, including Ringan for macOS, the Stidio learning platform, Urban Echo and RouteSegmentation.",
  },
  "/my-publications": {
    title: "Publications & Research Papers",
    description:
      "Papers and book chapters by Avied Bachmid on route segmentation, navigation, mobile performance, software defect prediction and image compression.",
  },
};

/** Placeholder for files that don't have content yet. */
export const comingSoon = {
  firstLine: "Coming soon",
  outlineEmpty: "Nothing here yet.",
};

/** Right-hand "On this page" index. `id` must match a section id. */
export const sections = [
  { id: "work", label: "01 Work" },
  { id: "about", label: "02 About" },
  { id: "experience", label: "03 Experience" },
  { id: "education", label: "04 Education" },
  { id: "teaching", label: "05 What I do" },
  { id: "stack", label: "06 Toolbox" },
  { id: "feedback", label: "07 Feedback" },
  { id: "contact", label: "08 Contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: "§ 00 / hello",
  headline: [
    "I build things,",
    { br: true },
    { text: "and teach", tone: "dim" },
    { text: " the next batch ", tone: "accent" },
    { text: "of engineers how to build things.", tone: "dim" },
  ] satisfies Rich,
  intro:
    [
      "As a software engineer, I build ",
      { text: "[responsive, performant, user-friendly]", tone: "mark" },
      " apps for mobile, desktop and the web. And what I learn building them goes straight back into my lectures.",
    ] satisfies Rich,
};

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

/**
 * Built-in illustrations for projects without a screenshot yet.
 * "window" is the app-window mock-up (fill it in with `windowMock`),
 * "phone" is for mobile apps.
 */
export type ProjectArt = "window" | "phone" | "cutout" | "decks" | "site";

export type Project = {
  /** Unique, URL-safe id. Used as the card's anchor on things.shipped (#ringan). */
  id: string;
  name: string;
  /** Short label shown after the number, e.g. "macOS app". */
  kind: string;
  /** Optional tag on the right of the label, e.g. "Open source". */
  status?: string;
  /** One or two sentences. Used on every card. */
  summary: string;
  /** Longer text for big cards (the featured card, large/tall/wide tiles). Falls back to `summary`. */
  description?: string;
  /** Extra mono line under the description on the featured card. */
  footnote?: Rich;
  stack?: string[];
  link?: Link;

  /**
   * Image in /public, e.g. "/projects/ringan.webp". When set, it replaces `art`.
   * fit: "cover" (default) fills the box and crops; "contain" shows the whole image,
   * padded, over the grid backdrop (best for window shots with a transparent shadow).
   */
  screenshot?: { src: string; alt: string; fit?: "cover" | "contain" };
  /** Illustration used when there's no screenshot. Defaults to "site". */
  art?: ProjectArt;
  /** Content for the "window" illustration. */
  windowMock?: { dropTitle: string; dropHint: string; actions: string[]; highlightedAction?: string };

  /**
   * Placement on aviedb.info:
   *   "featured"  → the big card (every featured project gets one, in list order)
   *   "mentioned" → the row of small cards below it
   *   omitted     → only listed on things.shipped
   */
  home?: "featured" | "mentioned";
  /**
   * Tile size in the things.shipped bento grid (default "small"):
   *   "small" 1×1 · "wide" 2×1 · "tall" 1×2 · "large" 2×2
   * Tiles stack in a single column on narrow screens.
   */
  bento?: "small" | "wide" | "tall" | "large";
};

/**
 * All projects, in display order (aviedb.info and things.shipped both read from here).
 *
 * Template for a new project:
 *
 *   {
 *     id: "my-project",
 *     name: "My Project",
 *     kind: "iOS app",
 *     status: "In beta",
 *     summary: "What it does, in one or two sentences.",
 *     description: "A longer paragraph for the big cards.",
 *     stack: ["Swift", "SwiftUI"],
 *     link: { label: "github.com/aviedb/my-project", href: "https://github.com/aviedb/my-project" },
 *     screenshot: { src: "/projects/my-project.png", alt: "My Project's main window" },
 *     art: "site",        // fallback until the screenshot exists
 *     home: "mentioned",
 *     bento: "wide",
 *   },
 */
export const work: Project[] = [
  {
    id: "ringan",
    name: "Ringan",
    kind: "macOS app",
    status: "Open source",
    summary:
      "A drop-first batch tool for images, video and PDFs. Fully offline, powered by ImageMagick.",
    description:
      "Drag in images, video or PDFs and batch-process them in one go. Built on ImageMagick, runs fully offline, and ships background removal as an on-device model you download only if you need it.",
    footnote: ["“Ringan” is Indonesian for ", { text: "light", tone: "mark" }, "."],
    stack: ["SwiftUI", "ImageMagick", "ffmpeg", "Ghostscript"],
    link: { label: "github.com/aviedb/Ringan.app", href: "https://github.com/aviedb/Ringan.app" },
    screenshot: {
      src: "/projects/ringan.webp",
      alt: "Ringan's main window compressing a photo from 1.2 MB to 200 KB, with a before and after slider in the middle and target size options on the right.",
      fit: "contain",
    },
    art: "window",
    windowMock: {
      dropTitle: "Drop images, videos or PDFs",
      dropHint: "Everything stays on this Mac",
      actions: [
        "Compress",
        "Convert",
        "Crop",
        "Resize",
        "Rotate & flip",
        "Strip metadata",
        "Remove background",
        "Organize PDF",
      ],
      highlightedAction: "Remove background",
    },
    home: "featured",
    bento: "large",
  },
  {
    id: "stidio",
    name: "Stidio: STI Studio",
    kind: "Web platform",
    status: "PWA",
    summary:
      "Learning Management System for the Information Systems and Technology Program, Faculty of Engineering, UM Kendari.",
    description:
      "Stidio is a Learning Management System (LMS) designed for the Information Systems and Technology Program at the Faculty of Engineering, UM Kendari. It provides a centralized platform for students and faculty to access course materials, submit assignments, and track academic progress.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Neon", "Vercel"],
    link: { label: "https://stidio.vercel.app/", href: "https://stidio.vercel.app/" },
    screenshot: {
      src: "/projects/stidio.webp",
      alt: "Stidio's main window: a dashboard showing various courses, assignments, and student progress metrics.",
      fit: "contain",
    },
    art: "site",
    home: "mentioned",
    bento: "large",
  },
  {
    id: "la-reflect",
    name: "LA-Reflect",
    kind: "Web platform",
    summary:
      "Helps teachers build multimedia learning activities and track how their students engage with them.",
    description:
      "LA-Reflect helps teachers create activities with multimedia content, and tracks the learning interactions and artefacts their students produce.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: { label: "https://lareflect.edublab.net", href: "https://lareflect.edublab.net" }, //https://mdl.ireflect.la/my/courses.php
    screenshot: {
      src: "/projects/lareflect.webp",
      alt: "LA-Reflect's main window: a dashboard showing various learning activities and student engagement metrics.",
      fit: "contain",
    },
    art: "site",
    bento: "wide",
    home: "mentioned"
  },
  {
    id: "urban-echo",
    name: "Urban Echo",
    kind: "Web app",
    summary:
      "A digital twin of a city's transport network and its population, powered by agent-based simulation.",
    description:
      "Urban Echo gives transport planners a dynamic digital twin of a city's transport network and its individual residents, powered by advanced agent-based simulations.",
    stack: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS"],
      link: { label: "urban-echo-demo.vercel.app", href: "https://urban-echo-demo.vercel.app/" },
    screenshot: {
      src: "/projects/urban-echo.webp",
      alt: "Urban Echo's main window: a map of a city with a transport network and individual residents, with a control panel for adjusting simulation parameters.",
      fit: "contain",
    },
    art: "site",
    bento: "wide",
    home: "mentioned"
  },
  {
    id: "route-segmentation",
    name: "RouteSegmentation Algorithm",
    kind: "Algorithm",
    // status: "ICITEE 2024",
    summary:
      "An algorithm that identifies the area around a travel route. In our experiments, it ran significantly faster than RouteBoxer, Google's open-source utility library.",
    description:
      "RouteSegmentation identifies the perimeter area around a travel route. In our experiments, it ran significantly faster than RouteBoxer, Google's open-source utility library for the Maps API, and its performance stayed relatively consistent across perimeter distances. A later optimization with Douglas-Peucker cut the number of route points by 96.84% on average.",
    stack: ["Douglas-Peucker", "Android", "Java"],
      link: {
      label: "GitHub - Public-RouteSegmentation",
      href: "https://github.com/aviedb/Public-RouteSegmentation",
    },
    screenshot: {
      src: "/projects/route-segmentation.webp",
      alt: "RouteSegmentation Algorithm's visualization of the perimeter area surrounding a travel path.",
      fit: "contain",
    },
    art: "site",
    bento: "large",
    home: "mentioned"
  },
  {
    id: "creator-advance",
    name: "Creator Advance",
    kind: "Web platform",
    summary:
      "Helping YouTube creators access their earnings faster with weekly advances.",
    description:
      "Creator Advance helps YouTube creators manage their content and finances, providing them with faster access to their earnings through weekly advances.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: { label: "https://creatoradvance.com/", href: "https://creatoradvance.com/" },
    screenshot: {
      src: "/projects/creator-advance.webp",
      alt: "Creator Advance's main window: a dashboard showing various financial metrics and content management tools.",
      fit: "contain",
    },
    art: "site",
    bento: "small",
  },
  {
    id: "go-coco-ai",
    name: "Go Coco AI",
    kind: "Mobile app",
    summary: "A mobile app for AI-driven art creation and print-on-demand services.",
    stack: ["React Native", "Expo", "TypeScript"],
    // link: { label: "App Store", href: "https://apps.apple.com/us/app/go-coco-ai/id6469733391" },
    screenshot: {
      src: "/projects/go-coco-ai.webp",
      alt: "Go Coco AI's checkout window: a list of AI-generated artworks with options to select and purchase them.",
      fit: "contain",
    },
    art: "phone",
    bento: "small",
  },
  {
    id: "mykedai",
    name: "myKedai",
    kind: "Mobile app",
    summary:
      "Telin Malaysia's app for selling prepaid reloads and paying bills, with 100K+ downloads on Google Play.",
    stack: ["React Native", "JavaScript"],
    link: { label: "Google Play Store", href: "https://play.google.com/store/apps/details?id=hash.myriatek.telinmy.dealer" },
    screenshot: {
      src: "/projects/myKedai.webp",
      alt: "myKedai's main window: a list of available products with a search bar and a shopping cart.",
      fit: "contain",
    },
    art: "phone",
    bento: "tall",
  },
  {
    id: "course-decks",
    name: "Course decks",
    kind: "Teaching kits",
    summary:
      "Weekly study materials, slides, and live demos for programming and IT courses, from UI/UX Design to Data Mining.",
    // stack: ["PowerPoint", "Modular"],
    art: "decks",
    bento: "small",
  },
  {
    id: "jobhere",
    name: "Jobhere",
    kind: "Progressive web app",
    summary:
      "My undergraduate thesis project: a PWA that connects small businesses with part-time workers.",
    stack: ["Next.js", "Next-pwa", "TypeScript", "Firebase", "Vercel", "Tailwind CSS"],
    link: { label: "jobhere.vercel.app", href: "https://jobhere.vercel.app" },
    art: "phone",
    bento: "small",
  },
  {
    id: "this-site",
    name: "This site",
    kind: "Web",
    summary: "Next.js on Vercel. Prerendered pages, one small function for this contact form, no trackers.",
    stack: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS"],
    link: { label: "github.com/aviedb/portfolio-2027", href: "https://github.com/aviedb/portfolio-2027" },
    screenshot: {
      src: "/projects/portfolio.webp",
      alt: "This site's main window: a personal portfolio styled like a code editor.",
      fit: "contain",
    },
    art: "site",
    bento: "wide",
  },
];

/** Copy for the "selected work" section on aviedb.info. */
export const selectedWork = {
  eyebrow: "§ 01 / selected work",
  title: "Things I've shipped",
  allLink: { label: "All projects", href: "/things-shipped" },
};

/** Copy for the things.shipped file. */
export const thingsShipped = {
  eyebrow: "// things.shipped",
  title: "Everything I've shipped",
  intro:
    "Apps, platforms, algorithms and teaching material.",
};

/* ------------------------------------------------------------------ */
/* Publications (my.publications)                                      */
/* ------------------------------------------------------------------ */

export type Publication = {
  /** For a book chapter, the chapter's title (the book goes in `venue`). */
  title: string;
  /** As cited, comma-separated. Your own name (`myPublications.me`) is highlighted. */
  authors?: string;
  /** Full venue name: the conference, journal, or book title. */
  venue: string;
  /** Short venue name shown in the meta line, e.g. "ICITEE". */
  venueShort?: string;
  /** Publication year, or `"Forthcoming"` while it's not out yet (listed first). */
  year: string;
  /** Defaults to "Conference paper". E.g. "Journal article", "Book chapter". */
  type?: string;
  /** Language it's written in, when that isn't English. */
  lang?: "id";
  /** Shown after the venue when set. */
  isbn?: string;
  /** E.g. "Best Paper Award". Shown in the meta line. */
  award?: string;
  abstract?: string;
  /** Where to read it (DOI, ResearchGate, publisher…). */
  link?: string;
  /** `id` of a related project in `work`; links to its tile on things.shipped. */
  project?: string;
};

/**
 * Everything published: papers, book chapters… Order doesn't matter: the page groups
 * them by year (forthcoming first, then newest first) and keeps your order within a
 * year. Numbers ([1], [2]…) count from the oldest, so adding one never renumbers the others.
 */
export const publications: Publication[] = [
  {
    title: "Teknik Analisis Data dan Evaluasi Penelitian Teknologi Informasi",
    authors: "MA Bachmid",
    venue: "Metodologi Penelitian Teknologi Informasi: Panduan Meneliti di Dunia Digital",
    year: "2026",
    type: "Book chapter",
    lang: "id",
    isbn: "978-634-03-1161-7",
    link: "https://arahcahayamedia.my.id/product/metodologipenelitian-teknologi-informasi/",
  },
  {
    title:
      "Performance Analysis of RouteSegmentation Algorithm in Identifying Perimeter Area Around Travel Route",
    authors: "MA Bachmid, MYA Haq, MR Mumtaz, A Pinandito",
    venue:
      "16th International Conference on Information Technology and Electrical Engineering (ICITEE)",
    venueShort: "ICITEE",
    year: "2024",
    abstract:
      "Prior study has developed the RouteSegmentation algorithm to identify the perimeter area surrounding a route. In this study, a comparative experiment was carried out to investigate the performance of the RouteSegmentation algorithm implementation in contrast to the RouteBoxer algorithm. Both algorithms play a crucial role in geographical information systems (GIS), particularly in enhancing navigational tools by identifying points of interest along specified routes. Through systematic experimentation using various perimeter distance values and types of route, the trade-offs between processing efficiency and the granularity of the area identified by these algorithms were evaluated. The results demonstrate that RouteSegmentation maintained relatively consistent performance across different perimeter distance values and statistically significantly faster processing time than RouteBoxer. Furthermore, while the RouteBoxer algorithm benefits from larger perimeter distance values by reducing processing time, it compromises the coverage results of the algorithm and potentially undermines its usefulness in practical scenarios. This study not only provides insights into the optimal use of perimeter distance values for each algorithm but also guides users in selecting the appropriate algorithm based on their specific application needs, balancing detailed geographical analysis and runtime efficiency.",
    link: "https://ieeexplore.ieee.org/document/10808610",
    project: "route-segmentation",
  },
  {
    title:
      "Exploring the Impact of Ensemble Learning using Various AI Models for Software Defect Prediction",
    
    authors: "MR Mumtaz, MA Bachmid, RA Putri, A Pinandito",
    venue:
      "2nd International Conference on Technology, Engineering and Computing Applications (ICTECA)",
    venueShort: "ICTECA",
    year: "2024",
  },
  {
    title:
      "Exploring the Impact of Bayesian Optimization Towards Performance for Software Defect Prediction",
    authors: "RA Putri, MR Mumtaz, MA Bachmid, H Tolle, A Pinandito",
    venue:
      "2nd International Conference on Technology, Engineering and Computing Applications (ICTECA)",
    venueShort: "ICTECA",
    year: "2024",
  },
  {
    title:
      "Performance Optimization of RouteSegmentation Algorithm Using Douglas-Peucker Line Simplification Approach",
    authors: "MA Bachmid, MR Mumtaz, MYA Haq, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
    abstract:
      "This paper investigates the optimization of the RouteSegmentation algorithm by integrating the Douglas-Peucker line simplification method in the context of intercity travel. The primary goal of the research is to enhance the algorithm's performance by effectively reducing the number of route pathway points while preserving the quality of perimeter area identification. The study focuses on a single pair of source and destination coordinates within East Java Province, analyzing up to 2,000 route pathway points. These points were divided into 20 subsets, each containing between 100 and 2,000 points with an increment of 100 points per subset. To optimize the RouteSegmentation process, a fixed threshold distance of 50 meters was applied using the Douglas-Peucker algorithm, which resulted in an average reduction of 96.84% in the number of points across all subsets. Importantly, this reduction was achieved without sacrificing the visual quality of the algorithm's output, as the perimeter area identification remained consistent and accurate. The experimental results, conducted within an Android application environment, demonstrate that the optimized RouteSegmentation algorithm significantly reduces processing time and memory usage compared to the non-simplified version. This substantial improvement underscores the effectiveness and efficiency of the Douglas-Peucker simplification in enhancing the RouteSegmentation algorithm's performance, offering a robust solution for efficient and scalable navigation systems, particularly in mobile applications.",
    link: "https://www.researchgate.net/publication/387141931_Performance_Optimization_of_RouteSegmentation_Algorithm_Using_Douglas-Peucker_Line_Simplification_Approach",
    project: "route-segmentation",
  },
  {
    title:
      "The Influence of Tolerance Distance on Douglas-Peucker Line Simplification Algorithm Performance",
    authors: "MYA Haq, MA Bachmid, RB Paramadani, RS Sianturi, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
  },
  {
    title:
      "Optimizing Public Transit Route Recommendation Systems Using Time-Based Dijkstra Algorithm: A Case Study",
    authors: "HI Fathoni, MA Bachmid, RBM Ghifari, MR Mumtaz, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
  },
  {
    title:
      "Time-Based Geofencing for Efficient Point-Of-Interest Selection",
    authors: "RBM Ghifari, MA Bachmid, HI Fathoni, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
  },
  {
    title:
      "Comparative Analysis of Lossy Image Formats with Huffman Encoding Across Different Resolutions",
    authors: "MR Mumtaz, MA Bachmid, HI Fathoni, F Utaminingrum, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
  },
  {
    title:
      "Exploring the Impact of Various Image Compression on Machine and Deep Learning Model Accuracy",
    authors: "MR Mumtaz, MA Bachmid, F Utaminingrum, A Pinandito",
    venue:
      "9th International Conference on Sustainable Information Engineering and Technology (SIET)",
    venueShort: "SIET",
    year: "2024",
  },
  {
    title:
      "RouteSegmentation Algorithm to Identify Perimeter Area Surrounding Travel Path for Improved Navigation and POI Detection",
    authors: "MA Bachmid, MYA Haq, MR Mumtaz, A Pinandito",
    venue:
      "3rd International Conference On Multidisciplinary Applications of Information Technology (ICOMIT)",
    venueShort: "ICOMIT",
    year: "2024",
    abstract:
      "This paper introduces RouteSegmentation, an algorithm to identify the perimeter area that surrounds a travel route. RouteSegmentation, which is suggested in this study, consists of two main processes: generating the segment polygons and merging all the segment polygons into a single polygon depicting the perimeter area surrounding the route. A comprehensive performance analysis of RouteSegmentation, including a comparison of three different polygon union methods for the second process of the algorithm, is presented. The results demonstrate that for the first process, which is generating segment polygons, RouteSegmentation maintains consistent performance across a range of numbers of points. The second process, with the comparison of three different polygon union methods, results in a tie between the Unary Union and Cascaded Union, and both outperform the Overlay Union in terms of performance. Therefore, the Unary Union or Cascaded Union method is a fine choice for the second process to apply in RouteSegmentation.",
    link: "https://www.researchgate.net/publication/387141598_RouteSegmentation_Algorithm_to_Identify_Perimeter_Area_Surrounding_Travel_Path_for_Improved_Navigation_and_POI_Detection",
    award: "Best Paper Award",
    project: "route-segmentation",
  },
  {
    title:
      "The Impact of Gamification Towards Repurchase Intention in E-Wallet Application",
    authors: "MR Mumtaz, MA Bachmid, G Pradipta, H Tolle, A Pinandito",
    venue:
      "3rd International Conference On Multidisciplinary Applications of Information Technology (ICOMIT)",
    venueShort: "ICOMIT",
    year: "2024",
  },
  {
    title:
      "Pengembangan Aplikasi Pencarian dan Penawaran Kerja Paruh Waktu untuk Usaha Mikro, Kecil, dan Menengah (UMKM) berbasis Progressive Web App (Studi Kasus Kota Malang)",
    authors: "MA Bachmid, MT Ananta, KC Brata",
    venue:
      "Jurnal Pengembangan Teknologi Informasi dan Ilmu Komputer (J-PTIIK)",
    year: "2022",
    abstract:
      "UMKM di Kota Malang seringkali mempekerjakan karyawan dengan kontrak paruh waktu, terutama karena kesulitan mendapatkan permodalan dan adanya banyak mahasiswa yang siap bekerja paruh waktu. Bagi mahasiswa, bekerja paruh waktu merupakan cara untuk mendapatkan pengalaman kerja serta uang jajan tambahan. Namun, sejauh ini proses rekrutmen karyawan UMKM masih mengandalkan forum pada sosial media seperti Facebook dan seringkali mengalami kesulitan karena keterbatasan pada forum lowongan kerja tersebut, seperti relevansi yang kurang baik, tidak adanya template pada posting lowongan, dan jarangnya pembaharuan informasi. Untuk mengatasi masalah tersebut, peneliti mengembangkan sebuah aplikasi pencarian dan penawaran kerja paruh waktu bernama Jobhere yang dikembangkan dengan teknologi progressive web app. Aplikasi Jobhere dikembangkan dengan metodologi SDLC waterfall. Penggunaan metodologi waterfall dikarenakan kebutuhan fungsional sistem sudah terdefinisikan diawal pengembangan dan tidak diperlukan iterasi dan perubahan kebutuhan.",
    link: "https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/11968",
    type: "Journal article",
    lang: "id",
    project: "jobhere",
  },
];

/** Copy for the my.publications file. */
export const myPublications = {
  eyebrow: "// my.publications",
  title: "My publications",
  intro: "Peer-reviewed papers and book chapters, newest first.",
  /** Your name as it appears in author lists, highlighted in each entry. */
  me: "MA Bachmid",
};

/** Copy used inside the "Course decks" illustration. */
export const deckArt = { code: "OOP-05", title: "Abstract Data Types" };

/* ------------------------------------------------------------------ */
/* Principles band                                                     */
/* ------------------------------------------------------------------ */

export const principles = {
  label: "Principles",
  words: ["Fast", "Simple", "Clear"],
  caption: "Three rules for writing software, and for teaching it.",
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: "§ 02 / about",
  title: ["Half classroom,", { br: true }, { text: "half workbench.", tone: "dim" }] satisfies Rich,
  paragraphs: [
    [
      "In the classroom I lecture at the ",
      { text: "Faculty of Engineering, UM Kendari", tone: "mark" },
      ", teaching design and programming, supervising and examining theses.",
    ],
    [
      "At the workbench I ",
      { text: "ship real products", tone: "mark" },
      ": mobile, desktop and web apps built to be fast and easy to use. Every bug I fix and every trade-off I make ends up as an example in class.",
    ],
  ] satisfies Rich[],
  portrait: {
    src: "/portrait.webp",
    alt: "Portrait of Avied Bachmid",
    placeholder: "[YOUR PORTRAIT]",
    caption: "Kuala Lumpur, Malaysia — SIET 2024.",
  },
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  /** Optional: one sentence on what the work was. */
  summary?: string;
};

export const experience = {
  eyebrow: "§ 03 / experience",
  items: [
    {
      period: "2026 — present",
      role: "Lecturer",
      org: "Faculty of Engineering, UM Kendari - Indonesia",
      summary:
        "Teach programming, mobile development, databases and UI/UX design, supervise and examine theses, and built Stidio, the study program's LMS.",
    },
    { period: "2020 — present", role: "Software engineer", org: "Independent - Remote, Indonesia" },
    {
      period: "2023 — 2026",
      role: "Software Engineer",
      org: "Ginap Consulting - Remote, Nigeria",
      summary:
        "Handled the front end of LA-Reflect (with Kyoto University), Urban Echo, Creator Advance and Go Coco AI in a small remote team.",
    },
    {
      period: "2020 — 2021",
      role: "Software Engineer",
      org: "Eftax Co., Ltd - Remote, Japan",
      summary:
        "Handled the front end of Jobwher, a platform for finding remote freelance work and managing its projects.",
    },
    {
      period: "2018 — 2019",
      role: "Software Engineer",
      org: "Hash Rekayasa Teknologi - Malang, Indonesia",
      summary:
        "Developed myKedai for Telin Malaysia, now past 100,000 downloads, and the Blanja.com PWA for Telin Taiwan and Telin Hong Kong.",
    },
  ] satisfies ExperienceEntry[],
};

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export type EducationEntry = {
  schoolName: string;
  /** Degree / programme. */
  subHeader: string;
  duration: string;
  desc: string;
  /** Optional bullet points under the description. */
  descBullets: string[];
};

export const education = {
  eyebrow: "§ 04 / education",
  items: [
    {
      schoolName: "Universitas Brawijaya",
      subHeader: "Master's Degree in Computer Science",
      duration: "2023 - 2024",
      desc: "GPA 3.93 (Cumlaude), Best Graduate of the Faculty of Computer Science. Wrote 11 peer-reviewed international publications and won a Best Paper Award. Member of the Mobile, Game, and Media (MGM) Laboratory.",
      descBullets: [],
    },
    {
      schoolName: "Universitas Brawijaya",
      subHeader: "Bachelor's Degree in Informatics Engineering",
      duration: "2016 - 2022",
      desc: "Graduated with a GPA of 3.72 (Very Satisfactory). Lab Assistant for programming courses, contributing to student success.",
      descBullets: [],
    },
  ] satisfies EducationEntry[],
};

/* ------------------------------------------------------------------ */
/* What I do                                                           */
/* ------------------------------------------------------------------ */

export type WhatIDoRow = {
  /** The big word on the left. */
  verb: string;
  /** One specific sentence. */
  text: string;
  /** Shown as a code comment above the examples, e.g. "recent" → "// recent". */
  examplesLabel?: string;
  /** Plain-text examples (e.g. course names). */
  examples?: string[];
  /** Project ids from `work`; shown as links to their tiles on things.shipped. */
  projects?: string[];
  /** Link to the file that goes deeper. Its item count is added automatically. */
  file?: { label: string; href: string };
};

export const whatIDo = {
  eyebrow: "§ 05 / what I do",
  rows: [
    {
      verb: "Build",
      text: "Native Mac tools, mobile apps for businesses like Telin Malaysia, and web platforms for teachers and transport planners.",
      examplesLabel: "recent",
      projects: ["ringan", "urban-echo", "la-reflect"],
      file: { label: "things.shipped", href: "/things-shipped" },
    },
    {
      verb: "Teach",
      text: "Courses at the Faculty of Engineering, UM Kendari, from first object-oriented programs to data mining.",
      examplesLabel: "courses",
      examples: [
        "UI/UX Design",
        "Algorithms & Programming",
        "Mobile App Development (Android)",
        "Object-Oriented Programming",
        "Database Systems",
        "Data Mining",
        "Big Data",
        "Machine Learning",
        "Cloud Computing",
        "Scientific Writing",
      ],
      // Add `file: { label: "my.lecture", href: "/my-lecture" }` once that file has content.
    },
    {
      verb: "Research",
      text: "Publish on route analysis for navigation, supervise & examine theses and write book chapters on research methods.",
      file: { label: "my.publications", href: "/my-publications" },
    },
  ] satisfies WhatIDoRow[],
};

/* ------------------------------------------------------------------ */
/* Toolbox                                                             */
/* ------------------------------------------------------------------ */

export const toolbox = {
  eyebrow: "§ 06 / toolbox",
  label: "Tools I use",
  // Grouped by kind: languages, UI, mobile, backend & data, then tooling.
  tools: [
    { kind: "lang", name: "Swift" },
    { kind: "lang", name: "Java" },
    { kind: "lang", name: "Kotlin" },
    { kind: "lang", name: "JavaScript" },
    { kind: "lang", name: "Python" },
    { kind: "lang", name: "TypeScript" },
    { kind: "lang", name: "R" },
    { kind: "web", name: "React.js" },
    { kind: "web", name: "Next.js" },
    { kind: "mobile", name: "SwiftUI" },
    { kind: "mobile", name: "Android" },
    { kind: "mobile", name: "Flutter" },
    { kind: "mobile", name: "React Native" },
    { kind: "backend", name: "Node.js" },
    { kind: "db", name: "MongoDB" },
    { kind: "db", name: "MySQL" },
    // { kind: "ml", name: "Core ML" },
    // { kind: "media", name: "ImageMagick" },
    // { kind: "host", name: "Vercel" },
    // { kind: "design", name: "Figma" },
    // { kind: "ide", name: "Xcode" },
    // { kind: "ide", name: "Android Studio" },
  ],
};

/* ------------------------------------------------------------------ */
/* Feedback                                                            */
/* ------------------------------------------------------------------ */

export type FeedbackEntry = {
  name: string;
  role: string;
  /** The quote, verbatim. */
  feedback: string;
  /** Optional `id` of the project in `work` it's about; links to its tile on things.shipped. */
  project?: string;
};

export const clientFeedback = {
  eyebrow: "§ 07 / feedback",
  title: "Kind words",
  items: [
    {
      name: "Grace K.",
      role: "Owner, Urban Echo project",
      feedback: "You are awesome!!!",
      project: "urban-echo",
    },
  ] satisfies FeedbackEntry[],
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  eyebrow: "§ 08 / contact",
  title: "Say hello",
  intro:
    "Freelance work, a collaboration, a guest lecture or just a question: send it over. I usually reply within a few hours, during work hours.",
  /** Direct channels shown under the intro. */
  channels: [
    { label: "email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "github", value: "github.com/aviedb", href: "https://github.com/aviedb" },
  ],
  form: {
    fileName: "new-message.txt",
    delivery: "straight to my Telegram",
    name: { label: "from", placeholder: "Your name" },
    email: { label: "reply-to", placeholder: "you@example.com" },
    subject: { label: "subject", placeholder: "What's it about?" },
    message: { label: "message", placeholder: "Tell me a little more…" },
    submit: "Send",
    sending: "Sending…",
    shortcut: "⌘/Ctrl + Enter",
    sent: "Thanks! I'll reply to {email}.",
    another: "Write another",
    errors: {
      invalid: "Check the highlighted field and try again.",
      rate_limited: "That's a lot of messages. Try again in a few minutes.",
      failed: "Couldn't send that just now.",
    },
    fallback: "Email it instead",
    defaultSubject: "Hello from your website",
  },
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

// "© 2026" in the first year, "© 2026–<current year>" after that. Evaluated at build time.
const firstYear = 2026;
const currentYear = new Date().getFullYear();
const copyrightYears = currentYear > firstYear ? `${firstYear}–${currentYear}` : `${firstYear}`;

export const footer = {
  copyright: `© ${copyrightYears} Avied Bachmid`,
  updated: `Last updated ${process.env.LAST_UPDATED}`, // set in next.config.ts
  links: [
    { label: "GitHub", href: "https://github.com/aviedb" },
    { label: "LinkedIn", href: "https://linkedin.com/in/aviedb" },
    { label: "Email", href: "mailto:hello@avied-tias.love" },
    { label: "Source (MIT)", href: "https://github.com/aviedb/portfolio-2027" },
  ] satisfies Link[],
};
