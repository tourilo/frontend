// src/components/home/EconomicTours.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import TourCard from "@/components/tours/TourCard/TourCard";
import { getStr, isRecord } from "@/utils/functions";
import { useAuthStore } from "@/store/authStore";
import { useTours, useToursWithLikes } from "@/hooks/tours/useTours";
import type { GetToursParams, Tour } from "@/types/types";
import {Empty, Skeleton} from "antd";

interface EconomicToursProps {
    data?: unknown;
}

export default function EconomicTours({ data }: EconomicToursProps) {
    const headers = isRecord(data) ? data : {};
    const title = getStr(headers, "tours_header_2", "سفرهای اقتصادی");

    const user = useAuthStore((s) => s.user);

    const params: GetToursParams = {
        page: 1,
        page_size: 16,
        tour_category: "economic",
    };

    const qPublic = useTours(params, !user);
    const qLiked = useToursWithLikes(params, !!user);

    const isLoading = user ? qLiked.isLoading : qPublic.isLoading;
    const isError   = user ? qLiked.isError   : qPublic.isError;
    const rows: Tour[] =
        (user ? qLiked.data?.content : qPublic.data?.content) ?? [];

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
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

            {isLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                            <Skeleton.Image active className="!w-full !h-40 !rounded-t-2xl" />
                            <div className="p-4">
                                <Skeleton active title={{ width: "70%" }} paragraph={{ rows: 2 }} />
                            </div>
                        </div>
                    ))}
                </div>
            ) : isError ? (
                <p className="text-center text-red-500">خطا در دریافت لیست تورها</p>
            ) : rows.length === 0 ? (
                <Empty description="تور اقتصادی برای نمایش وجود ندارد" />
            ) : (
                <Swiper
                    modules={[Autoplay]}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    spaceBetween={24}
                    centeredSlides={false}
                    breakpoints={{
                        0: { slidesPerView: 1.2 },
                        640: { slidesPerView: 2.2 },
                        768: { slidesPerView: 3.2 },
                        1280: { slidesPerView: 4 },
                    }}
                >
                    {rows.map((t) => (
                        <SwiperSlide key={t.id} className="h-auto py-2">
                            <TourCard tour={t} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </section>
    );
}
