---
title: "Homelab Topology & Control Plane"
pillar: "homelab"
summary: "Five-node bare-metal setup linked over Tailscale with a local Docker registry and Overwatch."
date: "2026-12"
---

## Overview
Instead of renting everything in the cloud, I run a five-node homelab tailored to three things: local AI experimentation, durable storage, and repeatable distributed jobs (like Selenium workers and game servers).

## Node Roles
- **Master / Control Plane (OptiPlex 7060 Micro):** Hosts the local Docker registry, central Selenium Hub, and APIs for my control plane.
- **AI Workstation (Custom Dual-Boot):** Handles heavy PyTorch, ComfyUI, and multi-GPU workloads across RTX 5070 Ti and RTX PRO 4500 Blackwell.
- **Storage & Media (Rosewill RSV-R4500U 4U):** 4×12TB dual-mirror ZFS pool (~24TB usable) for backups, shares, and lighter RTX 5060 Ti AI tasks.
- **Workers & Game Hosts (Precision 3431 & 3430 SFF):** Offload MySQL, Selenium Grid workers, and headless Minecraft/Palworld instances.

## Networking & Operations
- **Overlay & Registry:** Tailscale ties nodes together with tag-based access to the local registry so deployments don't depend on router port-forwarding.
- **Resilience:** Nodes power cycle and change DHCP leases—automation and SSH discovery matter more than static assumptions.

## Tradeoffs & Lessons Learned
- **Heterogeneous hardware is realistic, not neat:** Mixing DDR4/DDR5, SFF boxes, and rackmount gear forces clean containerization over snowflake configs.
- **Power & acoustics are first-class constraints:** Noise and idle draw dictate what stays on 24/7 vs. spun up on demand.