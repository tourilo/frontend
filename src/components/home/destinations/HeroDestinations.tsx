// src/components/home/destinations/HeroDestinations.tsx
"use client";

import React, { useState } from "react";
import { Input } from "antd";
import {
    HomeOutlined,
    EnvironmentOutlined,
    BellOutlined,
    UserOutlined,
    CompassOutlined,
} from "@ant-design/icons";
import type { ComponentType } from "react";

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
const categories : Category[]  = [
    { id: "beach",   label: "ساحل",      icon: UserOutlined },
    { id: "jungle",  label: "جنگل",      icon: CompassOutlined },
    { id: "desert",  label: "کویر",      icon: BellOutlined },
    { id: "city",    label: "شهری",      icon: HomeOutlined },

    { id: "foreign", label: "خارجی",     icon: EnvironmentOutlined },
    { id: "relig",   label: "مذهبی",     icon: BellOutlined },
    { id: "mount",   label: "کوهستانی",  icon: CompassOutlined },
    { id: "history", label: "تاریخی",    icon: UserOutlined },
];

export default function HeroDestinations() {
    const [active, setActive] = useState("beach");


    const Chip : React.FC<ChipProps> = ({ id, label, Icon }) => {
        const selected = id === active;
        return (
            <button
                onClick={() => setActive(id)}
                className={`bg-white flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border text-xs shadow
          ${selected ? "border-2 border-main-orange text-main-orange" : "border-gray-200 text-gray-600"}
          hover:border-main-orange/60 hover:text-main-orange/80 transition`}
            >
                <Icon className="text-lg" />
                <span className="mt-1 font-bold">{label}</span>
            </button>
        );
    };

    return (
        <section className="relative isolate">
            <div className="relative flex h-[350px] md:h-[500px] items-center justify-center overflow-hidden rounded-b-3xl bg-[url('/airplaneBg.png')]  bg-no-repeat md:bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-r from-[#157eff]/40 to-[#0080ff]/90  sm:from-[#157eff]/10 sm:to-[#0080ff]/80" />
                <div className="relative z-10 flex w-full max-w-3xl items-center justify-center sm:justify-between px-6 text-white gap-3 md:gap-0">
                    <h2 className="font-modam text-4xl font-bold">برترین</h2>
                    <h1 className="font-modam text-4xl font-bold">مقاصد ایران</h1>
                </div>
            </div>

            <div className="relative z-20 mx-auto -mt-16 w-full max-w-4xl rounded-2xl bg-white p-6 pt-16 sm:pt-20 shadow-lg">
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

                <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 gap-3 overflow-x-auto px-2">
                    {categories.map((c) => (
                        <Chip key={c.id} {...c} Icon={c.icon} />
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <Input
                        size="large"
                        dir="rtl"
                        placeholder="کجا می‌خواهی بری؟"
                        className="flex-1 text-right"
                    />
                    <button className="h-[40px] w-28 shrink-0 rounded-lg bg-main-blue text-white">
                        جستجو
                    </button>
                </div>
            </div>
        </section>
    );
}
