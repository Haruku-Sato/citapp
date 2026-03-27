"use client"

import { useState } from "react"
import { TutorialStep } from "@/types/tutorial"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { X, ChevronRight } from "lucide-react"

interface PreviewModalProps {
  open: boolean
  onClose: () => void
  steps: TutorialStep[]
  tutorialName: string
}

export default function PreviewModal({ open, onClose, steps, tutorialName }: PreviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const step = steps[currentIndex]
  const isLast = currentIndex === steps.length - 1
  const isWaiting = step?.type === "wait-click" || step?.type === "wait-input"

  function handleNext() {
    if (!isLast) setCurrentIndex((i) => i + 1)
    else onClose()
  }

  function handleClose() {
    setCurrentIndex(0)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>プレビュー — {tutorialName || "無題のチュートリアル"}</DialogTitle>
        </DialogHeader>

        {steps.length === 0 ? (
          <div className="py-12 text-center text-foreground/40">
            <p>ステップが追加されていません</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* 進捗バー */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
                />
              </div>
              <span className="text-xs text-foreground/50 shrink-0">
                {currentIndex + 1} / {steps.length}
              </span>
            </div>

            {/* チャットUI模擬 */}
            <div className="rounded-xl border bg-secondary/20 p-6 flex flex-col gap-4 min-h-40">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                  ガイド
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-sm">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {step?.message || "（メッセージ未設定）"}
                  </p>
                </div>
              </div>

              {step?.selector && (
                <div className="ml-11 flex items-center gap-1.5 text-xs text-foreground/50">
                  <span>対象要素:</span>
                  <code className="bg-secondary px-1.5 py-0.5 rounded font-mono">{step.selector}</code>
                </div>
              )}

              {isWaiting && (
                <div className="ml-11 text-xs text-foreground/40 italic">
                  {step.type === "wait-click" ? "👆 要素をクリックするまで待機" : "⌨️ 入力が完了するまで待機"}
                  （プレビューでは「次へ」で進めます）
                </div>
              )}
            </div>

            {/* ナビゲーション */}
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
              >
                ← 前へ
              </Button>
              <Button size="sm" onClick={handleNext} className="gap-1">
                {isLast ? "完了" : "次へ"}
                {!isLast && <ChevronRight className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
