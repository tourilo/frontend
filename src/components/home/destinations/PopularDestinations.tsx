// src/components/home/destinations/PopularDestinations.tsx
"use client";

import Image from "next/image";
import { getStr, isRecord } from "@/utils/functions";

type Dest = { id: number; name: string; img: string };

const destinations: Dest[] = [
    { id: 1, name: "رشت", img: "/destination/1.jpg" },
    { id: 2, name: "رامسر", img: "/destination/2.jpg" },
    { id: 3, name: "فیلبند", img: "/destination/3.jpg" },
    { id: 4, name: "مشهد", img: "/destination/4.jpg" },
    { id: 5, name: "ماسال", img: "/destination/5.jpg" },
    { id: 6, name: "شیراز", img: "/destination/6.jpg" },
    { id: 7, name: "تهران", img: "/destination/7.jpg" },
    { id: 8, name: "قشم", img: "/destination/8.jpg" },
];

interface PopularDestinationsProps {
    /** JSON: sections.best_destination */
    data?: unknown;
}

export default function PopularDestinations({ data }: PopularDestinationsProps) {
    const section = isRecord(data) ? data : {};
    const title = getStr(section, "best_destination_title", "محبوب‌ترین مقاصد");

    return (
        <section className="mx-auto max-w-4xl px-4 py-12">
            <h2 className="mb-8 text-right font-modam text-2xl font-bold">{title}</h2>

            <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                {destinations.map(({ id, name, img }) => (
                    <article
                        key={id}
                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
                    >
                        <div className="relative h-26 sm:h-28 lg:h-28 w-full">
                            <Image
                                src={img}
                                alt={name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 50vw, (max-width:1024px) 33vw, 25vw"
                                priority={id <= 4}
                            />
                        </div>
                        <p className="py-3 text-center font-bold text-gray-700">{name}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
