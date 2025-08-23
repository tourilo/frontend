// src/components/tour/TourCard/TourCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AiFillStar, AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { BsCalendar4 } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import type { Tour } from "@/types/types";
import { useAuthStore } from "@/store/authStore";
import { useToggleFavorite } from "@/hooks/favorites/useFavorites";

type Props = { tour: Tour };

export default function TourCard({ tour }: Props) {
    const user = useAuthStore((s) => s.user);
    const toggleMut = useToggleFavorite();

    const pathname = usePathname();
    const searchParams = useSearchParams();
    const callbackUrl = `${pathname}${searchParams?.toString() ? `?${searchParams.toString()}` : ""}`;

    // وضعیت لایک اولیه (اگر from with-likes آمده باشد)
    const [liked, setLiked] = useState<boolean>(!!tour.is_liked);

    const {
        id, title, origin, destination, start_date,
        rating, rating_count, price, main_image_url, enabled,
    } = tour;

    const disabled = enabled === false;
    const cover = main_image_url || "/destination/placeholder.jpg";

    const dateFa = useMemo(() => {
        if (!start_date) return null;
        const d = new Date(start_date);
        return isNaN(d.getTime())
            ? null
            : d.toLocaleDateString("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" });
    }, [start_date]);

    const priceFa = useMemo(() => {
        if (price == null) return null;
        const num = typeof price === "string" ? Number(price) : price;
        return Number.isFinite(num) ? num.toLocaleString("fa-IR") : null;
    }, [price]);

    const safeRating = useMemo(() => {
        const r = typeof rating === "number" ? rating : Number(rating);
        return Number.isFinite(r) ? r : 0;
    }, [rating]);

    const safeRatingCountFa = useMemo(() => {
        const rc = typeof rating_count === "number" ? rating_count : Number(rating_count);
        return Number.isFinite(rc) ? rc.toLocaleString("fa-IR") : "0";
    }, [rating_count]);

    const href = { pathname: `/tour/${id}`, query: { callbackUrl } };

    const onLikeClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) return;

        const next = !liked;
        setLiked(next); // optimistic
        toggleMut.mutate(
            { id, like: next },
            { onError: () => setLiked(!next) }
        );
    };

    return (
        <Link
            href={href}
            prefetch={false}
            dir="rtl"
            className="block rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
        >
            <div className="relative h-40 w-full overflow-hidden rounded-t-2xl">
                <Image
                    unoptimized
                    src={cover}
                    alt={title}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover"
                />

                {/* دکمه لایک فقط برای کاربر لاگین */}
                {user ? (
                    <button
                        type="button"
                        onClick={onLikeClick}
                        aria-label="پسندیدن"
                        aria-pressed={liked}
                        disabled={toggleMut.isPending}
                        className="absolute top-2 left-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-main-orange shadow hover:bg-white disabled:opacity-70"
                    >
                        {liked ? <AiFillHeart className="text-[18px]" /> : <AiOutlineHeart className="text-[18px]" />}
                    </button>
                ) : null}
            </div>

            <div className="space-y-5 p-4 text-sm">
                {/* عنوان + امتیاز */}
                <h3 className="flex items-start justify-between gap-2 font-bold leading-6">
                    <span className="line-clamp-1">{title}</span>
                    <span className="shrink-0 inline-flex items-center gap-1 font-normal text-gray-500">
            <AiFillStar className="text-yellow-400 text-[1rem]" />
                        {safeRating.toFixed(1)}{" "}
                        <span className="text-gray-400">({safeRatingCountFa} نظر)</span>
          </span>
                </h3>

                {/* مبدا/مقصد + تاریخ شروع */}
                <div className="flex items-center justify-between text-gray-600 gap-2">
          <span className="flex items-center gap-1 min-w-0">
            <IoLocationOutline className="text-main-orange shrink-0" />
            <span className="truncate">
              {origin ? `${origin}` : "—"}
                {origin && destination ? "، " : ""}
                {destination ? `${destination}` : ""}
            </span>
          </span>
                    <span className="flex items-center gap-1 shrink-0">
            <BsCalendar4 className="text-main-orange text-[0.9rem]" />
                        {dateFa ?? "—"}
          </span>
                </div>

                {/* قیمت / وضعیت */}
                <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
                    <div>{disabled ? "وضعیت" : "قیمت برای هر نفر"}</div>
                    <div className={`mt-1 font-bold text-[0.9rem] ${disabled ? "text-amber-700" : "text-main-blue"}`}>
                        {disabled ? "این تور غیر فعال است" : (priceFa ? `${priceFa} تومان` : "—")}
                    </div>
                </div>
            </div>
        </Link>
    );
}
