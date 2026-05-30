export function About() {
  const stats = [
    { value: "3", label: "Internships" },
    { value: "12+", label: "Projects shipped" },
    { value: "6", label: "Core domains" },
  ];
  return (
    <section id="about" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            About
          </p>
          <h2 className="font-display text-4xl md:text-5xl mt-3">A quick intro.</h2>
        </div>
        <div>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80">
            I'm an AI/ML Engineering student with hands-on experience across
            Artificial Intelligence, Machine Learning, Data Analytics, Full-Stack
            Development, Cyber Security, and Generative AI. I love turning messy
            problems into clean, useful interfaces — backed by data and built to scale.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground mt-6">
            Through internships at YouvaIntern (AI), VirtualWorks (Data Analytics),
            and ThiraneX (Cyber Security), I've worked end-to-end — from analytical
            problem solving in Python and SQL, to building user-centric products with
            React, Next.js, and Firebase.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-border/60">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl md:text-5xl">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
