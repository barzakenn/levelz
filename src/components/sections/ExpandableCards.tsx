"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
export function ExpandableCardDemo() {
  const [active, setActive] = useState<(typeof cards)[number] | boolean | null>(
    null
  );
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <Container id="5" contentDot={true} splitHeader={false} title="Expandable Cards" description="Expandable Cards Description">

    <div className="col-span-2">
      <AnimatePresence>
        {active && typeof active === "object" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && typeof active === "object" ? (
          <div className="fixed inset-0  grid place-items-center z-[100]">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
                transition: {
                  duration: 0.05,
                },
              }}
              className="flex absolute top-2 right-2 lg:hidden items-center justify-center bg-white rounded-full h-6 w-6"
              onClick={() => setActive(null)}
            >
              <CloseIcon />
            </motion.button>
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="w-full max-w-[500px]  h-full md:h-fit md:max-h-[90%]  flex flex-col bg-white dark:bg-neutral-900 sm:rounded-3xl overflow-hidden"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                <img
                  width={200}
                  height={200}
                  src={active.src}
                  alt={active.title}
                  className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                />
              </motion.div>

              <div>
                <div className="flex justify-between items-start p-4">
                  <div className="">
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-medium text-neutral-700 dark:text-neutral-200 text-base"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active.description}-${id}`}
                      className="text-neutral-600 dark:text-neutral-400 text-base"
                    >
                      {active.description}
                    </motion.p>
                  </div>

                  <motion.a
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    href={active.ctaLink}
                    target="_blank"
                    className="px-4 py-3 text-sm rounded-full font-bold bg-green-500 text-white"
                  >
                    {active.ctaText}
                  </motion.a>
                </div>
                <div className="pt-4 relative px-4">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400 [mask:linear-gradient(to_bottom,white,white,transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                  >
                    {typeof active.content === "function"
                      ? active.content()
                      : active.content}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      <div className="flex flex-col ">
        <div className="flex flex-col text-center  min-w-1/2 sm:min-w-1/3 p-4 px-0">
          <div className="pt-4 pb-0">
            <h1 className="text-2xl mb-4 font-bold">הפרוייקטים שלנו</h1>
            <p className="text-sm text-gray-500">מבחר פרוייקטים שלנו בטכנולוגיות מתקדמות</p>
            <p className="text-sm text-gray-500">אתרים,תוכנות ואוטומציות שמשרתים כל יום אלפי משתמשים</p>
          </div>
        </div>
        {/* cards section */}
        <ul className="w-full grid grid-cols-1 md:grid-cols-4 items-start gap-4">
          {cards.map((card, index) => (
            <motion.div
              layoutId={`card-${card.title}-${id}`}
              key={card.title}
              onClick={() => setActive(card)}
              className="p-4 flex shadowlg flex-col bgbackground dark:bg-neutral-900 rounded-xl cursor-pointer"
            >
              <div className="flex gap-4 flex-col  w-full">
                <motion.div layoutId={`image-${card.title}-${id}`}>
                  <img
                    width={100}
                    height={100}
                    src={card.src}
                    alt={card.title}
                    className="h-60 w-full  rounded-lg object-cover object-top"
                  />
                </motion.div>
                <div className="flex justify-center items-center flex-col">
                  <motion.h3
                    layoutId={`title-${card.title}-${id}`}
                    className="font-medium text-neutral-800 dark:text-neutral-200 text-center md:text-left text-base"
                  >
                    {card.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${card.description}-${id}`}
                    className="text-neutral-600 dark:text-neutral-400 text-center md:text-left text-base"
                  >
                    {card.description}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </ul>
        <div className="pt-8 flex items-center justify-center">
          <Button variant="secondary">לתיאום שיחת ייעוץ</Button>
        </div>
      </div>
    </div>
    </Container>
  );
}

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};

const cards = [
  {
    description: "פלטפורמת SaaS",
    title: "מערכת ניהול לוגיסטי",
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    ctaText: "פרטים",
    ctaLink: "#contact",
    content: () => {
      return (
        <p>
          פיתחנו מערכת ניהול לוגיסטי מתקדמת עבור חברת הובלות מובילה בישראל.
          המערכת כוללת מעקב GPS בזמן אמת, אופטימיזציה של מסלולים באמצעות AI,
          וממשק ניהול אינטואיטיבי. <br /> <br />
          התוצאות: חיסכון של 30% בזמני משלוח, הפחתה של 25% בעלויות דלק,
          ושיפור משמעותי בשביעות רצון הלקוחות. המערכת מנהלת כיום מעל 500 משלוחים ביום.
        </p>
      );
    },
  },
  {
    description: "סוכן AI חכם",
    title: "בוט שירות לקוחות",
    src: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=800&auto=format&fit=crop",
    ctaText: "פרטים",
    ctaLink: "#contact",
    content: () => {
      return (
        <p>
          פיתחנו סוכן AI מתקדם לשירות לקוחות עבור רשת קמעונאית גדולה.
          הבוט מסוגל לטפל ב-80% מהפניות באופן עצמאי, תומך בעברית ואנגלית,
          ומשתלב עם מערכות ה-CRM הקיימות. <br /> <br />
          התוצאות: הפחתה של 60% בזמני המתנה, חיסכון של מיליוני שקלים בשנה
          בעלויות תפעול, וזמינות 24/7 ללקוחות.
        </p>
      );
    },
  },
  {
    description: "אפליקציית מובייל",
    title: "אפליקציית פיטנס",
    src: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop",
    ctaText: "פרטים",
    ctaLink: "#contact",
    content: () => {
      return (
        <p>
          פיתחנו אפליקציית פיטנס מתקדמת לסטארטאפ ישראלי מצליח.
          האפליקציה כוללת תוכניות אימון מותאמות אישית, מעקב התקדמות,
          אינטגרציה עם שעוני חכמים, וקהילה חברתית פעילה. <br /> <br />
          התוצאות: מעל 100,000 הורדות בחצי שנה, דירוג 4.8 בחנויות האפליקציות,
          וגיוס סבב A מוצלח בעקבות ההצלחה.
        </p>
      );
    },
  },
  {
    description: "מערכת אוטומציה",
    title: "אוטומציית תהליכים עסקיים",
    src: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=800&auto=format&fit=crop",
    ctaText: "פרטים",
    ctaLink: "#contact",
    content: () => {
      return (
        <p>
          בנינו מערכת אוטומציה מקיפה לחברת ביטוח גדולה שאיחדה תהליכים
          מרובים למערכת אחת חכמה. המערכת כוללת עיבוד מסמכים אוטומטי,
          זיהוי הונאות באמצעות ML, ואינטגרציה מלאה עם המערכות הקיימות. <br /> <br />
          התוצאות: קיצור זמני טיפול בתביעות ב-70%, חיסכון של 40% בעלויות תפעול,
          ושיפור משמעותי ביכולת זיהוי הונאות.
        </p>
      );
    },
  },
];
