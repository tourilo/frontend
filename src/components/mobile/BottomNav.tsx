// src/components/mobile/BottomNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    HiOutlineHome,
    HiOutlineMap,
    HiOutlineBell,
    HiOutlineHeart,
    HiOutlineUser,
} from "react-icons/hi2";
import { useAuthStore } from "@/store/authStore";

const items = [
    { href: "/",                     label: "خانه",            Icon: HiOutlineHome },
    { href: "/destinations",         label: "مقاصد",           Icon: HiOutlineMap },
    { href: "/dashboard/user/notifications", label: "اعلانات",     Icon: HiOutlineBell },
    { href: "/dashboard/user/favorites",  label: "علاقه‌مندی‌ها",  Icon: HiOutlineHeart },
    { href: "/dashboard/user",            label: "پروفایل",        Icon: HiOutlineUser },
];

export default function BottomNav() {
    const pathname = usePathname();
    const {user} = useAuthStore();

    if (!user) return null;

    return (
        <nav
            className="
        fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md
        border-t border-gray-200 flex justify-around md:hidden
        pb-[env(safe-area-inset-bottom)]
      "
        >
            {items.map(({ href, label, Icon }) => {
                const active = pathname === href;
                return (
                    <Link
                        key={href}
                        href={href}
                        className="flex flex-col items-center py-2 text-xs font-bold"
                    >
                        <Icon className={`h-6 w-6 ${active ? "text-main-blue" : "text-gray-500"}`} />
                        <span className={active ? "text-main-blue" : "text-gray-500"}>{label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
