// src/components/plans/PlanItinerary.tsx
"use client";

import { useMemo, useState } from "react";
import type { Plan } from "@/types/types";
import { FiChevronDown } from "react-icons/fi";

const toFa = (s: string | number) =>
    String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export default function PlanItinerary({ plan }: { plan: Plan }) {
    const days = useMemo(
        () => [...(plan.days ?? [])].sort((a, b) => (a.day ?? 0) - (b.day ?? 0)),
        [plan.days]
    );

    const [open, setOpen] = useState<boolean[]>(
        () => days.map((_, i) => i === 0)
    );

    const allOpen = open.every(Boolean);
    const toggleAll = () => setOpen(days.map(() => !allOpen));
    const toggleIdx = (i: number) =>
        setOpen((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

    return (
        <section className="mx-auto max-w-5xl px-4 py-6" dir="rtl">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-extrabold">جزئیات سفرنامه</h2>
                <button
                    type="button"
                    onClick={toggleAll}
                    className="cursor-pointer text-sm font-bold text-blue-600 hover:opacity-80"
                >
                    {allOpen ? "بستن همه" : "باز کردن همه"}
                </button>
            </div>

            <div className="rounded-2xl bg-gray-50 p-3">
                {days.map((d, i) => {
                    const isOpen = open[i];
                    const dayLabel = `روز ${toFa(d.day ?? i + 1)}`;
                    return (
                        <div key={`day-${i}`} className="mb-3 last:mb-0">
                            {/* سرآیند روز */}
                            <button
                                type="button"
                                onClick={() => toggleIdx(i)}
                                className={[
                                    "cursor-pointer flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-right transition",
                                    isOpen ? "border-blue-200 ring-2 ring-blue-100" : "border-gray-200 hover:border-gray-300",
                                ].join(" ")}
                            >
                                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-md border border-blue-200 bg-blue-50 text-blue-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                      <path d="M9 16.2l-3.5-3.5-1.4 1.4L9 19 20.3 7.7l-1.4-1.4z" fill="currentColor" />
                    </svg>
                  </span>
                                    <div className="text-sm sm:text-base">
                                        <div className="font-bold">{dayLabel}</div>
                                        {d.title ? (
                                            <div className="text-xs text-gray-500 mt-0.5">{d.title}</div>
                                        ) : null}
                                    </div>
                                </div>
                                <FiChevronDown
                                    className={[
                                        "text-xl transition-transform",
                                        isOpen ? "rotate-180 text-blue-600" : "text-gray-500",
                                    ].join(" ")}
                                />
                            </button>

                            {/* بدنه روز */}
                            {isOpen && (
                                <div className="mt-2 rounded-xl border border-gray-200 bg-white px-5 py-4 leading-7 text-gray-700">
                                    {Array.isArray(d.activities) && d.activities.length > 0 ? (
                                        <ul className="list-disc pr-5 space-y-2">
                                            {d.activities.map((act, idx) => (
                                                <li key={idx} className="text-[13px] sm:text-sm">
                                                    {act}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-gray-500">فعالیتی ثبت نشده است.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
