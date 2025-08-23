// src/components/common/StickyTeaser.tsx
"use client";

import {useEffect, useState} from "react";
import Image from "next/image";
import StartQuestionnaireButton from "@/components/home/StartQuestionnaireButton";

type Props = { teaser: string };

export default function StickyTeaser({teaser}: Props) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = document.getElementById("hero-sentinel");
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => setVisible(!entry.isIntersecting),
            {threshold: 0}
            // در صورت نیاز، زودتر/دیرتر ظاهر شود:
            // { rootMargin: "-80px 0px 0px 0px" }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    if (!visible) return null;

    return (
        <div
            className="
        fixed z-50
        top-0 left-0 right-0
        md:top-auto md:bottom-6 md:left-6 md:right-auto
      "
        >
            <div className="mx-auto px-3 md:mx-0 md:px-0 w-full md:w-auto mt-2 md:mt-0">
                <div
                    className="
            relative
            rounded-xl border border-black/5 bg-white/90 backdrop-blur
            shadow-[0_8px_20px_rgba(0,110,220,0.12)]
            p-2
            w-full md:w-[min(20rem,70vw)]
         "
                >
                    <div className="absolute -top-3 -right-2">
                        <Image src="/starBlue.svg" width={20} height={20} alt="star"/>
                    </div>
                    <div className="absolute top-0 right-2">
                        <Image src="/starBlue.svg" width={15} height={20} alt="star"/>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <h3 className="flex-1 font-modam text-sm font-bold">{teaser}</h3>
                        <div className="flex-1 flex justify-end">
                            <StartQuestionnaireButton/>
                        </div>
                    </div>
                </div>
            </div>

            {/* Safe areas for notches */}
            <div className="block md:hidden h-[env(safe-area-inset-top)]"/>
            <div className="hidden md:block h-[env(safe-area-inset-bottom)]"/>
        </div>
    );
}
