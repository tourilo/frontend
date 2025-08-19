// src/components/home/EconomicTours.tsx
"use client";

import React from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import TourCard from "@/components/tour/TourCard/TourCard";
import {getStr, isRecord} from "@/utils/functions";

interface EconomicToursProps {
    data?: unknown;
}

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
    {
        id: 5,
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
    {
        id: 6,
        title: "تور ساحل یاس",
        city: "چابهار",
        province: "سیستان",
        start: "۱۴ خرداد",
        end: "۱۸ خرداد",
        rating: 4.5,
        votes: 72,
        price: "11,498,000",
        image: "/gallery/4.jpg",
    },
];

export default function EconomicTours({ data }: EconomicToursProps) {
    const headers = isRecord(data) ? data : {};

    const title = getStr(headers, "tours_header_2", "سفرهای اقتصادی");

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
            <header className="mb-6 flex items-center justify-between">
                <h2 className="font-modam text-xl font-bold sm:text-2xl">{title}</h2>

                <a href="#" className="flex items-center gap-1 text-main-blue hover:underline">
                    مشاهده‌ همه
                    <FiArrowLeft className="text-lg" />
                </a>
            </header>

            <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                spaceBetween={24}
                centeredSlides={false}
                breakpoints={{
                    0: { slidesPerView: 1.2 },
                    640: { slidesPerView: 2.2 },
                    768: { slidesPerView: 3.2 },
                    1280: { slidesPerView: 4 },
                }}
            >
                {tours.map((t) => (
                    <SwiperSlide key={t.id} className="h-auto">
                        <TourCard tour={t} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}
