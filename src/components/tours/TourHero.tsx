// src/components/tours/TourHero.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Modal, Rate, Tooltip, Button, Carousel } from "antd";
import type { CarouselRef } from "antd/es/carousel";
import type { Tour } from "@/types/types";
import { FiMoreHorizontal } from "react-icons/fi";
import { BsCalendar4 } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { useAuthStore } from "@/store/authStore";
import { useRatingSummary, useRateMutation } from "@/hooks/ratings/useRatings";
import { toastSuccess } from "@/utils/toast";
import { usePathname, useRouter } from "next/navigation";

export default function TourHero({ tour }: { tour: Tour }) {
    // --- گالری
    const gallery = useMemo(
        () => (Array.isArray(tour.gallery_images) ? tour.gallery_images.filter(Boolean) : []),
        [tour.gallery_images]
    );
    const images = useMemo(
        () => [tour.main_image_url, ...gallery].filter(Boolean) as string[],
        [tour.main_image_url, gallery]
    );

    // --- تاریخ و قیمت
    const dateFa = useMemo(() => {
        if (!tour.start_date) return "—";
        try {
            const d = new Date(tour.start_date);
            return d.toLocaleDateString("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" });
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

    // --- وضعیت تور
    const [openLightbox, setOpenLightbox] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0); // اسلاید اولیه‌ی مودال
    const disabled = tour.enabled === false;

    // --- لاگین
    const { user } = useAuthStore();
    const isLoggedIn = Boolean(user?.id);

    // --- مسیر فعلی برای callback
    const router = useRouter();
    const pathname = usePathname();
    const goToLogin = () => {
        const cb = encodeURIComponent(pathname || "/");
        router.push(`/auth?callbackUrl=${cb}`);
    };

    // --- امتیازدهی
    const { data: ratingSummary, isLoading: loadingRating } = useRatingSummary(
        "tour",
        tour.id,
        Boolean(tour.id && isLoggedIn)
    );
    const rateMutation = useRateMutation();

    const displayAvg = useMemo(() => {
        if (ratingSummary?.rating != null) return Number(ratingSummary.rating).toFixed(1);
        if (Number.isFinite(tour.rating)) return Number(tour.rating).toFixed(1);
        return "0.0";
    }, [ratingSummary?.rating, tour.rating]);

    const displayCount = useMemo(() => {
        const count = typeof tour.count_of_comments === "number" ? tour.count_of_comments : 0;
        return count.toLocaleString("fa-IR");
    }, [tour.count_of_comments]);

    const [myRate, setMyRate] = useState<number | undefined>(undefined);
    useEffect(() => {
        if (ratingSummary && typeof ratingSummary.user_rate === "number") {
            setMyRate(ratingSummary.user_rate);
        } else {
            setMyRate(0);
        }
    }, [ratingSummary, ratingSummary?.user_rate]);

    async function handleRateChange(value: number) {
        if (!isLoggedIn) {
            goToLogin();
            return;
        }
        try {
            setMyRate(value);
            await rateMutation.mutateAsync({ entity_type: "tour", entity_id: tour.id, rate: value });
            toastSuccess("امتیاز شما ثبت شد.");
        } catch {
            setMyRate(ratingSummary?.user_rate ?? 0);
        }
    }

    // کارت خلاصه
    const SummaryCard: React.FC<React.PropsWithChildren<{ title: string }>> = ({ title, children }) => (
        <div className="rounded-xl bg-[#F6F6F7] px-4 py-3 text-center">
            <div className="text-xs text-gray-500">{title}</div>
            <div className="mt-4 text-sm font-bold text-gray-800">{children}</div>
        </div>
    );

    // --- Carousel داخل Modal
    const carouselRef = useRef<CarouselRef>(null);
    const handleOpenLightbox = (startIndex = 0) => {
        setActiveIndex(startIndex);
        setOpenLightbox(true);
    };

    return (
        <section className="relative" dir="rtl">
            {disabled && (
                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm font-bold">
                    این تور در حال حاضر غیر فعال می‌باشد
                </div>
            )}

            <div className="mt-4 grid gap-6 md:grid-cols-2">
                {/* متن */}
                <div>
                    <h1 className="mb-5 font-modam text-2xl md:text-3xl font-extrabold text-gray-900">{tour.title}</h1>

                    <p className="leading-8 text-gray-700 text-justify">{tour.description || "—"}</p>

                    {/* امتیازدهی */}
                    <div className="mt-4 flex flex-col gap-2 rounded-xl border border-gray-100 bg-white px-3 py-2">
                        <span className="text-[0.8rem] text-gray-600 "> امتیاز خود را ثبت کنید</span>
                        <div className="flex items-center gap-3">
                            <Tooltip
                                title={
                                    loadingRating
                                        ? "در حال دریافت..."
                                        : isLoggedIn
                                            ? "برای ثبت/تغییر امتیاز کلیک کنید"
                                            : "برای امتیازدهی وارد شوید"
                                }
                            >
                                <Rate
                                    allowClear
                                    disabled={loadingRating || rateMutation.isPending}
                                    value={myRate}
                                    onChange={(val) => {
                                        if (!isLoggedIn) {
                                            goToLogin();
                                        } else {
                                            handleRateChange(val);
                                        }
                                    }}
                                />
                            </Tooltip>

                            {!isLoggedIn ? (
                                <Button size="small" type="primary" onClick={goToLogin}>
                                    ورود برای امتیازدهی
                                </Button>
                            ) : (
                                <div className="text-xs text-gray-500">
                                    {loadingRating ? "…" : myRate ? `امتیاز شما: ${myRate}` : ""}
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        {tour.button_name && tour.button_link && (
                            <div className="w-1/2 mt-3">
                                <Button
                                    type="primary"
                                    className="!w-full"
                                    href={tour.button_link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {tour.button_name}
                                </Button>
                            </div>
                        )}
                    </div>
                    {/* کارت‌های خلاصه */}
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <SummaryCard title="تاریخ رفت"><span className="inline-flex items-center gap-1"><BsCalendar4 className="text-main-orange text-[0.95rem]" />{dateFa}</span>
                        </SummaryCard>

                        <SummaryCard title="مدت زمان سفر">{durationText}</SummaryCard>

                        <SummaryCard title="امتیاز تور">
              <span className="inline-flex items-center gap-1">
                <AiFillStar className="text-yellow-400 text-[1rem]" />
                  {displayAvg}
                  <span className="text-gray-400 text-[0.7rem]">({displayCount} نظر)</span>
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
                                onClick={() => handleOpenLightbox(0)}
                            />
                        ) : (
                            <div className="grid h-full w-full place-items-center rounded-2xl bg-gray-100 text-gray-400">
                                بدون تصویر
                            </div>
                        )}
                    </div>

                    {/* بندانگشتی‌ها + مشاهده بیشتر */}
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
                                        onClick={() => handleOpenLightbox(i + 1)} // اسلاید متناظر را باز کن
                                        aria-label="نمایش گالری"
                                    >
                                        <Image src={src} alt={`${tour.title} - ${i + 1}`} fill sizes="96px" className="object-cover" unoptimized />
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

            {/* لایت‌باکس گالری — با Carousel آنت‌دیزاین */}
            <Modal
                open={openLightbox}
                footer={null}
                onCancel={() => setOpenLightbox(false)}
                centered
                width={900}
                className="!p-0"
                afterOpenChange={(open) => {
                    if (open) {
                        // رفتن به اسلاید موردنظر بعد از باز شدن مودال
                        // (بدون انیمیشن، تا فریم اول درست رندر شود)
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
                                        src={src}
                                        alt={`${tour.title} - ${idx + 1}`}
                                        fill
                                        sizes="100vw"
                                        className="object-contain bg-black/5"
                                        unoptimized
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
