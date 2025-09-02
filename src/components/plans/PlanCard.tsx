// src/components/plans/PlanCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import {useEffect, useMemo, useState} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import type { Plan } from "@/types/types";
import { useAuthStore } from "@/store/authStore";
import { useToggleFavorite } from "@/hooks/favorites/useFavorites";

import { TbBeach } from "react-icons/tb";
import { MdOutlineForest } from "react-icons/md";
import { FiSun } from "react-icons/fi";
import { PiCity, PiAirplaneTilt, PiMosque, PiMountains } from "react-icons/pi";
import { GiVikingLonghouse } from "react-icons/gi";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

type PlanCardProps = {
    plan: Plan;
    tagIcon?: ReactNode;
    /** اگر ست شود، به‌عنوان callbackUrl استفاده می‌شود؛ در غیر این صورت مثل قبل از مسیر فعلی ساخته می‌شود. */
    callbackUrl?: string;
};

function normalizeFa(input?: string) {
    return (input ?? "")
        .replace(/\s+/g, " ")
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .trim();
}

function getCategoryIcon(category?: string): ReactNode {
    const c = normalizeFa(category);
    if (!c) return null;

    if (["ساحل", "دریا", "Beach"].includes(c)) return <TbBeach aria-label="ساحل" />;
    if (["جنگل", "جنگلی"].includes(c)) return <MdOutlineForest aria-label="جنگل" />;
    if (["کویر", "بیابان"].includes(c)) return <FiSun aria-label="کویر" />;
    if (["شهری", "شهر"].includes(c)) return <PiCity aria-label="شهری" />;
    if (["خارجی", "بین‌المللی", "بین المللی", "خارج از کشور"].includes(c))
        return <PiAirplaneTilt aria-label="خارجی" />;
    if (["مذهبی", "زیارتی", "زیارت"].includes(c)) return <PiMosque aria-label="مذهبی" />;
    if (["کوهستانی", "کوه", "کوه‌نوردی", "کوهستان", "کوهنوردی"].includes(c))
        return <PiMountains aria-label="کوهستانی" />;
    if (["تاریخی", "تاریخ"].includes(c)) return <GiVikingLonghouse aria-label="تاریخی" />;
    return null;
}

export default function PlanCard({ plan, tagIcon, callbackUrl }: PlanCardProps) {
    const user = useAuthStore((s) => s.user);
    const toggleMut = useToggleFavorite();

    // default callbackUrl (مثل قبل)
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const builtCallbackUrl = `${pathname}${searchParams?.toString() ? `?${searchParams}` : ""}`;

    // اگر پراپس داده شده باشد همان را استفاده می‌کنیم؛ وگرنه مقدار ساخته‌شده قبلی
    const finalCallbackUrl = callbackUrl ?? builtCallbackUrl;

    const { main_image_url, title, category, destination, id, is_liked } = plan;
    const cover = useMemo(() => main_image_url || "/destination/placeholder.jpg", [main_image_url]);

    const autoIcon = getCategoryIcon(category ?? "");
    const chipIcon = tagIcon ?? autoIcon;

    const [liked, setLiked] = useState<boolean>(Boolean(is_liked));
    useEffect(() => {
        setLiked(!!is_liked);
    }, [is_liked]);

    const href = { pathname: `/plans/${id}`, query: { callbackUrl: finalCallbackUrl } };

    const onLikeClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) return;
        const next = !liked;
        setLiked(next); // optimistic
        toggleMut.mutate(
            { id, like: next },
            {
                onError: () => setLiked(!next), // rollback
            }
        );
    };

    return (
        <Link
            href={href}
            prefetch={false}
            dir="rtl"
            className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-shadow"
        >
            {/* تصویر */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                    unoptimized
                    src={cover}
                    alt={title}
                    fill
                    priority={false}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* دکمه لایک فقط در صورت لاگین */}
                {user ? (
                    <button
                        type="button"
                        onClick={onLikeClick}
                        aria-label="پسندیدن"
                        aria-pressed={liked}
                        className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-main-orange shadow hover:bg-white"
                    >
                        {liked ? <AiFillHeart className="text-[18px]" /> : <AiOutlineHeart className="text-[18px]" />}
                    </button>
                ) : null}
            </div>

            <div className="p-4">
                <h3 className="text-[15px] sm:text[16px] font-extrabold text-slate-800 leading-7 line-clamp-2">{title}</h3>

                <div className="flex justify-between mt-4">
                    <div className="mt-3 flex items-center gap-2 text-[13px] text-slate-500">
                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
                            <path
                                d="M12 2C8.686 2 6 4.686 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.314-2.686-6-6-6Zm0 8.5A2.5 2.5 0 1 1 12 5.5a2.5 2.5 0 0 1 0 5Z"
                                fill="currentColor"
                            />
                        </svg>
                        <div className="flex flex-col leading-5">{destination ? <span>{destination}</span> : null}</div>
                    </div>

                    <div className="flex flex-col items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[0.9rem] font-semibold text-main-blue">
                        {chipIcon ? <span className="grid place-items-center text-[1.1rem]">{chipIcon}</span> : null}
                        <span>{category}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
