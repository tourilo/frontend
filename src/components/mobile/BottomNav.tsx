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

function getDashboardBase(role?: string) {
    const r = (role || "").toLowerCase();
    if (r === "admin") return "/dashboard/admin";
    if (r === "manager" || r === "manger") return "/dashboard/manager"; // پوشش تایپی احتمالی "manger"
    return "/dashboard/user";
}

export default function BottomNav() {
    const pathname = usePathname();
    const { user } = useAuthStore();

    if (!user) return null;

    const base = getDashboardBase(user?.role as string);

    const items = [
        { href: "/", label: "خانه", Icon: HiOutlineHome },
        { href: "/destinations", label: "مقاصد", Icon: HiOutlineMap },
        { href: `${base}/notifications`, label: "اعلانات", Icon: HiOutlineBell },
        { href: `${base}/favorites`, label: "علاقه‌مندی‌ها", Icon: HiOutlineHeart },
        { href: `${base}`, label: "پروفایل", Icon: HiOutlineUser },
    ];

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <nav
            className="
        fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md
        border-t border-gray-200 flex justify-around md:hidden
        pb-[env(safe-area-inset-bottom)]
      "
        >
            {items.map(({ href, label, Icon }) => {
                const active = isActive(href);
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
