"use client";

import { useState, useMemo } from "react";
import { Input } from "antd";
import TourCard from "@/components/tour/TourCard/TourCard";
import {Tour} from "@/components/tour/TourCard/TourCard";

const mockTours: Tour[] = [
    {
        id: 1,
        title: "تور ماسال (ساحل یاس)",
        city: "لاهیجان",
        province: "گیلان",
        start: "۱۴ خرداد",
        end: "۱۸ خرداد",
        rating: 4.5,
        votes: 72,
        price: "11,498,000",
        image: "/gallery/5.jpg",
    },
    {
        id: 2,
        title: "تور جنگل الیسا",
        city: "ماسال",
        province: "گیلان",
        start: "۱۴ خرداد",
        end: "۱۸ خرداد",
        rating: 4.6,
        votes: 80,
        price: "9,780,000",
        image: "/gallery/1.jpg",
    },
    {
        id: 3,
        title: "تور ساحل یاس",
        city: "چابهار",
        province: "سیستان",
        start: "۱۵ تیر",
        end: "۱۹ تیر",
        rating: 4.4,
        votes: 63,
        price: "13,240,000",
        image: "/gallery/2.jpg",
    },
    {
        id: 4,
        title: "تور تنگه ارم",
        city: "شیراز",
        province: "فارس",
        start: "۲۱ مرداد",
        end: "۲۵ مرداد",
        rating: 4.7,
        votes: 51,
        price: "10,550,000",
        image: "/gallery/3.jpg",
    },
];

export default function FavoritesPage() {
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const q = query.trim();
        if (!q) return mockTours;
        return mockTours.filter((t) =>
            (t.title + t.city + t.province).includes(q)
        );
    }, [query]);

    return (
        <section className="space-y-6">
            <h1 className="text-lg font-bold">علاقه‌مندی‌ها</h1>

            <Input
                placeholder="جست‌وجوی تور یا مقصد…"
                size="large"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="max-w-md"
            />

            <div
                className="mt-5 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((tour) => (
                    <TourCard key={tour.id} tour={tour} />
                ))}

                {filtered.length === 0 && (
                    <p className="col-span-full text-center text-gray-500">
                        نتیجه‌ای یافت نشد.
                    </p>
                )}
            </div>
        </section>
    );
}
