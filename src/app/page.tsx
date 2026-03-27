import { HeroSection } from "@/components/home/HeroSection"
import { FeatureCards } from "@/components/home/FeatureCards"
import { StatsSection } from "@/components/home/StatsSection"
import { resources, announcements } from "@/lib/mock-data"
import { ResourceCard } from "@/components/resources/ResourceCard"
import { AnnouncementCard } from "@/components/community/AnnouncementCard"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  const latestResources = resources.slice(0, 3)
  const latestAnnouncements = announcements.slice(0, 3)

  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeatureCards />

      {/* Latest Resources */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">新着リソース</h2>
              <p className="text-muted-foreground text-sm mt-1">最近アップロードされた学習資料</p>
            </div>
            <Button asChild variant="outline" size="sm" className="gap-1">
              <Link href="/resources">
                すべて見る
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">最新のお知らせ</h2>
              <p className="text-muted-foreground text-sm mt-1">学内イベント・学術情報など</p>
            </div>
            <Button asChild variant="outline" size="sm" className="gap-1">
              <Link href="/community/announcements">
                すべて見る
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {latestAnnouncements.map((announcement) => (
              <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-accent border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            コミュニティに参加して学びを加速させよう
          </h2>
          <p className="text-muted-foreground mb-8">
            分からないことを質問したり、自分の知識をリソースとして共有したり、
            仲間と一緒に学習環境を育てていきましょう。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/community/questions">質問してみる</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/resources">リソースを探す</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
