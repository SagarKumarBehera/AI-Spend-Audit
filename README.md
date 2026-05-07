# AI Spend Audit 🚀

A production-quality platform to help startups analyze and optimize their AI tool spending. Built as a high-fidelity MVP for a hiring assignment.

## 🌟 Features
- **Deterministic Audit Engine**: Financial recommendations based on official pricing data.
- **AI Executive Summary**: Founder-focused insights powered by Anthropic.
- **Persistent Form State**: Never lose progress with local draft saving.
- **Shareable Reports**: Generate public URLs for your audit results.
- **Lead Capture**: Seamless integration for high-value savings follow-ups.

## 🛠 Tech Stack
- **Frontend**: React 18, Vite, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Framer Motion
- **State Management**: Zustand
- **Database & Auth**: Supabase
- **Forms**: React Hook Form + Zod
- **Email**: Resend

## 🏗 Architecture
The project follows a modular architecture:
- `src/lib/audit`: Core deterministic engine logic.
- `src/store`: Zustand stores for global and persistent state.
- `src/components/features`: Reusable, domain-specific components.
- `PRICING_DATA.md`: The single source of truth for all pricing calculations.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm / pnpm

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📈 Engineering Decisions
- **Deterministic vs AI**: We use hardcoded rules for math to ensure financial credibility. AI is reserved for qualitative summaries.
- **Local-First Persistence**: Form data is synced to LocalStorage to improve UX and reduce DB overhead for incomplete audits.
- **Modular Logic**: The audit engine is a pure function, making it easy to test and update as pricing changes.

## 📄 Documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Deep dive into system design.
- [DEVLOG.md](./DEVLOG.md) - Chronological development notes.
- [REFLECTION.md](./REFLECTION.md) - Engineering reflections and learnings.
- [PRICING_DATA.md](./PRICING_DATA.md) - Official pricing sources.
