"use client"

import { TutorialStep } from "@/types/tutorial"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface StepEditorProps {
  step: TutorialStep | null
  onChange: (updated: TutorialStep) => void
}

export default function StepEditor({ step, onChange }: StepEditorProps) {
  if (!step) {
    return (
      <div className="w-72 border-l bg-secondary/20 flex items-center justify-center text-foreground/30">
        <div className="text-center px-4">
          <p className="text-3xl mb-2">✏️</p>
          <p className="text-sm">ステップを選択すると編集できます</p>
        </div>
      </div>
    )
  }

  const needsSelector = step.type === "highlight" || step.type === "wait-click" || step.type === "wait-input"

  return (
    <div className="w-72 border-l bg-background flex flex-col">
      <div className="px-4 py-2 border-b">
        <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">プロパティ</p>
      </div>
      <div className="p-4 flex flex-col gap-4 overflow-y-auto">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-foreground/70">ラベル（任意）</label>
          <Input
            value={step.label ?? ""}
            onChange={(e) => onChange({ ...step, label: e.target.value })}
            placeholder="例: ログインボタン"
            className="text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-foreground/70">メッセージ</label>
          <Textarea
            value={step.message}
            onChange={(e) => onChange({ ...step, message: e.target.value })}
            placeholder="例: ここのIDを入力してね"
            className="text-sm min-h-24 resize-none"
          />
        </div>

        {needsSelector && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground/70">CSSセレクタ</label>
            <Input
              value={step.selector ?? ""}
              onChange={(e) => onChange({ ...step, selector: e.target.value })}
              placeholder="例: #submit-button"
              className="text-sm font-mono"
            />
            <p className="text-xs text-foreground/40 leading-relaxed">
              DevToolsで要素を右クリック →<br />「Copy &gt; Copy selector」で取得できます。
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
