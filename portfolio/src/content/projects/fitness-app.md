---
title: "Fitness Timer App"
pillar: "projects"
summary: "Flutter/Dart workout timer with nested intervals, dynamic sets, and persistent CRUD templates."
date: "2026-12"
---

## Overview & Motivation
A mobile workout timer built in Flutter and Dart to handle real-time countdowns, dynamic sets, and nested intervals without losing session state. The goal was to keep active training controls responsive while giving templates enough structure to survive app restarts and OS lifecycle interruptions.

## Tech Stack
- **Framework / Language:** Flutter, Dart
- **Architecture:** State management for real-time timers, persistent local storage (CRUD templates)
- **Quality / Verification:** Functional and boundary-condition testing across background and lifecycle states

## How It Works

### Nested Intervals & Dynamic Sets
Structured workouts around composable timer hierarchies—supporting real-time countdowns, dynamic set counts, and nested intervals rather than a single flat clock.

### Persistent Template CRUD
Backed custom timer templates with local persistence so users can create, read, update, and delete routines and retain state across sessions.

### Granular Time Controls
Focused the UI around quick, low-friction time adjustments so mid-workout edits don't derail pacing.

## Key Challenges & Tradeoffs
- **Lifecycle & background stability:** Timer apps break fast when the OS suspends background work or rotates/rebuilds screens. Tested boundary conditions around screen lifecycle events and background execution to keep countdowns predictable.
- **State complexity vs. ergonomics:** Balancing nested interval/set state management against a clean mobile UI kept template editing structured without turning active timers into a form.

## What's Next / Lessons Learned
- **Test edge cases early:** Treating backgrounding, zero/boundary durations, and resume transitions as core requirements—not post-launch patches—saves the most debugging time in mobile apps.
- **Clearer state boundaries:** Separating template definitions from active execution state makes both CRUD persistence and live countdowns easier to reason about.

## Links
- [Source Code](https://github.com/kcmurray1/fitness_app)