"use client";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import Image from "next/image";
import lvlzLogo from "../../../public/levelz-black.png";
import lvlzLogoWhite from "../../../public/levelz-white.png";
import { useState } from "react";
export function Logo({width,height}: {width: number,height: number}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Image src={isDark ? lvlzLogoWhite : lvlzLogo} alt="Levelz Logo" width={width} height={height} />
  );
}