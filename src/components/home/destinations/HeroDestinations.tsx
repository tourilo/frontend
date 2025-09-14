// src/components/home/destinations/HeroDestinations.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Input } from "antd";
import type { ComponentType } from "react";
import { TbBeach } from "react-icons/tb";
import {MdAllInclusive, MdOutlineForest} from "react-icons/md";
import { FiSun } from "react-icons/fi";
import { PiAirplaneTilt, PiCity, PiMosque, PiMountains } from "react-icons/pi";
import { GiVikingLonghouse } from "react-icons/gi";
import { getStr, isRecord } from "@/utils/functions";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface Category {
    id: string;
    label: string; // فارسی
    icon: ComponentType<{ className?: string }>;
}
interface ChipProps {
    id: string;
    label: string;
    Icon: ComponentType<{ className?: string }>;
}

const categories: Category[] = [
    { id: "all",    label: "همه",     icon: MdAllInclusive  },
    { id: "beach",  label: "ساحل",    icon: TbBeach },
    { id: "jungle", label: "جنگل",    icon: MdOutlineForest },
    { id: "desert", label: "کویر",    icon: FiSun },
    { id: "city",   label: "شهری",    icon: PiCity },
    { id: "foreign",label: "خارجی",   icon: PiAirplaneTilt },
    { id: "relig",  label: "مذهبی",   icon: PiMosque },
    { id: "mount",  label: "کوهستانی",icon: PiMountains },
    { id: "history",label: "تاریخی",  icon: GiVikingLonghouse },
];

// helpers: نگاشت دوطرفه
const idFromLabel = (label: string | null) => {
    if (!label) return "all";
    return categories.find((c) => c.label === label)?.id ?? "all";
};
const labelFromId = (id: string) => categories.find((c) => c.id === id)?.label ?? "";

interface HeroDestinationsProps {
    data?: unknown;
}

export default function HeroDestinations({ data }: HeroDestinationsProps) {
    const router = useRouter();
    const pathname = usePathname();
    const sp = useSearchParams();

    // hydrate از URL (title مستقیم، category از روی label → id)
    const initialTitle = sp.get("title") ?? "";
    const initialCategoryId = idFromLabel(sp.get("category"));

    const [title, setTitle] = useState(initialTitle);
    const [active, setActive] = useState<string>(initialCategoryId);

    // sync با تغییر URL (back/forward و …)
    useEffect(() => {
        setTitle(sp.get("title") ?? "");
        setActive(idFromLabel(sp.get("category")));
    }, [sp]);

    const intro = isRecord(data) ? data : {};
    const titlePart1 = getStr(intro, "introduce_title_part_1", "برترین");
    const titlePart2 = getStr(intro, "introduce_title_part_2", "مقاصد ایران");

    const buildUrl = useMemo(
        () => (nextTitle: string, nextCategoryId: string) => {
            const params = new URLSearchParams(sp?.toString());

            // title
            const t = nextTitle.trim();
            if (t) params.set("title", t);
            else params.delete("title");

            // category → با برچسب فارسی
            const label = labelFromId(nextCategoryId);
            if (nextCategoryId && nextCategoryId !== "all" && label) {
                params.set("category", label);
            } else {
                params.delete("category");
            }

            // وقتی فیلتر عوض شد، page ریست بشه
            params.delete("page");

            const qs = params.toString();
            return qs ? `${pathname}?${qs}` : pathname;
        },
        [pathname, sp]
    );

    const pushFilters = (t: string, categoryId: string) => {
        router.push(buildUrl(t, categoryId));
    };

    const onSearch = () => pushFilters(title, active);
    const onChipClick = (id: string) => {
        setActive(id);
        pushFilters(title, id);
    };

    const Chip: React.FC<ChipProps> = ({ id, label, Icon }) => {
        const selected = id === active;
        return (
            <button
                onClick={() => onChipClick(id)}
                className={`cursor-pointer bg-white flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border text-xs shadow
        ${selected ? "border-2 border-main-orange text-main-orange" : "border-gray-200 text-gray-600"}
        hover:border-main-orange/60 hover:text-main-orange/80 transition`}
            >
                <Icon className="text-[1.4rem]" />
                <span className="mt-1 font-bold">{label}</span>
            </button>
        );
    };

    return (
        <section className="relative isolate">
            <div className="relative flex h-[350px] md:h-[500px] items-center justify-center overflow-hidden rounded-b-3xl bg-[url('/airplaneBg.png')] bg-no-repeat md:bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-r from-[#157eff]/40 to-[#0080ff]/90 sm:from-[#157eff]/10 sm:to-[#0080ff]/80" />
                <div className="relative z-10 flex w-full max-w-3xl items-center justify-center sm:justify-between px-6 text-white gap-3 md:gap-0">
                    <h2 className="font-modam text-4xl font-bold">{titlePart1}</h2>
                    <h1 className="font-modam text-4xl font-bold">{titlePart2}</h1>
                </div>
            </div>

            <div className="relative z-20 mx-auto -mt-16 w-full max-w-4xl rounded-2xl bg-white p-6 pt-16 sm:pt-20 shadow-lg">
                {/* موبایل: دو ردیف چیپ */}
                <div className="md:hidden">
                    <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 gap-3">
                        {categories.slice(0, 4).map((c) => (
                            <Chip key={c.id} {...c} Icon={c.icon} />
                        ))}
                    </div>
                    <div className="mb-10 flex items-center justify-center gap-3 flex-wrap">
                        {categories.slice(4).map((c) => (
                            <Chip key={c.id} {...c} Icon={c.icon} />
                        ))}
                    </div>
                </div>

                {/* دسکتاپ: نوار چیپ‌ها */}
                <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 gap-3 overflow-x-auto px-2">
                    {categories.map((c) => (
                        <Chip key={c.id} {...c} Icon={c.icon} />
                    ))}
                </div>

                {/* جستجو */}
                <div className="flex items-center gap-2">
                    <Input
                        size="large"
                        dir="rtl"
                        placeholder="کجا می‌خواهی بری؟"
                        className="flex-1 text-right"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onPressEnter={onSearch}
                    />
                    <button onClick={onSearch} className="cursor-pointer h-[40px] w-28 shrink-0 rounded-lg bg-main-blue text-white">
                        جستجو
                    </button>
                </div>
            </div>
        </section>
    );
}
