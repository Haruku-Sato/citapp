"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import { resources } from "@/lib/mock-data"
import { ResourceCard } from "@/components/resources/ResourceCard"
import { ResourceFilter } from "@/components/resources/ResourceFilter"
import { SearchBar } from "@/components/resources/SearchBar"

export default function ResourcesPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")

  const filtered = resources.filter((r) => {
    const matchesSearch =
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
      r.subject.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === "all" || r.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-primary/5 to-accent border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">学習リソース</h1>
          </div>
          <p className="text-muted-foreground mt-1 ml-13">
            講義ノート・スライド・過去問・チュートリアルを共有・検索
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 max-w-sm">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="タイトル・タグ・科目で検索..."
              />
            </div>
            <ResourceFilter selected={category} onSelect={setCategory} />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span> 件のリソース
          </p>
        </div>

        {filtered.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((resource, i) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">検索条件に一致するリソースが見つかりませんでした</p>
          </div>
        )}
      </div>
    </div>
  )
}
