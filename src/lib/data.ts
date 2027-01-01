import {
  ChartColumn,
  CodeXml,
  Container,
  Database,
  FolderCheck,
  Gavel,
  MonitorSmartphone,
  PenTool,
  Server,
  ShieldCheck,
} from "lucide-react"

// Content here mirrors the resume PDF. Update both together.

export const profile = {
  name: "James Kheil Francisco",
  title: "Software Engineer",
  location: "Zamboanga City, Philippines",
  email: "jkfranciscosalon@gmail.com",
  resumeUrl: "/FRANCISCO_JAMES_KHEIL_RESUME.pdf",
  overview:
    "Software Engineer with 4 years of experience building production web applications in fintech and education. I deliver features end to end, from system and interface design through RESTful API development to containerized GitLab CI/CD deployment. I have worked with Laravel, React.js, and Next.js across auction, inventory, finance, and school management systems.",
}

export const services = [
  {
    title: "Online selling and auctions",
    icon: Gavel,
    benefit:
      "A place for customers to browse, bid, and buy, connected to your stock and transaction records.",
    proof:
      "I work on an auction and e-commerce platform at Palawan Group of Companies.",
    tools: "Next.js, React.js, and RESTful APIs",
  },
  {
    title: "Systems that replace paperwork",
    icon: FolderCheck,
    benefit:
      "Records, forms, and fees move out of folders and into one system your staff can use.",
    proof:
      "I built one for a high school, covering enrollment, grades, finance, and HR.",
    tools: "Laravel and Next.js",
  },
  {
    title: "Control over who can do what",
    icon: ShieldCheck,
    benefit:
      "Each person gets access that fits their job. Important changes need approval and leave a record.",
    proof:
      "The school system has 7 user roles, step-by-step grade approval, and a log of finance activity.",
    tools: "role-based access control and audit logging",
  },
  {
    title: "Reports without the manual work",
    icon: ChartColumn,
    benefit:
      "The system prepares your business reports, so nobody has to put them together by hand.",
    proof: "I automated business reports that used to be manual at Palawan.",
    tools: "JasperReports",
  },
]

export const skills = [
  {
    category: "Languages",
    icon: CodeXml,
    plain: "What I write software in",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Back-End",
    icon: Server,
    plain: "The part that runs behind the scenes: rules, records, and security",
    items: ["Laravel", "Node.js", "RESTful APIs", "Microservices"],
  },
  {
    category: "Front-End",
    icon: MonitorSmartphone,
    plain: "The part people see and use, on phones and computers",
    items: [
      "React.js",
      "Next.js",
      "Material UI (MUI)",
      "Tailwind CSS",
      "Responsive / Mobile-First Design",
    ],
  },
  {
    category: "Databases",
    icon: Database,
    plain: "Where your information is stored",
    items: ["MySQL", "PostgreSQL", "SQL Server"],
  },
  {
    category: "DevOps & Tools",
    icon: Container,
    plain: "How updates are released, and how reports are made",
    items: ["Docker", "Podman", "GitLab CI/CD", "Git", "JasperReports", "Postman"],
  },
  {
    category: "UI/UX Design",
    icon: PenTool,
    plain: "Planning screens so they are easy to use",
    items: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
  },
]

export const experience = {
  company: "Palawan Group of Companies",
  location: "Remote",
  period: "Jan 2023 – Present",
  progression: [
    { title: "Software Developer", period: "2026 – Present" },
    { title: "Application Engineer", period: "2025 – 2026" },
    { title: "Software Engineer", period: "2023 – 2025" },
  ],
  progressionNote:
    "Advanced through three positions since joining in 2023, in recognition of strong performance.",
  bullets: [
    "Delivered features end to end on an auction and e-commerce platform, spanning API development, interface design, and deployment.",
    "Built RESTful API endpoints for the auction, inventory, and transaction modules, reducing reliance on separate back-end hand-offs.",
    "Containerized services with Docker and Podman and maintained GitLab CI/CD pipelines for repeatable releases.",
    "Automated business reports with JasperReports, replacing manual reporting.",
    "Developed responsive, mobile-first interfaces with Next.js, React.js, and Material UI.",
    "Designed wireframes, user flows, and high-fidelity Figma prototypes for the platform.",
    "Implemented React.js features for an internal business application in line with the UI/UX team's design system.",
    "Collaborated in a 5-person Agile/Scrum team through code reviews and SOLID/DRY practices.",
  ],
}

export const project = {
  name: "School Information Management System",
  client: "Zamboanga Chong Hua High School",
  type: "Freelance",
  period: "Mar 2026 – Present",
  bullets: [
    "Architected and developed a full school management system covering enrollment, grading, finance, and HR with a Laravel 12 REST API and Next.js, digitizing paper-based processes.",
    "Implemented role-based access control for 7 user roles and a multi-stage grade approval workflow, automating the generation of transcripts and official student records.",
    "Delivered a finance module with fee assessments, installments, scholarships, and audit logging to meet institutional compliance requirements.",
  ],
  summary:
    "The school used to run on paper. This system brings enrollment, grades, finance, and staff records into one place, and prepares transcripts and student records automatically.",
  stack: ["Laravel 12", "Next.js", "REST API"],
  screenshots: [
    {
      src: "/screenshots/zims-login.webp",
      alt: "School system login page",
      caption: "Login",
    },
    {
      src: "/screenshots/zims-dashboard.webp",
      alt: "School system dashboard",
      caption: "Dashboard",
    },
    {
      src: "/screenshots/zims-student.webp",
      alt: "School system student page",
      caption: "Students",
    },
    {
      src: "/screenshots/zims-export.webp",
      alt: "School system export page",
      caption: "Export",
    },
  ],
}

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "Western Mindanao State University",
  period: "2018 – 2022",
}

export const certification = {
  name: "UI/UX Designer",
  issuer: "Department of Information and Communications Technology (DICT)",
  date: "Jun 2022",
}
