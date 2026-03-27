import { CircuitEditor } from "@/components/circuit/CircuitEditor"

export const metadata = {
  title: "回路図エディタ | CIT Engineering Platform",
  description: "ブラウザ上でドラッグ＆ドロップで回路図を作成できるビジュアルエディタ",
}

export default function CircuitEditorPage() {
  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <CircuitEditor />
    </div>
  )
}
