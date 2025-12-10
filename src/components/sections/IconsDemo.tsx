import { IconCloud } from "../ui/icon-cloud"
import { Button } from "../ui/button"
import { BorderBeam } from "../ui/border-beam"
import { DottedGlowBackground } from "../ui/dotted-glow-background"
import { Container } from "../ui/container"
import { EncryptedText } from "../ui/encrypted-text"
const slugs = [
    // Core Web & Frontend
    "react",
    "nextdotjs",
    "vuedotjs",
    "solid",
    "tailwindcss",
    "bootstrap",
    "materialdesign",
    "shadcnui",

    // Mobile & Cross-Platform
    "expo",
    "flutter",
    "swift",
    "kotlin",

    // JavaScript Ecosystem
    "nestjs",
    "nodedotjs",
    "bun",
    "vite",
    "webpack",

    // Backend / Databases
    "express",
    "fastapi",
    "django",
    "laravel",
    "prisma",
    "mongodb",
    "postgresql",
    "mysql",
    "redis",
    "supabase",
    "planetscale",

    // Cloud Platforms
    "vercel",
    "googlecloud",
    "cloudflare",
    "digitalocean",

    // AI & LLMs
    "openrouter",
    "anthropic",
    "huggingface",
    "langchain",


    // DevOps / CI/CD
    "docker",
    "kubernetes",
    "terraform",
    "ansible",
    "githubactions",
    "circleci",
    "gitlab",
    "jenkins",

    // Automation (Make, Zapier)
    "zapier",
    "make",

    // Tools / Editors
    "intellijidea",
    "androidstudio",
    "postman",
    "figma",
    "notion",

    // Version Control
    "git",
    "github",
    "gitlab",
    "bitbucket",

    // Testing
    "jest",
    "cypress",
    "testinglibrary",

    // Analytics / Monitoring
    "sentry",
    "newrelic",
    "datadog",
    "grafana",

    // Payments / Infra
    "stripe",

    // Social APIs / Auth
    "auth0",
    "firebase"
]


export function IconCloudDemo() {
    const images = slugs.map(
        (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
    )

    return (
        <Container id="2"
            isDotSeperator={true}
            title="Icons"
            headerContent={
                <div className="h-full flex items-center ">
            <EncryptedText
                className="text-md font-bold"
                text="מומחים לאבטחת מידע"
                encryptedClassName="text-neutral-500"
                revealedClassName="dark:text-white text-black"
                revealDelayMs={50}
            />
            </div>
        }
            description="Icons Description" >
            <>
                {/* Text Side */}
                <div className="col-span-1 flex flex-col gap-2  text-right">
                    <h1 className="text-2xl font-bold mb-2">שליטה בכל הכלים</h1>
                    <p className="text-sm text-gray-500">אנחנו משתמשים בטכנולוגיות המתקדמות ביותר כדי לבנות פתרונות חזקים וסקיילביליים לכם</p>
                    <p className="text-sm text-gray-500">אנחנו מספקים מגוון רחב של שירותי פיתוח ואינגרציה מתקדמים, המותאמים לצרכים הייחודיים של כל לקוח</p>
                    <p className="text-sm text-gray-500">מאתרים עד מערכות ניהול מורכבות, מאפליקציות מובייל ועד מערכות אוטומציה</p>
                    <div className="pt-12 flex gap-4">
                        <Button variant={"outline"}> קרא עוד</Button>
                        <Button variant={"secondary"}>לתיאום שיחת ייעוץ</Button>
                    </div>
                </div>

                {/* Icon Side */}
                <div className="col-span-1 relative bgbackground shdadow2xl darkbg-neutral-900 rounded-lg shadow2xl  relative flex  justify-center ">
                    <IconCloud images={images} />
                    <BorderBeam
                        duration={6}
                        delay={3}
                        size={400}
                        borderWidth={2}
                        className="from-transparent via-emerald-300 to-transparent" />
                    <DottedGlowBackground
                        className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
                        opacity={0.3}
                        gap={10}
                        radius={1.6}
                        colorLightVar="--color-neutral-500"
                        glowColorLightVar="--color-neutral-600"
                        colorDarkVar="--color-neutral-500"
                        glowColorDarkVar="--color-sky-800"
                        backgroundOpacity={0}
                        speedMin={0.3}
                        speedMax={1.6}
                        speedScale={1}
                    />
                </div>
            </>
        </Container>
    )
}
