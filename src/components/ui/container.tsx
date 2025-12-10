"use client";
import { useTheme } from "next-themes";
import { DottedGlowBackground } from "./dotted-glow-background";
import { useEffect, useState } from "react";
export const Container = ({ headerContentDot = false, headerTitleDot = false, contentDot = false, isDotSeperator = false, headerContent, splitHeader = true, id, children, title = "", description = "", HeaderIcon }: { headerContentDot?: boolean, headerTitleDot?: boolean, contentDot?: boolean, isDotSeperator?: boolean, headerContent?: React.ReactNode, splitHeader?: boolean, id: string, children: React.ReactNode, title?: string, description?: string, HeaderIcon?: React.ReactNode }) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);
    if (!mounted) return null;
    return (
        <>
            <div className="w-full h-full border-y-1 px-9 lg:px-32 mt-0  overflow-hidden">
                <div className="flex  w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 border-x-1">
                    <div className="flex-1 flex flex-col gap-1  p-4 relative">
                        <div className="flex gap-4 items-center">
                            {HeaderIcon}
                            {id && <h1 className="text-sm font-bold">[ 7 / <span className="text-secondary">{id}</span> ]</h1>}
                            {/* <h1 className="text-md font-bold text-right ">{title}</h1> */}
                            <h1 className="text-sm font-bold">{description}</h1>
                        </div>
                        <div className="">
                            <p className="text-sm text-gray-500">this is where we explain a little bit about the section</p>
                        </div>
                        {headerTitleDot && <DottedGlowBackground
                            className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
                            opacity={isDark ? 0.7 : 0.3}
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
                        />}
                    </div>
                    {splitHeader && <div className="flex-1 border-t md:border-t-0 flex flex-col gap-1  p-4 border-r-0  md:border-r-1 relative">
                            {headerContent}
                        {/* {headerContentDot && <DottedGlowBackground
                            className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
                            opacity={1}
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
                        />} */}

                    </div>}
                </div>
            </div>
            <div className="w-full h-full border-b-1 px-9 lg:px-32">
                <div className="relative flex p-4 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 border-x-1">
                    {children}
                    {/* {contentDot && <DottedGlowBackground
                        className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
                        opacity={isDark ? 0.7 : 0.25}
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
                    />} */}
                </div>
            </div>
            <Seperator isDotSeperator={isDotSeperator} />
        </>
    )
}


const Seperator = ({ isDotSeperator = false }: { isDotSeperator: boolean }) => {
    return (
        <div className="w-full h-[6rem]  border-y-1 px-9 lg:px-32">
            <div className="relative flex p-4 h-full w-full max-w-7xl mx-auto grid grid-cols-2 gap-8 border-x-1">
                {/* {isDotSeperator && <DottedGlowBackground
                    className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
                    opacity={1}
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
                />} */}
            </div>
        </div>
    )
}