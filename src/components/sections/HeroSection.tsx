"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SparklesCore } from "@/components/ui/sparkles";
import { Logo } from "../ui/logo";
import { useTheme } from "next-themes";
import { DottedGlowBackground } from "../ui/dotted-glow-background";
import { useEffect, useState } from "react";
export function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;
  return (
    <div className="relative">
      <div className="h-[45rem] relative w-full  flex flex-col items-center justify-center overflow-hidden rounded-md px-6 lg:px-0">



        <Logo width={160} height={240} />
        <h2 className={`${isDark ? "text-gradient" : "text-secondary"} md:text-4xl text-xl lg:text-6xl font-bold text-center dark:text-white text-black relative z-20`}>
          בית תוכנה מתקדם
        </h2>
        <div className="w-[40rem] h-10 relative mt-4">

          <div className="absolute animate-pulse inset-x-20 top-0 bg-gradient-to-r from-transparent via-emerald-500 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute animate-pulse inset-x-20 top-0 bg-gradient-to-r from-transparent via-teal-500 to-transparent h-px w-3/4" />
          <div className="absolute animate-pulse inset-x-60 top-0 bg-gradient-to-r from-transparent via-green-500 to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute animate-pulse inset-x-60 top-0 bg-gradient-to-r from-transparent via-green-500 to-transparent h-px w-1/4" />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl textwhite/60 max-w-2xl mx-auto mb-12 leading-relaxed text-center"
        >
          אנחנו מביאים את הטכנולוגיה הצבאית המתקדמת ביותר לעולם העסקי.
          פיתוח תוכנה, פתרונות AI ואוטומציות - הכל מתוך ניסיון מהשטח.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          <Button
            asChild
            size="lg"
            className="bg-[#088528] hover:bg-[#0aa632] textwhite font-semibold px-8 py-6 rounded-full text-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(8,133,40,0.5)] hover:scale-105"
          >
            <a href="#contact">בואו נדבר</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="borderwhite/20 bgwhite/5 hover:bgwhite/10 textwhite font-semibold px-8 py-6 rounded-full text-lg transition-all duration-300"
          >
            <a href="#services">גלו את השירותים שלנו</a>
          </Button>
        </motion.div>

      </div>

      {/* <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
        opacity={isDark ? 0.7 : 0.3}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.1}
        speedMax={0.3}
        speedScale={0.5}
      /> */}
    </div>
  )
}

