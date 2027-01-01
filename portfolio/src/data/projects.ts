import type { PortfolioEntry } from "./entry";
// Later, import screenshots like:
// import previewImg from "../assets/projects/my-app.png";
import projectPlannerImg from "../assets/projects/project-planner-task.png";

export const projects: PortfolioEntry[] = [
  {
    slug: "harmony",
    pillar: "projects",
    title: "Harmony",
    youtubeId: "lzY2Aj3eZ2E",
    summary: "Chat platform to manage sessions with my agents called Helpers using a custom harness",
    links: [
      { label: "Overview", href: "/projects/harmony" },
    ],
  },
  {
    pillar: "projects",
    title: "Overwatch",
    summary: "Control plane for homelab to consolidate container management and LAN discovery",
    links: [
      { label: "GitHub", href: "https://github.com/kcmurray1/overwatch" },
      { label: "Overview", href: "/projects/overwatch"}

    ],
  },
  {
    slug: "fitness-app",
    pillar: "projects",
    title: "Fitness Timer App",
    youtubeId: "digZoyn4dw4",
    summary: "Flutter/Dart workout timer with nested intervals, dynamic sets, and persistent CRUD templates.",
    links: [
      { label: "GitHub", href: "https://github.com/kcmurray1/fitness_app" },
      { label: "Overview", href: "/projects/fitness-app" },
    ],
  },
  {
    slug: "project-planner",
    pillar: "projects",
    title: "Project Planner",
    summary: "Asynchronous full-stack planning workspace built with React, TypeScript, MobX, FastAPI, and PostgreSQL.",
    image: projectPlannerImg,
    imageAlt: "Project Planner workspace preview",
    links: [
      { label: "GitHub", href: "https://github.com/kcmurray1/projectplanner1" },
      { label: "Overview", href: "/projects/project-planner" },
      
    ],
  },
];