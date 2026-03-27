import Link from "next/link"
import { MessageCircle, Bell, ArrowRight, Users } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { questions, announcements } from "@/lib/mock-data"
import { QuestionCard } from "@/components/community/QuestionCard"
import { AnnouncementCard } from "@/components/community/AnnouncementCard"

export default function CommunityPage() {
  const recentQuestions = questions.slice(0, 3)
  const recentAnnouncements = announcements.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-emerald-50 to-accent border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              <Users className="h-5 w-5 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">コミュニティ</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            CIT学生が質問・回答し合い、最新情報をシェアするコミュニティハブ
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Q&A Card */}
          <Card className="border-border hover:border-emerald-300 hover:shadow-md transition-all">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
                  <MessageCircle className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <h2 className="font-bold text-foreground">Q&Aコミュニティ</h2>
                  <p className="text-xs text-muted-foreground">技術的な質問・回答</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                プログラミング・数学・回路設計など、学習中の疑問を投稿して仲間から回答をもらいましょう。
              </p>
              <Button asChild className="w-full gap-2">
                <Link href="/community/questions">
                  Q&Aを見る
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Announcements Card */}
          <Card className="border-border hover:border-violet-300 hover:shadow-md transition-all">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                  <Bell className="h-5 w-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="font-bold text-foreground">お知らせ</h2>
                  <p className="text-xs text-muted-foreground">学内イベント・重要情報</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                学内イベント、ハッカソン、インターンシップ、クラブ活動など最新情報をチェック。
              </p>
              <Button asChild variant="outline" className="w-full gap-2">
                <Link href="/community/announcements">
                  お知らせを見る
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Questions */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              最近の質問
            </h2>
            <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
              <Link href="/community/questions">
                すべて見る
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {recentQuestions.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </section>

        {/* Recent Announcements */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Bell className="h-5 w-5 text-violet-600" />
              最新のお知らせ
            </h2>
            <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
              <Link href="/community/announcements">
                すべて見る
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {recentAnnouncements.map((a) => (
              <AnnouncementCard key={a.id} announcement={a} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
