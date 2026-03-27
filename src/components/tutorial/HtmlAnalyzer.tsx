"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Code2, MousePointer, Keyboard, Link, ChevronRight } from "lucide-react"

interface FoundElement {
  tag: string
  type?: string
  text: string
  selector: string
  hint: string
}

function parseElements(html: string): FoundElement[] {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, "text/html")
  const results: FoundElement[] = []

  const targets = doc.querySelectorAll<HTMLElement>(
    "button, input, select, textarea, a[href], [role='button'], label[for]"
  )

  targets.forEach((el) => {
    const selector = buildSelector(el)
    const tag = el.tagName.toLowerCase()
    const inputType = el.getAttribute("type") ?? ""

    const text =
      el.textContent?.trim().slice(0, 40) ||
      el.getAttribute("placeholder") ||
      el.getAttribute("aria-label") ||
      el.getAttribute("name") ||
      el.getAttribute("value") ||
      "(テキストなし)"

    let hint = ""
    let icon = "click"
    if (tag === "input" || tag === "textarea" || tag === "select") {
      icon = "input"
      hint = inputType ? `<${tag} type="${inputType}">` : `<${tag}>`
    } else if (tag === "a") {
      hint = `<a> リンク`
    } else {
      hint = `<${tag}>`
    }

    results.push({ tag, type: inputType, text, selector, hint })
  })

  return results
}

function buildSelector(el: Element): string {
  if (el.id) return `#${el.id}`
  if (el.getAttribute("name")) return `[name="${el.getAttribute("name")}"]`

  const parts: string[] = []
  let cur: Element | null = el

  while (cur && cur.tagName.toLowerCase() !== "body") {
    const tag = cur.tagName.toLowerCase()
    if (cur.id) {
      parts.unshift(`#${cur.id}`)
      break
    }
    const siblings = Array.from(cur.parentElement?.children ?? []).filter(
      (c) => c.tagName === cur!.tagName
    )
    if (siblings.length > 1) {
      const idx = siblings.indexOf(cur) + 1
      parts.unshift(`${tag}:nth-of-type(${idx})`)
    } else {
      parts.unshift(tag)
    }
    cur = cur.parentElement
  }

  return parts.join(" > ")
}

interface HtmlAnalyzerProps {
  open: boolean
  onClose: () => void
  onSelectSelector: (selector: string) => void
}

export default function HtmlAnalyzer({ open, onClose, onSelectSelector }: HtmlAnalyzerProps) {
  const [html, setHtml] = useState("")
  const [elements, setElements] = useState<FoundElement[]>([])
  const [parsed, setParsed] = useState(false)

  function handleParse() {
    if (!html.trim()) return
    setElements(parseElements(html))
    setParsed(true)
  }

  function handleUse(selector: string) {
    onSelectSelector(selector)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Code2 className="w-4 h-4" />
            HTML 解析 — 要素を自動検出
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3 flex-1 min-h-0">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-foreground/60">
              対象サイトの HTML を貼り付けてください
              <span className="ml-1 text-foreground/40">（ページのソース、または特定のセクションのみでも可）</span>
            </label>
            <Textarea
              value={html}
              onChange={(e) => { setHtml(e.target.value); setParsed(false) }}
              placeholder="<form id='login-form'>&#10;  <input type='text' name='username' placeholder='ユーザーID'>&#10;  <input type='password' name='password'>&#10;  <button type='submit'>ログイン</button>&#10;</form>"
              className="font-mono text-xs min-h-32 resize-none"
            />
            <Button onClick={handleParse} disabled={!html.trim()} size="sm" className="self-start">
              解析する
            </Button>
          </div>

          {parsed && (
            <div className="flex flex-col gap-2 flex-1 min-h-0">
              <p className="text-xs text-foreground/50 shrink-0">
                {elements.length === 0
                  ? "インタラクティブな要素が見つかりませんでした"
                  : `${elements.length} 件の要素が見つかりました — クリックでセレクタを挿入`}
              </p>
              <div className="overflow-y-auto flex flex-col gap-1.5">
                {elements.map((el, i) => (
                  <button
                    key={i}
                    onClick={() => handleUse(el.selector)}
                    className="flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left hover:bg-secondary/60 transition-colors group"
                  >
                    <span className="text-foreground/40 shrink-0">
                      {el.tag === "input" || el.tag === "textarea" || el.tag === "select"
                        ? <Keyboard className="w-4 h-4" />
                        : el.tag === "a"
                        ? <Link className="w-4 h-4" />
                        : <MousePointer className="w-4 h-4" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs bg-secondary rounded px-1.5 py-0.5 font-mono text-foreground/60 shrink-0">
                          {el.hint}
                        </span>
                        <span className="text-sm font-medium truncate">{el.text}</span>
                      </div>
                      <p className="text-xs font-mono text-foreground/40 mt-0.5 truncate">{el.selector}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:text-primary transition-colors shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
