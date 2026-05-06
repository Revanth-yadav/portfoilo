// ─── Personal Information ──────────────────────────────────
export const personalInfo = {
  name: "Kuramadi Revanth Kumar",
  shortName: "Revanth Kumar",
  role: "B.Tech CSE (Data Science) Student",
  tagline: "Aspiring Software Engineer | Java | DSA | Backend Enthusiast",
  location: "Gorantla, Andhra Pradesh, India",
  email: "revanth785715@gmail.com",
  phone: "+91-7981232978",
  github: "https://github.com/Revanth-yadav",
  githubUsername: "Revanth-yadav",
  linkedin: "https://www.linkedin.com/in/kuramadi-revanth-kumar-2b779b343/",
  resumeUrl: "#", // Replace with actual resume URL (Google Drive link, etc.)
  about: `Motivated Computer Science undergraduate specializing in Data Science at Mohan Babu University. 
  I have a strong foundation in Java and Data Structures & Algorithms, with a deep passion for building 
  efficient backend systems. I thrive on solving complex problems and turning ideas into scalable, 
  real-world applications. Currently seeking opportunities to apply my skills and grow as a software engineer.`,
};

// ─── Skills ───────────────────────────────────────────────
export const skills = [
  {
    category: "Languages",
    icon: "code",
    color: "from-blue-500 to-cyan-500",
    items: [
      { name: "Java", level: 85 },
      { name: "Python", level: 75 },
      { name: "SQL", level: 80 },
      { name: "C", level: 65 },
    ],
  },
  {
    category: "Web Technologies",
    icon: "web",
    color: "from-purple-500 to-pink-500",
    items: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "JavaScript", level: 75 },
    ],
  },
  {
    category: "Core CS",
    icon: "core",
    color: "from-green-500 to-emerald-500",
    items: [
      { name: "Data Structures & Algorithms", level: 82 },
      { name: "Object-Oriented Programming", level: 88 },
      { name: "DBMS", level: 80 },
    ],
  },
  {
    category: "Tools & IDEs",
    icon: "tools",
    color: "from-orange-500 to-yellow-500",
    items: [
      { name: "VS Code", level: 90 },
      { name: "IntelliJ IDEA", level: 80 },
      { name: "Git & GitHub", level: 78 },
    ],
  },
];

// ─── Experience ───────────────────────────────────────────
export const experience = [
  {
    title: "Java Full Stack Developer Intern",
    company: "EduSkills, AICTE",
    duration: "Oct 2025 – Dec 2025",
    type: "Internship",
    color: "from-indigo-500 to-purple-600",
    points: [
      "Completed a 10-week structured internship program focused on Java Full Stack Development.",
      "Gained hands-on experience with Core Java concepts including OOP, Collections, and Exception Handling.",
      "Developed frontend components using HTML, CSS, and JavaScript with responsive design principles.",
      "Learned backend integration basics including REST API concepts and database connectivity.",
      "Understood the Software Development Life Cycle (SDLC) and Agile methodologies.",
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "Zero Waste Food Donation & Rescue System",
    description:
      "A web platform that bridges the gap between food donors and NGOs to minimize food waste. Features real-time food availability tracking, user authentication, and a request management system.",
    tech: ["HTML", "CSS", "JavaScript"],
    color: "from-green-500 to-teal-600",
    icon: "🍱",
    github: "https://github.com/Revanth-yadav",
    live: null,
    highlights: [
      "Connects food donors with local NGOs in real-time",
      "User authentication and role-based access",
      "Food availability tracking dashboard",
      "Request and fulfillment management system",
    ],
  },
  {
    id: 2,
    title: "Smart Vehicle Management System",
    description:
      "A comprehensive database-driven system for managing vehicle records with full CRUD operations, ER diagram design, normalization, and integrity constraints.",
    tech: ["SQL", "DBMS"],
    color: "from-blue-500 to-indigo-600",
    icon: "🚗",
    github: "https://github.com/Revanth-yadav",
    live: null,
    highlights: [
      "Complete ER diagram and relational schema design",
      "Full CRUD operations with stored procedures",
      "Database normalization up to 3NF",
      "Integrity constraints and indexing for performance",
    ],
  },
];

// ─── Certifications ───────────────────────────────────────
export const certifications = [
  {
    title: "ServiceNow CIS – Data Foundations",
    issuer: "ServiceNow",
    color: "from-green-400 to-emerald-600",
    icon: "🏆",
    year: "2024",
  },
  {
    title: "Python Full Stack Development",
    issuer: "EduSkills",
    color: "from-blue-400 to-cyan-600",
    icon: "🐍",
    year: "2024",
  },
  {
    title: "Oracle AI Foundations",
    issuer: "Oracle",
    color: "from-red-400 to-orange-600",
    icon: "🔴",
    year: "2024",
  },
  {
    title: "HP Data Science Certificate",
    issuer: "HP",
    color: "from-indigo-400 to-blue-600",
    icon: "📊",
    year: "2024",
  },
  {
    title: "Algo University Fellowship",
    issuer: "Algo University",
    color: "from-purple-400 to-pink-600",
    icon: "🎓",
    year: "2024",
  },
];

// ─── Education ────────────────────────────────────────────
export const education = [
  {
    degree: "B.Tech – Computer Science & Engineering (Data Science)",
    institution: "Mohan Babu University",
    duration: "2023 – 2027",
    score: "CGPA: 8.73",
    scoreType: "cgpa",
    icon: "🎓",
    color: "from-indigo-500 to-purple-600",
    current: true,
  },
  {
    degree: "Intermediate – MPC (Mathematics, Physics, Chemistry)",
    institution: "Board of Intermediate Education, AP",
    duration: "2021 – 2023",
    score: "88.8%",
    scoreType: "percentage",
    icon: "📚",
    color: "from-blue-500 to-cyan-600",
    current: false,
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Board of Secondary Education, AP",
    duration: "2020 – 2021",
    score: "600 / 600",
    scoreType: "marks",
    icon: "🏫",
    color: "from-green-500 to-teal-600",
    current: false,
  },
];

// ─── Navigation Links ─────────────────────────────────────
export const navLinks = [
  { label: "Home", to: "hero" },
  { label: "About", to: "about" },
  { label: "Skills", to: "skills" },
  { label: "Experience", to: "experience" },
  { label: "Projects", to: "projects" },
  { label: "Certifications", to: "certifications" },
  { label: "Education", to: "education" },
  { label: "Contact", to: "contact" },
];
