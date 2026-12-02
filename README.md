# Ordient Agent OS

> **A multi-agent business operating system built for Ordient.**  
> One control plane to explore, understand, and orchestrate every specialist agent across your company.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen)](https://mrchandrayee.github.io/ordient-agent-os/)

---

## Overview

The **Ordient Agent OS** coordinates ~220 specialist AI agents across 18 departments, all connected through Zoho MCP. Each agent has a defined identity, mission, deliverables, tool set, and communication style — inspired by the [agency-agents](https://github.com/msitarzewski/agency-agents) framework. The platform demonstrates how a connected, orchestrated agent network can support every business function from construction site management to data engineering, all visible from a single control plane.

This is not a chatbot with many personalities. It is an engineered business operating system with defined workflows, permissions, agent catalogues, and accountability.

**Live Demo:** [https://mrchandrayee.github.io/ordient-agent-os/](https://mrchandrayee.github.io/ordient-agent-os/)

---

## What's New

**Expanded from the original 13-department, ~130-agent catalogue:**

- **~220 specialist agents** across 18 departments
- **5 new departments** added: Engineering, Product Design, Security, Testing & QA, Data & Analytics
- **Enriched agent profiles** — every agent now carries: specialty, whenToUse, deliverables, tools, and personality
- **Richer Agent Detail panel** — 11 information cards per agent (up from 6), including Specialty, When to Use, Deliverables, Tools & Integrations, and Personality
- **Dynamic metrics** — department count and agent catalogue count update automatically as the data grows
- **Zoho Sign** added to the integration stack alongside CRM, Desk, Books, Inventory, Projects, Analytics, Campaigns, People, WorkDrive, and SalesIQ

---

## Agent Catalogue — 18 Departments

| # | Department | Agents | Colour |
|---|---|---|---|
| — | Orchestrator | 8 | `#d7ff57` |
| 1 | Sales | 16 | `#62d6b0` |
| 2 | Marketing | 16 | `#c49bff` |
| 3 | Quotation | 12 | `#f5c76e` |
| 4 | Design | 12 | `#77baff` |
| 5 | Purchase | 14 | `#f49b7d` |
| 6 | Site | 14 | `#75d5d1` |
| 7 | Quality & Safety | 10 | `#9eafff` |
| 8 | Accounts | 14 | `#f5c76e` |
| 9 | Customer Care | 16 | `#77baff` |
| 10 | HR | 12 | `#c49bff` |
| 11 | Knowledge | 8 | `#75d5d1` |
| 12 | Management | 12 | `#d7ff57` |
| 13 | **Engineering** *(new)* | 14 | `#4ade80` |
| 14 | **Product Design** *(new)* | 12 | `#f472b6` |
| 15 | **Security** *(new)* | 13 | `#fb923c` |
| 16 | **Testing & QA** *(new)* | 12 | `#a78bfa` |
| 17 | **Data & Analytics** *(new)* | 12 | `#38bdf8` |

---

## Enriched Agent Profiles

Each agent in `agentProfiles` now carries five fields drawn from agency-agents knowledge base principles:

| Field | Description |
|---|---|
| `specialty` | The agent's core domain expertise |
| `whenToUse` | The specific trigger or condition that activates this agent |
| `deliverables` | Concrete outputs the agent produces |
| `tools` | Zoho MCP tool access list (CRM, Desk, Books, Inventory, Projects, Analytics, Campaigns, People, WorkDrive, SalesIQ, Sign) |
| `personality` | Communication style and decision-making character |

These fields are displayed in the Agent Detail panel as cards 07–11, alongside the existing 6 cards (Skills, Zoho MCP Tools, Autonomous Actions, Human Gate, Downstream Agents, Safety & Control).

---

## New Departments

### Engineering — `#4ade80`
Frontend Developer · Backend Architect · AI/ML Engineer · DevOps Engineer · Mobile App Builder · Security Engineer · Database Optimizer · API Gateway Engineer · Cloud Infrastructure Lead · Performance Engineer · Integration Architect · Code Reviewer · Technical Debt Analyst · Developer Experience Lead

### Product Design — `#f472b6`
UI Designer · UX Researcher · Brand Guardian · Information Architect · Interaction Designer · Design Systems Lead · Visual Storyteller · Accessibility Designer · Prototype Engineer · User Tester · Motion Designer · Content Designer

### Security — `#fb923c`
Security Architect · AppSec Engineer · Threat Intelligence Analyst · Incident Responder · Compliance Auditor · Penetration Tester · Identity & Access Manager · Cloud Security Engineer · Data Privacy Officer · Vulnerability Scanner · Security Awareness Trainer · Zero Trust Architect · SIEM Analyst

### Testing & QA — `#a78bfa`
QA Lead · Functional Tester · API Tester · Performance Benchmarker · Accessibility Auditor · Security Tester · Regression Analyst · Test Automation Engineer · UAT Coordinator · Load Tester · Bug Triager · Test Data Manager

### Data & Analytics — `#38bdf8`
Data Engineer · Analytics Reporter · RAG Pipeline Engineer · Data Visualization Engineer · BI Dashboard Builder · ETL Pipeline Architect · Real-time Stream Processor · Data Quality Monitor · ML Feature Engineer · Data Governance Lead · Predictive Model Trainer · Insight Narrator

---

## Architecture

The platform models a layered AI company operating system:

1. **Central AI Orchestrator** — Interprets requests, routes tasks, manages approvals, and enforces time limits.
2. **18 specialist departments** — Each has its own agent team, colour-coded workspace, and Zoho tool permissions.
3. **~220 specialist agents** — Each agent has a documented identity, trigger, deliverables, tool set, and escalation path.
4. **Human approval gate** — Sensitive, financial, or externally visible actions require explicit human review before execution.
5. **Zoho MCP integration** — 11 Zoho apps connected: CRM, Desk, Books, Inventory, Projects, Analytics, Campaigns, People, WorkDrive, SalesIQ, Sign.
6. **Audit log** — Every task run recorded with agent attribution, state, and timestamp.

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 18 |
| Build tool | Vite |
| Icon library | Lucide React |
| Styling | Custom CSS (single `style.css`) |
| Deployment | GitHub Pages at `/ordient-agent-os/` |
| Module format | ESM |

Single-file React SPA — all agent data, task simulation, and workflow state live in `src/main.jsx`. No backend, no external APIs in this demo.

---

## Project Structure

```
ordient-agent-os/
├── src/
│   ├── main.jsx          # All agent data, profiles, departments, and UI
│   └── style.css         # Complete application stylesheet
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration with GitHub Pages base path
├── package.json          # Project metadata and dependencies
└── dist/                 # Production build output (deployed to GitHub Pages)
```

---

## Running Locally

```bash
git clone https://github.com/mrchandrayee/ordient-agent-os.git
cd ordient-agent-os
npm install
npm run dev
```

Available at `http://localhost:5173`.

```bash
npm run build   # production build → dist/
npm run preview # preview production build locally
```

---

## Inspiration

Agent profiles and operating principles are informed by the [agency-agents](https://github.com/msitarzewski/agency-agents) framework — specifically its approach to agent identity, mission definition, deliverable specification, tool assignment, and communication style. The Ordient OS applies these principles to a construction company context with Zoho as the integration backbone.

---

## License

Private repository — Ordient / IAPFSAI Technologies. All rights reserved.
