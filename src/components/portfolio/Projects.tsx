import { featuredProjects, otherRepos } from "./data";

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Selected work
            </p>
            <h2 className="font-display text-4xl md:text-5xl mt-3">Projects.</h2>
          </div>
          <a
            href="https://github.com/prateekvijay265"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline text-sm text-muted-foreground hover:text-foreground"
          >
            All repos on GitHub →
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((p) => (
            <article
              key={p.title}
              className="group bg-card rounded-3xl border border-border/60 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              {p.image && (
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-7">
                <p className="text-xs uppercase tracking-[0.15em] text-accent mb-2">
                  {p.tag}
                </p>
                <h3 className="font-display text-2xl mb-3">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="flex items-center justify-between mt-6 pt-5 border-t border-border/60">
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm hover:text-accent transition-colors whitespace-nowrap"
                    >
                      Repo →
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="font-display text-2xl mt-20 mb-6">More on GitHub</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherRepos.map((p) => (
            <a
              key={p.title}
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="block bg-card rounded-2xl p-6 border border-border/60 hover:border-accent/40 hover:-translate-y-0.5 transition"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-accent mb-2">
                {p.tag}
              </p>
              <h4 className="font-medium mb-2">{p.title}</h4>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {p.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
