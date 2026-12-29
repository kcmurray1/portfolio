import type { ImageMetadata } from "astro";

// src/data/entry.ts
export type Pillar = "projects" | "homelab" | "music";

export interface PortfolioEntry {
  slug?: string;
  pillar: Pillar;
  title: string;
  summary: string;
  image?: ImageMetadata;
  imageAlt?: string;
  youtubeId?: string;
  audioSrc?: string;
  links: { label: string; href: string }[];
}