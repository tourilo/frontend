// src/components/tours/TourKitsAndFacilities.tsx
"use client";

import type { Tour } from "@/types/types";
import React from "react";

export default function TourKitsAndFacilities({ tour }: { tour: Tour }) {
    const facilities = Array.isArray(tour.facilities) ? tour.facilities.filter(Boolean) : [];
    const required = Array.isArray(tour.required_items) ? tour.required_items.filter(Boolean) : [];

    if (!facilities.length && !required.length) return null;

    const Chip: React.FC<React.PropsWithChildren> = ({ children }) => (
        <span className="inline-block rounded-xl border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
      {children}
    </span>
    );

    return (
        <section dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
            <div className="grid gap-10 md:grid-cols-2">
                {!!required.length && (
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="mb-4 text-center md:text-right font-modam text-[1rem] font-bold">لوازم موردنیاز</h3>
                        <div className="flex w-full flex-wrap justify-center gap-2 md:justify-start">
                            {required.map((item, i) => (
                                <Chip key={i}>{item}</Chip>
                            ))}
                        </div>
                    </div>
                )}

                {!!facilities.length && (
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="mb-4 text-center md:text-right font-modam text-[1rem] font-bold">امکانات</h3>
                        <div className="flex w-full flex-wrap justify-center gap-2 md:justify-start">
                            {facilities.map((f, i) => (
                                <Chip key={i}>{f}</Chip>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
