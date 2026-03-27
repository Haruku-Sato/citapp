"use client"

import { TutorialStep, StepType } from "@/types/tutorial"
import { ChevronUp, ChevronDown, Trash2, MessageSquare, Highlighter, MousePointer, Keyboard } from "lucide-react"
import { Button } from "@/components/ui/button"

const STEP_CONFIG: Record<StepType, { label: string; icon: React.ReactNode; bg: string; border: string; iconColor: string }> = {
  message: {
    label: "メッセージ",
    icon: <MessageSquare className="w-4 h-4" />,
    bg: "bg-blue-50",
    border: "border-blue-200",
    iconColor: "text-blue-500",
  },
  highlight: {
    label: "ハイライト",
    icon: <Highlighter className="w-4 h-4" />,
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    iconColor: "text-yellow-600",
  },
  "wait-click": {
    label: "クリック待ち",
    icon: <MousePointer className="w-4 h-4" />,
    bg: "bg-green-50",
    border: "border-green-200",
    iconColor: "text-green-600",
  },
  "wait-input": {
    label: "入力待ち",
    icon: <Keyboard className="w-4 h-4" />,
    bg: "bg-purple-50",
    border: "border-purple-200",
    iconColor: "text-purple-600",
  },
}

interface StepBlockProps {
  step: TutorialStep
  index: number
  total: number
  selected: boolean
  onSelect: () => void
  onDelete: () => void
  onMoveUp: () => void
  onMoveDown: () => void
}

export default function StepBlock({ step, index, total, selected, onSelect, onDelete, onMoveUp, onMoveDown }: StepBlockProps) {
  const config = STEP_CONFIG[step.type]

  return (
    <div
      className={`rounded-lg border-2 p-3 cursor-pointer transition-all ${config.bg} ${config.border} ${
        selected ? "ring-2 ring-primary ring-offset-1" : "hover:shadow-sm"
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center gap-2">
        <span className={`shrink-0 ${config.iconColor}`}>{config.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-foreground/50">{index + 1}</span>
            <span className="text-xs font-medium text-foreground/70">{config.label}</span>
            {step.label && <span className="text-xs font-semibold text-foreground truncate">{step.label}</span>}
          </div>
          {step.message && (
            <p className="text-sm text-foreground/80 truncate mt-0.5">{step.message}</p>
          )}
          {step.selector && (
            <p className="text-xs text-foreground/50 font-mono mt-0.5 truncate">{step.selector}</p>
          )}
        </div>
        <div className="flex flex-col gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onMoveUp} disabled={index === 0}>
            <ChevronUp className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onMoveDown} disabled={index === total - 1}>
            <ChevronDown className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-destructive hover:text-destructive" onClick={onDelete}>
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
