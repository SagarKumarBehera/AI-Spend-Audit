# Architecture: AI Spend Audit

## Overview
A production-grade MVP built for analyzing AI SaaS spend. The architecture prioritizes deterministic logic, performance, and clean separation of concerns.

## Tech Stack
- **Framework**: React + Vite (TS)
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand (UI State) + LocalStorage (Persistence)
- **Forms**: React Hook Form + Zod
- **Database**: Supabase (PostgreSQL + Auth)
- **AI**: Anthropic Claude-3 (Executive Summary)
- **Deployment**: Vercel

## Core Modules

### 1. Audit Engine (`/lib/audit`)
The "brain" of the application. It is a pure function that:
- Accepts `SpendInput` (Tool, Plan, Headcount, Usage).
- Compares against `PRICING_DATA`.
- Applies deterministic heuristics.
- Returns `AuditResult` (Savings, Recommendations, Score).

### 2. State Sync (`/hooks/use-audit-store`)
Handles the persistence of the multi-step form. Users can leave and return without losing their progress.

### 3. Lead Capture Flow
Audits are stored in Supabase with a `share_token`. Public viewing is possible via unique URLs, but full PDF/Detailed reports require lead capture (Email).

## Data Flow
1. **Input**: User fills out tool usage in a multi-step form.
2. **Local Logic**: Audit engine calculates savings instantly.
3. **AI Layer**: Anthropic API generates a founder-focused summary of the findings.
4. **Persistence**: Audit is saved to Supabase; a shareable URL is generated.
5. **Conversion**: High-savings users are prompted with a Credex CTA.

## Performance Considerations
- Zero AI usage for math (deterministic).
- Framer Motion for perceived speed and premium feel.
- Optimized bundle size via component-level imports.
