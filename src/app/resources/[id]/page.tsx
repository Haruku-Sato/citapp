import { notFound } from "next/navigation"
import Link from "next/link"
import {
  FileText,
  Presentation,
  Video,
  Link2,
  Download,
  User,
  Calendar,
  ArrowLeft,
  BookOpen,
} from "lucide-react"
import { resources } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ResourceCard } from "@/components/resources/ResourceCard"

const fileTypeConfig = {
  pdf: { icon: FileText, label: "PDF資料", color: "text-red-500 bg-red-50" },
  slide: { icon: Presentation, label: "スライド", color: "text-orange-500 bg-orange-50" },
  video: { icon: Video, label: "動画", color: "text-purple-500 bg-purple-50" },
  link: { icon: Link2, label: "外部リンク", color: "text-blue-500 bg-blue-50" },
}

const categoryLabel = {
  programming: "プログラミング",
  math: "数学",
  circuit: "回路・電子",
  design: "デザイン",
  other: "その他",
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function ResourceDetailPage({ params }: Props) {
  const { id } = await params
  const resource = resources.find((r) => r.id === id)

  if (!resource) {
    notFound()
  }

  const fileType = fileTypeConfig[resource.fileType]
  const FileIcon = fileType.icon

  const related = resources
    .filter((r) => r.id !== resource.id && r.category === resource.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <Button asChild variant="ghost" size="sm" className="gap-1 mb-6 text-muted-foreground">
          <Link href="/resources">
            <ArrowLeft className="h-4 w-4" />
            リソース一覧に戻る
          </Link>
        </Button>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${fileType.color}`}>
            <FileIcon className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge>{categoryLabel[resource.category]}</Badge>
              <Badge variant="outline">{fileType.label}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-foreground leading-snug">{resource.title}</h1>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <p className="text-muted-foreground leading-relaxed mb-6">{resource.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded-md px-2.5 py-1 text-sm bg-accent text-accent-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <Separator className="mb-6" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground mb-1">科目</p>
                <p className="font-medium">{resource.subject}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <User className="h-3 w-3" />
                  投稿者
                </p>
                <p className="font-medium">{resource.author}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  投稿日
                </p>
                <p className="font-medium">{resource.uploadedAt}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Download className="h-3 w-3" />
                  ダウンロード
                </p>
                <p className="font-medium">{resource.downloads} 回</p>
              </div>
            </div>

            <div className="mt-6">
              <Button className="gap-2 w-full sm:w-auto">
                <Download className="h-4 w-4" />
                ダウンロード / アクセス
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              関連リソース
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
