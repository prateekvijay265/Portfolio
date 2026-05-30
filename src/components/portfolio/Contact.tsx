export function Contact() {
  const links = [
    { label: "Email", value: "prateekvijay265@gmail.com", href: "mailto:prateekvijay265@gmail.com" },
    { label: "Phone", value: "+91 70422 53519", href: "tel:+917042253519" },
    { label: "GitHub", value: "github.com/prateekvijay265", href: "https://github.com/prateekvijay265" },
    { label: "LinkedIn", value: "linkedin.com/in/prateekvijay27/", href: "https://www.linkedin.com/in/prateekvijay27/" },
  ];
  return (
    <section id="contact" className="py-32 px-6 border-t border-border/60 bg-muted/40">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Contact
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-4 leading-[0.95]">
          Let's build something <span className="italic text-accent">together</span>.
        </h2>
        <p className="text-lg text-muted-foreground mt-6 max-w-xl mx-auto">
          Open to internships, freelance, and collaborations in AI, data, and product
          engineering.
        </p>
        <a
          href="mailto:prateekvijay265@gmail.com"
          className="inline-block mt-10 px-8 py-4 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          prateekvijay265@gmail.com
        </a>
        <div className="grid sm:grid-cols-2 gap-3 mt-16 text-left">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center justify-between p-5 rounded-2xl bg-card border border-border/60 hover:border-accent/40 transition"
            >
              <span className="text-sm uppercase tracking-[0.15em] text-muted-foreground">
                {l.label}
              </span>
              <span className="text-sm font-medium">{l.value} →</span>
            </a>
          ))}
        </div>
        <footer className="mt-20 pt-8 border-t border-border/60 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Prateek Vijay · Designed & built with care.
        </footer>
      </div>
    </section>
  );
}
