// src/components/plans/PlanHero.tsx
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Plan } from "@/types/types";


const toFa = (s: string | number) =>
    String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);


// function formatFaDate(iso?: string) {
//     if (!iso) return "";
//     try {
//         const d = new Date(iso);
//         return new Intl.DateTimeFormat("fa-IR", {
//             year: "numeric",
//             month: "2-digit",
//             day: "2-digit",
//         }).format(d);
//     } catch {
//         return "";
//     }
// }


function buildGallery(plan: Plan): string[] {
    const out: string[] = [];
    if (plan.main_image_url) out.push(plan.main_image_url);

    const candidateKeys = ["images", "gallery", "photos", "extra_images"] as const;
    for (const k of candidateKeys) {
        const v = (plan as unknown as Record<string, unknown>)[k];
        if (Array.isArray(v) && v.every((x) => typeof x === "string")) {
            for (const url of v) if (url && !out.includes(url)) out.push(url);
        }
    }
    return out;
}

type Props = { plan: Plan };

export default function PlanHero({ plan }: Props) {
    const {
        title,
        description,
        duration_days,
        duration_nights,
        // start_date,
        // rating,
        // rating_count,
    } = plan;

    const images = useMemo(() => buildGallery(plan), [plan]);
    const [active, setActive] = useState(0);

    const hasGallery = images.length > 1;
    const activeSrc = images[active] || images[0];

    return (
        <section className="mx-auto max-w-6xl px-4 py-8" dir="rtl">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 items-start">
                <div className="order-2 md:order-1">
                    <h1 className="text-2xl md:text-3xl font-extrabold leading-10 mb-3">
                        {title}
                    </h1>
                    {description ? (
                        <p className="text-gray-600 leading-8 text-sm md:text-[15px]">
                            {description}
                        </p>
                    ) : null}

                    {/* چیپ‌ها */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/*{typeof rating === "number" && rating_count !== undefined ? (*/}
                        {/*    <div className="rounded-2xl bg-gray-50 p-4 shadow-sm">*/}
                        {/*        <div className="text-xs text-gray-500 mb-1">امتیاز تور</div>*/}
                        {/*        <div className="font-extrabold">*/}
                        {/*            {toFa(rating.toFixed(1))}{" "}*/}
                        {/*            <span className="text-gray-400 text-xs">({rating_count} نظر)</span>*/}
                        {/*        </div>*/}
                        {/*    </div>*/}
                        {/*) : null}*/}

                        {/* مدت زمان سفر */}
                        <div className="rounded-2xl bg-gray-50 p-4 shadow-sm">
                            <div className="text-xs text-gray-500 mb-1">مدت زمان سفر</div>
                            <div className="font-extrabold">
                                {duration_days != null ? toFa(duration_days) : "—"} روز{" "}
                                <span className="text-gray-400">و</span>{" "}
                                {duration_nights != null ? toFa(duration_nights) : "—"} شب
                            </div>
                        </div>

                        {/*/!* تاریخ رفت *!/*/}
                        {/*<div className="rounded-2xl bg-gray-50 p-4 shadow-sm">*/}
                        {/*    <div className="text-xs text-gray-500 mb-1">تاریخ رفت</div>*/}
                        {/*    <div className="font-extrabold">*/}
                        {/*        {start_date ? toFa(formatFaDate(start_date)) : "—"}*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                    </div>
                </div>

                {/* تصویر/گالری سمت چپ */}
                <div className="order-1 md:order-2">
                    {/* تصویر بزرگ */}
                    {activeSrc ? (
                        <div className="relative w-full h-64 sm:h-72 md:h-80 rounded-3xl overflow-hidden">
                            <Image
                                unoptimized
                                src={activeSrc}
                                alt={title}
                                fill
                                sizes="(max-width:768px) 100vw, 50vw"
                                className="object-cover"
                                priority={false}
                            />
                        </div>
                    ) : null}

                    {/* ردیف thumbnails (اگر چند تصویر) */}
                    {hasGallery ? (
                        <div className="mt-3 flex items-center gap-3 overflow-x-auto">
                            {images.map((src, idx) => (
                                <button
                                    key={src + idx}
                                    type="button"
                                    onClick={() => setActive(idx)}
                                    className={[
                                        "cursor-pointer relative h-16 w-24 overflow-hidden rounded-xl border transition",
                                        idx === active ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-200",
                                    ].join(" ")}
                                >
                                    <Image
                                        unoptimized
                                        src={src}
                                        alt={`${title} - عکس ${idx + 1}`}
                                        fill
                                        sizes="200px"
                                        className="object-cover"
                                    />
                                </button>
                            ))}

                            <button
                                type="button"
                                className="cursor-pointer ml-auto whitespace-nowrap rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                مشاهده بیشتر
                            </button>
                        </div>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
