"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const categories = [
  { value: "all", label: "すべて" },
  { value: "programming", label: "プログラミング" },
  { value: "math", label: "数学" },
  { value: "circuit", label: "回路・電子" },
  { value: "design", label: "デザイン" },
  { value: "other", label: "その他" },
] as const

type CategoryValue = (typeof categories)[number]["value"]

interface ResourceFilterProps {
  selected: string
  onSelect: (value: string) => void
}

export function ResourceFilter({ selected, onSelect }: ResourceFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <Button
          key={cat.value}
          variant={selected === cat.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(cat.value)}
          className={cn(
            "text-xs",
            selected === cat.value && "bg-primary text-primary-foreground"
          )}
        >
          {cat.label}
        </Button>
      ))}
    </div>
  )
}
