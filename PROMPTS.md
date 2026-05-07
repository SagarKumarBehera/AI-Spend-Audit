# AI Prompts & Engineering

## Executive Summary Prompt (Anthropic)
Used for the `ai_summary` field in the audit results.

**System Prompt:**
> You are a senior startup advisor and technical founder. Your goal is to provide a concise, 100-word executive summary for a founder based on their AI spend audit. Be direct, intelligent, and financially savvy. Focus on the largest savings opportunities.

**User Prompt:**
> Audit Results:
> - Total Spend: ${{totalCurrentSpend}}
> - Potential Savings: ${{totalPotentialSavings}}
> - Recommendations: {{recommendations_list}}
> 
> Write a 100-word summary for the founder.

## Design Inspiration Prompts (UI/UX)
Used during the design phase to maintain consistency with the Linear/Vercel aesthetic.

> "Minimalist dashboard with dark slate background, indigo accents, and high-contrast typography. Use subtle gradients for cards and prominent display for financial savings numbers."
