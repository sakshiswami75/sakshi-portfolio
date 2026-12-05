export default function About() {
  return (
    <section id="about" className="border-t py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
              ABOUT ME
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Learning by building, improving through experience.
            </h2>
          </div>

          {/* Introduction */}
          <div>
            <p className="text-lg leading-8 text-muted-foreground">
              I&apos;m a BCA student developing my skills in full-stack web
              development through hands-on projects, internships, coding
              competitions, and hackathons.
            </p>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              I&apos;ve worked on web applications using React, Next.js,
              Node.js, Python, and databases, while exploring how AI can be
              used to solve practical problems. I use AI tools as part of my
              development workflow, but I&apos;m continuously working to
              strengthen my understanding of the code, improve my
              problem-solving skills, and become more independent in
              implementation.
            </p>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              My journey so far has included coding competition wins, hackathon
              participation, and collaborative development under deadlines.
              I&apos;m looking for opportunities to learn from experienced
              developers, contribute to real projects, and grow into a capable
              software engineer.
            </p>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border p-6">
            <p className="text-sm text-muted-foreground">Education</p>
            <p className="mt-2 text-lg font-medium">BCA</p>
            <p className="mt-1 text-sm text-muted-foreground">
              KLE BCA College, Nipani
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <p className="text-sm text-muted-foreground">Primary Focus</p>
            <p className="mt-2 text-lg font-medium">Full-Stack Development</p>
            <p className="mt-1 text-sm text-muted-foreground">
              MERN & modern web applications
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <p className="text-sm text-muted-foreground">Problem Solving</p>
            <p className="mt-2 text-lg font-medium">Coding & DSA</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Competitive programming practice
            </p>
          </div>

          <div className="rounded-2xl border p-6">
            <p className="text-sm text-muted-foreground">Experience</p>
            <p className="mt-2 text-lg font-medium">Projects & Hackathons</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Building through real challenges
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
