// src/components/dashboard/user/userSidebar.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiBell, FiHeart, FiLogOut, FiUser } from "react-icons/fi";
import { TbPlaneDeparture } from "react-icons/tb";
import { IoChevronBackOutline } from "react-icons/io5";
import { Badge, Divider } from "antd";

import { useLogout } from "@/hooks/auth/useAuth";
import { useAuthStore } from "@/store/authStore";
import { useUnreadCount } from "@/hooks/notifications/useNotifications";
import Image from "next/image";

const menu = [
    { href: "/dashboard/user/favorites", label: "علاقه‌مندی‌های من", icon: FiHeart },
    { href: "/dashboard/user/notifications", label: "اعلانات", icon: FiBell },
    { href: "/dashboard/user/history", label: "تاریخچه سفر من", icon: TbPlaneDeparture },
    { href: "/dashboard/user/profile", label: "پروفايل", icon: FiUser },
];

export default function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const logout = useLogout();

    const { user } = useAuthStore();

    // --- unread counter ---
    const { data: unreadData } = useUnreadCount();
    const unreadCount = unreadData?.count ?? 0;

    const handleLogout = async () => {
        try {
            await logout.mutate();
            router.push("/");
        } catch {
            // silent
        }
    };

    const displayName =
        user?.first_name || user?.last_name
            ? `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim()
            : user?.username ?? "کاربر";

    const phoneOrUsername = user?.username ?? "------";

    return (
        <aside className="w-full md:w-80 shrink-0 md:rounded-2xl md:border border-gray-200 bg-white p-6 md:shadow-sm" dir="rtl">
            <Link href="/dashboard/user/profile" className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    {user?.profile_image ? (
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gray-200">
                            <Image
                                unoptimized
                                src={user.profile_image}
                                alt={displayName || "avatar"}
                                fill
                                sizes="40px"
                                className="object-cover"
                                priority={false}
                            />
                        </div>
                    ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                            {displayName.charAt(0)}
                        </div>
                    )}
                    <div className="text-sm">
                        <div className="font-bold">{displayName}</div>
                        {(user?.first_name || user?.last_name) && (
                            <div className="text-gray-500 ltr:text-left">{phoneOrUsername}</div>
                        )}
                    </div>
                </div>
                <div className="mt-2">
                    <IoChevronBackOutline className="text-main-blue text-xl" />
                </div>
            </Link>

            <Divider className="!my-4" />

            <nav className="space-y-5 text-sm font-medium text-gray-700">
                {menu.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;
                    const isNotifications = href === "/dashboard/user/notifications";

                    const iconEl = (
                        <Icon size={18} />
                    );
                    const iconWithBadge = isNotifications ? (
                        <Badge
                            count={unreadCount}
                            overflowCount={99}
                            showZero={false}
                            size="small"
                            offset={[-4, 4]}
                        >
                            {iconEl}
                        </Badge>
                    ) : (
                        iconEl
                    );

                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-2 hover:text-main-blue ${isActive ? "text-main-blue" : ""}`}
                        >
                            {iconWithBadge}
                            <span>{label}</span>
                        </Link>
                    );
                })}

                <button
                    disabled={logout.isPending}
                    onClick={handleLogout}
                    className="cursor-pointer flex w-full items-center gap-2 text-red-600 hover:text-red-700 disabled:opacity-50"
                >
                    <FiLogOut size={18} className="rotate-180" />
                    خروج از حساب
                </button>
            </nav>
        </aside>
    );
}
