"use client"

import Link from "next/link"
import { Calendar, AlertCircle, GraduationCap, Users, Megaphone, Globe } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { Announcement } from "@/types"

const categoryConfig = {
  event: { icon: Megaphone, label: "イベント", color: "text-blue-600 bg-blue-50" },
  academic: { icon: GraduationCap, label: "学術", color: "text-violet-600 bg-violet-50" },
  club: { icon: Users, label: "クラブ", color: "text-emerald-600 bg-emerald-50" },
  general: { icon: Globe, label: "一般", color: "text-gray-600 bg-gray-100" },
}

interface AnnouncementCardProps {
  announcement: Announcement
}

export function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const cat = categoryConfig[announcement.category]
  const CatIcon = cat.icon

  return (
    <Link href={`/community/announcements`}>
      <Card
        className={cn(
          "cursor-pointer border-border hover:border-primary/30 hover:shadow-sm transition-all duration-200",
          announcement.isImportant && "border-l-4 border-l-primary"
        )}
      >
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cat.color}`}
            >
              <CatIcon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {announcement.isImportant && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                    <AlertCircle className="h-3 w-3" />
                    重要
                  </div>
                )}
                <Badge variant="outline" className={`text-xs ${cat.color} border-0`}>
                  {cat.label}
                </Badge>
              </div>
              <h3 className="font-semibold text-sm text-foreground line-clamp-1 mb-1">
                {announcement.title}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-1">{announcement.body}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
              <Calendar className="h-3 w-3" />
              {announcement.postedAt}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
