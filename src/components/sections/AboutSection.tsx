"use client";

import { motion } from "framer-motion";
import { Container } from "../ui/container";

export function AboutSection() {
  return (
    <Container id="7" splitHeader={false} isDotSeperator={true} title="About" description="About Description">

    <>
          {/* Content */}
          <motion.div
            className="col-span-1"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full bg-[#088528]/10 border border-[#088528]/20 text-[#088528] text-sm font-medium mb-4"
            >
              אודות Levelz
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-black mb-6 leading-tight">
              מהיחידות המובחרות
              <br />
              <span className="text-[#088528]">לפרויקט שלכם</span>
            </h2>

            <p className="dark:text-white/60 text-black/60 text-lg leading-relaxed mb-8">
              צוות Levelz מורכב ממהנדסי תוכנה מנוסים שהתחילו את דרכם ביחידות הטכנולוגיות המובחרות של צה&quot;ל. 
              הניסיון שצברנו במערכות קריטיות ומורכבות מאפשר לנו להתמודד עם כל אתגר טכנולוגי.
            </p>

            <p className="dark:text-white/60 text-black/60 text-lg leading-relaxed mb-10">
              אנחנו מביאים גישה צבאית של איכות ללא פשרות, עמידה בזמנים 
              וביצוע מושלם לכל פרויקט - בין אם מדובר בסטארטאפ קטן או ארגון גדול.
            </p>

          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative col-span-1"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="relative z-10 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border dark:border-white/10 border-black/10 p-8 backdrop-blur-xl">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500 dark:bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 dark:bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500 dark:bg-green-500" />
                  <span className="mr-4 text-white/30 text-sm font-mono">levelz-terminal</span>
                </div>

                {/* Code Content */}
                <div className="font-mono text-sm space-y-3">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-[#088528]">$</span>
                    <span className="text-white/70">levelz init --project</span>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-white/40 text-xs"
                  >
                    ✓ Initializing elite development environment...
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                    className="text-white/40 text-xs"
                  >
                    ✓ Loading AI modules...
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 }}
                    className="text-white/40 text-xs"
                  >
                    ✓ Configuring automation pipelines...
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.1 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-[#088528]">→</span>
                    <span className="text-[#088528]">Ready for deployment</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-[#088528]"
                    >
                      █
                    </motion.span>
                  </motion.div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#088528]">8200</div>
                    <div className="text-xs text-white/40">יחידה</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">99.9%</div>
                    <div className="text-xs text-white/40">אמינות</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs text-white/40">תמיכה</div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#088528]/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#088528]/10 rounded-full blur-3xl" />
            </div>
          </motion.div>
          </>
          </Container>
  );
}

