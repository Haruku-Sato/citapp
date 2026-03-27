"use client"

import { useState, useCallback } from "react"
import { TutorialStep, StepType, Tutorial } from "@/types/tutorial"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, Download, Code2 } from "lucide-react"
import StepPalette from "./StepPalette"
import StepChain from "./StepChain"
import StepEditor from "./StepEditor"
import PreviewModal from "./PreviewModal"
import ExportModal from "./ExportModal"
import HtmlAnalyzer from "./HtmlAnalyzer"

let nextId = 1

function createStep(type: StepType): TutorialStep {
  return { id: String(nextId++), type, message: "", label: "" }
}

export default function TutorialBuilder() {
  const [tutorialName, setTutorialName] = useState("")
  const [steps, setSteps] = useState<TutorialStep[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showAnalyzer, setShowAnalyzer] = useState(false)

  const selectedStep = steps.find((s) => s.id === selectedId) ?? null

  const addStep = useCallback((type: StepType) => {
    const step = createStep(type)
    setSteps((prev) => [...prev, step])
    setSelectedId(step.id)
  }, [])

  const deleteStep = useCallback((id: string) => {
    setSteps((prev) => prev.filter((s) => s.id !== id))
    setSelectedId((prev) => (prev === id ? null : prev))
  }, [])

  const updateStep = useCallback((updated: TutorialStep) => {
    setSteps((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
  }, [])

  const moveUp = useCallback((id: string) => {
    setSteps((prev) => {
      const i = prev.findIndex((s) => s.id === id)
      if (i <= 0) return prev
      const next = [...prev]
      ;[next[i - 1], next[i]] = [next[i], next[i - 1]]
      return next
    })
  }, [])

  const moveDown = useCallback((id: string) => {
    setSteps((prev) => {
      const i = prev.findIndex((s) => s.id === id)
      if (i < 0 || i >= prev.length - 1) return prev
      const next = [...prev]
      ;[next[i], next[i + 1]] = [next[i + 1], next[i]]
      return next
    })
  }, [])

  const tutorial: Tutorial = {
    id: "tutorial-1",
    name: tutorialName,
    description: "",
    steps,
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b bg-background shrink-0">
        <Input
          value={tutorialName}
          onChange={(e) => setTutorialName(e.target.value)}
          placeholder="チュートリアル名を入力..."
          className="max-w-64 text-sm h-8"
        />
        <div className="flex-1" />
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowAnalyzer(true)}>
          <Code2 className="w-4 h-4" />
          HTML 解析
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowPreview(true)}>
          <Eye className="w-4 h-4" />
          プレビュー
        </Button>
        <Button size="sm" className="gap-1.5" onClick={() => setShowExport(true)}>
          <Download className="w-4 h-4" />
          エクスポート
        </Button>
      </div>

      {/* Main 3-column layout */}
      <div className="flex flex-1 min-h-0">
        <StepPalette onAdd={addStep} />
        <StepChain
          steps={steps}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={deleteStep}
          onMoveUp={moveUp}
          onMoveDown={moveDown}
        />
        <StepEditor step={selectedStep} onChange={updateStep} />
      </div>

      <PreviewModal
        open={showPreview}
        onClose={() => setShowPreview(false)}
        steps={steps}
        tutorialName={tutorialName}
      />
      <ExportModal
        open={showExport}
        onClose={() => setShowExport(false)}
        tutorial={tutorial}
      />
      <HtmlAnalyzer
        open={showAnalyzer}
        onClose={() => setShowAnalyzer(false)}
        onSelectSelector={(selector) => {
          if (selectedStep) {
            updateStep({ ...selectedStep, selector })
          }
        }}
      />
    </div>
  )
}
