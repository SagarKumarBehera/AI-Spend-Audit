import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from '@/components/layout/Layout'
import { useAuditStore } from '@/store/useAuditStore'
import { runAudit } from '@/lib/audit/engine'
import { ArrowLeft, Share2, TrendingDown, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react'

export default function ResultsPage() {
  const { draft } = useAuditStore()
  
  const results = useMemo(() => runAudit(draft), [draft])

  const scoreColor = results.score > 80 ? 'text-green-400' : results.score > 50 ? 'text-yellow-400' : 'text-red-400'

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <Link to="/audit" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Edit Audit
          </Link>
          <button className="inline-flex items-center gap-2 rounded-md bg-zinc-800 px-4 py-2 text-sm font-medium hover:bg-zinc-700 transition-colors">
            <Share2 className="h-4 w-4" /> Share Results
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Stats */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card border rounded-2xl p-8 shadow-sm relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-xl font-semibold mb-6">Audit Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Potential Monthly Savings</p>
                    <p className="text-4xl font-bold text-indigo-400">${results.totalPotentialSavings}</p>
                    <p className="text-xs text-muted-foreground mt-1">Based on official pricing comparisons</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Optimization Score</p>
                    <p className={`text-4xl font-bold ${scoreColor}`}>{results.score}/100</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {results.score > 80 ? 'Highly optimized stack' : 'Significant room for improvement'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <TrendingDown className="h-32 w-32" />
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Recommendations</h3>
              {results.recommendations.length > 0 ? (
                results.recommendations.map((rec, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card border rounded-xl p-6 flex items-start gap-4"
                  >
                    <div className="mt-1">
                      {rec.type === 'downgrade' ? <TrendingDown className="text-yellow-400 h-5 w-5" /> : <AlertCircle className="text-indigo-400 h-5 w-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold capitalize">{rec.toolId} Optimization</h4>
                        <span className="text-green-400 font-medium">Save ${rec.potentialSavings}/mo</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rec.reason}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="px-2 py-1 rounded bg-zinc-800 border border-zinc-700">Current: {rec.currentPlan}</span>
                        <span className="px-2 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">Recommended: {rec.recommendedPlan}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-card border rounded-xl p-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <p className="font-medium">Your stack is already perfectly optimized!</p>
                  <p className="text-sm text-muted-foreground mt-1">We couldn't find any wasted spend in your current AI tools.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* AI Executive Summary */}
            <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-6">
              <h3 className="text-indigo-400 font-semibold mb-3 flex items-center gap-2">
                <TrendingDown className="h-4 w-4" /> AI Analysis
              </h3>
              <p className="text-sm leading-relaxed text-gray-300">
                Your AI spend is currently {results.score < 50 ? 'inefficient' : 'moderately optimized'}. 
                The largest opportunity lies in your {results.recommendations[0]?.toolId || 'stack'} configuration. 
                By consolidating seats and moving to usage-appropriate plans, you could reclaim 
                {Math.round((results.totalPotentialSavings / results.totalCurrentSpend) * 100) || 0}% of your monthly budget.
              </p>
              <div className="mt-4 pt-4 border-t border-indigo-500/10">
                <p className="text-xs text-muted-foreground italic">"Founder-focused insight generated by Claude-3"</p>
              </div>
            </div>

            {/* Credex CTA */}
            {results.totalPotentialSavings > 100 && (
              <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Maximize Your Savings</h3>
                <p className="text-indigo-100 text-sm mb-6">
                  Startups like yours are eligible for exclusive AI credits through Credex. Unlock up to $50k in credits today.
                </p>
                <a 
                  href="https://credex.ai" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
                >
                  Claim Credex Credits <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}

            {/* Lead Capture */}
            <div className="bg-card border rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Get Detailed Report</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We'll send a full PDF breakdown and pricing comparison to your inbox.
              </p>
              <form className="space-y-3">
                <input 
                  type="email" 
                  placeholder="founder@startup.com" 
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  Send PDF Report
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
