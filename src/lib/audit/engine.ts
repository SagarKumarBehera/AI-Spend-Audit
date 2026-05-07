import { AuditInput, AuditResult, Recommendation, ToolSpend, PlanType } from '@/types/audit';

// Pricing data from PRICING_DATA.md
const PRICING = {
  cursor: {
    free: 0,
    pro: 20,
    business: 40,
    team: 40, // Assuming same as business for logic
    enterprise: 60,
  },
  chatgpt: {
    free: 0,
    pro: 20,
    team: 30,
    business: 30,
    enterprise: 60,
  },
  claude: {
    free: 0,
    pro: 20,
    team: 30,
    business: 30,
    enterprise: 60,
  },
  copilot: {
    free: 0,
    pro: 10, // Individual
    business: 19,
    team: 19,
    enterprise: 39,
  },
  gemini: {
    free: 0,
    pro: 20,
    business: 20,
    team: 20,
    enterprise: 30,
  },
} as const;

export function runAudit(input: AuditInput): AuditResult {
  const recommendations: Recommendation[] = [];
  let totalCurrentSpend = 0;
  let totalPotentialSavings = 0;

  input.tools.forEach((tool) => {
    totalCurrentSpend += tool.monthlyCost;
    const rec = calculateRecommendation(tool);
    if (rec.type !== 'none') {
      recommendations.push(rec);
      totalPotentialSavings += rec.potentialSavings;
    }
  });

  // Calculate score: 100 - (percentage of waste)
  const wasteRatio = totalCurrentSpend > 0 ? totalPotentialSavings / totalCurrentSpend : 0;
  const score = Math.max(0, Math.min(100, Math.round(100 * (1 - wasteRatio))));

  return {
    totalCurrentSpend,
    totalPotentialSavings,
    recommendations,
    score,
    credexEligible: totalPotentialSavings > 500,
  };
}

function calculateRecommendation(tool: ToolSpend): Recommendation {
  const { toolId, plan, users, monthlyCost } = tool;
  
  // Default recommendation (no change)
  const noRec: Recommendation = {
    toolId,
    currentPlan: plan,
    recommendedPlan: plan,
    potentialSavings: 0,
    reason: 'Your current plan is optimal for your usage.',
    type: 'none',
  };

  if (toolId === 'cursor') {
    if (plan === 'business' && users === 1) {
      return {
        toolId,
        currentPlan: plan,
        recommendedPlan: 'pro',
        potentialSavings: monthlyCost - (PRICING.cursor.pro * users),
        reason: 'Solo developers on Business plan can save by switching to Pro without losing key features.',
        type: 'downgrade',
      };
    }
  }

  if (toolId === 'chatgpt') {
    if (plan === 'team' && users < 2) {
      return {
        toolId,
        currentPlan: plan,
        recommendedPlan: 'pro',
        potentialSavings: monthlyCost - (PRICING.chatgpt.pro * users),
        reason: 'ChatGPT Team has a 2-user minimum; use Plus for individual power users.',
        type: 'downgrade',
      };
    }
  }

  if (toolId === 'claude') {
    if (plan === 'team' && users < 5) {
      return {
        toolId,
        currentPlan: plan,
        recommendedPlan: 'pro',
        potentialSavings: monthlyCost - (PRICING.claude.pro * users),
        reason: 'Claude Team is optimized for 5+ users; individual Pro seats are more cost-effective for small teams.',
        type: 'downgrade',
      };
    }
  }

  if (toolId === 'copilot') {
    if (plan === 'enterprise' && users < 10) {
      return {
        toolId,
        currentPlan: plan,
        recommendedPlan: 'business',
        potentialSavings: monthlyCost - (PRICING.copilot.business * users),
        reason: 'Copilot Business offers most features needed by startups at half the cost of Enterprise.',
        type: 'downgrade',
      };
    }
  }

  // Detect overpaying vs official pricing
  const officialPrice = PRICING[toolId as keyof typeof PRICING]?.[plan as PlanType] || 0;
  const expectedCost = officialPrice * users;
  if (monthlyCost > expectedCost + 5) { // $5 buffer for taxes/fees
    return {
      toolId,
      currentPlan: plan,
      recommendedPlan: plan,
      potentialSavings: monthlyCost - expectedCost,
      reason: `You are paying more than the standard ${toolId} ${plan} rate ($${officialPrice}/user).`,
      type: 'optimize',
    };
  }

  return noRec;
}
