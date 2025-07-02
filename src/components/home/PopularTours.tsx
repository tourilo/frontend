// src/components/PopularTours.tsx
"use client";

import {FiArrowLeft} from "react-icons/fi";
import TourCard from "@/components/tour/TourCard/TourCard";


const tours = [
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
        rating: 4.5,
        votes: 72,
        price: "11,498,000",
        image: "/gallery/1.jpg",
    },
    {
        id: 3,
        title: "تور ساحل یاس",
        city: "چابهار",
        province: "سیستان",
        start: "۱۴ خرداد",
        end: "۱۸ خرداد",
        rating: 4.5,
        votes: 72,
        price: "11,498,000",
        image: "/gallery/2.jpg",
    },
    {
        id: 4,
        title: "تور ساحل یاس",
        city: "چابهار",
        province: "سیستان",
        start: "۱۴ خرداد",
        end: "۱۸ خرداد",
        rating: 4.5,
        votes: 72,
        price: "11,498,000",
        image: "/gallery/3.jpg",
    },
];

export default function PopularTours() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
            <header className="mb-6 flex items-center justify-between">
                <h2 className="font-modam text-xl font-bold sm:text-2xl">
                    محبوب‌ترین تور‌های امسال توریلو
                </h2>

                <a href="#" className="flex items-center gap-1 text-main-blue hover:underline">
                    مشاهده‌ همه
                    <FiArrowLeft className="text-lg"/>
                </a>
            </header>

            <div
                className="
          grid gap-6
          sm:grid-cols-2
          md:grid-cols-3
          xl:grid-cols-4"
            >
                {tours.map((tour) => (
                    <TourCard key={tour.id} tour={tour}/>
                ))}
            </div>
        </section>
    );
}
