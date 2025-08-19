// src/components/home/aboutUs/CompanyGoals.tsx
"use client";

import Image from "next/image";
import { getStr, isRecord } from "@/utils/functions";

interface CompanyGoalsProps {
    /** JSON: sections.goals */
    data?: unknown;
}

export default function CompanyGoals({ data }: CompanyGoalsProps) {
    const section = isRecord(data) ? data : {};

    const title = getStr(section, "goals_title", "اهداف کمپانی");
    const subtitle = getStr(
        section,
        "goals_subtitle",
        "در این تور، هر روز با یک برنامه دقیق و از پیش‌طراحی‌شده همراه خواهی بود؛ برنامه‌ای که با دقت و توجه به جزئیات چیده شده تا هم فرصت کشف و لذت‌بردن از جاذبه‌های اصلی مقصد رو داشته باشی، هم تجربه‌های خاص و منحصربه‌فردی رو تجربه کنی که معمولاً در سفرهای شخصی از دست می‌رن. بازدید از بناهای دیدنی تاریخی یا طبیعی، فعالیت‌های ماجراجویانه یا فرهنگی، زمان‌های آزاد برای استراحت، خرید یا گشت‌وگذار، همه در یک تعادل هوشمندانه کنار هم قرار گرفتن. هر روز، از صبح تا شب، مسیرت مشخصه؛ اما نه آن‌قدر محدود که آزادی عمل نداشته باشی و نه آن‌قدر آزاد که بی‌برنامه‌ریزی از دستت در بره."
    );

    return (
        <section className="mx-auto max-w-7xl px-4 py-20">
            <div className="flex flex-col md:flex-row-reverse gap-10">
                <div className="flex gap-4 w-full md:w-1/2">
                    <div>
                        <Image
                            src="/aboutUsImage1.png"
                            alt=""
                            width={450}
                            height={400}
                            className="h-72 w-full rounded-xl object-cover md:h-72"
                        />
                    </div>
                    <div className="flex flex-col gap-6 md:order-2">
                        <Image
                            src="/aboutUsImage2.png"
                            alt=""
                            width={350}
                            height={130}
                            className="h-32 w-full rounded-xl object-cover"
                            priority
                        />
                        <Image
                            src="/aboutUsImage3.png"
                            alt=""
                            width={350}
                            height={130}
                            className="h-32 w-full rounded-xl object-cover"
                        />
                    </div>
                </div>

                <div className="w-full md:w-1/2">
                    <h2 className="mb-4 text-right font-modam text-2xl font-bold md:text-2xl">
                        {title}
                    </h2>
                    <p className="leading-7 text-gray-700">{subtitle}</p>
                </div>
            </div>
        </section>
    );
}
