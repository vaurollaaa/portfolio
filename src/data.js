export const CATEGORIES = [
  { key: "web", label: "Web & Software" },
  { key: "mobile", label: "Mobile" },
  { key: "data", label: "Data & Analytics" },
  { key: "ai", label: "AI & ML" },
  { key: "game", label: "Game Dev" },
];

export const PROJECTS = [
  {
    id: "gearhub-web",
    cats: ["web"],
    title: "GearHub (Web)",
    tagline: "A peer-to-peer marketplace where university students rent camera, lens, audio and lighting gear from each other.",
    role: "Full-Stack Developer",
    duration: "Nov – Dec 2026",
    team: "Individual",
    problem:
      "Students often need cameras or lighting equipment for short projects, while other students have gear they rarely use. Informal rentals through chat groups make it difficult to check availability, verify renters, or document an item's condition.",
    solution:
      "Built the web version of the GearHub Android app with React, FastAPI and PostgreSQL. Students register with a campus email, verify with a student ID (KTM) and selfie (simulated, auto-approved), book available dates, pay (simulated), and hand over gear with a 6-digit code or QR plus condition photos.",
    userFlow: [
      "Register or sign in with a campus (.ac.id) email",
      "Verify with a student ID (KTM) photo and a selfie",
      "Browse and search, with category, filter and sort",
      "Open gear details, pick dates (up to 14 days) and add a phone number",
      "Pay with GearHub balance, QRIS or virtual account; the deposit is taken from balance",
      "Pick up: enter the owner's 6-digit code or scan the QR, with condition photos",
      "Return with photos; the owner confirms or disputes (auto-approved after 48 hours)",
      "Deposit is settled and both sides can leave a review",
    ],
    flow: ["React + Vite UI", "Photos direct to Cloudinary", "REST API (FastAPI)", "JWT auth + verified-user guard", "PostgreSQL (Neon)"],
    highlights: [
      "JWT authentication with bcrypt-hashed passwords; only verified accounts can rent or list gear.",
      "Database row locking prevents two students from booking the same dates.",
      "Append-only wallet ledger records every payment, refund and payout.",
      "Fixed Rp100,000 deposit with partial deductions and dispute handling for damaged or incomplete gear.",
      "Handover code locks for 15 minutes after 5 wrong attempts.",
      "Responsive layout: bottom navigation on phones, sidebar and wider grids on laptops.",
    ],
    contribution: [
      "Built the web frontend, API and database schema independently.",
      "Ported the rental rules and money flow from the Android app.",
      "Deployed to Vercel and documented setup and demo accounts.",
    ],
    wideImages: true,
    images: [
      { src: "/assets/gearhub-web-home.jpg", alt: "Home: search and categories" },
      { src: "/assets/gearhub-web-search.jpg", alt: "Search: filters and nearby gear" },
      { src: "/assets/gearhub-web-rent.jpg", alt: "Rent request: dates and price summary" },
      { src: "/assets/gearhub-web-activity.jpg", alt: "Owner activity: handover code and QR" },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "FastAPI", "SQLAlchemy", "PostgreSQL", "JWT", "Cloudinary", "Vercel"],
    links: { github: "https://github.com/vaurollaaa/GearHub", demo: "https://gearhub-web-theta.vercel.app/" },
  },
  {
    id: "gearhub-android",
    cats: ["mobile"],
    title: "GearHub (Android)",
    tagline: "An offline-first Android marketplace where students rent camera, lens, audio and lighting gear from each other.",
    role: "Android Developer",
    duration: "Oct – Dec 2026",
    team: "Team Project",
    problem:
      "Buying gear for a single project is expensive, while other students have equipment sitting unused. Renting between students needs proof of identity and item condition, and campus or shoot locations don't always have a stable connection.",
    solution:
      "A native Android app built with Kotlin and Jetpack Compose. Students sign in with a campus email, browse gear near a chosen area, book dates, and hand over items with a 6-digit code or QR plus condition photos. Owners verify their student card (KTM) with on-device OCR before listing gear. Data is stored in Room and synced to Supabase with WorkManager.",
    userFlow: [
      "Sign in or register with a campus (.ac.id) email",
      "Browse from Home or Search, with category, filter and sort",
      "Open gear details: specs, availability calendar and reviews",
      "Pick dates, add a phone number and review the price",
      "Pay with Saldo, QRIS or virtual account; the deposit is held",
      "Pick up with a 6-digit code or QR and take condition photos",
      "Return with photos; the owner confirms (auto-approved after 48 hours)",
      "Deposit is settled and reviews open",
    ],
    flow: ["Compose UI (Material 3)", "ViewModel + StateFlow (MVVM)", "Repository", "Room local database", "WorkManager sync", "Supabase (Auth, PostgreSQL, Storage)"],
    highlights: [
      "Offline-first: changes are saved in Room and synced in the background when the connection returns.",
      "Search by text, category, price and rating, with a map-based area picker.",
      "Availability calendar that blocks dates already booked.",
      "Clear price breakdown: rent, service fee and refundable deposit, with a Saldo wallet ledger.",
      "Handover by code or QR, with pickup and return condition photos.",
      "Student card (KTM) verification using ML Kit text recognition.",
    ],
    images: [
      { src: "/assets/gearhub-home.png", alt: "Home: categories and nearby gear" },
      { src: "/assets/gearhub-search.png", alt: "Search: filters and rating sort" },
      { src: "/assets/gearhub-rent.png", alt: "Rent request: dates and price summary" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "Supabase", "Material 3", "ML Kit", "Coil", "MVVM"],
    links: { github: "https://github.com/aishareissani/GearHub" },
  },
  {
    id: "church-web",
    cats: ["web"],
    title: "GPdI Bethlehem Church Website",
    tagline: "A website with an admin panel for a church in Jakarta: events, gallery, members, merchandise and feedback.",
    role: "Full-Stack Developer",
    duration: "Oct – Dec 2025",
    team: "Team of 4",
    problem:
      "Church schedules, events, galleries, membership, and merchandise can be difficult to manage across separate channels. The project brings these services together in one website.",
    solution:
      "Built a web app with HTML, CSS, JavaScript and Bootstrap on a Node.js and Express backend with a MySQL/MariaDB database. Visitors can read about the church, its service schedule, gallery and offering QRIS; members can register, see events, shop for merchandise and send anonymous feedback; admins manage events, gallery, members, stock and reports.",
    userFlowLabel: "User flow",
    userFlow: [
      "Visit the home page, service schedule and gallery",
      "Register or log in with a username and password",
      "Browse or search events, then register through the event's Google Form",
      "Order merchandise, record an offering or send anonymous feedback",
      "Admins add or remove events and posters, manage gallery, members and stock, and view reports",
    ],
    flow: ["HTML/CSS/JS + Bootstrap", "Fetch API requests", "Express routes + controllers", "Sessions + role check", "MySQL / MariaDB", "Multer file uploads"],
    highlights: [
      "Session-based authentication with bcrypt-hashed passwords and member and admin roles.",
      "Event page with a poster slider, search and a registration link per event.",
      "Modules for gallery, members, merchandise checkout, offerings, and feedback.",
      "Admin tools for merchandise, stock movements, and sales reports.",
      "Multer-based uploads for event posters, gallery media, and products.",
    ],
    contribution: [
      "Built the events module: controller, routes, public event page, and the admin tools for adding, listing and deleting events with posters.",
      "Updated the database connection setup and application wiring for the events feature.",
      "Contributed to the shared CSS and responsive styling.",
    ],
    wideImages: true,
    heroImages: true,
    images: [
      { src: "/assets/church-home.jpg", alt: "Home page" },
      { src: "/assets/church-gallery.jpg", alt: "Gallery page" },
      { src: "/assets/church-event.jpg", alt: "Event page" },
    ],
    stack: ["Node.js", "Express", "MySQL / MariaDB", "JavaScript", "Bootstrap", "HTML", "CSS", "Multer", "bcrypt"],
    links: { github: "https://github.com/carameljc/GPdI-Bethlehem" },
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
      "Online retailers can lose repeat customers without clear warning. A churn-risk ranking can help retention teams prioritize outreach instead of spreading effort evenly.",
    solution:
      "Built an end-to-end pipeline using 1M+ UCI Online Retail II transactions from 5,875 customers. It logs data-cleaning steps and creates 16 behavioral features, including RFM measures, purchase gaps, and order momentum. Separate feature and 90-day label windows help prevent future-data leakage.",
    flow: ["1M+ raw transactions", "Cleaning + audit log", "16 behavioral features", "5 models, 5-fold CV", "Risk ranking + SHAP"],
    results: [
      { v: "0.635", l: "PR-AUC (baseline 0.527)" },
      { v: "0.761", l: "ROC-AUC across 5 periods" },
      { v: "50%", l: "of churners in top 30%" },
      { v: "1.9x", l: "top-10% lift" },
    ],
    highlights: [
      "Used separate feature and label windows and an out-of-time test to reduce data leakage.",
      "Compared five models with five-fold cross-validation; logistic regression performed best, with no gain from stacking.",
      "SHAP analysis highlighted purchase frequency, recency, and variability in purchase gaps.",
      "Applied a Mann–Whitney U test with Holm correction and monitored drift with PSI; excluded tenure_days after observing a PSI of 0.54.",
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
      "Built a 12-class YOLOv9-C PPE detector using about 22,000 images and 105,000 annotations consolidated from eight public datasets. A two-phase semi-supervised pipeline generates pseudo-labels for 40% of the unlabeled data using adaptive, per-class confidence thresholds.",
    flow: ["8 public datasets", "Unified 12-class schema", "Teacher model", "Pseudo-labels (40% unlabeled)", "Retrain + compliance logic"],
    results: [
      { v: "0.831 → 0.837", l: "mAP@0.5" },
      { v: "0.585 → 0.598", l: "mAP@0.5:0.95" },
      { v: "22K", l: "images, 105K annotations" },
    ],
    highlights: [
      "Performed exploratory analysis, reviewed class imbalance, and applied data augmentation before training.",
      "Added a worker-level state machine to determine PPE compliance from detections.",
      "Used EigenCAM visualizations to examine the image regions influencing model predictions.",
    ],
    stack: ["Python", "PyTorch", "YOLOv9-C", "OpenCV", "Pandas", "Computer Vision"],
    links: { github: "https://github.com/vaurollaaa/ppe-compliance-detection" },
  },
  {
    id: "olist",
    cats: ["data"],
    title: "Olist E-Commerce Sales Dashboard",
    tagline: "An interactive dashboard for exploring e-commerce revenue, customers, and delivery performance.",
    problem:
      "Raw e-commerce orders are difficult to interpret. Decision-makers need a single, filterable view of revenue, customer, and delivery performance.",
    solution:
      "Cleaned and transformed Olist data with Power Query, analyzed monthly revenue, payment methods, product categories, and revenue by city and state, then built an Excel dashboard with KPIs and filters.",
    flow: ["Raw Olist data", "Power Query cleaning", "Trend analysis", "KPI dashboard + filters"],
    highlights: [
      "Tracks total revenue, orders, customers, average order value, delivery time, and active sellers.",
      "Includes filters for purchase date, state, payment method, and product category.",
    ],
    stack: ["Microsoft Excel", "Power Query", "Data Visualization"],
    links: {},
  },
  {
    id: "fatigue",
    cats: ["data"],
    title: "Driver Fatigue Factors Analysis",
    tagline: "A statistical analysis of factors associated with driver fatigue, presented in a report and slides.",
    problem: "Which factors are associated with driver fatigue, and what could the findings suggest for safety policies?",
    solution:
      "Analyzed a public Kaggle driver-fatigue dataset in R using descriptive statistics, distribution plots, normality tests, a Welch t-test, a chi-square test of independence, and simple linear regression. Summarized the findings and recommendations in a report and presentation.",
    flow: ["Kaggle dataset", "Descriptive stats + plots", "Normality tests", "Hypothesis tests + regression", "Recommendations"],
    results: [
      { v: "8.59 vs 7.49", l: "night vs day fatigue (p < 0.001)" },
      { v: "r = -0.44", l: "sleep hours vs fatigue" },
      { v: "R² = 0.19", l: "linear regression" },
    ],
    highlights: [
      "Discussed minimum sleep-duration policies and fatigue monitoring as potential recommendations.",
      "Completed as a Probability and Statistics course project.",
    ],
    stack: ["R", "RStudio", "Statistical Testing", "Regression", "Data Visualization"],
    links: {},
  },
  {
    id: "ecg",
    cats: ["ai"],
    status: "In progress",
    title: "NC-GAT ECG Classification",
    tagline: "Evaluating a pretrained deep learning model for multi-class ECG classification.",
    problem: "How accurately does a pretrained model distinguish ECG classes, and where does its performance vary?",
    solution:
      "Evaluating a pretrained model for multi-class ECG classification using precision, recall, F1-score, class-level reports, and error analysis.",
    flow: ["Pretrained model", "ECG classes", "Class-level metrics", "Error analysis"],
    stack: ["Python", "PyTorch", "Deep Learning", "Model Evaluation"],
    links: { github: "https://github.com/vaurollaaa/ncgat-ecg-classification" },
  },

  {
    id: "no-caller-id",
    cats: ["game"],
    title: "No Caller ID",
    tagline: "A first-person horror game that teaches scam awareness: answer the phone, verify before you trust.",
    role: "Game Developer",
    duration: "Sep – Dec 2026",
    team: "Team of 4",
    problem:
      "Phone and OTP scams work through pressure and urgency, and most awareness material is a list of tips that people forget. A game can make that pressure feel real, so the lesson sticks.",
    solution:
      "A Unity 6 first-person horror game set over three nights. You are the night guard at Kios Arunika, and every caller is a scam asking for a password, OTP, money or a code. For each call you give, verify, or hang up. Wrong choices cost a shield and the room reacts: the lights dim, the door opens, a silhouette moves closer. A night debrief lists your calls and the red flags to take home.",
    userFlowLabel: "Game flow",
    userFlow: [
      "Start a new game, or continue from an unlocked night",
      "Finish a short report at the computer before each call",
      "Answer the phone and click suspicious words for bonus points",
      "Choose Give (always wrong), Verify or Hang up (both safe)",
      "See the verdict: score and a lesson, or lose one of three shields",
      "Read the night debrief; Night 2 adds a courier office visit and Night 3 the CCTV",
      "Survive Night 3 to win; losing all three shields is game over",
    ],
    flow: ["Phone call + red flags", "PhoneCallManager (choice, score, debrief log)", "GameState (night, shields, saved progress)", "ShieldEnvironment (lights, door, silhouette, audio)", "Result scene"],
    wideImages: true,
    fullShots: true,
    images: [
      { src: "https://github.com/vaurollaaa/GameDev_NoCallerID/raw/main/Docs/screenshots/menu.jpg", alt: "Main menu" },
      { src: "https://github.com/vaurollaaa/GameDev_NoCallerID/raw/main/Docs/screenshots/night1-prize-draw.jpg", alt: "Night 1: prize draw call with red flags" },
      { src: "https://github.com/vaurollaaa/GameDev_NoCallerID/raw/main/Docs/screenshots/night3-cctv.jpg", alt: "Night 3: CCTV" },
      { src: "https://github.com/vaurollaaa/GameDev_NoCallerID/raw/main/Docs/screenshots/jump-scare.jpg", alt: "Jump scare after a wrong choice" },
    ],
    highlights: [
      "Three shields: each wrong choice removes one, and the room changes with the shields left.",
      "Suspicious words in the caller's dialogue can be clicked as red flags: +3 for a real one, -1 for a wrong click.",
      "Choosing Verify plays a call to the official number first, so the safe path is slower, like real life.",
      "Dread without numbers: red vignette, camera shake and a heartbeat after a wrong choice, relief after a right one.",
      "End-of-night debrief lists each call, your decision, and the red flags to remember.",
      "Indonesian and English text switch; extra UI is built in code so scene files stay free of merge conflicts.",
    ],
    contribution: [
      "Set up the kiosk scene and the call loop: ringing calls, game over and win states.",
      "Wrote most of ShieldEnvironment: ceiling light dimming, flicker and blackouts, the door opening, the approaching silhouette, the anomaly sound and heartbeat, and the morning win scene with its sound.",
      "Reworked the end-of-game result panel in HUDManager.",
      "Made the shield icon and wrote the game text and localization strings.",
    ],
    stack: ["Unity 6", "C#", "URP", "Input System", "TextMesh Pro", "Git LFS", "GitHub"],
    links: { github: "https://github.com/vaurollaaa/GameDev_NoCallerID" },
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
  data: ["Web & Software", "Building full-stack web apps with responsive interfaces, REST APIs, and SQL databases, using Git for version control and collaboration.", ["JavaScript", "HTML & CSS", "React.js", "Node.js / Express", "FastAPI", "SQL (PostgreSQL, MySQL)", "REST API & JWT", "Git & GitHub"]],
  ml: ["Mobile", "Developing native Android apps with Kotlin and Jetpack Compose, including offline-first data handling and MVVM architecture.", ["Kotlin", "Jetpack Compose", "Room & WorkManager", "Supabase", "ML Kit (OCR)"]],
  game: ["Game Dev", "Building games in Unity with C#: first-person interaction, game-state logic, lighting, audio, and UI, developed with a team on Git.", ["Unity 6", "C#", "URP & lighting", "Game audio", "TextMesh Pro UI", "Git LFS"]],
  code: ["Data & AI", "Working with data through cleaning, exploratory analysis, statistical testing, predictive modeling, and computer vision.", ["Python", "R", "SQL", "Pandas & Scikit-learn", "PyTorch & YOLO", "EDA & statistics"]],
  people: ["People skills", "Communicating ideas, presenting findings, creating content, and working with teams, from campus events to a national program.", ["Communication", "Public speaking", "Content creation", "Pitching", "Collaboration", "Attention to detail"]],
};