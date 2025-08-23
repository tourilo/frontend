// src/components/tours/TourHero.tsx
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Modal } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { Tour } from "@/types/types";
import { FiMoreHorizontal } from "react-icons/fi";
import { BsCalendar4 } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";

export default function TourHero({ tour }: { tour: Tour }) {
    // گالری
    const gallery = useMemo(
        () =>
            Array.isArray(tour.gallery_images)
                ? tour.gallery_images.filter(Boolean)
                : [],
        [tour.gallery_images]
    );
    const images = useMemo(
        () => [tour.main_image_url, ...gallery].filter(Boolean) as string[],
        [tour.main_image_url, gallery]
    );

    // تاریخ و قیمت
    const dateFa = useMemo(() => {
        if (!tour.start_date) return "—";
        try {
            const d = new Date(tour.start_date);
            return d.toLocaleDateString("fa-IR", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            });
        } catch {
            return "—";
        }
    }, [tour.start_date]);

    const priceFa = useMemo(() => {
        if (tour.price == null) return "—";
        const n = Number(tour.price);
        if (!isFinite(n)) return "—";
        return `${n.toLocaleString("fa-IR")} تومان`;
    }, [tour.price]);

    const durationText =
        tour.duration_days != null || tour.duration_nights != null
            ? `${tour.duration_days ?? 0} روز و ${tour.duration_nights ?? 0} شب`
            : "—";

    const ratingNum = Number.isFinite(tour.rating)
        ? Number(tour.rating).toFixed(1)
        : "0.0";
    const ratingCount =
        typeof tour.rating_count === "number"
            ? tour.rating_count.toLocaleString("fa-IR")
            : "0";

    const [openLightbox, setOpenLightbox] = useState(false);
    const disabled = tour.enabled === false;

    // کارت خلاصه
    const SummaryCard: React.FC<
        React.PropsWithChildren<{ title: string }>
        > = ({ title, children }) => (
        <div className="rounded-xl bg-[#F6F6F7] px-4 py-3 text-center">
            <div className="text-xs text-gray-500">{title}</div>
            <div className="mt-4 text-sm font-bold text-gray-800">{children}</div>
        </div>
    );

    return (
        <section className="relative" dir="rtl">
            {/* پیام غیرفعال بودن تور */}
            {disabled && (
                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm font-bold">
                    این تور در حال حاضر غیر فعال می‌باشد
                </div>
            )}

            {/* ردیف اصلی: متن + تصویر */}
            <div className="mt-4 grid gap-6 md:grid-cols-2">
                {/* متن سمت چپ */}
                <div>
                    <h1 className="mb-5 font-modam text-2xl md:text-3xl font-extrabold text-gray-900">
                        {tour.title}
                    </h1>

                    <p className="leading-8 text-gray-700 text-justify">
                        {tour.description || "—"}
                    </p>

                    {/* کارت‌های خلاصه زیر توضیحات */}
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <SummaryCard title="تاریخ رفت">
              <span className="inline-flex items-center gap-1">
                <BsCalendar4 className="text-main-orange text-[0.95rem]" />
                  {dateFa}
              </span>
                        </SummaryCard>

                        <SummaryCard title="مدت زمان سفر">{durationText}</SummaryCard>

                        <SummaryCard title="امتیاز تور">
              <span className="inline-flex items-center gap-1">
                <AiFillStar className="text-yellow-400 text-[1rem]" />
                  {ratingNum}
                  <span className="text-gray-400 text-[0.7rem]">
                  ({ratingCount} نظر)
                </span>
              </span>
                        </SummaryCard>

                        <SummaryCard title="قیمت برای هر نفر">
                            <span className="text-main-blue text-[0.8rem]">{priceFa}</span>
                        </SummaryCard>
                    </div>
                </div>

                {/* تصویر سمت راست */}
                <div>
                    <div className="relative h-52 sm:h-64 md:h-72 w-full overflow-hidden rounded-2xl">
                        {images.length ? (
                            <Image
                                src={images[0]}
                                alt={tour.title}
                                fill
                                sizes="(max-width:768px) 100vw, 50vw"
                                className="object-cover"
                                priority
                                unoptimized
                            />
                        ) : (
                            <div className="grid h-full w-full place-items-center rounded-2xl bg-gray-100 text-gray-400">
                                بدون تصویر
                            </div>
                        )}
                    </div>

                    {/* بندانگشتی‌ها + مشاهده بیشتر (فیکس موبایل) */}
                    <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-center">
                        {/* ریل اسکرول افقی با حذف سرریز در موبایل */}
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
                                        className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200"
                                        onClick={() => setOpenLightbox(true)}
                                        aria-label="نمایش گالری"
                                    >
                                        <Image
                                            src={src}
                                            alt={`${tour.title} - ${i + 1}`}
                                            fill
                                            sizes="96px"
                                            className="object-cover"
                                            unoptimized
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {images.length > 1 && (
                            <button
                                type="button"
                                onClick={() => setOpenLightbox(true)}
                                className="md:ml-auto w-full md:w-auto flex shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
                            >
                                <FiMoreHorizontal className="text-lg" />
                                مشاهده بیشتر
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* لایت‌باکس گالری */}
            <Modal
                open={openLightbox}
                footer={null}
                onCancel={() => setOpenLightbox(false)}
                centered
                width={900}
                className="!p-0"
            >
                {images.length > 0 ? (
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        spaceBetween={8}
                    >
                        {images.map((src, idx) => (
                            <SwiperSlide key={`${src}-${idx}`}>
                                <div className="relative h-[60vh] w-full overflow-hidden rounded-xl">
                                    <Image
                                        src={src}
                                        alt={`${tour.title} - ${idx + 1}`}
                                        fill
                                        sizes="100vw"
                                        className="object-contain bg-black/5"
                                        priority={idx === 0}
                                        unoptimized
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="grid h-80 place-items-center text-gray-400">
                        بدون تصویر
                    </div>
                )}
            </Modal>
        </section>
    );
}
