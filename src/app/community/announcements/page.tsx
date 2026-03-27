"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, AlertCircle } from "lucide-react"
import { announcements } from "@/lib/mock-data"
import { AnnouncementCard } from "@/components/community/AnnouncementCard"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Announcement } from "@/types"

const categoryFilters = [
  { value: "all", label: "すべて" },
  { value: "event", label: "イベント" },
  { value: "academic", label: "学術" },
  { value: "club", label: "クラブ" },
  { value: "general", label: "一般" },
] as const

type CategoryFilter = (typeof categoryFilters)[number]["value"]

export default function AnnouncementsPage() {
  const [category, setCategory] = useState<CategoryFilter>("all")
  const [showImportantOnly, setShowImportantOnly] = useState(false)

  const filtered = announcements.filter((a) => {
    const matchesCategory = category === "all" || a.category === category
    const matchesImportant = !showImportantOnly || a.isImportant
    return matchesCategory && matchesImportant
  })

  const importantCount = announcements.filter((a) => a.isImportant).length

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-violet-50 to-accent border-b border-border py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
              <Bell className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">お知らせ</h1>
              <p className="text-muted-foreground text-sm mt-0.5">学内イベント・重要情報・クラブ活動</p>
            </div>
          </div>

          {/* Important Alert */}
          {importantCount > 0 && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-4 py-2.5 text-sm text-primary w-fit">
              <AlertCircle className="h-4 w-4" />
              重要なお知らせが {importantCount} 件あります
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur border-b border-border py-3">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {categoryFilters.map((cat) => (
              <Button
                key={cat.value}
                variant={category === cat.value ? "default" : "outline"}
                size="sm"
                onClick={() => setCategory(cat.value)}
                className="text-xs"
              >
                {cat.label}
              </Button>
            ))}
            <Button
              variant={showImportantOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowImportantOnly(!showImportantOnly)}
              className={cn(
                "text-xs gap-1 ml-2",
                showImportantOnly && "bg-primary text-primary-foreground"
              )}
            >
              <AlertCircle className="h-3 w-3" />
              重要のみ
            </Button>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm text-muted-foreground mb-5">
          <span className="font-semibold text-foreground">{filtered.length}</span> 件のお知らせ
        </p>

        {filtered.length > 0 ? (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((announcement, i) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <AnnouncementCard announcement={announcement} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">条件に一致するお知らせが見つかりませんでした</p>
          </div>
        )}
      </div>
    </div>
  )
}
