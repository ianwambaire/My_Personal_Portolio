export const profile = {
  name: "Ian Wambaire",
  role: "Computer Science · Expected graduation July 2027",
  headline:
    "I build practical software, data pipelines, and interactive web experiences from mobile apps to automated analytics systems.",
  location: "Nairobi, Kenya",
  email: "iannganga154@gmail.com",
  github: "https://github.com/ianwambaire",
  linkedin: "https://www.linkedin.com/in/ianwambaire",
  cv: "Ian-Wambaire-CV.pdf",
};

export const projects = [
  {
    title: "Make Kenya Clean",
    image: "kenya.webp",
    alt: "Make Kenya Clean homepage",
    type: "Civic Technology",
    description: "Residents can report water leaks, blocked drains and waste problems, then track the response. A public map shows where issues are concentrated.",
    tech: ["React", "Supabase", "GIS", "ESP32"],
    repo: "https://github.com/ianwambaire/Make-Kenya-Clean",
    demo: "https://make-kenya-clean.pages.dev/",
    featured: true,
    architecture: ["Report", "Map", "Verify", "Assign", "Resolve"],
  },
  {
    title: "PowerFlow",
    image: "powerflow.webp",
    alt: "PowerFlow electricity forecast dashboard",
    type: "Data Engineering",
    description:
      "PowerFlow forecasts hourly electricity prices for the next 24 hours in Germany and Luxembourg. A Python and Prefect pipeline validates market and weather data. FastAPI serves forecasts, anomalies and pipeline health to a React dashboard. I deployed it on AWS EC2 with S3 storage and Cognito sign-in.",
    tech: [
      "Python", "Prefect", "pandas", "scikit-learn", "MLflow",
      "FastAPI", "React", "TypeScript", "SQLite", "Nginx",
      "AWS EC2", "Amazon S3", "Amazon Cognito", "Docker", "GitHub Actions",
    ],
    impact:
      "The dashboard lets analysts explore 69,121 hourly observations and 692 flagged anomalies. It shows the age of forecast inputs and labels seasonal estimates when the primary forecast expires.",
    repo: "https://github.com/ianwambaire/Electricity_Trading_Pipeline#dashboard-walkthrough",
    featured: true,
    architecture: ["Ingest", "Clean", "Store", "Analyze", "Forecast"],
  },
  {
    title: "Digital Therapy Platform",
    type: "Mobile App",
    description:
      "A cross-platform mental health application connecting patients with therapists through booking, mood tracking, video calls, and AI-powered sentiment insights.",
    tech: ["Flutter", "Firebase", "Dart", "AI", "Video Calls"],
    impact:
      "Designed to improve accessibility to mental health support through structured therapist-patient interaction.",
    repo: "https://github.com/ianwambaire/mental_health_support_app",
  },
  {
    title: "Urban Electricity Consumption Forecasting",
    type: "Machine Learning",
    description:
      "A forecasting application that predicts urban electricity consumption using weather, time-based, and historical usage features through a deployed Streamlit dashboard.",
    tech: ["Python", "Streamlit", "Machine Learning", "Pandas", "Forecasting"],
    impact:
      "Helps demonstrate how machine learning can support smarter electricity demand planning and energy consumption analysis.",
    repo: "https://github.com/ianwambaire/UrbanElectricityConsumptionForecasting",
    demo: "https://ianwambaire-urbanelectricityconsumptionforecasting-app-puqyec.streamlit.app/",
  },
  {
    title: "Real Estate Management System",
    type: "Full-Stack Web",
    description:
      "A web-based system for managing tenants, rent payments, utility bills, and property records.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    impact:
      "Helps property managers reduce manual record keeping and payment tracking errors.",
    repo: "https://github.com/ianwambaire/Real-Estate-Management-System",
  },
  {
    title: "Solar System Flight Simulator",
    type: "Interactive Graphics",
    description:
      "An HTML5 Canvas multimedia application where users pilot a spaceship through an animated solar system while avoiding asteroids, managing fuel, and staying away from the sun.",
    tech: ["HTML5 Canvas", "CSS3", "JavaScript", "Game Logic"],
    impact:
      "Demonstrates real-time rendering, animation, collision detection, object transformations, and the graphics pipeline in an interactive browser experience.",
    repo: "https://github.com/ianwambaire/solar-system-flight-simulator",
    demo: "https://ianwambaire.github.io/solar-system-flight-simulator/",
  },
  {
    title: "Recipe Website",
    type: "Full-Stack Web",
    description:
      "A recipe management platform with authentication, recipe creation, editing, recipe detail pages, and dashboard functionality.",
    tech: ["HTML5", "CSS3", "PHP", "MySQL"],
    impact:
      "Organizes recipes through database-driven management and user authentication.",
    repo: "https://github.com/ianwambaire/Recipe-Website",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "Dart", "Swift", "PHP"],
  },
  {
    category: "Data & ML",
    items: ["Pandas", "Power BI", "MLflow", "Data Pipelines"],
  },
  {
    category: "Frontend & Mobile",
    items: ["Flutter", "HTML", "CSS", "HTML5 Canvas"],
  },
  {
    category: "Backend & Infra",
    items: ["Firebase", "MySQL", "Git & GitHub"],
  },
];

export const hobbies = [
  {
    title: "Running",
    description:
      "Part of the We Run Nairobi Club, where I go for runs every Saturday.",
  },
  {
    title: "Cooking",
    description:
      "I enjoy cooking for family and friends and trying foods from different places.",
  },
  {
    title: "Nature Walks & Hiking",
    description:
      "I enjoy nature walks and hiking adventures either alone or with friends and family.",
  },
];

export const experience = [
  {
    role: "Data Analysis Intern",
    company: "ICEA LION GROUP",
    period: "Jan 2026 — Apr 2026",
    points: [
      "Cleaned and analyzed large insurance datasets using Excel and Python.",
      "Built visual reports and summaries using Excel, Python, and Power BI.",
      "Worked on automation for document retrieval, OCR extraction, and data validation.",
    ],
  },
];
