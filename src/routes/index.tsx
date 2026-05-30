import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Resume } from "@/components/portfolio/Resume";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prateek Vijay — AI/ML Engineer & Developer" },
      {
        name: "description",
        content:
          "Portfolio of Prateek Vijay — AI/ML Engineering student building across AI, Data Analytics, Full-Stack, and Cyber Security.",
      },
      { property: "og:title", content: "Prateek Vijay — AI/ML Engineer & Developer" },
      {
        property: "og:description",
        content:
          "Selected projects across AI, data analytics, and product engineering.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </main>
  );
}
