export const CATEGORIES = [
  { key: "web", label: "Web & Software" },
  { key: "mobile", label: "Mobile" },
  { key: "data", label: "Data & Analytics" },
  { key: "ai", label: "AI & ML" },
];

export const PROJECTS = [
  {
    id: "gearhub-web",
    cats: ["web"],
    title: "GearHub (Web)",
    tagline: "Peer-to-peer marketplace where students rent and lend cameras, lenses, audio and lighting gear.",
    role: "Full-Stack Developer",
    duration: "Nov 2026",
    team: "Individual",
    problem:
      "Students who need a camera or a light for a short project rarely want to buy one, while others own gear that sits unused. Renting between peers is done through chat groups, with no way to check availability, verify who you are lending to, or record the condition of the gear.",
    solution:
      "A full-stack rental platform: a React frontend talks to a FastAPI REST API backed by PostgreSQL. Users register, verify with a student ID (KTM), browse and filter gear, see an availability calendar, book, pay (simulated) and run a before/after condition check with photos.",
    flow: ["React + Vite UI", "REST API (FastAPI)", "JWT auth + verified-user guard", "PostgreSQL (Neon)", "Photos on Cloudinary"],
    highlights: [
      "JWT authentication with bcrypt-hashed passwords; booking and renting require a verified account.",
      "Booking uses row locking in the database so two people cannot reserve the same item at once.",
      "Normalized schema: users, gears, gear_items, gear_specs, rentals, condition_checks and photos.",
      "Photos are compressed in the browser before upload to Cloudinary.",
      "Pages: search, gear detail, add gear, my gears, rent request, payment, activity, condition check, profile, help.",
      "Deployed on Vercel with automatic redeploy from GitHub; README documents setup and a demo account.",
    ],
    contribution: [
      "Built the whole app on my own: React frontend, FastAPI backend and database design.",
      "Implemented auth, gear search and filters, booking quote, payment flow and condition check.",
      "Deployed it and wrote the setup documentation.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "FastAPI", "SQLAlchemy", "PostgreSQL", "JWT", "Cloudinary", "Vercel"],
    links: { github: "https://github.com/vaurollaaa/GearHub", demo: "https://gearhub-web-theta.vercel.app/" },
  },
  {
    id: "gearhub-android",
    cats: ["mobile"],
    title: "GearHub (Android)",
    tagline: "The phone version of GearHub, built to keep working when the connection drops.",
    role: "Android Developer",
    duration: "Oct – Dec 2026",
    team: "Team Project",
    problem:
      "Renting gear happens on the move: at campus, at a shoot, often with weak signal. An app that needs a constant connection fails exactly when someone is trying to book or run a condition check.",
    solution:
      "A native Android app in Kotlin and Jetpack Compose that is offline-first. Data is saved locally in Room and WorkManager syncs it to Supabase when the connection returns. KTM verification uses on-device OCR so a student ID can be read from a photo.",
    flow: ["Compose UI (Material 3)", "ViewModel + UI state (MVVM)", "Room local database", "WorkManager sync", "Supabase (PostgreSQL, Storage)"],
    highlights: [
      "Offline-first: reads and writes go to Room, background sync to Supabase.",
      "KTM verification with ML Kit text recognition (OCR).",
      "Image loading with Coil; photo upload for condition checks.",
      "MVVM with ViewModels and UI state classes across screens.",
    ],
    contribution: [
      "Rent, Payment and Success screens with RentViewModel, UI state and the pricing calculation.",
      "Condition check and Activity screens.",
      "KTM verification screen with ML Kit OCR.",
      "Add Gear and My Gears screens, Profile screen, and Coil image loading.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "WorkManager", "Supabase", "ML Kit", "Coil", "MVVM"],
    links: { github: "https://github.com/aishareissani/GearHub" },
  },
  {
    id: "church-web",
    cats: ["web"],
    title: "Church Website, Jakarta",
    tagline: "A website with an admin panel for a church in Jakarta: events, gallery, members, merchandise and feedback.",
    role: "Full-Stack Developer",
    duration: "Oct – Dec 2025",
    team: "Team project",
    problem:
      "A church needs one place to share its schedule and events, keep its gallery, manage members and sell merchandise, instead of scattering them over chat groups and spreadsheets.",
    solution:
      "A web app with a Node.js and Express backend and a MySQL/MariaDB database. Visitors browse events, gallery and merchandise; members log in; admins manage content, stock and reports through protected pages.",
    flow: ["HTML/CSS/JS pages", "Express routes + controllers", "Session auth + admin guard", "MySQL / MariaDB", "Multer file uploads"],
    highlights: [
      "Session-based login with bcrypt, plus separate logged-in and admin-only routes.",
      "Modules: events, gallery, members, merchandise checkout, transactions, feedback.",
      "Admin pages for merchandise, stock movement and sales reports.",
      "Image uploads for event posters, gallery and products with Multer.",
    ],
    contribution: [
      "Built the Events module: controller, routes, public event page and admin page (add, list, delete, poster upload).",
      "Reworked the database connection setup and app wiring for the event feature.",
      "Wrote a large part of the shared CSS and responsive styling.",
    ],
    stack: ["Node.js", "Express", "MySQL / MariaDB", "JavaScript", "HTML", "CSS", "Multer", "bcrypt"],
    links: { github: "https://github.com/carameljc/WEBPROG" },
  },
  {
    id: "churn",
    cats: ["ai", "data"],
    title: "Customer Churn Prediction Pipeline",
    tagline: "Ranks customers by churn risk so a retention team knows who to reach first.",
    // role: "Data Scientist",      // add when you want the badges to show
    // duration: "4 weeks",
    // team: "Individual",
    problem:
      "Online retailers lose repeat customers quietly. Without a way to see who is drifting away, retention effort is spread thin instead of aimed at the customers most likely to leave.",
    solution:
      "An end-to-end pipeline on 1M+ UCI Online Retail II transactions (5,875 customers). Data is cleaned with a logged audit, then 16 behavioral features (RFM, purchase gaps, order momentum) are built from a feature window and a separate 90-day label window, so the model never sees the future.",
    flow: ["1M+ raw transactions", "Cleaning + audit log", "16 behavioral features", "5 models, 5-fold CV", "Risk ranking + SHAP"],
    results: [
      { v: "0.635", l: "PR-AUC (baseline 0.527)" },
      { v: "0.761", l: "ROC-AUC across 5 periods" },
      { v: "50%", l: "of churners in top 30%" },
      { v: "1.9x", l: "top-10% lift" },
    ],
    highlights: [
      "Leakage-safe design: separate feature and label windows, out-of-time test.",
      "Compared 5 models; Logistic Regression won because stacking added no gain.",
      "SHAP showed purchase frequency, recency and gap variability drive churn.",
      "Mann-Whitney U with Holm correction, and PSI drift monitoring (excluded tenure_days, PSI 0.54).",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "LightGBM", "SHAP", "SciPy"],
    links: { github: "https://github.com/vaurollaaa/churn-prediction-online-retail" },
  },
  {
    id: "ppe",
    cats: ["ai"],
    title: "PPE Compliance Detection",
    tagline: "Semi-supervised computer vision that checks protective equipment on workers.",
    problem:
      "Safety teams need to know whether workers wear the right protective equipment, but labeling enough images by hand is slow and expensive.",
    solution:
      "A 12-class PPE detector (YOLOv9-C) trained on about 22,000 images and 105,000 annotations merged from 8 public datasets into one labeling schema. A two-phase semi-supervised pipeline pseudo-labels 40% unlabeled data with per-class adaptive confidence thresholds.",
    flow: ["8 public datasets", "Unified 12-class schema", "Teacher model", "Pseudo-labels (40% unlabeled)", "Retrain + compliance logic"],
    results: [
      { v: "0.831 → 0.837", l: "mAP@0.5" },
      { v: "0.585 → 0.598", l: "mAP@0.5:0.95" },
      { v: "22K", l: "images, 105K annotations" },
    ],
    highlights: [
      "EDA, class-imbalance analysis and augmentation before training.",
      "Worker-level PPE compliance state machine on top of detections.",
      "EigenCAM visualizations to interpret what the model looks at.",
    ],
    stack: ["Python", "PyTorch", "YOLOv9-C", "OpenCV", "Pandas", "Computer Vision"],
    links: { github: "https://github.com/vaurollaaa/ppe-compliance-detection" },
  },
  {
    id: "olist",
    cats: ["data"],
    title: "Olist E-Commerce Sales Dashboard",
    tagline: "An interactive dashboard that turns raw orders into revenue and delivery insights.",
    problem:
      "Raw e-commerce order data is hard to read. Decision makers need revenue, customers and delivery performance in one place they can filter themselves.",
    solution:
      "Cleaned and transformed the Olist data with Power Query, analyzed monthly revenue, payment methods, product categories and revenue by city and state, then built an Excel dashboard with KPIs and filters.",
    flow: ["Raw Olist data", "Power Query cleaning", "Trend analysis", "KPI dashboard + filters"],
    highlights: [
      "KPIs: total revenue, orders, customers, average order value, delivery time, active sellers.",
      "Filters for purchase date, state, payment method and product category.",
    ],
    stack: ["Microsoft Excel", "Power Query", "Data Visualization"],
    links: {},
  },
  {
    id: "fatigue",
    cats: ["data"],
    title: "Driver Fatigue Factors Analysis",
    tagline: "Statistical study of what drives fatigue, written up as a report and presentation.",
    problem: "Which factors are really linked to driver fatigue, and what should a safety policy change?",
    solution:
      "Analyzed a public Kaggle driving fatigue dataset in R: descriptive statistics, distribution plots, normality tests, then Welch t-test, chi-square test of independence and simple linear regression. Findings became recommendations in a scientific report and slides.",
    flow: ["Kaggle dataset", "Descriptive stats + plots", "Normality tests", "Hypothesis tests + regression", "Recommendations"],
    results: [
      { v: "8.59 vs 7.49", l: "night vs day fatigue (p < 0.001)" },
      { v: "r = -0.44", l: "sleep hours vs fatigue" },
      { v: "R² = 0.19", l: "linear regression" },
    ],
    highlights: [
      "Recommended minimum sleep-duration policies and fatigue monitoring for all drivers.",
      "Probability & Statistics course project.",
    ],
    stack: ["R", "RStudio", "Statistical Testing", "Regression", "Data Visualization"],
    links: {},
  },
  {
    id: "ecg",
    cats: ["ai"],
    status: "In progress",
    title: "NC-GAT ECG Classification",
    tagline: "Testing a pretrained deep learning model on multi-class ECG signals.",
    problem: "How well does a pretrained model separate different kinds of heartbeat patterns, and where does it struggle?",
    solution:
      "Evaluating a pretrained model for multi-class ECG classification with precision, recall, F1-score and class-level reports, then comparing performance across ECG classes.",
    flow: ["Pretrained model", "ECG classes", "Class-level metrics", "Error analysis"],
    stack: ["Python", "PyTorch", "Deep Learning", "Model Evaluation"],
    links: { github: "https://github.com/vaurollaaa/ncgat-ecg-classification" },
  },

  /* ---------------- TEMPLATE (copy this block for a new project) ----------------
  {
    id: "my-project",                  // unique, no spaces
    cats: ["web"],                     // web | mobile | data | ai  (can use several)
    title: "Project name",
    tagline: "One sentence: what it does and for whom.",
    role: "Fullstack Developer",       // optional badges
    duration: "2 weeks",
    team: "4 members",
    problem: "Who has what problem?",
    solution: "What you built to solve it.",
    flow: ["React UI", "Node.js API", "MySQL"],   // the architecture / flow, left to right
    image: "/assets/my-architecture.png",         // optional diagram or screenshot (put it in public/assets)
    results: [{ v: "3x", l: "faster checkout" }], // optional numbers
    highlights: ["Key feature or decision"],
    contribution: ["What YOU built"],             // optional
    stack: ["React", "Node.js", "MySQL"],
    links: { github: "https://github.com/...", demo: "https://..." },
  },
  ------------------------------------------------------------------------------- */
];

export const SKILLS = {
  data: ["Web & Software", "Building full-stack web apps: responsive interfaces, REST APIs and SQL databases, with Git workflow and clean code.", ["JavaScript", "HTML & CSS", "React.js", "Node.js / Express", "FastAPI", "SQL (PostgreSQL, MySQL)", "REST API & JWT", "Git & GitHub"]],
  ml: ["Mobile", "Native Android apps that keep working offline, built with a clean MVVM structure.", ["Kotlin", "Jetpack Compose", "Room & WorkManager", "Supabase", "ML Kit (OCR)"]],
  code: ["Data & AI", "From messy data to insight: cleaning, statistics, predictive models and computer vision, explained clearly.", ["Python", "R", "SQL", "Pandas & Scikit-learn", "PyTorch & YOLO", "EDA & statistics"]],
  people: ["People skills", "Presenting ideas, pitching, creating content, and collaborating with teams.", ["Pitching", "Presentation", "Content creation", "Collaboration", "Attention to detail"]],
};