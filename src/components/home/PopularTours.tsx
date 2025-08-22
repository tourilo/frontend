// src/components/home/destinations/PopularTours.tsx
"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Skeleton, Empty } from "antd";
import { FiArrowLeft } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { getStr, isRecord } from "@/utils/functions";
import { useAuthStore } from "@/store/authStore";
import { useTours, useToursWithLikes } from "@/hooks/tours/useTours";
import type { GetToursParams, PagedResponse, Tour } from "@/types/types";
import TourCard from "@/components/tour/TourCard/TourCard";

interface PopularToursProps {
    /** JSON: sections.popular_tours_header یا هر آبجکت دلخواه */
    data?: unknown;
}

export default function PopularTours({ data }: PopularToursProps) {
    const headers = isRecord(data) ? data : {};
    const title = getStr(headers, "tours_header_1", "محبوب‌ترین تور‌های امسال توریلو");

    const user = useAuthStore((s) => s.user);

    // فقط popular
    const params = useMemo<GetToursParams>(
        () => ({ page: 1, page_size: 10, tour_category: "popular" }),
        []
    );

    const qPublic = useTours(params, !user);
    const qLiked  = useToursWithLikes(params, !!user);

    const isLoading = user ? qLiked.isLoading : qPublic.isLoading;
    const isError = user ? !!qLiked.error : !!qPublic.error;
    const dataRes: PagedResponse<Tour> | undefined = user ? qLiked.data : qPublic.data;
    const items = dataRes?.content ?? [];

    return (
        <section className="mx-auto max-w-7xl px-4 py-10" dir="rtl">
            <header className="mb-6 flex items-center justify-between">
                <h2 className="font-modam text-xl font-bold sm:text-2xl">{title}</h2>

                <Link
                    href="/destinations"
                    className="flex items-center gap-1 text-main-blue hover:underline"
                >
                    مشاهده‌ همه
                    <FiArrowLeft className="text-lg" />
                </Link>
            </header>

            {/* Loading */}
            {isLoading && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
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
                    <Empty description="خطا در دریافت لیست تورها" />
                </div>
            )}

            {/* Data */}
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
                    {items.map((t) => (
                        <SwiperSlide key={t.id} className="h-auto">
                            <TourCard tour={t} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}

            {/* Empty */}
            {!isLoading && !isError && items.length === 0 && (
                <div className="py-10">
                    <Empty description="تور محبوبی برای نمایش وجود ندارد" />
                </div>
            )}
        </section>
    );
}
