---
title: "Project Planner"
pillar: "projects"
summary: "Asynchronous full-stack planning workspace built with React, TypeScript, MobX, FastAPI, and PostgreSQL."
date: "2026-12"
---

## Overview & Motivation
As the scope of my Overwatch project grew, I needed a dedicated way to organize tasks, track architecture ideas, and keep development moving. Rather than relying on a generic tool, I built **Project Planner**—an asynchronous full-stack application tailored to my own workflow.
![Project Planner canvas with connected task and note nodes](../../assets/projects/project-planner-architecture-v1.png)
## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, MobX
- **Backend:** FastAPI, PostgreSQL
- **Infrastructure:** Docker

## How It Works

### Asynchronous REST API
The backend is built with **FastAPI** and **PostgreSQL**, using asynchronous queries and structured data models to handle concurrent reads and writes cleanly without blocking.

### Canvas, Nodes & Connections
The **React + TypeScript** frontend connects to the REST API for asynchronous updates and uses **MobX** for reactive state management. On the canvas, I can create task nodes and note nodes, group them, and connect them with anchors to draw explicit lines between related ideas.
![Project Planner node dragging and connections](/projects/project-planner-subgraph-demo.gif)
![Project Planner canvas with connected task and note nodes](../../assets/projects/project-planner-task.png)

## Key Challenges & Tradeoffs
- **State syncing & optimistic updates:** Learning global state management with MobX made keeping the canvas and backend in sync one of the trickiest parts. I leaned toward optimistic updates—applying edits locally before the API call finishes—and relied on continuous backend polling as an implicit rollback mechanism: if a request fails, the next sync naturally reverts the canvas to the last confirmed server state.
- **Tooling friction vs. a plain text file:** I currently self-host it for my own planning, though a simple Windows Notepad file still wins on zero-friction capture for quick thoughts.

## What's Next / Lessons Learned
- **Markdown & keyboard ergonomics:** Upgrade Note nodes to render Markdown and change newline handling so plain `Enter` inserts a line break instead of requiring `Shift + Enter`.
- **Faster mobile capture:** Make the layout mobile-friendly and streamline quick-entry workflows so using it feels lighter than opening a scratchpad.

## Links
- [Source Code](https://github.com/kcmurray1/projectplanner1)