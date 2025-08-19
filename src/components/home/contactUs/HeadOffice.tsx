// src/components/home/contactUs/HeadOffice.tsx
"use client";

import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { getStr, isRecord } from "@/utils/functions";

interface Props {
    /** JSON: sections.contact_methods */
    data?: unknown;
}

// تبدیل ارقام فارسی به لاتین
function toLatinDigits(str: string): string {
    const fa = "۰۱۲۳۴۵۶۷۸۹";
    return str.replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)));
}

// ساخت href مناسب برای tel:
function makeTelHref(raw: string): string {
    const ascii = toLatinDigits(raw);
    let cleaned = ascii.replace(/[^\d+]/g, ""); // فقط رقم و +
    if (cleaned.startsWith("00")) cleaned = `+${cleaned.slice(2)}`; // 00 -> +
    return `tel:${cleaned}`;
}

export default function HeadOffice({ data }: Props) {
    const rec = isRecord(data) ? data : {};

    const contactTitle = getStr(rec, "contact_title", "راه ارتباطی ما");

    const emailTitle = getStr(rec, "email_title", "ایمیل");
    const emailValue = getStr(rec, "email_value", "support@naboz.com");

    const phoneTitle = getStr(rec, "support_phone_title", "تلفن پشتیبانی");
    const phoneValue = getStr(rec, "support_phone_value", "021-4422-1111");

    const hasEmail = emailValue.trim().length > 0;
    const hasPhone = phoneValue.trim().length > 0;

    // اگر هیچ اطلاعات تماسی نداشتیم، چیزی رندر نکن
    if (!hasEmail && !hasPhone) return null;

    return (
        <section className="mx-auto max-w-7xl px-4 py-20">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                <div className="flex flex-col justify-between">
                    <div>
                        <h2 className="mb-4 text-right font-modam text-2xl font-bold">
                            {contactTitle}
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-2">
                        {hasEmail && (
                            <div className="flex flex-col items-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-main-blue/10 text-main-blue">
                  <FaEnvelope size={20} />
                </span>
                                <h4 className="font-bold">{emailTitle}</h4>
                                <a
                                    href={`mailto:${emailValue}`}
                                    className="text-sm text-gray-600 ltr:text-left hover:text-main-blue"
                                    dir="ltr"
                                >
                                    {emailValue}
                                </a>
                            </div>
                        )}

                        {hasPhone && (
                            <div className="flex flex-col items-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-main-blue/10 text-main-blue">
                  <FaPhoneAlt size={20} />
                </span>
                                <h4 className="font-bold">{phoneTitle}</h4>
                                <a
                                    href={makeTelHref(phoneValue)}
                                    className="text-sm text-gray-600 ltr:text-left hover:text-main-blue"
                                    dir="ltr"
                                >
                                    {phoneValue}
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
