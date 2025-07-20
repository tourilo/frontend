// src/components/dashboard/DashboardSidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FiHeart,
    FiBell,
    FiClock,
    FiHeadphones,
    FiLogOut,
} from "react-icons/fi";

const menu = [
    { href: "/dashboard/favorites", label: "علاقه‌مندی‌های من", icon: FiHeart },
    { href: "/dashboard/notifications", label: "اعلانات", icon: FiBell },
    { href: "/dashboard/history", label: "تاریخچه سفر من", icon: FiClock },
    { href: "/dashboard/profile", label: "پروفايل", icon: FiHeadphones },
];

export default function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-full md:w-80 shrink-0 md:rounded-2xl md:border border-gray-200 bg-white p-6 md:shadow-sm">
            <Link href="/dashboard/profile" >
                <div className="mb-8 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                        A
                    </div>
                    <div className="text-sm">
                        <div className="font-bold">نام کاربری</div>
                        <div className="text-gray-500 ltr:text-left">09123456789</div>
                    </div>
                </div>

            </Link>

            <nav className="space-y-5 text-sm font-medium text-gray-700">
                {menu.map(({ href, label, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-2  hover:text-main-blue ${
                            pathname === href ? "text-main-blue" : ""
                        }`}
                    >
                        <Icon size={18} />
                        <span>{label}</span>
                    </Link>
                ))}

                <button className="flex w-full items-center gap-2 text-red-600">
                    <FiLogOut size={18} className="rotate-180" />
                    خروج از حساب
                </button>
            </nav>
        </aside>
    );
}
