// src/components/tours/TourDetailShell.tsx
"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Alert, Skeleton } from "antd";
import { useTour } from "@/hooks/tours/useTours";
import type { Tour } from "@/types/types";
import TourHero from "@/components/tours/TourHero";
import TourFeatures from "@/components/tours/TourFeatures";
import TourKitsAndFacilities from "@/components/tours/TourKitsAndFacilities";
import TourMap from "@/components/tours/TourMap";
import CommentSection from "@/components/tours/CommentSection";

type Props = {
    id: string;
    callbackUrl: string;
};

export default function TourDetailShell({ id, callbackUrl }: Props) {
    const { data, isLoading, isError, error } = useTour(id);

    // اسکلتون کلی
    if (isLoading) {
        return (
            <main dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <Link
                        href={callbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm hover:bg-gray-50"
                    >
                        <FiArrowRight className="text-[18px]" />
                        بازگشت
                    </Link>
                    <Skeleton.Button active />
                </div>
                <Skeleton.Image active className="!h-64 !w-full !rounded-2xl" />
                <div className="mt-6 space-y-4">
                    <Skeleton active paragraph={{ rows: 4 }} />
                    <Skeleton active paragraph={{ rows: 4 }} />
                    <Skeleton active paragraph={{ rows: 4 }} />
                </div>
            </main>
        );
    }

    if (isError || !data) {
        return (
            <main dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
                <div className="mb-6">
                    <Link
                        href={callbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm hover:bg-gray-50"
                    >
                        <FiArrowRight className="text-[18px]" />
                        بازگشت
                    </Link>
                </div>
                <Alert
                    type="error"
                    showIcon
                    message="خطا در دریافت اطلاعات تور"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                />
            </main>
        );
    }

    const tour: Tour = data;

    return (
        <main dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
            <div className="mb-6 flex items-center justify-between">
                <Link
                    href={callbackUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm hover:bg-gray-50"
                >
                    <FiArrowRight className="text-[18px]" />
                    بازگشت
                </Link>
            </div>

            <TourHero tour={tour} />
            <TourFeatures tour={tour} />
            <TourKitsAndFacilities tour={tour} />
            <TourMap tour={tour} />
            <CommentSection entityId={tour.id} />
        </main>
    );
}
