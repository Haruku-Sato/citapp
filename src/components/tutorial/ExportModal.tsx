"use client"

import { useState } from "react"
import { Tutorial } from "@/types/tutorial"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Copy, Check } from "lucide-react"

interface ExportModalProps {
  open: boolean
  onClose: () => void
  tutorial: Tutorial
}

export default function ExportModal({ open, onClose, tutorial }: ExportModalProps) {
  const [copied, setCopied] = useState<"json" | "embed" | null>(null)

  const json = JSON.stringify(tutorial, null, 2)
  const embedCode = `<!-- チュートリアルPlayer読み込み -->
<script src="/tutorial-player.js"></script>

<!-- チュートリアル定義 -->
<script>
TutorialPlayer.init(${JSON.stringify(tutorial, null, 2)});
</script>`

  function copy(text: string, type: "json" | "embed") {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>エクスポート</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="embed" className="flex flex-col flex-1 min-h-0">
          <TabsList className="shrink-0">
            <TabsTrigger value="embed">埋め込みコード</TabsTrigger>
            <TabsTrigger value="json">JSON</TabsTrigger>
          </TabsList>

          <TabsContent value="embed" className="flex-1 flex flex-col gap-3 min-h-0 mt-3">
            <p className="text-sm text-foreground/60">
              対象サイトの <code className="bg-secondary px-1 rounded text-xs">&lt;/body&gt;</code> タグ直前にこのコードを貼り付けてください。
            </p>
            <div className="relative flex-1 min-h-0">
              <pre className="h-full overflow-auto rounded-lg bg-secondary/60 p-4 text-xs font-mono whitespace-pre-wrap break-all">
                {embedCode}
              </pre>
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 gap-1.5"
                onClick={() => copy(embedCode, "embed")}
              >
                {copied === "embed" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied === "embed" ? "コピー済み" : "コピー"}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="json" className="flex-1 flex flex-col gap-3 min-h-0 mt-3">
            <p className="text-sm text-foreground/60">
              チュートリアルの定義JSONです。後から読み込むために保存しておけます。
            </p>
            <div className="relative flex-1 min-h-0">
              <pre className="h-full overflow-auto rounded-lg bg-secondary/60 p-4 text-xs font-mono">
                {json}
              </pre>
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 gap-1.5"
                onClick={() => copy(json, "json")}
              >
                {copied === "json" ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied === "json" ? "コピー済み" : "コピー"}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
