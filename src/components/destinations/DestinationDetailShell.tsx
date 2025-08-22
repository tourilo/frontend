// src/components/destinations/DestinationDetailShell.tsx
"use client";

import Link from "next/link";
import { Alert, Skeleton } from "antd";
import { FiArrowRight } from "react-icons/fi";
import { useDestination } from "@/hooks/destinations/useDestinations";
import type { Destination } from "@/types/types";
import DestinationHero from "@/components/destinations/DestinationHero";
import DestinationKitsAndFacilities from "@/components/destinations/DestinationKitsAndFacilities";
import DestinationMap from "@/components/destinations/DestinationMap";
import DestinationTours from "@/components/destinations/DestinationTours";

type Props = { id: string; callbackUrl: string };

export default function DestinationDetailShell({ id, callbackUrl }: Props) {
    const { data, isLoading, isError, error } = useDestination(id);

    if (isLoading) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-6" dir="rtl">
                <div className="mb-4 flex items-center justify-between">
                    <Skeleton.Button active size="small" />
                    <Skeleton.Button active size="small" />
                </div>
                <Skeleton.Image active className="!w-full !h-64 rounded-2xl" />
                <div className="mt-6 space-y-4">
                    <Skeleton active paragraph={{ rows: 4 }} />
                    <Skeleton active paragraph={{ rows: 4 }} />
                </div>
            </main>
        );
    }

    if (isError || !data) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-8" dir="rtl">
                <div className="mb-5">
                    <Link
                        href={callbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold hover:bg-gray-50"
                    >
                        <FiArrowRight className="text-lg" />
                        بازگشت
                    </Link>
                </div>

                <Alert
                    type="error"
                    message="خطا در دریافت اطلاعات مقصد"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                    showIcon
                />
            </main>
        );
    }

    const destination: Destination = data;

    return (
        <main className="mx-auto max-w-5xl px-4 py-6" dir="rtl">
            {/* Back button */}
            <div className="mb-5">
                <Link
                    href={callbackUrl}
                    className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold hover:bg-gray-50"
                >
                    <FiArrowRight className="text-lg" />
                    بازگشت
                </Link>
            </div>

            <DestinationHero destination={destination} />
            <DestinationKitsAndFacilities destination={destination} />
            <DestinationTours destination={destination} />
            <DestinationMap destination={destination} />
        </main>
    );
}
