// src/components/dashboard/user/userSidebar.tsx
"use client";

import Link from "next/link";
import {usePathname, useRouter} from "next/navigation";
import {FiBell, FiHeart, FiLogOut,FiUser} from "react-icons/fi";
import {useLogout} from "@/hooks/users/useUser";
import {useAuthStore} from "@/store/authStore";
import {TbPlaneDeparture} from "react-icons/tb";
import {IoChevronBackOutline} from "react-icons/io5";
import {Divider} from "antd";

const menu = [
    {href: "/dashboard/user/favorites", label: "علاقه‌مندی‌های من", icon: FiHeart},
    {href: "/dashboard/user/notifications", label: "اعلانات", icon: FiBell},
    {href: "/dashboard/user/history", label: "تاریخچه سفر من", icon: TbPlaneDeparture},
    {href: "/dashboard/user/profile", label: "پروفايل", icon: FiUser},
];

export default function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter()
    const logout = useLogout()

    const {user} = useAuthStore();
    const handleLogout = async () => {
        try {
            await logout.mutate();
            router.push("/")
        } catch {
        }
    };
    const displayName =
        user?.first_name || user?.last_name ? `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim() : user?.username ?? "کاربر";
    const phoneOrUsername = user?.username ?? "------";

    return (
        <aside className="w-full md:w-80 shrink-0 md:rounded-2xl md:border border-gray-200 bg-white p-6 md:shadow-sm">
            <Link href="/dashboard/user/profile" className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                        {displayName.charAt(0)}
                    </div>
                    <div className="text-sm">
                        <div className="font-bold">{displayName}</div>
                        {(user?.first_name || user?.last_name) && (
                            <div className="text-gray-500 ltr:text-left">{phoneOrUsername}</div>)}
                    </div>
                </div>
                <div className="mt-2">
                    <IoChevronBackOutline className='text-main-blue text-xl'/>
                </div>
            </Link>
            <Divider className="!my-4"/>
            <nav className="space-y-5 text-sm font-medium text-gray-700">
                {menu.map(({href, label, icon: Icon}) => (
                    <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-2  hover:text-main-blue ${
                            pathname === href ? "text-main-blue" : ""
                        }`}
                    >
                        <Icon size={18}/>
                        <span>{label}</span>
                    </Link>
                ))}

                <button disabled={logout.isPending} onClick={handleLogout}
                        className="cursor-pointer flex w-full items-center gap-2 text-red-600 hover:text-red-700 disabled:opacity-50">
                    <FiLogOut size={18} className="rotate-180"/>
                    خروج از حساب
                </button>
            </nav>
        </aside>
    );
}
