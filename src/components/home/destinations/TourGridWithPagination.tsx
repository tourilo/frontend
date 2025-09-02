// src/components/home/destinations/TourGridWithPagination.tsx
"use client";

import { useEffect, useMemo } from "react";
import { Pagination, Skeleton, Empty } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import TourCard from "@/components/tours/TourCard/TourCard";
import type { Tour } from "@/types/types";
import { useTours, useToursWithLikes } from "@/hooks/tours/useTours";
import { useAuthStore } from "@/store/authStore";
import {PagedResponse} from "@/types/types";

type Props = {
    pageSize?: number;
};

export default function TourGridWithPagination({ pageSize = 8 }: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const sp = useSearchParams();
    const user = useAuthStore((s) => s.user);

    const pageParam = Number(sp.get("page") || "1");
    const title = sp.get("title") || undefined;
    const category = sp.get("category") || undefined;

    const params = useMemo(
        () => ({
            page: pageParam,
            page_size: pageSize,
            title,
            category,
        }),
        [pageParam, pageSize, title, category]
    );


    const qPublic = useTours(params, !user);
    const qLiked = useToursWithLikes(params, !!user);

    const isUsingLiked = !!user;
    const data = isUsingLiked ? qLiked.data : qPublic.data;
    const isLoading = isUsingLiked ? qLiked.isLoading : qPublic.isLoading;
    const isError = isUsingLiked ? qLiked.isError : qPublic.isError;

    const paged = data as PagedResponse<Tour> | undefined;
    const items: Tour[] = paged?.content ?? [];
    const total = paged?.pageable?.total_items ?? 0;

    const setPage = (p: number) => {
        const params = new URLSearchParams(sp?.toString());
        if (p > 1) params.set("page", String(p));
        else params.delete("page");
        router.push(`${pathname}?${params.toString()}`);
    };

    useEffect(() => {
        // اگر صفحه از محدوده خارج شد
        if (!isLoading && !isError && items.length === 0 && pageParam > 1) {
            setPage(1);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoading, isError, items.length]);

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
            {isLoading ? (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: pageSize }).map((_, i) => (
                        <article
                            key={i}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                            <Skeleton.Image active className="!w-full !h-40 !rounded-none" />
                            <div className="p-4 space-y-2">
                                <Skeleton active title={{ width: "80%" }} paragraph={false} />
                                <Skeleton active title={false} paragraph={{ rows: 2 }} />
                                <Skeleton.Button active size="small" />
                            </div>
                        </article>
                    ))}
                </div>
            ) : isError ? (
                <div className="py-10 text-center text-red-500">خطا در دریافت لیست تورها</div>
            ) : items.length === 0 ? (
                <div className="py-12">
                    <Empty description="نتیجه‌ای یافت نشد" />
                </div>
            ) : (
                <>
                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.map((tour) => (
                            <TourCard key={tour.id} tour={tour} />
                        ))}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <Pagination
                            current={pageParam}
                            pageSize={pageSize}
                            total={total}
                            onChange={(p) => setPage(p)}
                            showSizeChanger={false}
                            hideOnSinglePage
                        />
                    </div>
                </>
            )}
        </section>
    );
}
