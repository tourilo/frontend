//src/components/questionnaires/plans/HeaderPlans.tsx
"use client";

import {getStr, isRecord} from "@/utils/functions";

interface HeaderPlansProps {
    data?: unknown;
}

export default function HeaderPlans({ data }: HeaderPlansProps) {
    const rec = isRecord(data) ? data : {};
    const title = getStr(rec, "plans_title", "سفرهای پیشنهادی توریلو‌ی متناسبِ شما");
    const subtitle = getStr(
        rec,
        "plans_subtitle",
        " پلن متناسب با روحیات شما، پیشنهاد توریلو به شماست."
    );

    return (
        <header className="relative overflow-hidden">
            <div className="h-80 flex justify-center items-center mx-auto w-full bg-gradient-to-t from-[#003B76] to-[#006EDC] text-white rounded-b-3xl">
                <div className="mx-auto">
                    <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold leading-[1.2]">
                        {title}
                    </h1>
                    <p className="mt-3 text-center text-white/90 text-sm sm:text-base">
                        {subtitle}
                    </p>
                </div>
            </div>
        </header>
    );
}
