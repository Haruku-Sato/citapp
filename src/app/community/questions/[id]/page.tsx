import { notFound } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  MessageCircle,
  ThumbsUp,
  CheckCircle2,
  Circle,
  User,
  Calendar,
} from "lucide-react"
import { questions } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface Props {
  params: Promise<{ id: string }>
}

export default async function QuestionDetailPage({ params }: Props) {
  const { id } = await params
  const question = questions.find((q) => q.id === id)

  if (!question) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <Button asChild variant="ghost" size="sm" className="gap-1 mb-6 text-muted-foreground">
          <Link href="/community/questions">
            <ArrowLeft className="h-4 w-4" />
            Q&A一覧に戻る
          </Link>
        </Button>

        {/* Question */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3 mb-4">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full mt-0.5",
                  question.isResolved
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {question.isResolved ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-2">
                  {question.isResolved && (
                    <Badge
                      variant="outline"
                      className="text-xs text-emerald-600 border-emerald-200 bg-emerald-50"
                    >
                      解決済み
                    </Badge>
                  )}
                  {!question.isResolved && (
                    <Badge variant="outline" className="text-xs text-orange-600 border-orange-200 bg-orange-50">
                      回答募集中
                    </Badge>
                  )}
                </div>
                <h1 className="text-xl font-bold text-foreground leading-snug">
                  {question.title}
                </h1>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-5">{question.body}</p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {question.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded-md px-2.5 py-1 text-sm bg-accent text-accent-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <Separator className="mb-4" />

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {question.author}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {question.postedAt}
              </div>
              <div className="flex items-center gap-1.5">
                <ThumbsUp className="h-4 w-4" />
                {question.upvotes} 役に立った
              </div>
              <div className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" />
                {question.answerCount} 回答
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Answer Section */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-emerald-600" />
            回答 ({question.answerCount})
          </h2>

          {question.answerCount === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed border-border">
              <MessageCircle className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground text-sm">まだ回答がありません。最初に回答してみましょう！</p>
            </div>
          ) : (
            <div className="space-y-3">
              {[...Array(Math.min(question.answerCount, 3))].map((_, i) => (
                <Card key={i}>
                  <CardContent className="pt-4 pb-4">
                    <p className="text-sm text-muted-foreground mb-3">
                      {i === 0 && question.isResolved
                        ? "この回答がベストアンサーに選ばれています。"
                        : ""}
                      サンプル回答 #{i + 1} — 実際の回答はユーザーが投稿します。
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        回答者{i + 1}
                      </span>
                      <span>2026-03-22</span>
                      {i === 0 && question.isResolved && (
                        <Badge
                          variant="outline"
                          className="text-xs text-emerald-600 border-emerald-200 bg-emerald-50"
                        >
                          ベストアンサー
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Post Answer */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-3">回答を投稿する</h3>
            <textarea
              className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
              placeholder="回答を入力してください..."
              disabled
            />
            <p className="text-xs text-muted-foreground mt-2 mb-4">
              ※ 実際の投稿機能は認証機能実装後に利用可能になります
            </p>
            <Button disabled>回答を投稿</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
