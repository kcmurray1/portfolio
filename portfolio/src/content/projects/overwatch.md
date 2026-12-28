---
title: "Overwatch"
pillar: "projects"
summary: "Control plane to manage local homelab"
date: "2026-12"
---

## Overview & Motivation
Before understanding homelabs, I was interested in distributed computing to speed up webscraping. However, it became a headache trying to run the same code across different machines, assigning work, and managing docker containers without having to SSH into each machine. A solution also became relevant when I wanted to have a local docker registry to assist in this.

## Tech Stack
- **Backend:** FastAPI, Sqlite
- **Frontend:** React Typescript, Tailwind CSS
- **Infrastructure / Tooling:** Docker, bash, Tailscale

## How It Works

### Manage machines
Machines added to Overwatch follow an automated onboarding process to install and register to the tailnet and install a reporting daemon. Tailscale is used as the default host for deployed Docker containers and has homelab specific tags to allow machines push/pull to my local docker registry. 

### Manage docker containers
Overwatch allows me to rapidly configure and deploy containers to multiple registered machines. This reduces the setup effort for running a selenium grid across 3-4 machines. Additionally, the locally installed overwatch.service uses an event driven hook to allow me to create and run containers directly on the machine's SSH terminal and syncing to the Overwatch dashboard.

### Dynamic IPs
My machines may be powered off for days, causing my local DHCP to reassign local addresses. Instead of physically connecting a display to my machine, I made a small scanner that matches the user + SSH auth against an address with 4th octet ranging from 1-254.

## Key Challenges & Tradeoffs
- **Challenge 1:** What went wrong or got tricky, and how you fixed it.
- **Scope decision:** Anything you intentionally cut or deferred to ship an MVP.

## What's Next / Lessons Learned
A couple of bullet points on what you'd improve or do differently next time.

## Links
- [Source Code](https://github.com/kcmurray1/Overwatch)