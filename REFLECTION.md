# Engineering Reflections

## On Deterministic Logic vs. AI
One of the most critical decisions in this project was choosing a deterministic rules engine over an LLM-based calculation layer. In fintech/SaaS-spend contexts, trust is the primary currency. If an "AI auditor" hallucinates a pricing tier or miscalculates a 20% saving, the product's credibility is instantly destroyed. By using a TypeScript-based engine backed by `PRICING_DATA.md`, I ensured that every recommendation is defensible and traceable.

## State Management Tradeoffs
I chose `Zustand` with the `persist` middleware for the audit form. While `React Context` would have sufficed for a project of this size, `Zustand` offers a cleaner API for handling persistence to `LocalStorage`. This "local-first" approach significantly improves UX for founders who might start an audit, get interrupted, and return later. It also reduces the need for "draft" records in the database, keeping the Supabase schema lean.

## Design Philosophy
Following the "Linear/Vercel" aesthetic isn't just about dark mode and rounded corners; it's about information density and clarity. I prioritized "Big Savings" hero numbers and used subtle `framer-motion` animations to make the transition from "input" to "results" feel fast and high-end.

## What I'd Do Next
If I had more time, I would implement:
1. **SSO/SAML Detection**: Detecting enterprise requirements vs. simple seat count.
2. **API Usage Analysis**: Allowing users to upload a CSV of their OpenAI/Anthropic usage for more granular API-tier recommendations.
3. **Automated Pricing Scraper**: A GitHub Action to keep `PRICING_DATA.md` updated automatically.
