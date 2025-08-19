// src/components/home/aboutUs/HistorySection.tsx
"use client";

import Image from "next/image";
import React from "react";
import { getStr, isRecord } from "@/utils/functions";

interface HistorySectionProps {
    data?: unknown;
}

export default function HistorySection({ data }: HistorySectionProps) {
    const section = isRecord(data) ? data : {};

    const title = getStr(section, "history_title", "تاریخچه توریلو");
    const subtitle = getStr(
        section,
        "history_subtitle",
        "در این تور، هر روز با یک برنامه دقیق و از پیش‌طراحی‌شده همراه خواهی بود؛ برنامه‌ای که با دقت و توجه به جزئیات چیده شده تا همه فرصت کشف و لذت‌بردن از جاذبه‌های اصلی مقصد رو داشته باشی، هم تجربه‌های خاص و منحصربه‌فردی رو تجربه کنی که معمولاً در سفرهای شخصی از دست می‌رن.\nبازدید از بناهای دیدنی تاریخی یا طبیعی، فعالیت‌های ماجراجویانه یا فرهنگی، زمان‌های آزاد برای استراحت، خرید یا گشت‌وگذار، همه در یک تعادل هوشمندانه کنار هم قرار گرفتن. هر روز، از صبح تا شب، مسیرت مشخصه؛ اما نه اون‌قدر محدود که آزادی عمل نداشته باشی، و نه اون‌قدر آزاد که برنامه‌ریزی از دستت در بره."
    );

    return (
        <section className="mt-10 md:mt-20 mx-auto max-w-7xl px-4 py-16">
            <div className="flex flex-col-reverse items-center gap-25 md:flex-row">
                <div className="w-full md:w-1/2">
                    <h2 className="mb-4 font-modam text-2xl font-bold md:text-2xl">
                        {title}
                    </h2>

                    <p className="leading-8 text-gray-700 whitespace-pre-line">{subtitle}</p>
                </div>

                <div className="w-full md:w-1/2">
                    <Image
                        src="/aboutUsImage.png"
                        alt="people on a boat in nature"
                        width={600}
                        height={370}
                        className="h-auto w-full rounded-2xl object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
