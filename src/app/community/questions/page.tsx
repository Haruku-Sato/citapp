"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MessageCircle, PenLine } from "lucide-react"
import { questions } from "@/lib/mock-data"
import { QuestionCard } from "@/components/community/QuestionCard"
import { SearchBar } from "@/components/resources/SearchBar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type FilterTab = "all" | "unresolved" | "resolved"

export default function QuestionsPage() {
  const [search, setSearch] = useState("")
  const [tab, setTab] = useState<FilterTab>("all")

  const filtered = questions.filter((q) => {
    const matchesSearch =
      !search ||
      q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.body.toLowerCase().includes(search.toLowerCase()) ||
      q.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    const matchesTab =
      tab === "all" ||
      (tab === "resolved" && q.isResolved) ||
      (tab === "unresolved" && !q.isResolved)
    return matchesSearch && matchesTab
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-emerald-50 to-accent border-b border-border py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
                <MessageCircle className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Q&Aコミュニティ</h1>
                <p className="text-muted-foreground text-sm mt-0.5">
                  技術的な疑問を投稿・回答
                </p>
              </div>
            </div>
            <Button className="gap-2 hidden sm:flex">
              <PenLine className="h-4 w-4" />
              質問する
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur border-b border-border py-3">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 max-w-sm">
              <SearchBar value={search} onChange={setSearch} placeholder="質問を検索..." />
            </div>
            <Tabs value={tab} onValueChange={(v) => setTab(v as FilterTab)}>
              <TabsList>
                <TabsTrigger value="all">すべて ({questions.length})</TabsTrigger>
                <TabsTrigger value="unresolved">
                  未解決 ({questions.filter((q) => !q.isResolved).length})
                </TabsTrigger>
                <TabsTrigger value="resolved">
                  解決済み ({questions.filter((q) => q.isResolved).length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span> 件の質問
          </p>
          <Button className="gap-2 sm:hidden" size="sm">
            <PenLine className="h-4 w-4" />
            質問する
          </Button>
        </div>

        {filtered.length > 0 ? (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((question, i) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <QuestionCard question={question} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">条件に一致する質問が見つかりませんでした</p>
          </div>
        )}
      </div>
    </div>
  )
}
