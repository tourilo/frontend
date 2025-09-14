// src/components/destinations/DestinationHero.tsx
"use client";

import { useMemo, useState, useRef } from "react";
import Image from "next/image";
import { Modal, Carousel } from "antd";
import type { CarouselRef } from "antd/es/carousel";
import type { Destination } from "@/types/types";
import { FiMoreHorizontal } from "react-icons/fi";

export default function DestinationHero({ destination }: { destination: Destination }) {
    const gallery = useMemo(
        () =>
            Array.isArray(destination.gallery_images)
                ? destination.gallery_images.filter(Boolean)
                : [],
        [destination.gallery_images]
    );

    const images = useMemo(
        () => [destination.main_image_url, ...gallery].filter(Boolean) as string[],
        [destination.main_image_url, gallery]
    );

    const [openLightbox, setOpenLightbox] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const carouselRef = useRef<CarouselRef>(null);

    const handleOpenLightbox = (startIndex = 0) => {
        setActiveIndex(startIndex);
        setOpenLightbox(true);
    };

    return (
        <section className="relative" dir="rtl">
            <div className="mt-4 grid gap-6 md:grid-cols-2">
                {/* توضیحات */}
                <div>
                    <h1 className="mb-5 font-modam text-2xl md:text-3xl font-extrabold text-gray-900">
                        {destination.title}
                    </h1>
                    <div className="order-2 md:order-1">
                        <p className="leading-8 text-gray-700 text-justify">
                            {destination.description || "—"}
                        </p>
                    </div>
                </div>

                {/* تصویر بزرگ */}
                <div className="order-1 md:order-2">
                    <div className="relative h-52 sm:h-64 md:h-72 w-full overflow-hidden rounded-2xl">
                        {images.length ? (
                            <Image
                                unoptimized
                                src={images[0]}
                                alt={destination.title}
                                fill
                                sizes="(max-width:768px) 100vw, 50vw"
                                className="object-cover"
                                priority
                                onClick={() => handleOpenLightbox(0)}
                            />
                        ) : (
                            <div className="grid h-full w-full place-items-center rounded-2xl bg-gray-100 text-gray-400">
                                بدون تصویر
                            </div>
                        )}
                    </div>

                    <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-center">
                        <div className="relative -mx-4 md:mx-0">
                            <div className="flex items-center gap-2 overflow-x-auto px-4 md:px-0 min-w-0 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none]">
                                <style jsx>{`
                  div::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>

                                {images.slice(1, 6).map((src, i) => (
                                    <button
                                        key={`${src}-${i}`}
                                        type="button"
                                        className="cursor-pointer relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200"
                                        onClick={() => handleOpenLightbox(i + 1)} // اسلاید متناظر
                                        aria-label="نمایش گالری"
                                    >
                                        <Image
                                            unoptimized
                                            src={src}
                                            alt={`${destination.title} - ${i + 1}`}
                                            fill
                                            sizes="96px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {images.length > 1 && (
                            <button
                                type="button"
                                onClick={() => handleOpenLightbox(0)}
                                className="cursor-pointer md:ml-auto w-full md:w-auto flex shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
                            >
                                <FiMoreHorizontal className="text-lg" />
                                مشاهده بیشتر
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* لایت‌باکس گالری — Carousel آنت‌دیزاین */}
            <Modal
                open={openLightbox}
                footer={null}
                onCancel={() => setOpenLightbox(false)}
                centered
                width={900}
                className="!p-0"
                afterOpenChange={(open) => {
                    if (open) {
                        // رفتن به اسلاید انتخاب‌شده بعد از باز شدن مودال
                        carouselRef.current?.goTo(activeIndex, false);
                    }
                }}
            >
                {images.length > 0 ? (
                    <Carousel ref={carouselRef} dots autoplay infinite>
                        {images.map((src, idx) => (
                            <div key={`${src}-${idx}`}>
                                <div className="relative h-[60vh] w-full overflow-hidden rounded-xl">
                                    <Image
                                        unoptimized
                                        src={src}
                                        alt={`${destination.title} - ${idx + 1}`}
                                        fill
                                        sizes="100vw"
                                        className="object-contain bg-black/5"
                                    />
                                </div>
                            </div>
                        ))}
                    </Carousel>
                ) : (
                    <div className="grid h-80 place-items-center text-gray-400">بدون تصویر</div>
                )}
            </Modal>
        </section>
    );
}
