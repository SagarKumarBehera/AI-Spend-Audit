import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Layout from '@/components/layout/Layout'
import { useAuditStore } from '@/store/useAuditStore'
import { AITool, PlanType } from '@/types/audit'
import { Plus, Trash2, Calculator } from 'lucide-react'

const toolSchema = z.object({
  toolId: z.enum(['cursor', 'chatgpt', 'claude', 'copilot', 'gemini', 'other']),
  plan: z.enum(['free', 'pro', 'team', 'business', 'enterprise']),
  users: z.number().min(1),
  monthlyCost: z.number().min(0),
})

const auditSchema = z.object({
  companySize: z.number().min(1),
  tools: z.array(toolSchema).min(1, 'Add at least one tool to audit'),
})

type AuditFormData = z.infer<typeof auditSchema>

const TOOLS: { label: string; value: AITool }[] = [
  { label: 'Cursor', value: 'cursor' },
  { label: 'ChatGPT', value: 'chatgpt' },
  { label: 'Claude', value: 'claude' },
  { label: 'GitHub Copilot', value: 'copilot' },
  { label: 'Gemini', value: 'gemini' },
  { label: 'Other', value: 'other' },
]

const PLANS: { label: string; value: PlanType }[] = [
  { label: 'Free', value: 'free' },
  { label: 'Pro/Individual', value: 'pro' },
  { label: 'Team', value: 'team' },
  { label: 'Business', value: 'business' },
  { label: 'Enterprise', value: 'enterprise' },
]

export default function AuditFormPage() {
  const navigate = useNavigate()
  const { draft, setDraft } = useAuditStore()
  
  const { register, control, handleSubmit, formState: { errors }, watch } = useForm<AuditFormData>({
    resolver: zodResolver(auditSchema),
    defaultValues: draft,
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "tools"
  })

  const onSubmit = (data: AuditFormData) => {
    setDraft(data)
    // In a real app, we'd save to Supabase here
    // For now, we'll just navigate to results with a mock ID
    navigate('/results/local')
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Audit Your AI Spend</h1>
          <p className="text-muted-foreground">Add the tools your team uses to see where you can save.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="bg-card border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Company Context</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Total Company Size</label>
                <input
                  type="number"
                  {...register('companySize', { valueAsNumber: true })}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="e.g. 10"
                />
                {errors.companySize && <p className="text-red-500 text-xs mt-1">{errors.companySize.message}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">AI Tools</h2>
              <button
                type="button"
                onClick={() => append({ toolId: 'chatgpt', plan: 'pro', users: 1, monthlyCost: 20 })}
                className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <Plus className="h-4 w-4" /> Add Tool
              </button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="bg-card border rounded-xl p-6 shadow-sm relative group">
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Tool</label>
                    <select
                      {...register(`tools.${index}.toolId` as const)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {TOOLS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Plan</label>
                    <select
                      {...register(`tools.${index}.plan` as const)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {PLANS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Seats/Users</label>
                    <input
                      type="number"
                      {...register(`tools.${index}.users` as const, { valueAsNumber: true })}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Monthly Cost ($)</label>
                    <input
                      type="number"
                      {...register(`tools.${index}.monthlyCost` as const, { valueAsNumber: true })}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>
              </div>
            ))}
            {errors.tools && <p className="text-red-500 text-sm text-center">{errors.tools.message}</p>}
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-indigo-500 px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-indigo-400 transition-all active:scale-95"
            >
              <Calculator className="h-5 w-5" /> Calculate Savings
            </button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
