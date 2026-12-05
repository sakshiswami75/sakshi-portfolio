
import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "Avishkar 5.0",
    image: "/images/projects/avishkar.png",
    category: "College Event Platform",
    description:
      "A mobile-first event registration and management platform for KLE BCA College, Nipani. Supported 304+ registrations across 16 events, with event details, rules, prizes, schedules, and online registration. Implemented registration ID generation, phone validation, and an admin dashboard for managing registrations, searching participants, and exporting data to CSV.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],
    link: "https://avishkar-5.vercel.app/",
    linkLabel: "Live Website",
  },

{
  number: "02",
  title: "Avishkar Quiz Competition",
  category: "Full-Stack Quiz Platform · College Event",
  image: "/images/projects/ai-quiz.png",
  description:
    "A full-stack quiz platform developed for the Avishkar 5.0 inter-college quiz competition. Built the quiz experience with a React frontend, Express backend, and MongoDB persistence. Implemented team registration, JWT-based authentication, timed quiz attempts, four question sets with automatic assignment, and a protected admin dashboard. The platform was used by 16 competing teams during the live event.",
  stack: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "JWT",
    "bcrypt",
  ],
  link: "https://avishkar-quiz.vercel.app/",
  linkLabel: "Live Website",
},

{
  number: "03",
  title: "EcoSort",
  category: "Hackathon · 1st Place",
  description:
    "A gamified waste-segregation platform combining interactive sorting challenges with AI-powered waste identification and an eco-assistant chatbot. Includes quizzes, achievement badges, scoring, and a Planet Health meter to make environmental education engaging.",
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Groq AI",
  ],
  link: "https://github.com/sakshiswami75/sudurcodex_tech_fusion_hack_2026_SoloStack",
  linkLabel: "GitHub",
  showGithubIcon: true,
},
  {
    number: "04",
    title: "AquaLens AI",
    category: "Applied AI · Water Footprint Intelligence",
    description:
      "An AI-assisted tool that answers questions about product water footprints using a curated knowledge base. Uses retrieval-grounded responses to provide relevant information, surface supporting knowledge, and handle questions when the available context is insufficient.",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "IBM Granite",
      "watsonx.ai",
      "RAG",
      "LangChain",
      "ChromaDB",
    ],
    link: "https://github.com/sakshiswami75/AquaLens-AI",
    linkLabel: "GitHub",
    showGithubIcon: true,
  },
  {
    number: "05",
    title: "Technova E-Commerce",
    image: "/images/projects/technova-ecommerce.png",
    category: "60-Minute Coding Challenge",
    description:
      "An e-commerce website built during Technova Round 2 under a strict 60-minute time limit, featuring a responsive storefront, authentication, and shopping flow.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    link: "/videos/technova-demo.mp4",
    linkLabel: "Watch Demo",  
  },
  {
    number: "06",
    title: "Library Management System",
    category: "Django Web Application",
    description:
      "A library management application built with Django to practice backend development and database-driven web application design. Includes book and library-record management through CRUD operations.",
    stack: ["Python", "Django", "SQLite"],
    link: "https://github.com/sakshiswami75/Library-Management-System",
    linkLabel: "GitHub",
    showGithubIcon: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            SELECTED WORK
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects built to solve problems.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            A selection of projects, from real college platforms to competition
            builds and personal development work.
          </p>
        </div>

<div className="mt-12 grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
            <article
              key={project.number}
className="group flex h-full flex-col rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  PROJECT {project.number}
                </span>

                <span className="rounded-full border px-3 py-1 text-xs font-medium">
                  {project.category}
                </span>
              </div>
{project.image && (
  <div className="mt-4 overflow-hidden rounded-xl border bg-muted">
    <Image
      src={project.image}
      alt={`${project.title} preview`}
      width={1600}
      height={900}
      sizes="(max-width: 768px) 100vw, 50vw"
      className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] ${
  project.number === "01" ? "aspect-[21/7]" : "aspect-[16/9]"
} max-h-44`}
    />
  </div>
)}

<h3 className="mt-4 text-xl font-semibold tracking-tight">
    {project.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
  <a
    href={project.link}
    target={project.link.startsWith("/") ? "_blank" : "_blank"}
    rel={"showGithubIcon" in project && project.showGithubIcon ? "noopener noreferrer" : "noreferrer"}
    aria-label={"showGithubIcon" in project && project.showGithubIcon ? `GitHub repository for ${project.title}` : undefined}
    className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
  >
    {"showGithubIcon" in project && project.showGithubIcon && <GitHubMark />}
    {project.linkLabel}
    <span aria-hidden="true">↗</span>
  </a>
)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 fill-current"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}


