import Link from "next/link"
import { BookOpen, Users, GraduationCap, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                CIT
              </div>
              <span className="font-bold text-foreground">Engineering Platform</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              千葉工業大学学生のための
              <br />
              総合エンジニアリングプラットフォーム
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-sm mb-3 text-foreground">プラットフォーム</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/resources"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  学習リソース
                </Link>
              </li>
              <li>
                <Link
                  href="/community/questions"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Users className="h-3.5 w-3.5" />
                  Q&Aコミュニティ
                </Link>
              </li>
              <li>
                <Link
                  href="/community/announcements"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  お知らせ
                </Link>
              </li>
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h3 className="font-semibold text-sm mb-3 text-foreground">関連リンク</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.it-chiba.ac.jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  千葉工業大学 公式サイト
                </a>
              </li>
              <li>
                <a
                  href="https://www.it-chiba.ac.jp/institutes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  学部・大学院情報
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-6" />

        <p className="text-center text-xs text-muted-foreground">
          © 2026 CIT Engineering Platform. 千葉工業大学学生プロジェクト
        </p>
      </div>
    </footer>
  )
}
