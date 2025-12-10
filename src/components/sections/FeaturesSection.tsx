"use client";
import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconBrandAndroid,
  IconBrandAws,
  IconBrandGoogle,
  IconBrandOpenai,
  IconBrandWindows,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
  IconBrandApple,
  IconBrandMeta,
  IconBrandNetflix,
  IconBrandSpotify,
  IconBrandTwitch,
  IconBrandGithub,
  IconBrandDocker,
  IconBrandReact,
  IconBrandVue,
  IconBrandAngular,
  IconBrandNodejs
} from "@tabler/icons-react";
import { Container } from "../ui/container";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";
export function FeaturesSectionDemo() {
  const features = [
    {
      title: "רקע צבאי מובחר",
      description:
        "בוגרי יחידות העילית הטכנולוגיות של צה\"ל - 8200, מצפ\"ן ויחידות מיוחדות נוספות.",
      icon: <IconTerminal2 />,
    },
    {
      title: "פיתוח מהיר",
      description:
        "מתודולוגיית Agile עם ספרינטים קצרים ומשלוחים תכופים. מ-MVP לפרודקשן בזמן שיא.",
      icon: <IconEaseInOut />,
    },
    {
      title: "Full-Stack מלא",
      description:
        "שליטה מלאה בכל שכבות הפיתוח - מ-Frontend מתקדם ועד Backend סקיילבילי וענן.",
      icon: <IconCurrencyDollar />,
    },
    {
      title: "מומחיות AI",
      description: "פיתוח סוכנים חכמים, אינטגרציית LLMs ופתרונות Machine Learning מותאמים אישית.",
      icon: <IconCloud />,
    },
    {
      title: "ליווי אישי",
      description: "צוות מסור הזמין עבורכם בכל שלב - מאפיון ועד תמיכה לאחר העלייה לאוויר.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "עמידה בזמנים",
      description:
        "משמעת צבאית בניהול פרויקטים - דדליינים קדושים ואספקה בזמן מובטחת.",
      icon: <IconHelp />,
    },
    {
      title: "איכות ללא פשרות",
      description:
        "תהליכי QA קפדניים, Code Review מחמירים ובדיקות אוטומטיות מקיפות.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "שותפות אמיתית",
      description: "לא רק ספקים - שותפים להצלחה שלכם. הצלחת הלקוח היא המדד היחיד שלנו.",
      icon: <IconHeart />,
    },
  ];

  const featuredIcons =
    <div className="flex flex-1 justify-center gap-4 items-center">
      <IconBrandOpenai className="size-10" />
      <IconBrandAws className="size-10" />
      <IconBrandGoogle className="size-10" />
      <IconBrandAndroid className="size-10" />
      <IconBrandWindows className="size-10" />
    </div>
  const icons = [
    IconBrandAws,
    IconBrandGoogle,
    IconBrandAndroid,
    IconBrandWindows,
    IconBrandApple,
    IconBrandMeta,
    IconBrandOpenai,
    IconBrandAws,
    IconBrandGoogle,
    IconBrandAndroid,
    IconBrandWindows,
    IconBrandApple,
    IconBrandMeta,
    IconBrandNetflix,
    IconBrandSpotify,
    IconBrandTwitch,
    IconBrandGithub,
    IconBrandDocker,
    IconBrandReact,
    IconBrandVue,
    IconBrandAngular,
    IconBrandNodejs,
    IconBrandAws,
    IconBrandGoogle,
    IconBrandAndroid,
    IconBrandWindows,
    IconBrandApple,
    IconBrandMeta,
  ];

  const featuredIconsScrollable = (
    <div className="flex flex-1 justify-center items-center overflow-hidden">
      <div
        className="flex inline-flex gap-16  animate-scroll"
      >
        {icons.map((Icon, index) => (
          <Icon key={`first-${index}`} className="size-10 flex-shrink-0" />
        ))}

      </div>
    </div>
  );


  return (
    <Container
      // headerContentDot={true}
      headerContent={featuredIconsScrollable}
      contentDot={true}
      id="1" title="Features"
      description="Features Description"
      HeaderIcon={<IconCloud className="size-5 text-secondary" />}>
      <div className="col-span-2">
        <div className="flex no-scrollbar bgbackground darkbg-neutral-900  overflow-scroll  sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  relative z-10 ">
          {features.map((feature, index) => (
            <Feature key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </Container>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "min-w-[240px] flex flex-col lg:border-r  py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-[#088528] darktext-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-green-500 dark:group-hover/feature:bg-green-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};
