// src/components/home/contactUs/SocialMediaLinks.tsx
"use client";

import {
    FaTelegramPlane,
    FaInstagram,
    FaWhatsapp,
    FaLinkedin,
} from "react-icons/fa";
import type { ReactNode } from "react";
import { getStr, isRecord } from "@/utils/functions";
import { FaXTwitter} from "react-icons/fa6";

type Item = {
    id: number;
    icon: ReactNode;
    title: string;
    subtitle: string;
    href: string;
};

interface Props {
    data?: unknown;
}

export default function SocialMediaLinks({ data }: Props) {
    const rec = isRecord(data) ? data : {};

    const title = getStr(rec, "social_title", "ما را در فضای مجازی دنبال کنید");

    const items: Item[] = [
        {
            id: 1,
            icon: <FaTelegramPlane size={32} />,
            title: "تلگرام",
            subtitle: getStr(rec, "telegram_handle", ""),
            href: getStr(rec, "telegram_link", ""),
        },
        {
            id: 2,
            icon: <FaInstagram size={32} />,
            title: "اینستاگرام",
            subtitle: getStr(rec, "instagram_handle", ""),
            href: getStr(rec, "instagram_link", ""),
        },
        {
            id: 3,
            icon: <FaWhatsapp size={32} />,
            title: "واتساپ",
            subtitle: getStr(rec, "whatsapp_number", ""),
            href: getStr(rec, "whatsapp_link", ""),
        },
        {
            id: 4,
            icon: <FaXTwitter size={32} />,
            title: "ایکس (توییتر)",
            subtitle: getStr(rec, "x_handle", ""),
            href: getStr(rec, "x_link", ""),
        },
        {
            id: 5,
            icon: <FaLinkedin size={32} />,
            title: "لینکدین",
            subtitle: getStr(rec, "linkedin_handle", ""),
            href: getStr(rec, "linkedin_link", ""),
        },
    ].filter((it) => it.href && it.href.trim().length > 0);

    // اگر هیچ لینک معتبری نداشت، کل سکشن را نمایش نده
    if (items.length === 0) return null;

    return (
        <section className="max-w-3xl px-4">
            <h2 className="mb-10 text-right font-modam text-xl font-bold md:text-xl">
                {title}
            </h2>

            <div className="grid grid-cols-2 gap-10 text-left sm:grid-cols-5">
                {items.map(({ id, icon, title, subtitle, href }) => (
                    <a
                        key={id}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center gap-3 text-main-orange hover:opacity-80"
                    >
                        {icon}
                        <span className="font-bold text-gray-700">{title}</span>
                        {subtitle ? <span className="text-sm">{subtitle}</span> : null}
                    </a>
                ))}
            </div>
        </section>
    );
}
