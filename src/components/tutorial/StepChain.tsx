"use client"

import { TutorialStep } from "@/types/tutorial"
import StepBlock from "./StepBlock"
import { ArrowDown } from "lucide-react"

interface StepChainProps {
  steps: TutorialStep[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
}

export default function StepChain({ steps, selectedId, onSelect, onDelete, onMoveUp, onMoveDown }: StepChainProps) {
  if (steps.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-foreground/30">
        <div className="text-center">
          <p className="text-4xl mb-3">←</p>
          <p className="text-sm">ブロックを追加してください</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="max-w-md mx-auto flex flex-col items-stretch gap-0">
        {steps.map((step, i) => (
          <div key={step.id} className="flex flex-col items-center">
            <div className="w-full">
              <StepBlock
                step={step}
                index={i}
                total={steps.length}
                selected={selectedId === step.id}
                onSelect={() => onSelect(step.id)}
                onDelete={() => onDelete(step.id)}
                onMoveUp={() => onMoveUp(step.id)}
                onMoveDown={() => onMoveDown(step.id)}
              />
            </div>
            {i < steps.length - 1 && (
              <div className="flex flex-col items-center py-1 text-foreground/25">
                <div className="w-px h-2 bg-current" />
                <ArrowDown className="w-3 h-3" />
                <div className="w-px h-2 bg-current" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
