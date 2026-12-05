const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "Django", "REST APIs"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    category: "AI & Machine Learning",
    skills: ["RAG", "LangChain", "ChromaDB", "IBM watsonx.ai", "IBM Granite"],
  },

  {
    category: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            SKILLS
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Technologies I work with.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ category, skills }) => (
            <article
              key={category}
              className="rounded-2xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md sm:p-6"
            >
              <h3 className="text-base font-semibold tracking-tight">
                {category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
