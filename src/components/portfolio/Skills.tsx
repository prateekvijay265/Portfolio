import { skillGroups } from "./data";

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-muted/40 border-y border-border/60">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Skills
            </p>
            <h2 className="font-display text-4xl md:text-5xl mt-3">
              Tools of the trade.
            </h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="bg-card rounded-3xl p-8 border border-border/60"
            >
              <h3 className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-6">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-background border border-border/60 hover:border-accent/40 hover:-translate-y-0.5 transition"
                  >
                    <img
                      src={`https://cdn.simpleicons.org/${item.slug}`}
                      alt=""
                      className="w-4 h-4"
                      loading="lazy"
                    />
                    <span className="text-sm">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 text-sm text-muted-foreground">
          Also fluent in: Data Structures · DBMS · OOP · Matplotlib
        </div>
      </div>
    </section>
  );
}
