export type AITool = 'cursor' | 'chatgpt' | 'claude' | 'copilot' | 'gemini' | 'other';

export type PlanType = 'free' | 'pro' | 'team' | 'business' | 'enterprise';

export interface ToolSpend {
  toolId: AITool;
  plan: PlanType;
  users: number;
  monthlyCost: number;
}

export interface AuditInput {
  tools: ToolSpend[];
  companySize: number;
  industry?: string;
}

export interface Recommendation {
  toolId: AITool;
  currentPlan: PlanType;
  recommendedPlan: PlanType;
  potentialSavings: number;
  reason: string;
  type: 'downgrade' | 'switch' | 'optimize' | 'none';
}

export interface AuditResult {
  totalCurrentSpend: number;
  totalPotentialSavings: number;
  recommendations: Recommendation[];
  score: number; // 0-100 (100 is perfectly optimized)
  credexEligible: boolean;
}
