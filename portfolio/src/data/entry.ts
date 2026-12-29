// src/data/entry.ts
export type Pillar = "projects" | "homelab" | "music";

export interface PortfolioEntry {
  slug?: string;
  pillar: Pillar;
  title: string;
  summary: string;
  imageKey?: string; // Maps to a static import in src/assets
  youtubeId?: string;
  audioSrc?: string;
  links: { label: string; href: string }[];
}