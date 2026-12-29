---
title: "Multi-GPU AI Workstation"
pillar: "homelab"
summary: "Dual-boot Ubuntu/Windows node running containerized Basalt inference, custom coding agents, and local diffusion experiments."
date: "2026-12"
---

## Overview & Hardware
This is my primary compute node for local AI—built to run heavy multi-GPU inference, experiment with generative models, and host my custom agent workflows.

- **CPU / RAM:** Intel Core Ultra 7 265K, 128GB DDR5
- **GPUs:** NVIDIA RTX 5070 Ti + RTX PRO 4500 Blackwell
- **Storage:** 1TB M.2 NVMe + 4TB NVMe
- **OS:** Windows 11 Home + Ubuntu Server 22.04 (Dual Boot)

## Evolution of Workloads

### Generative Media (ComfyUI)
I originally built this machine to learn how diffusion models work hands-on through **ComfyUI**. I built workflows for text-to-image, text-to-video, and image-to-video using LoRAs across models like **SDXL**, **Flux**, and **MiniMax 2**. Most of these were curiosity-driven experiments to understand the mechanics of local generation.

### Direct Audio ML (Speaker Diarization)
As a smaller experiment, I tested speaker diarization pipelines on episodes of a show to see what it actually takes to separate individual voices and extract accurate timestamps—more of a learning exercise than a full-fledged project.

### Custom Agents & Inference Engines (Basalt vs. Ollama)
Eventually, I shifted focus to agent harnesses—starting with **Hermes**. Reading about specialized, short-lived single-session agents (like Stripe's Minions) inspired me to build my own custom agent harness.

As I dug deeper into inference engines, I moved off **Ollama** in favor of **Basalt** to take advantage of my Blackwell GPUs. That taught me the real tradeoff between the two:
- **Ollama** is a great generalist—it handles downloading models and sensible defaults automatically.
- **Basalt** requires more hands-on setup (pulling models from Hugging Face manually and configuring the C++ server), but gives me tighter control and better utilization of the Blackwell hardware.

## Current Setup & Isolation
Right now, this node primarily serves **Qwen 3.8 27B (Q4)** via **Basalt** with a **130k context window** to power my custom Helper agents.

I run both the **inference engine** and the **agent harness** inside separate **Docker containers**:
- **Blast-radius containment:** Sandboxing agents keeps the host OS clean and isolates experimental runs.
- **Hot-swappable backends:** I can spin up or switch between an Ollama server and a Basalt server without restarting the agent container itself.