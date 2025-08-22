// src/app/favorites/page.tsx  (یا همان فایل قبلی FavoritesPage)
"use client";

import { useState, useMemo } from "react";
import { Tabs, Input, Skeleton, Empty, Alert } from "antd";
import type { TabsProps } from "antd";
import TourCard from "@/components/tour/TourCard/TourCard";
import PlanCard from "@/components/plans/PlanCard";
import type { Tour, Plan } from "@/types/types";
import { useFavoriteTours, useFavoritePlans } from "@/hooks/favorites/useFavorites";

const PAGE_SIZE = 12;

export default function FavoritesPage() {
    const [active, setActive] = useState<"tours" | "plans">("tours");
    const [query, setQuery] = useState("");

    // پارامترهای مشترک کوئری
    const qParams = useMemo(
        () => ({ page: 1, page_size: PAGE_SIZE, title: query.trim() || undefined }),
        [query]
    );

    // هوک‌ها
    const toursQ = useFavoriteTours(qParams);
    const plansQ = useFavoritePlans(qParams);

    const renderLoadingGrid = (count = 8) => (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }).map((_, i) => (
                <article key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <Skeleton.Image active className="!w-full !h-40 !rounded-none" />
                    <div className="p-4 space-y-2">
                        <Skeleton active title={{ width: "80%" }} paragraph={false} />
                        <Skeleton active title={false} paragraph={{ rows: 2 }} />
                    </div>
                </article>
            ))}
        </div>
    );

    const ToursTab = () => {
        if (toursQ.isLoading) return renderLoadingGrid();
        if (toursQ.isError) return <Alert type="error" message="خطا در دریافت تورهای موردعلاقه" showIcon />;
        const items: Tour[] = toursQ.data?.content ?? [];
        if (items.length === 0) return <Empty description="توری در علاقه‌مندی‌ها نیست" />;
        return (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((t) => (
                    <TourCard key={t.id} tour={t} />
                ))}
            </div>
        );
    };

    const PlansTab = () => {
        if (plansQ.isLoading) return renderLoadingGrid();
        if (plansQ.isError) return <Alert type="error" message="خطا در دریافت پلن‌های موردعلاقه" showIcon />;
        const items: Plan[] = plansQ.data?.content ?? [];
        if (items.length === 0) return <Empty description="پلنی در علاقه‌مندی‌ها نیست" />;
        return (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                    <PlanCard key={p.id} plan={p} />
                ))}
            </div>
        );
    };

    const tabs: TabsProps["items"] = [
        { key: "tours", label: "تورها", children: <ToursTab /> },
        { key: "plans", label: "پلن‌ها", children: <PlansTab /> },
    ];

    return (
        <section className="space-y-6" dir="rtl">
            <h1 className="text-lg font-bold">علاقه‌مندی‌ها</h1>

            <div className="flex items-center gap-3">
                <Input
                    placeholder="جست‌وجوی عنوان…"
                    size="large"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onPressEnter={() => void 0}
                    className="max-w-md"
                    allowClear
                />
            </div>

            <Tabs
                className="centered-tabs"
                activeKey={active}
                onChange={(k) => setActive(k as "tours" | "plans")}
                items={tabs}
                destroyInactiveTabPane
            />
        </section>
    );
}
