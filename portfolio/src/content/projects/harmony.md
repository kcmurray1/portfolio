---
title: "Harmony"
pillar: "projects"
summary: "Web dashboard and custom agent harness for running short-lived, Docker-isolated planning and coding sessions on scoped Git branches."
date: "2026-12"
---

## Overview & Motivation
After experimenting with **Hermes** and running agents through Discord, I found the workflow great—until I tried writing skills just to route updates to the right project channel. Around the same time, learning about **Stripe's Minions** pushed me toward short-lived, single-task sessions designed to one-shot scoped coding work rather than long, wandering chats.

Originally, I built **Harmony** to replace the Discord bottleneck and continue using Hermes. Creating the custom plugin for Harmony let me dig into Hermes a bit more and made me realize making a my own harness would be more fun, leaving to the creation of Helpers. **Helpers** run on a custom Python harness giving me complete control over tool usage, context management, and logging.


## Tech Stack
- **Backend:** Python, FastAPI, SQLite / SQLAlchemy, Pydantic, Docker SDK
- **Frontend:** React, TypeScript, Tailwind CSS
- **Infrastructure / Tooling:** Docker, Git, WebSockets, Custom Agent Harness

## How It Works
Harmony separates planning from execution using two specialized Helpers, each running inside a short-lived session:

1. **Planner Helper:** Turns rough ideas into structured, actionable specs. Its system prompt directs it to produce a high-level `PLAN.md`, a `BACKLOG.md` index tracking features and bugs by unique ID, and individual `FEAT-<task_id>.md` or `BUG-<task_id>.md` task files.
2. **Lightweight Spec Delivery:** A FastAPI service exposes those markdown files so Coder containers can fetch their exact assignment by task ID on startup.
3. **Coder Helper:** Runs in its own ephemeral Docker container, clones the target repository, checks out a new task branch from a specified base branch, and implements only the assigned `FEAT-<task_id>` or `BUG-<task_id>`.

![Project Planner canvas with connected task and note nodes](../../assets/projects/overview.svg)

# Helpers
Helpers are the core unit of Harmony: short-lived, single-purpose agents built on a custom Python harness instead of a black-box framework. The intention was to keep every session tightly scoped and transparent—giving me full control over tool execution, context management, and logging—while making it effortless to spin up a fresh container, iterate on one task, and throw it away when done.

Splitting **Planner** and **Coder** helpers keeps the blast radius small. The Planner stays lightweight and connects straight to Harmony to turn ideas into structured specs (`PLAN.md`, `BACKLOG.md`, `FEAT-<id>.md`), while the Coder uses its own Git branch, pulling only the spec it needs and opening a PR with a summary on teardown. If a run drifts off course, I can kill it and restart without untangling a massive diff.

### Where I want this to lead
Long term, I want Helpers to evolve into a reliable, mostly automated engineering loop across my homelab—where a **monitor** or review Helper can compare Git diffs directly against the original `FEAT-<id>.md` spec and PR summary to catch drift, while Coder Helpers run automated linting and test suites before pushing. Because the harness is inference-agnostic, I can also experiment with different local models (via Ollama or Basalt) for different roles without rewriting any of the orchestration logic.
![Helper overview](../../assets/projects/helpers.jpg)

## What's next
### Harmony
- Deleting sessions remove containers
- Separate text box colors based on user message or agent response
- Markdown support in text box

### Helpers
- Add linting step in agent loop
- Add standardized test suite to ensure changes keep behavior before making PR
- Create Monitor helper to catch drift between implementation and coding
agents summary. 
- Close the change loop so Monitor helper auto update's project plans


## Links
- [Demo](https://www.youtube.com/watch?v=lzY2Aj3eZ2E)