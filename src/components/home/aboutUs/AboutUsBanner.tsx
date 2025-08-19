// src/components/home/aboutUs/AboutUsBanner.tsx
"use client";

import Image from "next/image";
import React from "react";
import { getStr, isRecord } from "@/utils/functions";

interface AboutUsBannerProps {
    data?: unknown;
}

export default function AboutUsBanner({ data }: AboutUsBannerProps) {
    const section = isRecord(data) ? data : {};
    const title = getStr(section, "hero_title", "همه چیز درباره توریلو");
    const subtitle = getStr(
        section,
        "hero_subtitle",
        "در توریلو باور داریم که هر آدمی سبک سفر مخصوص خودش رو داره؛ یکی دنبال هیجان و کشف جاهای ناشناخته‌ست."
    );

    return (
        <section className="relative isolate">
            {/* لایهٔ آبی + موج پس‌زمینه */}
            <div className="h-60 rounded-b-3xl bg-[url('/aboutUsBg.svg')] bg-cover bg-center flex items-center justify-center">
                <div className="relative text-center text-white">
                    <div className="mx-auto mb-1 w-4">
                        <div className="absolute -top-4 left-0">
                            <Image src="/starWhite.svg" width={12} height={20} alt="star" priority />
                        </div>
                        <div className="absolute top-0 -left-4">
                            <Image src="/starWhite.svg" width={18} height={20} alt="star" priority />
                        </div>
                    </div>
                    <h1 className="font-modam text-2xl font-bold sm:text-4xl">{title}</h1>
                </div>
            </div>

            <div className="absolute left-1/2 top-[calc(100%-3rem)] w-[90%] max-w-2xl -translate-x-1/2">
                <div className="rounded-xl bg-white p-5 text-center shadow-lg">
                    <p className="text-[1rem] leading-7 font-medium">{subtitle}</p>
                </div>
            </div>
        </section>
    );
}
