import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AuditInput, ToolSpend } from '@/types/audit'

interface AuditStore {
  draft: AuditInput
  setDraft: (draft: Partial<AuditInput>) => void
  addTool: (tool: ToolSpend) => void
  removeTool: (toolId: string) => void
  resetDraft: () => void
}

const initialDraft: AuditInput = {
  tools: [],
  companySize: 1,
}

export const useAuditStore = create<AuditStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (newDraft) => set((state) => ({ draft: { ...state.draft, ...newDraft } })),
      addTool: (tool) => set((state) => ({ 
        draft: { ...state.draft, tools: [...state.draft.tools, tool] } 
      })),
      removeTool: (toolId) => set((state) => ({ 
        draft: { ...state.draft, tools: state.draft.tools.filter(t => t.toolId !== toolId) } 
      })),
      resetDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: 'audit-storage',
    }
  )
)
