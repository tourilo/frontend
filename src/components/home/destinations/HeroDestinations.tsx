// src/components/home/destinations/HeroDestinations.tsx
"use client";

import React, { useState } from "react";
import { Input } from "antd";
import type { ComponentType } from "react";
import { TbBeach } from "react-icons/tb";
import { MdOutlineForest } from "react-icons/md";
import { FiSun } from "react-icons/fi";
import { PiAirplaneTilt, PiCity, PiMosque, PiMountains } from "react-icons/pi";
import { GiVikingLonghouse } from "react-icons/gi";
import {getStr, isRecord} from "@/utils/functions";

interface Category {
    id: string;
    label: string;
    icon: ComponentType<{ className?: string }>;
}
interface ChipProps {
    id: string;
    label: string;
    Icon: ComponentType<{ className?: string }>;
}


const categories: Category[] = [
    { id: "beach", label: "ساحل", icon: TbBeach },
    { id: "jungle", label: "جنگل", icon: MdOutlineForest },
    { id: "desert", label: "کویر", icon: FiSun },
    { id: "city", label: "شهری", icon: PiCity },

    { id: "foreign", label: "خارجی", icon: PiAirplaneTilt },
    { id: "relig", label: "مذهبی", icon: PiMosque },
    { id: "mount", label: "کوهستانی", icon: PiMountains },
    { id: "history", label: "تاریخی", icon: GiVikingLonghouse },
];

interface HeroDestinationsProps {
    data?: unknown;
}

export default function HeroDestinations({ data }: HeroDestinationsProps) {
    const [active, setActive] = useState("beach");

    const intro = isRecord(data) ? data : {};
    const titlePart1 = getStr(intro, "introduce_title_part_1", "برترین");
    const titlePart2 = getStr(intro, "introduce_title_part_2", "مقاصد ایران");

    const Chip: React.FC<ChipProps> = ({ id, label, Icon }) => {
        const selected = id === active;
        return (
            <button
                onClick={() => setActive(id)}
                className={`bg-white flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border text-xs shadow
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
            <div className="relative flex h-[350px] md:h-[500px] items-center justify-center overflow-hidden rounded-b-3xl bg-[url('/airplaneBg.png')]  bg-no-repeat md:bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-r from-[#157eff]/40 to-[#0080ff]/90  sm:from-[#157eff]/10 sm:to-[#0080ff]/80" />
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
                    <div className="mb-10 flex items-center justify-center gap-3">
                        {categories.slice(4).map((c) => (
                            <Chip key={c.id} {...c} Icon={c.icon} />
                        ))}
                    </div>
                </div>

                {/* دسکتاپ: یک ردیف اسکرولی */}
                <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 gap-3 overflow-x-auto px-2">
                    {categories.map((c) => (
                        <Chip key={c.id} {...c} Icon={c.icon} />
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <Input size="large" dir="rtl" placeholder="کجا می‌خواهی بری؟" className="flex-1 text-right" />
                    <button className="h-[40px] w-28 shrink-0 rounded-lg bg-main-blue text-white">جستجو</button>
                </div>
            </div>
        </section>
    );
}
