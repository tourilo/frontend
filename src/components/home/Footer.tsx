// src/components/SiteFooter.tsx

import Image from "next/image";
import Link from "next/link";
import {
    FaTelegramPlane,
    FaInstagram,
    FaWhatsapp,
    FaLinkedin,
} from "react-icons/fa";
import { getPageSectionsSSR } from "@/api/pageSection/pageSectionService";
import type { GetPageSectionsResponse, PageSection } from "@/types/types";
import {FaXTwitter} from "react-icons/fa6";

export default async function SiteFooter() {
    // --- Fetch sections (SSR, public) ---
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "footer",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
        // ignore, fall back to defaults below
    }

    // --- Safe helpers ---
    const isRec = (v: unknown): v is Record<string, unknown> =>
        typeof v === "object" && v !== null && !Array.isArray(v);
    const str = (v: unknown, fallback = "") =>
        typeof v === "string" && v.trim().length > 0 ? v : fallback;

    // --- Brand/About ---
    const brand = isRec(sections.brand) ? sections.brand : {};
    const brandAbout = str(
        brand["brand_about_fa"],
        "توريلو کمک می‌کنه از بین هزار تا انتخاب، دقیقاً همونی رو بری که بهت میاد. سفر با تو شروع می‌شه."
    );

    // --- Socials (only show if url exists) ---
    const social = isRec(sections.social_media) ? sections.social_media : {};
    const socials = [
        {
            key: "telegram_url",
            title: "تلگرام",
            Icon: FaTelegramPlane,
            href: str(social["telegram_url"]),
        },
        {
            key: "instagram_url",
            title: "اینستاگرام",
            Icon: FaInstagram,
            href: str(social["instagram_url"]),
        },
        {
            key: "whatsapp_url",
            title: "واتساپ",
            Icon: FaWhatsapp,
            href: str(social["whatsapp_url"]),
        },
        {
            key: "x_url",
            title: "ایکس (توییتر)",
            Icon: FaXTwitter,
            href: str(social["x_url"]),
        },
        {
            key: "linkedin_url",
            title: "لینکدین",
            Icon: FaLinkedin,
            href: str(social["linkedin_url"]),
        },
    ].filter((s) => s.href);

    // --- Support ---
    const support = isRec(sections.support) ? sections.support : {};
    const supportPhoneDisplay = str(support["support_phone_display"], "021-55554");
    const supportPhoneTel = str(support["support_phone_tel"], "+982155554");
    const supportEmail = str(support["support_email"], "support@naboz.com");

    return (
        <footer className="mt-16 bg-[#F8F8F8]">
            <div
                className="
          mx-auto max-w-7xl px-4 py-10
          grid grid-cols-1 gap-8
          sm:grid-cols-2 lg:grid-cols-4
        "
            >
                {/* Brand / About */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Image src="/logo.svg" alt="لوگو" width={100} height={20} />
                    </div>
                    <p className="text-justify text-sm leading-6 text-gray-600">
                        {brandAbout as string}
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-4 font-bold text-gray-800">دسترسی سریع</h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                        {[
                            ["ثبت نام", "/auth"],
                            ["مقاصد گردشگری", "/destinations"],
                            ["درباره ما", "/about-us"],
                            ["تماس با ما", "/contact-us"],
                        ].map(([title, href]) => (
                            <li key={title}>
                                <Link href={href} className="hover:text-primary">
                                    {title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Socials */}
                <div>
                    <h3 className="mb-4 font-bold text-gray-800">شبکه‌های اجتماعی</h3>
                    {socials.length > 0 ? (
                        <ul className="space-y-3 text-sm text-gray-700">
                            {socials.map(({ title, Icon, href }) => (
                                <li key={title} className="flex items-center gap-2">
                                    <Icon className="text-lg text-primary" />
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-primary"
                                    >
                                        {title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500">—</p>
                    )}
                </div>

                {/* Support */}
                <div className="space-y-4 text-sm text-gray-700">
                    <div>
                        <h3 className="mb-2 font-bold text-gray-800">پشتیبانی</h3>
                        <a
                            href={`tel:${supportPhoneTel}`}
                            className="ltr:text-left font-medium text-gray-600 hover:text-primary"
                            dir="ltr"
                        >
                            {supportPhoneDisplay}
                        </a>
                    </div>

                    <div>
                        <h3 className="mb-2 font-bold text-gray-800">ایمیل</h3>
                        <a
                            href={`mailto:${supportEmail}`}
                            className="ltr:text-left font-medium text-gray-600 hover:text-primary"
                            dir="ltr"
                        >
                            {supportEmail}
                        </a>
                    </div>
                </div>
            </div>

            <hr className="border-t border-gray-200" />

            <div className="py-4 text-center text-xs text-gray-500">
                تمام حقوق این وب‌سایت متعلق به شرکت توريلو است.
            </div>
        </footer>
    );
}
