---
title: "Project Planner"
pillar: "projects"
summary: "Asynchronous full-stack planning workspace built with React, TypeScript, MobX, FastAPI, and PostgreSQL."
date: "2026-12"
---

## Overview & Motivation
As the scope of my Overwatch project grew, I needed a dedicated way to organize tasks, track architecture ideas, and keep development moving. Rather than relying on a generic tool, I built **Project Planner**—an asynchronous full-stack application tailored to my own workflow.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, MobX
- **Backend:** FastAPI, PostgreSQL
- **Infrastructure:** Docker

## How It Works

### Asynchronous REST API
The backend is built with **FastAPI** and **PostgreSQL**, using asynchronous queries and structured data models to handle concurrent reads and writes cleanly without blocking.

### Reactive Frontend State
The **React + TypeScript** frontend connects to the REST API for asynchronous updates and uses **MobX** for state management, keeping interactions responsive as plans and views update.

## Screenshots
Once you drop your screenshots into `src/assets/` (for example `src/assets/project-planner-main.png`), you can reference them directly in the Markdown or pass `image` to the card on your homepage.

## Key Challenges & Tradeoffs
- **Placeholder — Challenge 1:** Anything tricky that came up with async SQL/FastAPI queries, MobX state syncing, or Dockerizing Postgres.
- **Scope decision:** What you intentionally left out to keep the tool focused on your own workflow.

## What's Next / Lessons Learned
- A couple of bullets on features you'd like to add or what you'd do differently next time.

## Links
- [Source Code](https://github.com/kcmurray1/projectplanner1)