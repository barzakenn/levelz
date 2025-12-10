"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Container } from "../ui/container";
export function CTASection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <Container id="contact" contentDot={true} title="CTA" description="CTA Description">

    <div id="contact" className="relative col-span-2 ">
      <div className="grid lg:grid-cols-2 gap-16 items-start py-12">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full bg-[#088528]/10 border border-[#088528]/20 text[#088528] text-sm font-medium mb-4"
          >
            צור קשר
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold textwhite mb-6 leading-tight">
            מוכנים להתחיל
            <br />
            <span className="text[#088528]">פרויקט חדש?</span>
          </h2>

          <p className="textwhite/60 text-lg leading-relaxed mb-8">
            השאירו פרטים ונחזור אליכם תוך 24 שעות עם הצעה מותאמת אישית.
            הצוות שלנו זמין לענות על כל שאלה.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="relative ">
            <div className="relative z-10 max-w-md justify-self-center bg-background rounded-xl shadow-lg p-4">
              <div className="space-y-4">
                <div>
                  <label className="block textwhite/60 text-sm mb-2">שם מלא</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/5 border border-white/10 textwhite placeholderwhite/30 focus:outline-none focus:border-[#088528]/50 focus:ring-1 focus:ring-[#088528]/50 transition-colors"
                    placeholder="הכניסו את שמכם"
                    required
                  />
                </div>
                <div className="flex gap-8 w-full items-center justify-between">
                  <div className="flex-1">
                    <label className="block textwhite/60 text-sm mb-2">אימייל</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/5 border border-white/10 textwhite placeholderwhite/30 focus:outline-none focus:border-[#088528]/50 focus:ring-1 focus:ring-[#088528]/50 transition-colors"
                      placeholder="your@email.com"
                      dir="ltr"
                      required
                    />
                  </div>

                  <div className="flex-1">
                    <label className="block textwhite/60 text-sm mb-2">טלפון</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/5 border border-white/10 textwhite placeholderwhite/30 focus:outline-none focus:border-[#088528]/50 focus:ring-1 focus:ring-[#088528]/50 transition-colors"
                      placeholder="050-000-0000"
                      dir="ltr"
                    />
                  </div>
                </div>
                <div>
                  <label className="block textwhite/60 text-sm mb-2">על מה נדבר?</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 max-h-20 rounded-xl bg-black/5 border border-white/10 textwhite placeholderwhite/30 focus:outline-none focus:border-[#088528]/50 focus:ring-1 focus:ring-[#088528]/50 transition-colors resize-none"
                    placeholder="ספרו לנו על הפרויקט שלכם..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#088528] hover:bg-[#0aa632] text-white font-semibold py-6 rounded-xl text-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(8,133,40,0.5)]"
                >
                  שלחו הודעה
                  <svg className="w-5 h-5 mr-2 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Button>
              </div>
            </div>

          </form>
        </motion.div>
      </div>
    </div>
    </Container>
  );
}

