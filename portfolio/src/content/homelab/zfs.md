---
title: "ZFS Storage & Media Server"
pillar: "homelab"
summary: "Rosewill 4U build with 4×12TB dual-mirror ZFS, NFS/Samba shares, AI datasets, and light Blackwell inference."
date: "2026-12"
---

## Overview & Hardware
This node serves as the central storage backbone for the homelab—handling redundant bulk storage, dataset hosting, and lightweight local AI services in a 4U rackmount chassis.

- **Chassis:** Rosewill RSV-R4500U
- **CPU / RAM:** Intel Core Ultra 7 270K Plus, 64GB DDR5
- **GPU:** NVIDIA RTX 5060 Ti 16GB
- **Storage:** 256GB M.2 SSD (OS) + 4×12TB HDDs in a ZFS dual-mirror pool (~48TB raw / ~24TB usable)
- **OS:** Ubuntu Server 24.04 LTS

## Why ZFS on Ubuntu Server
Instead of dedicating the machine strictly to a storage appliance OS, I chose **ZFS directly on Ubuntu Server 24.04 LTS**. That gives me ZFS redundancy and snapshotting while keeping a full, familiar Linux host capable of running Docker services, custom agents, and GPU workloads alongside the pool.

## Storage & Workflows
- **NFS & Samba Shares:** Mounted directly by my main AI workstation so ComfyUI can write generated images and videos straight to the ZFS pool without filling up local NVMe drives.
- **AI & Media Datasets:** Acts as the long-term home for bulk data used in future experiments—including custom model training sets and video libraries processed with speaker diarization pipelines.
- **Helper Infrastructure:** Because it's the primary storage node, it also hosts the file server and container manager for my custom Helper agent workflow.

## Light AI Workloads
The **RTX 5060 Ti (16GB)** lets this box pull double duty without touching the main workstation:
- Running **Ollama** for smaller, always-available local models.
- Experimenting with **Basalt** to take advantage of the Blackwell architecture.