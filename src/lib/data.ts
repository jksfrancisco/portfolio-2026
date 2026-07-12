export const profile = {
  name: "James Kheil Francisco",
  title: "Full Stack Software Engineer",
  subtitle: "Full Stack Developer & UI/UX Designer",
  location: "Zamboanga City, Philippines",
  availability: "Open to Remote & Onsite",
  email: "jkfranciscosalon@gmail.com",
  linkedin: "linkedin.com/in/james-f-b802a0319",
  linkedinUrl: "https://linkedin.com/in/james-f-b802a0319",
  overview:
    "Full Stack Developer and UI/UX Designer with 5+ years of experience delivering production web applications across fintech, government, and educational sectors. Proficient in React.js / Next.js front-ends, C# / Spring Boot / Laravel back-ends, and containerized microservices using Docker and Podman. Hands-on with the full product lifecycle — from Figma wireframes to deployed, scaled services on GitLab CI/CD. Recognized for writing clean, maintainable code, owning features end-to-end, and thriving in lean agile teams. Open to remote and onsite opportunities.",
}

export const skills = [
  {
    category: "Languages",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Java",
      "C#",
      "PHP",
      "Python",
      "HTML5",
      "CSS3",
      "SQL",
    ],
  },
  {
    category: "Front-End",
    items: [
      "React.js",
      "Next.js",
      "Material UI",
      "Tailwind CSS",
      "Responsive / Mobile-First Design",
    ],
  },
  {
    category: "Back-End",
    items: [
      "Spring Boot",
      "C# (.NET)",
      "Node.js",
      "Laravel",
      "Flask",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    category: "UI/UX Design",
    items: [
      "Figma",
      "Wireframes",
      "Prototypes",
      "High-Fidelity Mockups",
      "Design Systems",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"],
  },
  {
    category: "DevOps & Tools",
    items: [
      "Docker",
      "Podman",
      "GitLab CI/CD",
      "Git",
      "GitHub",
      "JasperReports",
      "Postman",
      "VS Code",
    ],
  },
  {
    category: "Methods",
    items: [
      "Agile / Scrum",
      "SDLC",
      "Microservices Architecture",
      "SOLID / DRY Principles",
    ],
  },
]

export const experience = [
  {
    role: "Software Engineer & UI/UX Designer",
    company: "Palawan Group of Companies",
    location: "Remote",
    period: "Jan 2023 – Present",
    current: true,
    projects: [
      {
        name: "AuSIMS — Foreclosed Jewelry Auction & E-Commerce Platform",
        bullets: [
          "Took on the dual role of developer and sole UI/UX designer (no dedicated designer on the team) — produced all wireframes, user flows, and high-fidelity prototypes in Figma, then implemented them directly in code.",
          "Built a responsive, mobile-first front-end with Next.js and Material UI, translating own Figma designs into production-ready interfaces with consistent UX across devices.",
          "Engineered and maintained C# microservice APIs and a Spring Boot service layer, enabling independent deployment and scaling of core auction and inventory modules.",
          "Containerized all services with Docker and Podman; managed branching strategies, code reviews, and CI/CD pipelines on GitLab.",
          "Implemented JasperReports to generate automated business reports (auction results, inventory summaries, transaction histories) consumed by operations and management.",
          "Applied DRY/SOLID principles and Git branching strategies in a 5-person agile team, consistently delivering sprint goals on schedule.",
        ],
      },
      {
        name: "PAL3 — Internal Business Web Application",
        bullets: [
          "Collaborated with a dedicated UI/UX team to implement pixel-perfect front-end features using React.js, following provided design specifications and component libraries.",
          "Built and integrated C# back-end services and REST APIs, extending the existing microservices architecture with new business modules.",
          "Participated in code reviews, sprint planning, and retrospectives, maintaining high code quality standards across the team.",
        ],
      },
    ],
  },
  {
    role: "Computer Programmer",
    company: "Computer Services Division — City Government of Zamboanga",
    location: "Onsite",
    period: "Jun 2022 – Dec 2022",
    current: false,
    projects: [
      {
        name: null,
        bullets: [
          "Engineered a Laravel-based web application enabling citizens to securely access and download personal government records online, reducing in-office queuing and manual processing.",
          "Maintained and optimized legacy government systems — resolved critical bugs and improved database query performance, resulting in more reliable daily service operations.",
          "Produced technical documentation and conducted hands-on training sessions for 10+ non-technical staff, ensuring smooth system adoption across departments.",
        ],
      },
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Upwork — Remote (International Clients)",
    location: "Remote",
    period: "2019 – 2022",
    current: false,
    projects: [
      {
        name: null,
        bullets: [
          "Delivered 10+ client projects — business landing pages, portfolio sites, and CRUD web apps — using HTML5, CSS3, JavaScript, React.js, and PHP.",
          "Maintained top-rated client satisfaction by communicating requirements clearly, providing regular progress updates, and meeting all deadlines.",
          "Integrated third-party APIs (payment gateways, Google Maps, social auth) and optimized pages for performance and SEO.",
        ],
      },
    ],
  },
]

export const projects = [
  {
    name: "ZIMS",
    tagline: "Student & Employee Management System",
    org: "LiloByte (Freelance) — Zamboanga Chong Hua High School",
    period: "2024 – Present",
    description:
      "Sole architect, designer, and developer of a full-featured school information management system covering enrollment, grading, finance, HR, and document management — digitizing previously manual paper-based processes.",
    bullets: [
      "Built a Next.js SPA frontend and a Laravel 12 REST API backend with role-based access control across 7 roles: Super Admin, Admin, Registrar, Finance, Teacher, Subject Coordinator, and Department Head.",
      "Implemented a multi-stage grade submission workflow (Teacher → Subject Coordinator → Department Head) with automated Transcript of Records (TOR) and DepEd SF10 report generation.",
      "Delivered a complete finance module — fee assessments, installment plans, scholarships, payment tracking, balance reports, voided-receipt management, and audit receipt lists.",
      "Integrated full audit logging, secure document file serving, and enrollment reference number control to meet institutional compliance requirements.",
    ],
    stack: ["Next.js", "Laravel 12", "REST API", "RBAC", "MySQL"],
    screenshots: [
      { src: "/screenshots/zims-login.png", alt: "ZIMS login page" },
      { src: "/screenshots/zims-dashboard.png", alt: "ZIMS dashboard page" },
      { src: "/screenshots/zims-student.png", alt: "ZIMS student page" },
      { src: "/screenshots/zims-export.png", alt: "ZIMS export page" },
    ],
  },
  {
    name: "AuSIMS",
    tagline: "Foreclosed Jewelry Auction & E-Commerce Platform",
    org: "Palawan Group of Companies",
    period: "2023 – Present",
    description:
      "Production auction and e-commerce platform for foreclosed jewelry, built as sole UI/UX designer and developer — from Figma wireframes to deployed microservices.",
    bullets: [
      "Designed all wireframes, user flows, and high-fidelity prototypes in Figma before implementing them in code.",
      "Built a responsive, mobile-first Next.js + Material UI front-end with consistent UX across devices.",
      "Engineered C# microservice APIs and a Spring Boot service layer for independent scaling of auction and inventory modules.",
      "Containerized services with Docker/Podman and ran CI/CD pipelines on GitLab.",
    ],
    stack: ["Next.js", "Material UI", "C#", "Spring Boot", "Docker", "GitLab CI/CD"],
  },
  {
    name: "Government Records Portal",
    tagline: "Citizen Self-Service Records Platform",
    org: "City Government of Zamboanga",
    period: "2022",
    description:
      "Laravel-based public service application enabling citizens to securely access and download personal government records online, cutting in-office queuing and manual processing.",
    bullets: [
      "Built secure authentication and document retrieval flows for sensitive government records.",
      "Optimized legacy database queries for more reliable daily service operations.",
      "Trained 10+ non-technical staff for smooth adoption across departments.",
    ],
    stack: ["Laravel", "PHP", "MySQL"],
  },
]

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Western Mindanao State University",
    location: "Zamboanga City, Philippines",
    period: "2018 – 2022",
  },
  {
    degree: "Information and Communications Technology (Senior High)",
    school: "Systems Technology Institute",
    location: "",
    period: "2016 – 2018",
  },
]

export const references = [
  {
    name: "Dana Grace Gabinete",
    role: "Business Analyst",
    email: "dgsfajardo.ops.pps@gmail.com",
  },
  {
    name: "Nolimark John De Luna",
    role: "System Analyst",
    email: "ncdeluna07@gmail.com",
  },
]
