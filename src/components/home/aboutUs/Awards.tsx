"use client";

import Image from "next/image";
import React from "react";

type Award = {
    id: number;
    highlight?: boolean;
    badge: React.ReactNode;
    title: string;
};

const awards: Award[] = [
    {
        id: 1,
        badge: (
            <span className="flex text-lg h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-[#434343] font-bold">+50</span>
        ),
        title: "مقصد منحصر‌به‌فرد در ایران و خارج",
    },
    {
        id: 2,
        highlight: true,
        badge: (
            <span className="flex text-lg h-12 w-12 items-center justify-center rounded-full bg-main-blue text-white font-bold">+200</span>
        ),
        title: "راهنمای حرفه‌ای و مورد اعتماد سفر",
    },
    {
        id: 3,
        badge: (
            <Image
                src="/aboutUsPeople.png"
                alt="مشتریان"
                width={100}
                height={50}
                className="h-10 w-16 -translate-x-1 rounded-full object-cover"
            />
        ),
        title: "52K رضایت مشتریان ثبت شده در نظرسنجی ها",
    },
    {
        id: 4,
        badge: (
            <span className="flex text-lg h-12 w-12 items-center justify-center rounded-full bg-main-blue text-white font-bold">+20</span>
        ),
        title: "اقامتگاه منتخب با بالاترین امتیاز کاربران در هر مقصد",
    },
];

export default function Awards() {
    return (
        <section className="mx-auto max-w-5xl px-4">
            <h2 className="mb-8 text-right font-modam text-2xl font-bold">
                افتخارات ما
            </h2>
            <div
                className="grid gap-4 grid-cols-2 lg:grid-cols-4 "
            >
                {awards.map(({ id, highlight, badge, title }) => (
                    <article
                        key={id}
                        className={`flex flex-col items-start gap-4 rounded-xl ${highlight ? "bg-main-blue text-white" : "bg-gray-50 text-gray-700"} px-6 py-5 shadow-sm`}
                    >
                        {badge}
                        <p className="text-sm leading-6">{title}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
