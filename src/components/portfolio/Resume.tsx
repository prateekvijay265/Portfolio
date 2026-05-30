import { Download, Briefcase, GraduationCap, Award } from "lucide-react";

const experience = [
  {
    role: "Artificial Intelligence Trainee",
    company: "YuvaIntern",
    desc: "Working on AI projects, machine learning workflows, and structured evaluations using modern AI technologies.",
  },
  {
    role: "Data Analytics Intern",
    company: "VirtualWorks by Emogi",
    desc: "Building analytical solutions, handling data, ensuring quality, and extracting actionable insights.",
  },
  {
    role: "Cyber Security Intern",
    company: "ThiraneX",
    desc: "Project-based cybersecurity training with mentorship and hands-on security implementation practices.",
  },
];

const education = [
  {
    degree: "B.Tech, Computer Science & Engineering (AI/ML)",
    school: "IEC College of Engineering and Technology (AKTU)",
    period: "Expected January 2028",
    note: "Relevant coursework: DSA, OOP, DBMS, Machine Learning Foundations.",
  },
];

const certifications = [
  "Google Cloud — Gen AI Agents: Transform Your Organization",
  "Google Cloud — Gen AI Apps: Transform Your Work",
  "Google Cloud — Gen AI: Navigate the Landscape",
  "Google Cloud — Gen AI: Unlock Foundational Concepts",
  "Google Cloud — Gen AI: Beyond the Chatbot",
];

export function Resume() {
  return (
    <section id="resume" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Resume
            </p>
            <h2 className="font-display text-4xl md:text-5xl mt-3">
              Experience &amp; education.
            </h2>
          </div>
          <a
            href="/prateek-vijay-resume.png"
            download
            className="inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity self-start"
          >
            <Download className="w-4 h-4" />
            Download resume
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-4 h-4 text-accent" />
              <h3 className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                Work history
              </h3>
            </div>
            <ol className="relative border-l border-border/70 space-y-8 pl-6">
              {experience.map((e) => (
                <li key={e.role}>
                  <span className="absolute -left-[5px] mt-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
                  <h4 className="font-display text-xl">{e.role}</h4>
                  <p className="text-sm text-muted-foreground">{e.company}</p>
                  <p className="mt-2 text-foreground/80 leading-relaxed">{e.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-4 h-4 text-accent" />
                <h3 className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                  Education
                </h3>
              </div>
              {education.map((ed) => (
                <div key={ed.degree} className="rounded-2xl border border-border/70 p-6 bg-card/40">
                  <h4 className="font-display text-xl">{ed.degree}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{ed.school}</p>
                  <p className="text-sm text-muted-foreground">{ed.period}</p>
                  <p className="mt-3 text-foreground/80 leading-relaxed">{ed.note}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-4 h-4 text-accent" />
                <h3 className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                  Certifications
                </h3>
              </div>
              <ul className="space-y-2.5">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="text-foreground/85 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
