"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { MessageCircle, ThumbsUp, CheckCircle2, Circle, User, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Question } from "@/types"

interface QuestionCardProps {
  question: Question
}

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link href={`/community/questions/${question.id}`}>
        <Card className="cursor-pointer border-border hover:border-primary/30 hover:shadow-sm transition-all duration-200">
          <CardContent className="pt-5 pb-4">
            <div className="flex gap-4">
              {/* Status */}
              <div className="flex flex-col items-center gap-2 shrink-0 pt-0.5">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full",
                    question.isResolved
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-muted text-muted-foreground"
                  )}
                  title={question.isResolved ? "解決済み" : "未解決"}
                >
                  {question.isResolved ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  {question.isResolved && (
                    <Badge
                      variant="outline"
                      className="text-xs text-emerald-600 border-emerald-200 bg-emerald-50"
                    >
                      解決済み
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-2">
                  {question.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-1 mb-3">{question.body}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {question.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded px-1.5 py-0.5 text-xs bg-accent text-accent-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {question.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {question.postedAt}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" />
                    {question.answerCount} 回答
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-3 w-3" />
                    {question.upvotes}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
