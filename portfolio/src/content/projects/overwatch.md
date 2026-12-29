---
title: "Overwatch"
pillar: "projects"
summary: "Control plane to manage local homelab"
date: "2026-12"
---

## Overview & Motivation
Before fully diving into homelabs, I was interested in distributed computing to speed up web scraping. Running the same code across multiple machines, assigning work, and managing Docker containers quickly became a headache when doing everything manually over SSH. Building a centralized tool became even more useful once I added a local Docker registry to distribute images.

## Tech Stack
- **Backend:** FastAPI, SQLite, Docker SDK
- **Frontend:** React, TypeScript, Tailwind CSS, MobX
- **Infrastructure / Tooling:** Docker, Bash, Tailscale

## How It Works

### Manage machines
Machines added to Overwatch follow an automated onboarding process that registers them to the tailnet and installs a local reporting daemon. Tailscale serves as the default network layer for deployed Docker containers and uses homelab-specific ACL tags so machines can push and pull from the local Docker registry.

### Manage docker containers
Overwatch lets me configure and deploy containers across multiple registered machines using an editable form with a UI/JSON toggle backed by pre-defined "recipes." This cuts down the setup effort for spinning up workloads like a Selenium Grid across 3–4 nodes. Additionally, the locally installed `overwatch.service` uses an event-driven hook so containers started directly from a machine's SSH terminal still sync back to the dashboard.

### Dynamic IPs
My machines can sit powered off for days, causing local DHCP to reassign addresses. Instead of plugging in a display just to check an IP, I built a small scanner that matches the user and SSH auth against addresses with the 4th octet ranging from 1–254.

## Key Challenges & Tradeoffs
- **Automating local Docker registry access:** Docker requires HTTPS for registries unless you configure `insecure-registries` on every client. I initially tried sidecaring the registry with Cloudflare, but realized that still meant exposing a private service to the internet—even behind email, IP, or geolocation rules. To shrink the attack surface, I moved the workflow onto Tailscale, auto-generating enrollment tokens with specific ACL tags so machines can access the registry strictly over the private tailnet.
- **Function over form:** I skipped fancy telemetry graphs and focused strictly on what I needed to operate the lab: online/offline status and basic CPU, memory, and storage usage.
- **Building from scratch:** Instead of using a shortcut like Portainer or Proxmox, I built my own Docker container manager specifically because I enjoy understanding how the control plane works under the hood.

## What's Next / Lessons Learned
- **Custom container recipes:** Moving beyond pre-built recipes to support custom configurations saved directly to the local SQLite database.
- **UI & browser polish:** Making the dashboard mobile-friendly and fixing copy/paste bugs that popped up on Chrome.
- **Architecture first:** If I started over, I'd diagram the entire networking and control-plane flow upfront.
- **Reserve Cloudflare for public intent:** I learned to keep Cloudflare for services that genuinely need HTTPS and are intentionally exposed, rather than private internal infrastructure.
- **Favor the daemon model:** Running a lightweight reporting daemon on each node that connects back to the dashboard is much cleaner and more maintainable than having the dashboard SSH/SFTP into every machine to run commands.

## Links
- [Source Code](https://github.com/kcmurray1/Overwatch)