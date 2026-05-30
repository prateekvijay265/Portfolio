import ecotrack from "@/assets/projects/ecotrack.png";
import churniq from "@/assets/projects/churniq.png";
import dataforge from "@/assets/projects/dataforge.png";
import geoinsight from "@/assets/projects/geoinsight.png";
import trafficiq from "@/assets/projects/trafficiq.png";
import localoom from "@/assets/projects/localoom.png";
import coinflow from "@/assets/projects/coinflow.png";
import civicportal from "@/assets/projects/civicportal.png";

export type Project = {
  title: string;
  tag: string;
  description: string;
  image?: string;
  repo?: string;
  stack: string[];
};

export const featuredProjects: Project[] = [
  {
    title: "CivicPortal — Digital Jharkhand",
    tag: "Smart India Hackathon",
    description:
      "Citizen-first civic issue reporting platform. Report, track, and resolve community problems with anonymous filings, officer dashboards, and live status tracking.",
    image: civicportal,
    repo: "https://github.com/prateekvijay265/SMART-INDIA-HACKATHON-PROTOTYPE",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "EcoTrack Community",
    tag: "Sustainability",
    description:
      "Environmental impact tracking platform for communities. Manage profiles, log data inputs, surface AI insights, and visualize a roadmap toward greener outcomes.",
    image: ecotrack,
    stack: ["React", "TypeScript", "AI"],
  },
  {
    title: "ChurnIQ — Customer Churn Analysis",
    tag: "VirtualWorks · Data Analytics",
    description:
      "Subscription analytics dashboard tracking 12K+ subscribers. Detects churn spikes, segments at-risk users, surfaces cancellation reasons, and predicts retention.",
    image: churniq,
    repo: "https://github.com/prateekvijay265/VirtualWorks",
    stack: ["Data Viz", "Analytics", "Charts"],
  },
  {
    title: "GeoInsight Pro",
    tag: "VirtualWorks · Geospatial",
    description:
      "India & global market expansion intelligence. Interactive demand heat maps, opportunity scoring across 26 markets, and live revenue breakdowns by region.",
    image: geoinsight,
    repo: "https://github.com/prateekvijay265/VirtualWorks",
    stack: ["Leaflet", "GeoData", "Dashboards"],
  },
  {
    title: "DataForge — Data Cleaning",
    tag: "VirtualWorks · Tooling",
    description:
      "Self-serve data import + structural validation tool. Paste CSV/JSON, auto-detect issues, clean inconsistencies, and export pipeline-ready datasets.",
    image: dataforge,
    repo: "https://github.com/prateekvijay265/VirtualWorks",
    stack: ["JavaScript", "Validation", "ETL"],
  },
  {
    title: "TrafficIQ — Web Analytics",
    tag: "VirtualWorks · Analytics",
    description:
      "Website intelligence dashboard surfacing page views, sessions, bounce rate, and user journeys. Built for fast at-a-glance reporting.",
    image: trafficiq,
    repo: "https://github.com/prateekvijay265/VirtualWorks",
    stack: ["Charts", "UX", "Reporting"],
  },
  {
    title: "LocaLoom — Neighbourhood Events",
    tag: "Community App",
    description:
      "Discover and host hyper-local events in your neighbourhood. Live map of event locations, RSVP tracking, and category-based discovery for Delhi communities.",
    image: localoom,
    repo: "https://github.com/prateekvijay265/LocaLoom",
    stack: ["Frontend", "Leaflet", "UI/UX"],
  },
  {
    title: "CoinFlow",
    tag: "Personal Finance",
    description:
      "Beautifully designed personal finance tracker with authentication and a clean transaction-first UI for monitoring spending and balances.",
    image: coinflow,
    repo: "https://github.com/prateekvijay265/CoinFlow",
    stack: ["TypeScript", "Auth", "Finance"],
  },
];

export const otherRepos: Project[] = [
  {
    title: "She Can Foundation Website",
    tag: "Earthy minimalism · Vanilla JS",
    description:
      "Fully custom front-end built with vanilla HTML, CSS, and JS — modern earthy aesthetic, dynamic animations, responsive layouts.",
    repo: "https://github.com/prateekvijay265/She-Can-Foundation-Website",
    stack: ["HTML", "CSS", "JS"],
  },
  {
    title: "Cyber Security Internship — ThiraneX",
    tag: "Internship",
    description:
      "All projects completed under the ThiraneX cyber security internship program. Hands-on security tooling and analysis.",
    repo: "https://github.com/prateekvijay265/Cyber-Security-Internship-ThiraneX-",
    stack: ["Python", "Security"],
  },
  {
    title: "YouvaIntern — AI Trainee",
    tag: "Internship",
    description:
      "Projects undertaken during the Youva AI trainee internship — notebooks covering ML workflows and applied AI experiments.",
    repo: "https://github.com/prateekvijay265/YouvaIntern",
    stack: ["Jupyter", "Python", "ML"],
  },
  {
    title: "Python Assignments",
    tag: "Coursework",
    description:
      "Solutions to all questions from the Python code lab — fundamentals through to data structures.",
    repo: "https://github.com/prateekvijay265/PYTHON-ASSIGNMENT",
    stack: ["Python", "DSA"],
  },
];

export const skillGroups = [
  {
    label: "Programming",
    items: [
      { name: "Python", slug: "python" },
      { name: "JavaScript", slug: "javascript" },
      { name: "TypeScript", slug: "typescript" },
      { name: "SQL", slug: "mysql" },
      { name: "C", slug: "c" },
      { name: "HTML", slug: "html5" },
      { name: "CSS", slug: "css3" },
    ],
  },
  {
    label: "Libraries & Frameworks",
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "React", slug: "react" },
      { name: "Three.js", slug: "threedotjs" },
      { name: "Pandas", slug: "pandas" },
      { name: "NumPy", slug: "numpy" },
    ],
  },
  {
    label: "Tools & Cloud",
    items: [
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "Firebase", slug: "firebase" },
      { name: "Google Cloud", slug: "googlecloud" },
      { name: "Generative AI", slug: "googlegemini" },
    ],
  },
  {
    label: "Domains",
    items: [
      { name: "Machine Learning", slug: "tensorflow" },
      { name: "Data Analytics", slug: "googleanalytics" },
      { name: "Cyber Security", slug: "hackthebox" },
      { name: "Full-Stack Dev", slug: "vercel" },
    ],
  },
];
