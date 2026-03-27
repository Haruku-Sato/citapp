"use client"

import { StepType } from "@/types/tutorial"
import { MessageSquare, Highlighter, MousePointer, Keyboard } from "lucide-react"

const BLOCK_TYPES: { type: StepType; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
  {
    type: "message",
    label: "メッセージ",
    desc: "テキストを表示",
    icon: <MessageSquare className="w-4 h-4" />,
    color: "bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-700",
  },
  {
    type: "highlight",
    label: "ハイライト",
    desc: "要素を強調表示",
    icon: <Highlighter className="w-4 h-4" />,
    color: "bg-yellow-100 hover:bg-yellow-200 border-yellow-300 text-yellow-700",
  },
  {
    type: "wait-click",
    label: "クリック待ち",
    desc: "要素クリックで進む",
    icon: <MousePointer className="w-4 h-4" />,
    color: "bg-green-100 hover:bg-green-200 border-green-300 text-green-700",
  },
  {
    type: "wait-input",
    label: "入力待ち",
    desc: "入力完了で進む",
    icon: <Keyboard className="w-4 h-4" />,
    color: "bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-700",
  },
]

interface StepPaletteProps {
  onAdd: (type: StepType) => void
}

export default function StepPalette({ onAdd }: StepPaletteProps) {
  return (
    <div className="w-52 border-r bg-secondary/30 flex flex-col">
      <div className="px-3 py-2 border-b">
        <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">ブロック追加</p>
      </div>
      <div className="p-3 flex flex-col gap-2">
        {BLOCK_TYPES.map((bt) => (
          <button
            key={bt.type}
            onClick={() => onAdd(bt.type)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${bt.color}`}
          >
            <span className="shrink-0">{bt.icon}</span>
            <div>
              <p className="text-sm font-semibold leading-none">{bt.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{bt.desc}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="px-3 py-2 mt-auto border-t">
        <p className="text-xs text-foreground/40 leading-relaxed">
          ブロックをクリックして末尾に追加。右パネルで内容を編集できます。
        </p>
      </div>
    </div>
  )
}
