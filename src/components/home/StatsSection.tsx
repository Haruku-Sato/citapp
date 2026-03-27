"use client"

import { motion } from "framer-motion"
import { BookOpen, MessageCircle, Users, Download } from "lucide-react"

const stats = [
  { icon: BookOpen, value: "100+", label: "学習リソース", description: "講義ノート・スライド・動画" },
  { icon: Users, value: "500+", label: "登録ユーザー", description: "CIT在学生・卒業生" },
  { icon: MessageCircle, value: "200+", label: "Q&A投稿", description: "技術的質問と回答" },
  { icon: Download, value: "2,000+", label: "ダウンロード", description: "累計リソース取得数" },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white mb-3">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm font-semibold text-white/90">{stat.label}</div>
                <div className="text-xs text-white/65 mt-0.5">{stat.description}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
