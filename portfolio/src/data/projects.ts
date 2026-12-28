import type { PortfolioEntry } from "./entry";
// Later, import screenshots like:
// import previewImg from "../assets/projects/my-app.png";

export const projects: PortfolioEntry[] = [
  {
    pillar: "projects",
    title: "Sample App",
    summary: "Short description of what it does and the stack you used.",
    // image: previewImg,
    // youtubeId: "VIDEO_ID",
    links: [{ label: "GitHub", href: "https://github.com/kcmurray1" }],
  },
];