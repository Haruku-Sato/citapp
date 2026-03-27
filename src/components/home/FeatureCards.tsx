"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, MessageCircle, Bell, ArrowRight, FileText, Video, Link2 } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const features = [
  {
    icon: BookOpen,
    title: "学習リソース",
    description:
      "講義ノート・スライド・過去問・チュートリアルを学科・科目別に整理して共有。必要な教材をすばやく見つけられます。",
    href: "/resources",
    color: "text-blue-600",
    bg: "bg-blue-50",
    subItems: [
      { icon: FileText, label: "PDF・ノート" },
      { icon: Video, label: "動画・スライド" },
      { icon: Link2, label: "外部リンク" },
    ],
  },
  {
    icon: MessageCircle,
    title: "Q&Aコミュニティ",
    description:
      "プログラミング・数学・回路設計など技術的な疑問を投稿して、先輩や仲間からの回答を得られます。",
    href: "/community/questions",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    subItems: [
      { icon: MessageCircle, label: "質問・回答" },
      { icon: BookOpen, label: "タグ検索" },
      { icon: ArrowRight, label: "解決済みマーク" },
    ],
  },
  {
    icon: Bell,
    title: "お知らせ",
    description:
      "学内イベント・ハッカソン・インターンシップ・クラブ活動など最新情報をいち早くチェック。",
    href: "/community/announcements",
    color: "text-violet-600",
    bg: "bg-violet-50",
    subItems: [
      { icon: Bell, label: "重要なお知らせ" },
      { icon: BookOpen, label: "学術情報" },
      { icon: MessageCircle, label: "イベント情報" },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function FeatureCards() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-foreground mb-4">主な機能</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            CITエンジニアリングプラットフォームが提供する3つのコア機能
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div key={feature.href} variants={itemVariants}>
                <Link href={feature.href} className="block h-full group">
                  <Card className="h-full border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <CardHeader className="pb-4">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                        {feature.description}
                      </p>
                      <div className="space-y-2">
                        {feature.subItems.map((sub) => {
                          const SubIcon = sub.icon
                          return (
                            <div
                              key={sub.label}
                              className="flex items-center gap-2 text-xs text-muted-foreground"
                            >
                              <SubIcon className={`h-3.5 w-3.5 ${feature.color}`} />
                              {sub.label}
                            </div>
                          )
                        })}
                      </div>
                      <div className={`flex items-center gap-1 mt-5 text-sm font-medium ${feature.color}`}>
                        詳しく見る
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
