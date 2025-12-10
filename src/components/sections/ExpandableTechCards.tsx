"use client";

import ExpandableCards, {
    type Card,
} from "../smoothui/expandable-cards";
import { useState } from "react";
import { Button } from "../ui/button";
const getIconUrl = (slug: string) => `https://cdn.simpleicons.org/${slug}/${slug}`;
import { Container } from "../ui/container";
import { TextGenerateEffect } from "../ui/text-generate-effect";
const ExpandableTechCards = () => {
    const [selected, setSelected] = useState<number | null>(null);

    const demoCards: Card[] = [
        {
            id: 1,
            title: "פיתוח אתרים",
            image: getIconUrl("react"),
            content:
                "אנחנו בונים אתרים מודרניים, מהירים ומותאמים לכל מכשיר. מאתרי תדמית ועד חנויות אונליין מורכבות - עם טכנולוגיות מתקדמות כמו React ו-Next.js.",
            author: {
                name: "Levelz",
                role: "Web Development",
                image: getIconUrl("nextdotjs"),
            },
        },
        {
            id: 2,
            title: "פיתוח תוכנה",
            image: getIconUrl("appstore"),
            content:
                "פיתוח מערכות תוכנה מותאמות אישית לצרכי העסק שלכם. מאפליקציות מובייל ועד מערכות ניהול מורכבות - פתרונות טכנולוגיים שמניעים את העסק קדימה.",
            author: {
                name: "Levelz",
                role: "Software Development",
                image: getIconUrl("typescript"),
            },
        },
        {
            id: 3,
            title: "אוטומציות",
            image: getIconUrl("zapier"),
            content:
                "חיסכון בזמן ומשאבים עם אוטומציה חכמה של תהליכים עסקיים. אינטגרציות בין מערכות, בוטים, וזרימות עבודה אוטומטיות שמייעלות את הפעילות שלכם.",
            author: {
                name: "Levelz",
                role: "Automation Solutions",
                image: getIconUrl("n8n"),
            },
        },
        {
            id: 4,
            title: "שירותי ענן ואבטחה",
            image: getIconUrl("isc2"),
            content:
                "תשתיות ענן מאובטחות וסקיילביליות לעסק שלכם. ניהול שרתים, אבטחת מידע, גיבויים ופתרונות DevOps מתקדמים עם AWS, Azure ו-Google Cloud.",
            author: {
                name: "Levelz",
                role: "Cloud & Security",
                image: getIconUrl("googlecloud"),
            },
        },
        {
            id: 5,
            title: "סוכני AI",
            image: getIconUrl("whatsapp"),
            content:
                "תשתיות ענן מאובטחות וסקיילביליות לעסק שלכם. ניהול שרתים, אבטחת מידע, גיבויים ופתרונות DevOps מתקדמים עם AWS, Azure ו-Google Cloud.",
            author: {
                name: "Levelz",
                role: "Cloud & Security",
                image: getIconUrl("googlecloud"),
            },
        },
        {
            id: 6,
            title: "ניהול קמפיינים ממומנים & PPC",
            image: getIconUrl("googleads"),
            content:
                "תשתיות ענן מאובטחות וסקיילביליות לעסק שלכם. ניהול שרתים, אבטחת מידע, גיבויים ופתרונות DevOps מתקדמים עם AWS, Azure ו-Google Cloud.",
            author: {
                name: "Levelz",
                role: "Cloud & Security",
                image: getIconUrl("googlecloud"),
            },
        },
    ];

    return (
        <Container headerContent={<TextGenerateEffectBlock />} id="4" isDotSeperator={true} headerContentDot={true} title="Expandable Tech Cards" description="Expandable Tech Cards Description">

            <div className="col-span-2 w-full gap-4 flex-col flex sm:flex-row items-start justify-center mx-auto overflow-hidden">
                <div className="col-span-1 flex flex-col text-right min-w-1/2 ">
                    <div className="pt-4 pb-0">
                        <h1 className="text-2xl mb-4 font-bold">כל הכלים בבית אחד</h1>
                        <p className="text-sm text-gray-500">אנחנו משתמשים בטכנולוגיות המתקדמות ביותר כדי לבנות פתרונות חזקים וסקיילביליים לכם</p>
                        <p className="text-sm text-gray-500">מאתרים עד מערכות ניהול מורכבות, מאפליקציות מובייל ועד מערכות אוטומציה</p>
                        <p className="text-sm text-gray-500">אנחנו מספקים מגוון רחב של שירותי פיתוח ואינגרציה מתקדמים, המותאמים לצרכים הייחודיים של כל לקוח</p>
                        <div className="pt-8">
                            <Button variant="secondary">לתיאום שיחת ייעוץ</Button>
                        </div>
                    </div>
                </div>
                <div className="col-span-1 w-full md:max-w-1/2 overflow-x-hidden ">
                    <ExpandableCards
                        cards={demoCards}
                        cardClassName=""
                        onSelect={setSelected}
                        selectedCard={selected}
                    />
                </div>
            </div>
        </Container>
    );
};

export default ExpandableTechCards;




export function TextGenerateEffectBlock() {
    const words = `We Make Tech for brands
`;
    return <TextGenerateEffect words={words} />;
}