import type { PortfolioEntry } from "./entry";

export const homelab: PortfolioEntry[] = [
  {
    pillar: "homelab",
    title: "Homelab Cluster & NAS",
    summary: "Multi-node setup over Tailscale with ZFS storage, Docker, and custom dashboards.",
    links: [{ label: "Overview", href: "https://github.com/kcmurray1" }],
  },
  {
    slug: "zfs",
    pillar: "homelab",
    title: "ZFS Stuff",
    summary: "Multi-node setup over Tailscale with ZFS storage, Docker, and custom dashboards.",
    links: [{ label: "Overview", href: "/homelab/zfs" }],

  },
];