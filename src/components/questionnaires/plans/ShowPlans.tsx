// src/components/questionnaires/plans/ShowPlans.tsx
"use client";

import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import PlanCard from "@/components/plans/PlanCard";
import type {Plan} from "@/types/types";
import {useLatestAnswers} from "@/hooks/answers/useAnswers";
import {PiAirplaneTilt} from "react-icons/pi";
import {useGeneratePlan, usePlan} from "@/hooks/plans/usePlans";
import {useQueryClient} from "@tanstack/react-query";
import {getStr, isRecord} from "@/utils/functions";
import {useAuthStore} from "@/store/authStore";

function GeneratingLoader({
                              step = "در حال ساخت پلن اختصاصی شما...",
                              sub = "این کار ممکنه کمی طول بکشه"
                          }: { step?: string; sub?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="relative h-24 w-24">
                <div className="absolute inset-0 rounded-full border-4 border-blue-200"></div>
                <div
                    className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
                <PiAirplaneTilt className="absolute inset-0 m-auto text-blue-600 text-3xl animate-bounce"/>
            </div>
            <h3 className="mt-6 font-bold text-lg">{step}</h3>
            <p className="mt-2 text-gray-500 text-sm">{sub}</p>
            <div className="mt-6 w-64 h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                    className="h-full w-1/2 animate-[progress_2s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-blue-400 to-blue-600"/>
            </div>

            <style jsx>{`
              @keyframes progress {
                0% {
                  transform: translateX(-100%);
                }
                50% {
                  transform: translateX(0%);
                }
                100% {
                  transform: translateX(120%);
                }
              }
            `}</style>
        </div>
    );
}
interface HeaderPlansProps {
    data?: unknown;
}

export default function ShowPlans({ data }: HeaderPlansProps) {
    const rec = isRecord(data) ? data : {};
    const step = getStr(rec, "step", "در حال ساخت پلن اختصاصی شما...");
    const sub = getStr(
        rec,
        "sub",
        "بر اساس پاسخ‌های شما، در حال تولید مسیر سفر هستیم."
    );

    const qc = useQueryClient();
    const {data: latest, isLoading: isLatestLoading, isError: isLatestError} = useLatestAnswers();
    const role = useAuthStore((s) => s.user?.role);
    const callbackUrlByRole =
        role === "admin"
            ? "/dashboard/admin/history"
            : role === "manager"
                ? "/dashboard/manager/history"
                : "/dashboard/user/history";

    const [planId, setPlanId] = useState<string | undefined>(undefined);
    const hasRequestedRef = useRef(false);

    const genMut = useGeneratePlan();

    const planQuery = usePlan(planId, {
        enabled: !!planId,
        refetchInterval: false,
        staleTime: 0,
    });

    useEffect(() => {
        if (isLatestLoading || isLatestError) return;
        if (!latest) return;

        if (latest.is_filled === true && !hasRequestedRef.current && !planId) {
            hasRequestedRef.current = true;
            genMut
                .mutateAsync()
                .then((id) => {
                    setPlanId(id);
                })
                .catch(() => {
                });
        }
    }, [latest, isLatestLoading, isLatestError, planId, genMut]);

    if (isLatestLoading) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <GeneratingLoader step="در حال بررسی وضعیت آزمون..." sub="لطفاً صبر کنید"/>
                </div>
            </section>
        );
    }

    if (isLatestError || !latest) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-16">
                        <h3 className="font-bold text-lg">خطا در بررسی وضعیت پرسشنامه</h3>
                        <p className="text-gray-500 mt-2">لطفاً صفحه را مجدداً بارگذاری کنید.</p>
                    </div>
                </div>
            </section>
        );
    }

    if (!latest.is_filled) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-16">
                        <h3 className="font-bold text-lg">اول پرسشنامه رو تکمیل کن!</h3>
                        <p className="text-gray-500 mt-2">با پاسخ به چند سؤال، پلن اختصاصی برات می‌سازیم.</p>
                        <Link
                            href="/questionnaires/start"
                            className="inline-block mt-6 rounded-xl bg-main-blue px-6 py-3 font-bold text-white hover:opacity-90"
                        >
                            شروع پرسشنامه
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    const isGenerating = genMut.isPending && !planId;
    const isFetchingPlan = !!planId && (planQuery.isLoading || planQuery.isFetching);

    if (isGenerating || isFetchingPlan) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <GeneratingLoader
                        step={step}
                        sub={sub}
                    />
                </div>
            </section>
        );
    }

    if (genMut.isError || planQuery.isError) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-16">
                        <h3 className="font-bold text-lg">اوه! ساخت پلن با خطا مواجه شد</h3>
                        <p className="text-gray-500 mt-2">می‌تونی دوباره تلاش کنی.</p>
                        <button
                            className="cursor-pointer mt-6 rounded-xl bg-main-blue px-6 py-3 font-bold text-white hover:opacity-90 disabled:opacity-50"
                            onClick={async () => {
                                if (planId) {
                                    await qc.cancelQueries({queryKey: ["plan", planId]}).catch(() => {
                                    });
                                    qc.removeQueries({queryKey: ["plan", planId]});
                                }
                                setPlanId(undefined);
                                hasRequestedRef.current = false;
                                genMut.reset();
                            }}
                        >
                            تلاش مجدد
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    const plan: Plan | undefined = planQuery.data;
    if (!plan) {
        return (
            <section className="-mt-14 pb-20">
                <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-16">
                        <h3 className="font-bold text-lg">پلنی برای نمایش وجود ندارد</h3>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="-mt-14 pb-20">
            <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center items-center">
                    <PlanCard key={plan.id} plan={plan} callbackUrl={callbackUrlByRole}/>
                </div>
            </div>
        </section>
    );
}
