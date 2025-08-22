// src/components/destinations/DestinationTours.tsx
"use client";

import { useMemo } from "react";
import { Skeleton, Empty } from "antd";
import { useAuthStore } from "@/store/authStore";
import TourCard from "@/components/tour/TourCard/TourCard";
import type { Destination, Tour } from "@/types/types";
import { useTours, useToursWithLikes } from "@/hooks/tours/useTours";

type Props = {
    destination: Destination;
    /** تعداد آیتم‌ها در fallback-fetch */
    pageSize?: number;
};

export default function DestinationTours({ destination, pageSize = 8 }: Props) {
    const user = useAuthStore((s) => s.user);

    // اگر تورهای مقصد از API جزئیات آمده، از همان استفاده کن
    const fromDetail: Tour[] | undefined =
        Array.isArray(destination.tours) && destination.tours.length > 0
            ? destination.tours
            : undefined;

    // اگر fromDetail نداریم، fallback به گرفتن تورها بر اساس destination_id
    const params = useMemo(
        () => ({
            page: 1,
            page_size: pageSize,
            destination_id: destination.id,
        }),
        [destination.id, pageSize]
    );

    // امضای جدید: (params, enabled: boolean)
    const qPublic = useTours(params, !user && !fromDetail);
    const qLiked = useToursWithLikes(params, !!user && !fromDetail);

    const useLiked = !!user && !fromDetail;
    const data = fromDetail ? { content: fromDetail, pageable: undefined } : useLiked ? qLiked.data : qPublic.data;
    const isLoading = fromDetail ? false : useLiked ? qLiked.isLoading : qPublic.isLoading;
    const isError = fromDetail ? false : useLiked ? qLiked.isError : qPublic.isError;

    const items: Tour[] = fromDetail ? fromDetail : data?.content ?? [];

    if (isLoading) {
        return (
            <section className="mx-auto max-w-6xl px-4 py-6" dir="rtl">
                <div className="mb-6">
                    <h2 className="inline-flex items-center gap-2 text-lg font-extrabold">
                        <span className="h-4 w-1.5 rounded bg-blue-600" />
                        تورهای این مقصد
                    </h2>
                </div>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <article key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <Skeleton.Image active className="!w-full !h-40 !rounded-none" />
                            <div className="p-4 space-y-2">
                                <Skeleton active title={{ width: "80%" }} paragraph={false} />
                                <Skeleton active title={false} paragraph={{ rows: 2 }} />
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="mx-auto max-w-6xl px-4 py-6" dir="rtl">
                <div className="mb-6">
                    <h2 className="inline-flex items-center gap-2 text-lg font-extrabold">
                        <span className="h-4 w-1.5 rounded bg-blue-600" />
                        تورهای این مقصد
                    </h2>
                </div>
                <div className="py-8 text-center text-red-500">خطا در دریافت تورهای این مقصد</div>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-6xl px-4 py-6" dir="rtl">
            <div className="mb-6">
                <h2 className="inline-flex items-center gap-2 text-lg font-extrabold">
                    <span className="h-4 w-1.5 rounded bg-blue-600" />
                    تورهای این مقصد
                </h2>
            </div>

            {items.length === 0 ? (
                <div className="py-8">
                    <Empty description="توری برای این مقصد موجود نیست" />
                </div>
            ) : (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((t) => (
                        <TourCard key={t.id} tour={t} />
                    ))}
                </div>
            )}
        </section>
    );
}
