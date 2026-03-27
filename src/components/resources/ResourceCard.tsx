"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FileText, Presentation, Video, Link2, Download, User, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Resource } from "@/types"

const fileTypeConfig = {
  pdf: { icon: FileText, label: "PDF", color: "text-red-500 bg-red-50" },
  slide: { icon: Presentation, label: "スライド", color: "text-orange-500 bg-orange-50" },
  video: { icon: Video, label: "動画", color: "text-purple-500 bg-purple-50" },
  link: { icon: Link2, label: "リンク", color: "text-blue-500 bg-blue-50" },
}

const categoryConfig = {
  programming: { label: "プログラミング", variant: "default" as const },
  math: { label: "数学", variant: "secondary" as const },
  circuit: { label: "回路・電子", variant: "outline" as const },
  design: { label: "デザイン", variant: "secondary" as const },
  other: { label: "その他", variant: "outline" as const },
}

interface ResourceCardProps {
  resource: Resource
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const fileType = fileTypeConfig[resource.fileType]
  const category = categoryConfig[resource.category]
  const FileIcon = fileType.icon

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link href={`/resources/${resource.id}`}>
        <Card className="h-full cursor-pointer border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${fileType.color}`}
              >
                <FileIcon className="h-4 w-4" />
              </div>
              <Badge variant={category.variant} className="shrink-0 text-xs">
                {category.label}
              </Badge>
            </div>
            <h3 className="font-semibold text-sm text-foreground leading-snug mt-2 line-clamp-2">
              {resource.title}
            </h3>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
              {resource.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {resource.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded px-1.5 py-0.5 text-xs bg-accent text-accent-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span className="truncate max-w-[90px]">{resource.author}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {resource.uploadedAt}
                </div>
                <div className="flex items-center gap-1">
                  <Download className="h-3 w-3" />
                  {resource.downloads}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
