// src/app/questionnaires/plans/history/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Input, Skeleton, Empty, Alert } from "antd";
import PlanCard from "@/components/plans/PlanCard";
import { useMyPlans } from "@/hooks/plans/usePlans";
import type { GetUserPlansParams, Plan } from "@/types/types";

export default function HistoryPage() {
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");

    // debounce برای بهینه‌سازی درخواست‌ها
    useEffect(() => {
        const id = setTimeout(() => setDebouncedQuery(query.trim()), 400);
        return () => clearTimeout(id);
    }, [query]);

    const params: GetUserPlansParams = useMemo(
        () => ({
            page: 1,
            page_size: 24,
            title: debouncedQuery || undefined,
            // می‌تونی origin/destination/category/start_date_from/to هم در آینده اضافه کنی
        }),
        [debouncedQuery]
    );

    const { data, isLoading, isError, error } = useMyPlans(params);

    const plans: Plan[] = data?.content ?? [];

    return (
        <section className="space-y-6" dir="rtl">
            <h1 className="text-lg font-bold">تاریخچه پلن‌های پیشنهادی شما</h1>

            <Input
                placeholder="جست‌وجو بر اساس عنوان پلن…"
                size="large"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="max-w-md"
                allowClear
            />

            {isLoading ? (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} active avatar paragraph={{ rows: 4 }} />
                    ))}
                </div>
            ) : isError ? (
                <Alert
                    type="error"
                    message="خطا در دریافت تاریخچه پلن‌ها"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                    showIcon
                />
            ) : plans.length === 0 ? (
                <Empty description="هیچ پلنی پیدا نشد" />
            ) : (
                <div className="mt-5 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {plans.map((plan) => (
                        <PlanCard key={plan.id} plan={plan} />
                    ))}
                </div>
            )}
        </section>
    );
}
