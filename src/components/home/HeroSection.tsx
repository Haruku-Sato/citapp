"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, Users, ArrowRight, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent py-20 sm:py-28">
      {/* Background decoration */}
      <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(29, 111, 216, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm text-primary font-medium mb-6"
          >
            <Cpu className="h-3.5 w-3.5" />
            千葉工業大学 学生向けプラットフォーム
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6"
          >
            エンジニアリングの
            <br />
            <span className="text-primary">学びをつなぐ</span>プラットフォーム
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10"
          >
            学習リソースの共有から技術的な質問・回答、学内イベントのお知らせまで。
            <br className="hidden sm:block" />
            CITのエンジニアリング学習をサポートする総合プラットフォームです。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="gap-2 px-8">
              <Link href="/resources">
                <BookOpen className="h-4 w-4" />
                学習リソースを見る
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 px-8">
              <Link href="/community">
                <Users className="h-4 w-4" />
                コミュニティへ参加
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
