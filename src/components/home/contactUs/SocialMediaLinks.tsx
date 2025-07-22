"use client";

import {
    FaTelegramPlane,
    FaInstagram,
    FaWhatsapp,
    FaTwitter,
} from "react-icons/fa";
import type { ReactNode } from "react";
type Link = {
    id: number;
    icon: ReactNode;
    title: string;
    subtitle: string;
    href: string;
};

const links: Link[] = [
    {
        id: 1,
        icon: <FaTelegramPlane size={32} />,
        title: "تلگرام",
        subtitle: "Touriloapp",
        href: "https://t.me/touriloapp",
    },
    {
        id: 2,
        icon: <FaInstagram size={32} />,
        title: "اینستاگرام",
        subtitle: "Touriloapp",
        href: "https://instagram.com/touriloapp",
    },
    {
        id: 3,
        icon: <FaWhatsapp size={32} />,
        title: "واتساپ",
        subtitle: "+989306000660",
        href: "https://wa.me/989306000660",
    },
    {
        id: 4,
        icon: <FaTwitter size={32} />,
        title: "ایکس (توییتر)",
        subtitle: "Touriloapp",
        href: "https://twitter.com/touriloapp",
    },
];

export default function SocialMediaLinks() {
    return (
        <section className="max-w-3xl px-4">
            <h2 className="mb-10 text-right font-modam text-xl font-bold md:text-xl">
                ما را در فضای مجازی دنبال کنید
            </h2>
            <div
                className="grid gap-10 grid-cols-2 sm:grid-cols-4 text-left">
                {links.map(({ id, icon, title, subtitle, href }) => (
                    <a
                        key={id}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center gap-3 text-main-orange hover:opacity-80"
                    >
                        {icon}
                        <span className="font-bold text-gray-700">{title}</span>
                        <span className="text-sm">{subtitle}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}
