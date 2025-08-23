// src/components/home/destinations/PopularDestinations.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Skeleton } from "antd";
import { getStr, isRecord } from "@/utils/functions";
import { useBestDestinations } from "@/hooks/destinations/useDestinations";
import type { Destination } from "@/types/types";

interface PopularDestinationsProps {
    /** JSON: sections.best_destination */
    data?: unknown;
}

export default function PopularDestinations({ data }: PopularDestinationsProps) {
    const section = isRecord(data) ? data : {};
    const title = getStr(section, "best_destination_title", "محبوب‌ترین مقاصد");

    const {
        data: destinations,
        isLoading,
        isError,
    }: { data?: Destination[]; isLoading: boolean; isError: boolean } = useBestDestinations();

    // برای ساخت callbackUrl از مسیر فعلی
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams?.toString()
        ? `${pathname}?${searchParams.toString()}`
        : pathname;

    return (
        <section className="mx-auto max-w-4xl px-4 py-12">
            <h2 className="mb-8 text-right font-modam text-2xl font-bold">{title}</h2>

            {/* Loading skeletons */}
            {isLoading && (
                <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <article
                            key={i}
                            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                        >
                            <div className="relative w-full">
                                <Skeleton.Image active className="!w-full !h-26 sm:!h-28 lg:!h-28 !rounded-none" />
                            </div>
                            <div className="py-3 px-3">
                                <Skeleton active title={false} paragraph={{ rows: 1, width: "60%" }} />
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {/* Error state */}
            {isError && !isLoading && (
                <p className="text-center text-red-500">خطا در دریافت لیست مقاصد</p>
            )}

            {/* Data */}
            {!isLoading && !isError && (
                <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                    {(destinations ?? []).map((d) => {
                        const cover =
                            d.main_image_url ||
                            (Array.isArray(d.gallery_images) ? d.gallery_images[0] : "") ||
                            "/destination/placeholder.jpg";

                        const href = `/destinations/${d.id}?callbackUrl=${encodeURIComponent(
                            callbackUrl,
                        )}`;

                        return (
                            <Link
                                key={d.id}
                                href={href}
                                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-main-blue"
                            >
                                <div className="relative h-26 sm:h-28 lg:h-28 w-full">
                                    <Image
                                        unoptimized
                                        src={cover}
                                        alt={d.title}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 50vw, (max-width:1024px) 33vw, 25vw"
                                        priority={false}
                                    />
                                </div>
                                <p className="py-3 text-center font-bold text-gray-700 group-hover:text-main-blue">
                                    {d.title}
                                </p>
                            </Link>
                        );
                    })}

                    {destinations?.length === 0 && (
                        <p className="col-span-full text-center text-gray-500">
                            مقصدی برای نمایش وجود ندارد.
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}
