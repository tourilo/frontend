// src/components/plans/PlanDetailShell.tsx
"use client";

import Link from "next/link";
import { Skeleton, Alert } from "antd";
import { FiArrowRight } from "react-icons/fi";
import { usePlan } from "@/hooks/plans/usePlans";
import type { Plan } from "@/types/types";
import PlanHero from "@/components/plans/PlanHero";
import PlanFeatures from "@/components/plans/PlanFeatures";
import PlanItinerary from "@/components/plans/PlanItinerary";
import PlanKitsAndFacilities from "@/components/plans/PlanKitsAndFacilities";
import PlanMap from "@/components/plans/PlanMap";

type Props = {
    id: string;
    callbackUrl: string;
};

export default function PlanDetailShell({ id, callbackUrl }: Props) {
    const { data, isLoading, isError, error } = usePlan(id);

    // ——— لودینگ: اسکلت کلی صفحه ———
    if (isLoading) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-8" dir="rtl">
                {/* دکمه بازگشت بالای صفحه */}
                <div className="mb-4">
                    <Link
                        href={callbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-main-blue shadow-sm hover:bg-gray-50"
                    >
                        <FiArrowRight className="text-lg" />
                        بازگشت
                    </Link>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                    <Skeleton
                        active
                        title={{ width: "40%" }}
                        paragraph={{ rows: 12, width: "100%" }}
                        className="!mb-6"
                    />
                    <Skeleton.Image className="!w-full !h-64 rounded-xl" active />
                    <div className="mt-6">
                        <Skeleton active paragraph={{ rows: 8 }} />
                    </div>
                </div>
            </main>
        );
    }

    // ——— خطا ———
    if (isError || !data) {
        return (
            <main className="mx-auto max-w-5xl px-4 py-8" dir="rtl">
                {/* دکمه بازگشت بالای صفحه */}
                <div className="mb-4">
                    <Link
                        href={callbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-main-blue shadow-sm hover:bg-gray-50"
                    >
                        <FiArrowRight className="text-lg" />
                        بازگشت
                    </Link>
                </div>

                <Alert
                    type="error"
                    message="خطا در دریافت اطلاعات پلن"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                    showIcon
                    className="mb-6"
                />
            </main>
        );
    }

    const plan: Plan = data;

    return (
        <main className="mx-auto max-w-5xl px-4 py-8" dir="rtl">
            {/* دکمه بازگشت بالای صفحه */}
            <div className="mb-4">
                <Link
                    href={callbackUrl}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-main-blue shadow-sm hover:bg-gray-50"
                >
                    <FiArrowRight className="text-lg" />
                    بازگشت
                </Link>
            </div>

            <PlanHero plan={plan} />
            <PlanFeatures plan={plan} />
            <PlanItinerary plan={plan} />
            <PlanKitsAndFacilities plan={plan} />
            <PlanMap plan={plan} />
        </main>
    );
}
