import type { PortfolioEntry } from "./entry";

export const homelab: PortfolioEntry[] = [
  {
    slug: "overview",
    pillar: "homelab",
    title: "Homelab Topology & Control Plane",
    summary: "Five-node bare-metal setup linked over Tailscale with a local Docker registry and Overwatch.",
    links: [{ label: "Read write-up", href: "/homelab/overview" }],
  },
  {
    slug: "zfs",
    pillar: "homelab",
    title: "ZFS Storage & Media Server",
    summary: "Rosewill 4U build with 4×12TB dual-mirror ZFS, network shares, backups, and light GPU tasks.",
    links: [{ label: "Read write-up", href: "/homelab/zfs" }],
  },
  {
    slug: "local-ai",
    pillar: "homelab",
    title: "Multi-GPU AI Workstation",
    summary: "Dual-boot Ubuntu/Windows node running ComfyUI, PyTorch, and multi-GPU inference.",
    links: [{ label: "Read write-up", href: "/homelab/local-ai" }],
  },
  {
    slug: "compute-nodes",
    pillar: "homelab",
    title: "SFF Compute, Grids & Game Servers",
    summary: "Repurposing OptiPlex and Precision nodes for Selenium workers, databases, and game hosting.",
    links: [{ label: "Read write-up", href: "/homelab/compute-nodes" }],
  },
];