// src/components/home/aboutUs/Awards.tsx
"use client";

import React from "react";
import { getStr, isRecord } from "@/utils/functions";

interface AwardsProps {
    /** JSON: sections.honors */
    data?: unknown;
}

export default function Awards({ data }: AwardsProps) {
    const section = isRecord(data) ? data : {};

    const title = getStr(section, "honors_title", "افتخارات ما");

    const cards = [
        {
            id: 1,
            counter: getStr(section, "honor_card_1_counter", "۲۰+"),
            text: getStr(
                section,
                "honor_card_1_text",
                "اقامتگاه منتخب با بالاترین امتیاز کاربران در هر مقصد"
            ),
            badgeClass: "bg-yellow-400 text-[#434343]",
            highlight: false,
        },
        {
            id: 2,
            counter: getStr(section, "honor_card_2_counter", "۵۲K"),
            text: getStr(
                section,
                "honor_card_2_text",
                "رضایت مشتریان ثبت شده در نظرسنجی‌ها"
            ),
            badgeClass: "bg-main-blue text-white",
            highlight: false,
        },
        {
            id: 3,
            counter: getStr(section, "honor_card_3_counter", "۲۰۰+"),
            text: getStr(
                section,
                "honor_card_3_text",
                "راهنمای حرفه‌ای و مورد اعتماد سفر"
            ),
            badgeClass: "bg-main-blue text-white",
            highlight: true,
        },
        {
            id: 4,
            counter: getStr(section, "honor_card_4_counter", "۵۰+"),
            text: getStr(
                section,
                "honor_card_4_text",
                "مقصد منحصربه‌فرد در ایران و خارج"
            ),
            badgeClass: "bg-main-blue text-white",
            highlight: false,
        },
    ];

    return (
        <section className="mx-auto max-w-5xl px-4">
            <h2 className="mb-8 text-right font-modam text-2xl font-bold">{title}</h2>

            <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
                {cards.map(({ id, counter, text, badgeClass, highlight }) => (
                    <article
                        key={id}
                        className={`flex flex-col items-start gap-4 rounded-xl px-6 py-5 shadow-sm ${
                            highlight
                                ? "bg-main-blue text-white"
                                : "bg-gray-50 text-gray-700"
                        }`}
                    >
            <span
                className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold ${badgeClass}`}
            >
              {counter}
            </span>
                        <p className="text-sm leading-6">{text}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
