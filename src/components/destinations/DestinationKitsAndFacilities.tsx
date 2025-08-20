// src/components/destinations/DestinationKitsAndFacilities.tsx
"use client";

import type { Destination } from "@/types/types";
import React from "react";

export default function DestinationKitsAndFacilities({ destination }: { destination: Destination }) {
    const facilities = Array.isArray(destination.facilities) ? destination.facilities.filter(Boolean) : [];
    const required = Array.isArray(destination.required_items) ? destination.required_items.filter(Boolean) : [];

    if (!facilities.length && !required.length) return null;

    const Chip: React.FC<React.PropsWithChildren> = ({ children }) => (
        <span className="inline-block rounded-xl border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
      {children}
    </span>
    );

    return (
        <section dir="rtl" className="mt-10 mx-auto max-w-5xl px-4 py-8">
            <div className="grid gap-10 md:grid-cols-2">
                {!!required.length && (
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="mb-4 text-center md:text-right font-modam text-[1rem] font-bold">لوازم موردنیاز</h3>
                        <div className="flex w-full flex-wrap justify-center md:justify-start gap-2">
                            {required.map((item, i) => (
                                <Chip key={i}>{item}</Chip>
                            ))}
                        </div>
                    </div>
                )}

                {!!facilities.length && (
                    <div className="flex flex-col items-center md:items-start">
                        <h3 className="mb-4 text-center md:text-right font-modam text-[1rem] font-bold">امکانات رفاهی</h3>
                        <div className="flex w-full flex-wrap justify-center md:justify-start gap-2">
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
