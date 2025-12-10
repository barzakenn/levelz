"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Logo } from "./ui/logo";
import { Moon, Sun } from "lucide-react";
const navItems = [
  { label: "בית", href: "#hero" },
  { label: "שירותים", href: "#services" },
  { label: "אודות", href: "#about" },
  { label: "צור קשר", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";
  // const isDark = true;

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      // className={`fixed top-0 bg-white dark:bg-black left-0 right-0 z-50 transition-all duration-300 ${isScrolled
      className={`fixed  transition-all duration-300 top-0 left-0 right-0 z-50  ${isScrolled
        ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-md dark:shadow-white/10"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-6xl mx-auto px-9 lg:px-0 py-0 ">
        <div className="flex items-center justify-between ">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            {/* <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <span className="text-3xl font-black tracking-tighter">
                <span className="text-foreground">LEVEL</span>
                <span className="text-[#088528]">Z</span>
              </span>
              <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-[#088528] to-transparent" />
            </motion.div> */}
            {/* <Image src={isDark ? lvlzLogoWhite : lvlzLogo} alt="Levelz Logo" width={120} height={80} /> */}
            <Logo width={120} height={80} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                // initial={{ opacity: 0, y: -20 }}
                // animate={{ opacity: 1, y: 0 }}
                // transition={{ delay: index * 0.1 }}
                className="relative text-sm font-medium text-foreground/70 hover:text-foreground transition-colors group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#088528] transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </nav>

          {/* CTA Button & Theme Toggle */}
          <motion.div
            // initial={{ opacity: 0 }}
            // animate={{ opacity: 1 }}
            // transition={{ delay: 0.5 }}
            className="hidden md:flex items-center gap-4"
          >
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              onClick={toggleTheme}
              size="icon"
              className=" hover:bg-black/10 dark:hover:bg-white/10  hover:text-foreground dark:hover:text-foreground"
            // className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 dark:bg-white/10 dark:hover:bg-white/20 flex items-center justify-center "
            >
              <Sun className="size-5"/>

            </Button>

            <Button
              asChild
              className="bg-[#088528] hover:bg-[#0aa632] text-white font-semibold px-6 py-2 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(8,133,40,0.5)]"
            >
              <a href="#contact">התחילו עכשיו</a>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          >
            <motion.span
              // animate={{
              //   rotate: isMobileMenuOpen ? 45 : 0,
              //   y: isMobileMenuOpen ? 6 : 0,
              // }}
              className="w-6 h-0.5 bg-foreground block"
            />
            <motion.span
              // animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
              className="w-6 h-0.5 bg-foreground block"
            />
            <motion.span
              // animate={{
              //   rotate: isMobileMenuOpen ? -45 : 0,
              //   y: isMobileMenuOpen ? -6 : 0,
              // }}
              className="w-6 h-0.5 bg-foreground block"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden  backdrop-blur-xl border-t border-border"
          >
            <nav className="flex flex-col items-center py-6 gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground/70 hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile Theme Toggle */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 text-foreground/70 hover:text-foreground transition-colors py-2"
                >
                  {isDark ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-300">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                      </svg>
                      <span>מצב לילה</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-yellow-500">
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                      </svg>
                      <span>מצב יום</span>
                    </>
                  )}
                </button>
              )}

              <Button
                asChild
                className="mt-4 bg-[#088528] hover:bg-[#0aa632] text-white font-semibold px-8 py-3 rounded-full"
              >
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                  התחילו עכשיו
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

