// Central portfolio data — used across all route pages.

export const PROFILE = {
  name: "Jiyanna Maria",
  tagline: "Software Engineer & AI/ML Developer",
  location: "Kerala, India",
  email: "jiyannamaria200@gmail.com",
  phone: "+91 89433 17993",
  linkedin: "https://www.linkedin.com/in/jiyanna-maria",
  github: "https://github.com/jiyanna200",
};

export const ABOUT = {
  headline: "A 4th-year engineer with a builder's instinct.",
  body: [
    "I'm pursuing a B.Tech in Computer Science (2023–2027) at Christ College of Engineering, and currently working as a Software Engineer Intern at Zendalona, where I help build z.Bookkeeping — a commercial financial platform for NGOs.",
    "My focus sits at the intersection of full-stack development and applied AI/ML. I've led three student teams through hackathons, shipped predictive models with 95%+ accuracy, and care deeply about interfaces that respect a user's time.",
  ],
  stats: [
    { value: "8.65", label: "CGPA / 10" },
    { value: "3+", label: "Internships" },
    { value: "5+", label: "Shipped projects" },
  ],
};

export const EDUCATION = [
  {
    school: "Christ College of Engineering",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2023 — 2027",
    detail: "CGPA: 8.65 / 10 (up to current semester)",
    location: "Irinjalakuda, Kerala",
  },
  {
    school: "Bharatiya Vidya Bhavans Vidya Mandir (Class XII)",
    degree: "Computer Science stream",
    period: "2023",
    detail: "Central Board of Secondary Education (CBSE) — 93.4%",
    location: "Kerala",
  },
  {
    school: "Bharatiya Vidya Bhavans Vidya Mandir (Class X)",
    degree: "Science stream",
    period: "2021",
    detail: "Central Board of Secondary Education (CBSE) — 89.8%",
    location: "Kerala",
  }
];

export const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "Zendalona",
    location: "Remote",
    period: "Sep 2025 — Present",
    bullets: [
      "Automated NGO financial workflows with a transaction-tracking engine, boosting accounting speeds by 40%.",
      "Led modular frontend development of intuitive dashboard layouts, improving data scannability by 35%.",
      "Architected compliance tracking and grant-fund matching pipelines achieving 100% non-profit audit adherence.",
    ],
  },
  {
    role: "IoT Assistant Intern — PM VIKAS Programme",
    company: "IIIT Kottayam — Skill Development Programme",
    location: "Kottayam, Offline",
    period: "Jun 2026 — Aug 2026",
    bullets: [
      "Selected for an offline IoT internship covering Electronics, Networking, and Arduino Programming.",
      "Building foundational knowledge in embedded systems, progressing toward hardware-based IoT projects.",
    ],
  },

  {
    role: "AI/ML Intern",
    company: "RISS Technologies",
    location: "Thrissur",
    period: "Jun 2024 — Jul 2024",
    bullets: [
      "Engineered foundational ML models using Python and Scikit-learn for predictive algorithms.",
      "Structured raw datasets with Pandas, eliminating inconsistencies to improve model input quality.",
      "Analyzed algorithm accuracy through statistical validation and resolved critical bottlenecks.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "z.Bookkeeping",
    tag: "NGO SaaS Platform",
    year: "2025 — Present",
    stack: ["React", "Django", "PostgreSQL", "Tailwind", "Auth0"],
    description:
      "Commercial bookkeeping application built with a 3-person engineering team, optimized for NGO financial compliance and audit-ready reporting.",
    githubUrl: "https://github.com/DysCreate/z.Bookkeeping",
  },
  {
    name: "UPI Fraud Detection",
    tag: "Machine Learning",
    year: "2026",
    stack: ["Python", "Flask", "Scikit-learn", "SQLite"],
    description:
      "Real-time fraud detection web app replacing static rule-based systems. Random Forest ensemble model evaluating inline payment risk with 95.2% accuracy.",
    githubUrl: "https://github.com/jiyanna200/upi-fraud-detection",
  },
  {
    name: "CredifAI",
    tag: "Fake News Detection",
    year: "2025 · VIT Chennai",
    stack: ["React", "Tailwind", "Node.js", "NLP"],
    description:
      "NLP-powered misinformation detection system presented at a national hackathon among 200+ teams. ML classifier flags fake news in real time.",
    githubUrl: "https://github.com/grazpaulx/CredifAI",
  },
  {
    name: "Trash2Cash",
    tag: "AI Waste Management",
    year: "National Hackathon",
    stack: ["React", "MongoDB", "AI Classifier"],
    description:
      "AI-based waste classification web app letting users identify categories and earn recycling incentives, modeled on Singapore's urban waste system.",
    githubUrl: "https://github.com/grazpaulx/Trash2cash"
  },
  {
    name: "Mini Internshala",
    tag: "Internship Portal",
    year: "2025",
    stack: ["HTML", "CSS", "JavaScript"],
    description:
      "Responsive internship portal with dedicated profile and tracking dashboards for students to discover and manage applications.",
  },
  {
  name: "GoLang-Service",
  tag: "Backend / DevOps",
  year: "2026 · PM-VIKAS",
  stack: ["Go", "Docker"],
  description:
    "Collection of backend services built with Go as part of the PM VIKAS IoT program — covering REST APIs, service-to-service communication, and lightweight microservice patterns.",
  githubUrl: "https://github.com/jiyanna200/golang_docker_project",
  pmVikas: true,
},
{
  name: "Docker-Services",
  tag: "DevOps",
  year: "2026 · PM-VIKAS",
  stack: ["Docker"],
  description:
    "Dockerized service setups and container orchestration experiments as part of the PM VIKAS IoT program — packaging apps, composing multi-service environments, and streamlining local development workflows.",
  githubUrl: "https://github.com/jiyanna200/golang_docker_project",
  pmVikas: true,
},
{
  name: "Wokwi",
  tag: "IoT Simulation",
  year: "2026 · PM-VIKAS",
  stack: ["ESP32", "Wokwi"],
  description:
    "ESP32-based simulations built in Wokwi under the PM VIKAS IoT program — wiring peripherals, Wi-Fi-capable microcontroller programming, and testing embedded logic in a virtual environment.",
  githubUrl: "https://github.com/jiyanna200/Wokwi-esp32-led-blink",
  pmVikas: true,
},
{
  name: "10 Sensors",
  tag: "IoT / TinkerCad",
  year: "2026 · PM-VIKAS",
  stack: ["Arduino", "TinkerCad"],
  description:
    "Tinkercad-based Arduino simulations focused on sensor interfacing — exploring temperature, ultrasonic, IR, and LDR modules through virtual prototyping.",
  githubUrl: "https://github.com/jiyanna200/TinkerCad-Circuit-Projects",
  pmVikas: true,
},
{
  name: "10 Actuators",
  tag: "IoT / TinkerCad",
  year: "2026 · PM-VIKAS",
  stack: ["Arduino", "TinkerCad"],
  description:
    "Tinkercad-based Arduino simulations for actuator control — LEDs, servo motors, DC motors, and relay-driven devices in interactive virtual circuits.",
  githubUrl: "https://github.com/jiyanna200/TinkerCad-Circuit-Projects",
  pmVikas: true,
},
{
  name: "1 Sensor + 1 Actuator",
  tag: "IoT / TinkerCad",
  year: "2026 · PM-VIKAS",
  stack: ["Arduino", "TinkerCad"],
  description:
    "Single-sensor, single-actuator integration lab built in Tinkercad as part of the PM VIKAS IoT program — wiring a sensor input to a controlled output and observing real-time behavior in simulation.",
  githubUrl: "https://github.com/jiyanna200/tinkercad-arduino-projects",
  pmVikas: true,
},
{
  name: "2 Sensors + 2 Actuators",
  tag: "IoT / TinkerCad",
  year: "2026 · PM-VIKAS",
  stack: ["Arduino", "TinkerCad"],
  description:
    "Two-sensor, two-actuator integration exercise in Tinkercad under the PM VIKAS IoT program — combining multiple inputs and outputs to build a coordinated embedded response.",
  githubUrl: "https://github.com/jiyanna200/tinkercad-2sensor-and-2actuator-combinations",
  pmVikas: true,
},
{
  name: "Mini Project",
  tag: "IoT / TinkerCad",
  year: "2026 · PM-VIKAS",
  stack: ["Arduino", "TinkerCad"],
  description:
    "Tinkercad-based mini project integrating PIR, LDR, TMP36, MQ-2, ultrasonic, push button, servo, DC motor, buzzer, and a 16×2 LCD to simulate motion detection, gas leakage monitoring, temperature tracking, and visitor detection in a coordinated smart-home automation system.",
  githubUrl: "https://github.com/jiyanna200/tinkercad_miniproject",
  pmVikas: true,
},
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "Java", "C", "JavaScript (ES6+)"] },
  { group: "Frontend", items: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "Responsive Design"] },
  { group: "Backend", items: ["Node.js", "Express", "Flask", "Django", "REST APIs", "Auth0"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  { group: "AI / ML", items: ["Scikit-learn", "Pandas", "NumPy", "Keras", "Predictive Modelling"] },
  { group: "Tools", items: ["Git & GitHub", "Axios", "NPM / PIP", "Agile"] },
];

export const ACHIEVEMENTS = [
  {
    title: "National Hackathon Finalist — CredifAI",
    detail: "Selected among 200+ teams at VIT Chennai for an NLP-based fake news detection system.",
    year: "2025",
  },
  {
    title: "Team Lead — 3 hackathon student teams",
    detail: "Led cross-functional student teams through ideation, prototyping and demo rounds.",
    year: "2024 — 2025",
  },
  {
    title: "PM VIKAS Programme Selection",
    detail: "Selected for the Government of India's PM-VIKAS IoT internship at IIIT Kottayam.",
    year: "2026",
  },
  {
    title: "CGPA 8.65 / 10",
    detail: "Consistent academic performance across all semesters of B.Tech CSE.",
    year: "2023 — Present",
  },
];

// Certification links — provide `url` to make the item clickable.
// User will share verification links; slot them in as they arrive.
export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Introduction to Software Engineering",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/X5FXCMU4WSNK"
  },
  {
    name: "Machine Learning with Python",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/77N207EHWDCA"
  },
  {
    name: "Introduction to Deep Learning & Neural Networks with Keras",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/B0Y2YQWWRVZB"
  },
  {
    name: "Google Data Analytics Capstone: Complete a Case Study",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/KO77BWP3E9ZT"
  },
  {
    name: "Data Science for Engineers",
    issuer: "NPTEL · IIT Madras",
    date: "Mar 2026",
    url: "https://nptel.ac.in/noc/E_Certificate/NOC26CS65S46990042603168747"
  },
  {
    name: "Data Analytics with Python",
    issuer: "NPTEL · IIT Roorkee",
    date: "Apr 2026",
    url: "https://nptel.ac.in/noc/E_Certificate/NOC26CS86S66690064504573296"
  },
  {
    name: "Introduction to Data Analysis Using Python",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/TOZ1JJKPH27S"
  },
  {
    name: "Accelerate Your Job Search with AI",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/7UAKNSPXHBQM"
  },
  {
    name: "Product Management: An Introduction",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/15TV8WVZLQW2"
  },
  {
    name: "Introduction to Artificial Intelligence (AI)",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/ECREVXQ41PDF"
  },
  {
    name: "Google Data Analytics Specialization",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    // Replace with the link from 'Show credential' in this latest screenshot
    url: "https://www.coursera.org/account/accomplishments/specialization/C81F52708FI1"
  },
  {
    name: "Generative AI Language Modeling with Transformers",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/PJV5A7GBIZWA"
  },
  {
    name: "Generative AI Engineering and Fine-Tuning Transformers",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/PNQTR35ONCJM"
  },
  {
    name: "Generative AI Advanced Fine-Tuning for LLMs",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/PNQTR35ONCJM"
  },
  {
    name: "Gen AI Foundational Models for NLP & Language Understanding",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/B2P6DTV2OMC4"
  },
  {
    name: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/8Q5UUAHR2H8M"
  },
  {
    name: "Share Data Through the Art of Visualization",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/2SO7S5F37T11"
  },
  {
    name: "Fundamentals of AI Agents Using RAG and LangChain",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/JOPHQT3UV9T7"
  },
  {
    name: "Generative AI and LLMs: Architecture and Data Preparation",
    issuer: "IBM · Coursera",
    date: "Feb 2026",
    url: "https://www.coursera.org/account/accomplishments/verify/HIQHR17VERP1"
  }
];