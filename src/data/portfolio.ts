// All portfolio content lives here so it can be edited without touching the layout.

export const profile = {
  name: "Dheeraj Mishra",
  tagline: "Data Analytics · Python · SQL · Business Insights",
  shortTagline: "Data Analytics · Python · SQL",
  location: "India",
  email: "dheerajmishra753402@gmail.com",
  photo: "/images/profile/dheeraj-profile.jpg",
};

// The PDF lives at public/resume/Dheeraj-Mishra-Resume.pdf. Set `available` to false to switch the download buttons off.
export const resume = {
  available: true,
  href: "/resume/Dheeraj-Mishra-Resume.pdf",
  filename: "Dheeraj-Mishra-Resume.pdf",
};

export const links = {
  github: "https://github.com/dheerajmishra75",
  linkedin: "https://www.linkedin.com/in/dheeraj-mishra-5513b0356",
  x: "https://x.com/Dheerajmishra75",
  leetcode: "https://leetcode.com/u/dheerajmishra75/",
  hackerrank: "https://www.hackerrank.com/profile/dheerajmishra751",
  email: "mailto:dheerajmishra753402@gmail.com",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I am a B.Tech Computer Science Engineering student primarily focused on building my career in Data Analytics.",
    "My main professional focus is working with data: cleaning, transforming, exploring, analyzing and visualizing datasets to identify patterns and generate meaningful business insights.",
    "I work with Python, SQL, Pandas, NumPy, Excel, Power BI, Matplotlib and Seaborn.",
    "Alongside Data Analytics, I have supporting knowledge of Data Science, Machine Learning, NLP, Artificial Intelligence and Computer Vision. I continue to strengthen these areas through practical projects and continuous learning.",
  ],
  primaryFocus: [
    "Data Analytics",
    "Data Analysis",
    "SQL",
    "Python for Data Analysis",
    "Exploratory Data Analysis",
    "Data Cleaning",
    "Data Visualization",
    "Excel",
    "Power BI",
    "Business Analytics",
    "Statistical Analysis",
  ],
  supporting: [
    "Data Science",
    "Machine Learning",
    "NLP",
    "Sentiment Analysis",
    "Text Classification",
    "Artificial Intelligence",
    "Computer Vision",
    "Feature Engineering",
    "Model Evaluation",
  ],
};

export type ProjectLinkKind = "live" | "github" | "notebook" | "post";

export type ProjectLink = { label: string; href: string; kind: ProjectLinkKind };

export type ProjectSection = { title: string; text?: string; items?: string[]; note?: string };

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  sections: ProjectSection[];
  tools: string[];
  links: ProjectLink[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    id: "real-estate",
    number: "01",
    name: "Real Estate Data Analysis",
    category: "Data Analysis",
    summary:
      "A data analysis project focused on understanding property pricing patterns and relationships within a real estate dataset.",
    problem:
      "Property listings mix many attributes: area, type, locality, BHK, builder and listing source. The project explores how these relate to price and which patterns actually hold up in the data.",
    sections: [
      {
        title: "Dataset",
        items: [
          "19,515 records across 12 original columns.",
          "5,292 duplicate records removed during cleaning.",
          "Property information covering area, price, property type, locality, BHK, RERA status, builder and listing source.",
        ],
      },
      {
        title: "Work performed",
        items: [
          "Data cleaning and duplicate removal",
          "Missing-value inspection",
          "Descriptive statistics",
          "Exploratory Data Analysis and feature exploration",
          "Property-type, BHK and locality analysis",
          "RERA, builder and listing-source analysis",
          "Outlier analysis",
          "Area versus price relationship",
          "Rate-per-square-foot analysis",
          "Data visualization",
        ],
      },
      {
        title: "Key finding",
        text: "The observed correlation between property area and price was approximately 0.1974. This is a positive but relatively weak linear relationship: in the analyzed dataset, larger properties tend to cost more, but area on its own explains little of the variation in price.",
      },
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    links: [
      { label: "Live Demo", href: "https://real-estate-data-analysis.vercel.app/", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/dheerajmishra75/Real-Estate-Data-Analysis",
        kind: "github",
      },
      {
        label: "Notebook",
        href: "https://github.com/dheerajmishra75/Real-Estate-Data-Analysis/blob/main/notebook/Real%20Estate%20Data%20Analysis%20Project.ipynb",
        kind: "notebook",
      },
    ],
    image: {
      src: "/images/projects/real-estate-analytics.webp",
      alt: "Real Estate Analysis project banner showing a property analytics dashboard on a laptop",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "dheerajshop",
    number: "02",
    name: "DheerajShop Analytics",
    category: "SQL Analytics",
    summary:
      "A SQL-driven e-commerce analytics project focused on relational database analysis and business questions.",
    problem:
      "E-commerce data is spread across customers, products, orders and payments. The project answers business questions by querying those related tables together.",
    sections: [
      {
        title: "Database structure",
        text: "Five relational tables and 17 business analyses.",
        items: ["Customers", "Products", "Orders", "Order Items", "Payments"],
      },
      {
        title: "SQL concepts used",
        items: [
          "INNER JOIN",
          "LEFT JOIN",
          "GROUP BY",
          "Aggregate functions",
          "CASE",
          "Subqueries",
          "RANK()",
          "ROW_NUMBER()",
          "PARTITION BY",
          "Database Views",
        ],
      },
    ],
    tools: ["PostgreSQL", "SQL"],
    links: [
      { label: "Live Demo", href: "https://dheerajshopanalytics.vercel.app/", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/dheerajmishra75/dheerajshopanalytics",
        kind: "github",
      },
    ],
    image: {
      src: "/images/projects/dheerajshop-analytics.webp",
      alt: "DheerajShop Analytics project banner showing an e-commerce sales dashboard",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "fake-news",
    number: "03",
    name: "Fake News Detection",
    category: "NLP · Machine Learning",
    summary:
      "An NLP and Machine Learning project that classifies news articles as Fake or True.",
    problem:
      "Given the text of a news article, decide whether it is more likely to be fake or true, using a classical text-classification pipeline.",
    sections: [
      {
        title: "Workflow",
        items: [
          "News dataset",
          "Text cleaning",
          "Preprocessing",
          "TF-IDF vectorization",
          "Model training",
          "Evaluation",
          "Classification",
        ],
      },
      {
        title: "Models compared",
        items: ["Logistic Regression", "Decision Tree", "Random Forest", "Gradient Boosting"],
      },
      {
        title: "Reported project results",
        items: ["Logistic Regression: 98.57% accuracy", "Random Forest: 98.90% accuracy"],
        note: "These are the results reported for this project's dataset and evaluation. They are not a claim about how the models perform on news in general.",
      },
    ],
    tools: ["Python", "TF-IDF", "Scikit-learn", "NLP preprocessing"],
    links: [
      { label: "Live Demo", href: "https://fake-genuine-news-detection.vercel.app/", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/dheerajmishra75/fake-genuine-news-detection",
        kind: "github",
      },
    ],
    image: {
      src: "/images/projects/fake-news-detection.webp",
      alt: "Fake News Detection project banner showing an article checker interface",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "sentiment-sense",
    number: "04",
    name: "Sentiment Sense",
    category: "NLP",
    summary:
      "An NLP-based sentiment analysis application that analyzes text and identifies sentiment.",
    problem:
      "Review text carries opinion that is hard to read at scale. The application takes text as input and identifies the sentiment it expresses.",
    sections: [
      {
        title: "Approach",
        items: [
          "VADER",
          "CardiffNLP RoBERTa",
          "Text preprocessing",
          "Sentiment classification",
          "Amazon Reviews dataset",
        ],
      },
    ],
    tools: ["VADER", "CardiffNLP RoBERTa", "NLP"],
    links: [
      { label: "Live Demo", href: "https://sentiment-sense-ten.vercel.app/", kind: "live" },
      { label: "GitHub", href: "https://github.com/dheerajmishra75/sentiment-sense", kind: "github" },
    ],
    image: {
      src: "/images/projects/sentiment-sense.webp",
      alt: "Sentiment Sense project banner showing a sentiment analysis application",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "road-lane",
    number: "05",
    name: "Road Lane Detection",
    category: "Computer Vision",
    summary:
      "A computer vision project focused on detecting road lane markings using OpenCV-based image processing.",
    problem:
      "Identify lane markings in road footage by processing each frame with classical image-processing steps.",
    sections: [
      {
        title: "Workflow",
        items: [
          "Input frame",
          "Image processing",
          "Edge detection",
          "Region masking",
          "Lane-marking detection",
          "Frame analysis",
        ],
      },
    ],
    tools: ["Python", "OpenCV"],
    links: [],
  },
  {
    id: "thinkflow",
    number: "06",
    name: "ThinkFlow AI",
    category: "AI Product",
    image: {
      src: "/images/projects/ThinkFlow AI Study Planner Dashboard.png",
      alt: "ThinkFlow AI study planner dashboard",
      width: 1672,
      height: 941,
    },
    summary:
      "An AI-powered student productivity and study-planning workspace built around a simple philosophy: Plan → Focus → Improve.",
    problem:
      "Students juggle schedules, deadlines and daily priorities across scattered tools. ThinkFlow AI brings study planning into one workspace.",
    sections: [
      {
        title: "Features and direction",
        items: [
          "Study planning",
          "Task management",
          "Academic schedules",
          "Deadline management",
          "Daily priorities",
          "Focus and productivity",
          "Progress tracking",
          "AI-powered assistance",
        ],
        note: "ThinkFlow AI is a product in development. This list describes its scope and direction, not a finished feature set.",
      },
      {
        title: "Development experience",
        items: [
          "Product development",
          "Frontend and backend integration",
          "Authentication",
          "Database management",
          "AI-powered application development",
        ],
      },
    ],
    tools: ["Product development", "Authentication", "Database", "AI integration"],
    links: [
      { label: "Live Demo", href: "https://thinkflow-study-planner.vercel.app/", kind: "live" },
      {
        label: "GitHub",
        href: "https://github.com/dheerajmishra75/thinkflow-study-planner",
        kind: "github",
      },
    ],
  },
  {
    id: "openorbit",
    number: "07",
    name: "OpenOrbit",
    category: "Open-Source AI · Team Project",
    summary:
      "An AI-powered Open Source Contribution Assistant that helps developers discover GitHub issues, understand unfamiliar repositories and receive AI-powered guidance for contributing.",
    problem:
      "New contributors often struggle to find suitable issues and to make sense of an unfamiliar codebase before they can contribute.",
    sections: [
      {
        title: "My contribution",
        text: "I primarily worked on the AI and Python engineering layer.",
        items: [
          "Python-based AI service using FastAPI",
          "Work with open-weight AI models, particularly Google Gemma",
          "Ollama integration and local model inference",
          "AI-powered contribution planning",
          "Repository-context workflows",
          "Model Context Protocol integration",
          "Context processing and AI orchestration",
        ],
      },
      {
        title: "Team recognition",
        text: "The team received Best Open-Source AI Project recognition at Hacktoberfest Hack Day, Lucknow × Integral University, under Major League Hacking's Build Open-Source AI track. The recognition included a $25 USD digital gift card.",
        note: "This recognition belongs to the whole team.",
      },
    ],
    tools: ["Python", "FastAPI", "Google Gemma", "Ollama", "Model Context Protocol"],
    links: [{ label: "Project post", href: "https://lnkd.in/guwUaEnf", kind: "post" }],
  },
];

export const drishti = {
  project: "DRISHTI: SROM",
  expansion: "Smart Room Occupancy Monitor",
  recognition: "3rd Position",
  event: "KMCLU AI MANTHAN 1.0",
  overview:
    "A smart room monitoring system using IoT and embedded technologies to detect motion and monitor room occupancy in real time, with cloud-based monitoring through Blynk.",
  facts: [
    { label: "Event", value: "Student Innovation & Project Exhibition" },
    { label: "Date", value: "1 October 2026" },
    { label: "Institution", value: "Khwaja Moinuddin Chishti Language University, Lucknow" },
    { label: "Category", value: "AI-Based Hardware / Hardware-IoT" },
    { label: "My role", value: "Hardware Lead / Embedded Systems Engineer" },
  ],
  contributions: [
    "Hardware and embedded systems work",
    "ESP32 integration",
    "Sensor integration",
    "Motion detection logic",
    "Device communication",
    "Overall system implementation",
  ],
  teamNote:
    "This was a team project. The third-place recognition belongs to the entire team.",
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  meta?: string;
  intro?: string;
  work: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Analysis Intern",
    org: "Elytespark",
    period: "Four-month internship",
    meta: "Completed",
    work: [
      "Data collection and preparation",
      "Data cleaning",
      "Exploratory Data Analysis",
      "Data visualization",
      "Pattern identification",
      "Data interpretation",
      "Dataset analysis",
      "Practical data-analysis problem solving",
    ],
    tools: ["Python", "Pandas", "NumPy", "Data Analytics"],
  },
  {
    role: "Data Science Intern",
    org: "Pinnacle Labs",
    period: "Nov 2025 – Dec 2025",
    meta: "Virtual internship",
    work: [
      "Fake News Detection",
      "Sentiment Analysis",
      "Road Lane Detection",
      "Data preprocessing",
      "Feature engineering",
      "Machine Learning model evaluation",
      "NLP workflows",
      "Computer Vision workflows",
    ],
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "NLP", "OpenCV"],
  },
  {
    role: "Contributor",
    org: "GirlScript Summer of Code 2025",
    period: "Sep 2025 – Dec 2025",
    intro: "Participated as an open-source contributor.",
    work: ["Open Source", "GitHub", "Collaboration", "Software projects"],
    tools: [],
  },
  {
    role: "Founder",
    org: "Joker Esports",
    period: "Dec 2022 – Present",
    intro: "Founded and managed a BGMI-focused esports community.",
    work: [
      "Organizing free-entry scrims",
      "Organizing tournaments",
      "Event planning",
      "Community coordination",
      "Player engagement",
      "Managing recurring esports activities",
    ],
    tools: [],
  },
];

export const skillGroups = [
  {
    title: "Data Analytics",
    primary: true,
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Excel",
      "Power BI",
      "Matplotlib",
      "Seaborn",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization",
      "Statistical Analysis",
      "Business Analytics",
      "Business Insights",
    ],
  },
  {
    title: "Data Science & Machine Learning",
    primary: false,
    skills: [
      "Scikit-learn",
      "Supervised Learning",
      "Classification",
      "Feature Engineering",
      "Model Evaluation",
      "Data Preprocessing",
    ],
  },
  {
    title: "NLP & AI",
    primary: false,
    skills: [
      "NLP",
      "TF-IDF",
      "VADER",
      "CardiffNLP RoBERTa",
      "Hugging Face",
      "Transformers",
      "Artificial Intelligence",
    ],
  },
  {
    title: "Computer Vision",
    primary: false,
    skills: ["OpenCV", "Image Processing", "Edge Detection", "Region Masking", "Lane Detection"],
  },
  { title: "Programming", primary: false, skills: ["Python", "C", "C++"] },
  {
    title: "Database & Tools",
    primary: false,
    skills: ["PostgreSQL", "SQL", "Jupyter Notebook", "Git", "GitHub", "VS Code"],
  },
  {
    title: "Additional Technical Experience",
    primary: false,
    skills: [
      "FastAPI",
      "Ollama",
      "Google Gemma",
      "Model Context Protocol",
      "ESP32",
      "Embedded Systems",
      "IoT",
      "Blynk",
    ],
  },
];

export const joker = {
  intro:
    "Joker Esports is a BGMI-focused esports community that I founded in December 2022. Running it has meant planning events, coordinating players and keeping a recurring competitive calendar going.",
  activities: [
    "Free-entry BGMI scrims",
    "Tournament organization",
    "Player registration and coordination",
    "Event schedules",
    "Prize-pool coordination",
    "Fair-play policies",
    "Community management",
    "Sponsorship outreach",
  ],
  themes: ["Leadership", "Event management", "Community building", "Coordination"],
  collaboration:
    "Joker Esports also runs a community space on BattleXO as a community collaboration.",
  gallery: [
    {
      src: "/images/joker-esports/joker-legacy.webp",
      alt: "Joker Esports poster titled A Competitive Legacy",
      caption: "A Competitive Legacy",
      width: 1086,
      height: 1448,
    },
    {
      src: "/images/joker-esports/bgmi-scrims.webp",
      alt: "Joker Esports BGMI Competitive Scrims poster",
      caption: "BGMI Competitive Scrims",
      width: 1086,
      height: 1448,
    },
    {
      src: "/images/joker-esports/tournament-poster.webp",
      alt: "Joker Esports BGMI Tournaments free entry poster",
      caption: "BGMI Tournaments",
      width: 1086,
      height: 1448,
    },
    {
      src: "/images/joker-esports/tournament-badge.webp",
      alt: "Joker Esports neon tournament badge",
      caption: "Tournament Badge",
      width: 1254,
      height: 1254,
    },
  ],
  links: [
    { label: "Discord", href: "https://discord.gg/7YMqApcFUQ" },
    { label: "Instagram", href: "https://www.instagram.com/jokerxesports/" },
    { label: "YouTube", href: "https://www.youtube.com/@JOKERxESPORTS" },
    { label: "BattleXO", href: "https://www.battlexo.com/spaces/323" },
  ],
};

export const education = {
  degree: "B.Tech — Computer Science and Engineering",
  school: "Khwaja Moinuddin Chishti Language University, Lucknow",
  batch: "Batch 2024–2028",
};

export type Certification = {
  issuer: string;
  title: string;
  details?: string[];
  // Add a path under /certificates/ once the real certificate image is uploaded.
  image?: string;
};

export const certifications: Certification[] = [
  {
    issuer: "Samsung Innovation Campus",
    title: "Artificial Intelligence, Big Data and Data Science",
  },
  { issuer: "AWS", title: "Data Engineering on AWS Foundations" },
  { issuer: "HCL GUVI", title: "Introduction to Data Engineering and Big Data" },
  { issuer: "HCL GUVI", title: "ChatGPT for Everyone" },
  { issuer: "Sipher Web Academy", title: "5-Day Technical Bootcamp, Python with Data Science" },
  { issuer: "Sipher Web Academy", title: "Best Project Rank-1, Python with Data Science" },
  { issuer: "Elytespark", title: "Data Analysis Internship Certificate" },
  { issuer: "Pinnacle Labs", title: "Data Science Internship Certificate" },
  { issuer: "Be10x", title: "AI Tools & ChatGPT Workshop" },
  { issuer: "Smart India Hackathon 2025", title: "Participation / Internal Round" },
  { issuer: "Combat Cyber Shield", title: "Certificate of Participation" },
  { issuer: "GroMo", title: "Certified Trust and Financial Advisor" },
  {
    issuer: "Google Cloud × GeeksforGeeks",
    title: "Learning Program and three skill badges",
    details: [
      "Create Your First Gemini Enterprise Application",
      "Configure Service Accounts and IAM Roles for Google Cloud",
      "The Basics of Google Cloud Compute",
    ],
  },
  { issuer: "STAN FEST 2024", title: "Volunteer Management" },
];

export const achievements = [
  {
    kind: "Team award",
    title: "3rd Position — KMCLU AI MANTHAN 1.0, 2026",
    detail: "With team project Drishti SROM.",
  },
  {
    kind: "Award",
    title: "Best Project Rank-1 — Sipher Web Academy",
    detail: "Python with Data Science.",
  },
  {
    kind: "Team recognition",
    title: "Best Open-Source AI Project — Hacktoberfest Hack Day, Lucknow",
    detail: "Recognition received as a team for OpenOrbit.",
  },
  {
    kind: "Open source",
    title: "GirlScript Summer of Code 2025",
    detail: "Contributor.",
  },
  {
    kind: "Participation",
    title: "Smart India Hackathon 2025",
    detail: "Internal-round participation.",
  },
  { kind: "Volunteering", title: "STAN FEST 2024", detail: "Volunteer management." },
  {
    kind: "Learning",
    title: "Google Cloud × GeeksforGeeks learning program",
    detail: "Three skill badges.",
  },
  { kind: "Community", title: "AWS Builder Center", detail: "Goodies received." },
];

export const codingProfiles = [
  { label: "GitHub", handle: "dheerajmishra75", href: links.github },
  { label: "LinkedIn", handle: "dheeraj-mishra", href: links.linkedin },
  { label: "X", handle: "@Dheerajmishra75", href: links.x },
  { label: "LeetCode", handle: "dheerajmishra75", href: links.leetcode },
  { label: "HackerRank", handle: "dheerajmishra751", href: links.hackerrank },
];

export const selectedRepos = [
  {
    name: "Real-Estate-Data-Analysis",
    href: "https://github.com/dheerajmishra75/Real-Estate-Data-Analysis",
  },
  { name: "dheerajshopanalytics", href: "https://github.com/dheerajmishra75/dheerajshopanalytics" },
  {
    name: "fake-genuine-news-detection",
    href: "https://github.com/dheerajmishra75/fake-genuine-news-detection",
  },
  { name: "sentiment-sense", href: "https://github.com/dheerajmishra75/sentiment-sense" },
  {
    name: "thinkflow-study-planner",
    href: "https://github.com/dheerajmishra75/thinkflow-study-planner",
  },
];
