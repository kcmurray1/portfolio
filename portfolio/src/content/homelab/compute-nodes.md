---
title: "SFF Compute Nodes & Game Servers"
pillar: "homelab"
summary: "Repurposed Dell Precision 3431 and 3430 SFF boxes handling Selenium Grid workers, game servers, and app databases."
date: "2026-12"
---

## Overview & Hardware
These two small-form-factor (SFF) machines serve as dedicated, low-footprint compute nodes—taking on bursty or always-on jobs that don't need a GPU or heavy storage.

### Dell Precision 3431 SFF
- **CPU / RAM:** Intel Core i5-9500, 32GB DDR4
- **Storage:** 256GB NVMe + 4TB 2.5" SSD
- **OS:** Ubuntu Server 22.04

### Dell Precision 3430 SFF
- **CPU / RAM:** Intel Core i7-8700, 48GB DDR4
- **Storage:** 512GB NVMe + 2TB 2.5" SSD
- **OS:** Ubuntu Server 24.04

## Primary Workloads

### Distributed Compute (Selenium Grid)
When running larger scraping or automation jobs, both nodes spin up as worker nodes in my Selenium Grid—offloading browser instances from my main workstation and scaling horizontally across machines without manual SSH setup.

### Game Server Hosting (CubeCoders AMP)
Outside of compute workloads, these boxes double as dedicated multiplayer game hosts using **AMP by CubeCoders** to manage instances cleanly, including **Minecraft** and **Palworld** servers for playing with friends.

### Databases & Open-Ended Compute
Having spare CPU cores, plenty of DDR4 RAM, and fast local SSDs ready on the network makes these nodes easy to repurpose whenever a side project needs extra infrastructure—for example, spinning up a **MySQL** or **PostgreSQL** server for a web app I'm building. I prefer hosting databases here rather than on the ZFS server, since the ZFS pool is geared toward larger datasets and longer-term, read-heavy storage rather than frequent database writes.