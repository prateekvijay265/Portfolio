import profile from "@/assets/profile.jpeg";

export function Hero() {
  return (
    <section id="top" className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
        <div className="animate-fade-up">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Noida, India · Available for opportunities
          </p>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-8">
            Hi, I'm Prateek <span className="italic text-accent">Vijay</span>.
            <br />
            I build with <span className="italic">AI</span>, data, and code.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            AI/ML Engineering student crafting work across Artificial Intelligence,
            Data Analytics, Full-Stack Development, Cyber Security, and Generative AI —
            with a focus on scalable, user-centric solutions.
          </p>
          <div className="flex flex-wrap gap-3 mt-10">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              View Projects
            </a>
            <a
              href="https://github.com/prateekvijay265"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-border hover:bg-muted transition"
            >
              GitHub →
            </a>
          </div>
        </div>
        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-transparent rounded-[2rem] blur-2xl" />
          <img
            src={profile}
            alt="Prateek Vijay"
            className="relative w-64 md:w-80 aspect-[3/4] object-cover rounded-[2rem] shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
