// src/components/dashboard/user/ManagerDropdown.tsx
"use client";

import { useState } from "react";
import { Badge, Divider, Dropdown } from "antd";
import {
    FiBell,
    FiChevronDown,
    FiChevronUp,
    FiLogOut,
} from "react-icons/fi";
import { TbPlaneDeparture } from "react-icons/tb";
import { useLogout } from "@/hooks/auth/useAuth";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import { useUnreadCount } from "@/hooks/notifications/useNotifications";
import {HiOutlineQuestionMarkCircle} from "react-icons/hi";
import {IoMdClipboard} from "react-icons/io";
import Image from "next/image";

export default function ManagerDropdown() {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const { user } = useAuthStore();
    const logout = useLogout();

    const { data: unreadData } = useUnreadCount();
    const unreadCount = unreadData?.count ?? 0;

    const handleLogout = async () => {
        try {
            await logout.mutateAsync();
            setOpen(false);
            router.push("/");
        } catch {
            // silent
        }
    };

    const displayName =
        user?.first_name || user?.last_name
            ? `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim()
            : user?.username ?? "مدیر";

    const phoneOrUsername = user?.username ?? "------";

    const content = (
        <div className="w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg" dir="rtl">
            <Link href="/dashboard/manager/profile" className="hover:bg-gray-50 flex items-start justify-between rounded-xl p-2">
                <div className="flex items-center gap-2">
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
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                            {displayName.charAt(0)}
                        </div>
                    )}
                    <div>
                        <p className="text-gray-800 font-bold">{displayName}</p>
                        {(user?.first_name || user?.last_name) && (
                            <p className="text-xs text-gray-500 ltr:text-left">{phoneOrUsername}</p>
                        )}
                    </div>
                </div>
                <div className="mt-2">
                    <IoChevronBackOutline className="text-main-blue text-xl" />
                </div>
            </Link>

            <Divider className="my-3" />

            <div className="space-y-3 text-sm">
                <Link
                    href={"/dashboard/manager/questionnaires"}
                    className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                >
                    <IoMdClipboard size={18} />
                    <span>پرسشنامه‌ها</span>
                </Link>

                <Link
                    href={"/dashboard/manager/questions"}
                    className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                >
                    <HiOutlineQuestionMarkCircle size={18} />
                    <span>سؤالات</span>
                </Link>

                <Link
                    href={"/dashboard/manager/tours"}
                    className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                >
                    <TbPlaneDeparture size={18} />
                    <span>مدیریت تورها</span>
                </Link>

                {/* اعلانات با Badge */}
                <Link
                    href={"/dashboard/manager/notifications"}
                    className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                >
                    <Badge count={unreadCount} overflowCount={99} showZero={false} size="small" offset={[-3, 3]}>
                        <FiBell size={18} />
                    </Badge>
                    <span>اعلانات</span>
                </Link>
            </div>

            <button
                onClick={handleLogout}
                disabled={logout.isPending}
                className="!my-3 flex w-full cursor-pointer items-center gap-3 text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
            >
                <FiLogOut size={18} className="rotate-180" />
                خروج از حساب
            </button>
        </div>
    );

    return (
        <Dropdown
            open={open}
            onOpenChange={setOpen}
            menu={{ items: [] }}
            popupRender={() => content}
            placement="bottomLeft"
            trigger={["click"]}
            arrow
        >
            <button className="flex items-center gap-2" dir="rtl">
                {user?.profile_image ? (
                    <div className="relative h-8 w-8 overflow-hidden rounded-full border border-gray-200">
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
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">{displayName.charAt(0)}</span>
                )}
                <span className="hidden text-sm font-medium sm:inline-block">{displayName}</span>
                {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>
        </Dropdown>
    );
}
