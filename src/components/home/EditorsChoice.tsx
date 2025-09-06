// src/components/blog/EditorsChoice.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Skeleton, Empty } from "antd";
import { FiArrowLeft } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { isRecord, getStr } from "@/utils/functions";
import { useEditorsChoice } from "@/hooks/wp/useWp";
import type { EditorsChoiceResponse } from "@/api/wp/wpService";

interface EditorsChoiceProps {
    data?: unknown;
    perPage?: number;
    slug?: string;
}

export default function EditorsChoice({ data, perPage = 10, slug = "editors-choice" }: EditorsChoiceProps) {
    const headers = isRecord(data) ? data : {};
    const title = getStr(headers, "blog_header_1", "مجله های منتخب");

    const { data: res, isLoading, isError } = useEditorsChoice(
        { per_page: perPage, slug },
        true
    );

    const dataRes: EditorsChoiceResponse | undefined = res;
    const items = dataRes?.content ?? [];

    return (
        <section className="mx-auto max-w-7xl px-4 py-10" dir="rtl">
            {/* Header */}
            <header className="mb-6 flex items-center justify-between">
                <h2 className="font-modam text-xl font-bold sm:text-2xl">{title}</h2>

                <Link
                    href={`https://mag.tourilo.co`}
                    target="_blank"
                    className="flex items-center gap-1 text-main-blue hover:underline"
                >
                    مشاهده‌ همه
                    <FiArrowLeft className="text-lg" />
                </Link>
            </header>

            {/* Loading */}
            {isLoading && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <article
                            key={i}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                            <Skeleton.Image active className="!w-full !h-40 !rounded-none" />
                            <div className="p-4 space-y-2">
                                <Skeleton active title={{ width: "80%" }} paragraph={false} />
                                <Skeleton active title={false} paragraph={{ rows: 2 }} />
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {/* Error */}
            {!isLoading && isError && (
                <div className="py-10">
                    <Empty description={"خطا در دریافت مطالب"} />
                </div>
            )}

            {/* Data (Swiper) */}
            {!isLoading && !isError && items.length > 0 && (
                <Swiper
                    modules={[Autoplay]}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    spaceBetween={24}
                    centeredSlides={false}
                    breakpoints={{
                        0: { slidesPerView: 1.2 },
                        640: { slidesPerView: 2.2 },
                        768: { slidesPerView: 3.2 },
                        1280: { slidesPerView: 4 },
                    }}
                >
                    {items.map((p) => (
                        <SwiperSlide key={p.id} className="h-auto">
                            <Link
                                href={p.link}
                                target="_blank"
                                className="block rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden"
                            >
                                <div className="relative h-40 w-full my-2">
                                    {p.image ? (
                                        <Image
                                            unoptimized
                                            src={p.image}
                                            alt={p.title}
                                            fill
                                            sizes="(max-width:768px) 100vw, 33vw"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="grid h-full w-full place-items-center bg-gray-100 text-gray-400">
                                            بدون تصویر
                                        </div>
                                    )}
                                </div>

                                <div className="p-4">
                                    <h3 className="text-[15px] font-bold leading-6 line-clamp-2">{p.title}</h3>
                                    {p.excerpt ? (
                                        <p className="mt-2 text-[13px] text-gray-600 line-clamp-2">{p.excerpt}</p>
                                    ) : null}
                                    <div className="mt-3 text-[11px] text-gray-400 flex items-center justify-between">
                                        <span>{new Date(p.date).toLocaleDateString("fa-IR")}</span>
                                        {p.author ? <span>نویسنده: {p.author}</span> : <span />}
                                    </div>
                                </div>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}

            {/* Empty */}
            {!isLoading && !isError && items.length === 0 && (
                <div className="py-10">
                    <Empty description="مطلبی برای نمایش وجود ندارد" />
                </div>
            )}
        </section>
    );
}
