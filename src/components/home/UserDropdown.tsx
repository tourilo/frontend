"use client";

import { useState } from "react";
import { Divider, Dropdown } from "antd";
import {
    FiBell,
    FiChevronDown,
    FiChevronUp,
    FiHeart,
    FiLogOut,
    FiUser,
} from "react-icons/fi";
import { TbPlaneDeparture } from "react-icons/tb";
import { useLogout } from "@/hooks/users/useUser";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function UserDropdown() {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const { user } = useAuthStore();
    const logout = useLogout();

    const handleLogout = async () => {
        try {
            await logout.mutateAsync();
            setOpen(false);
            router.push("/");
        } catch {
        }
    };

    const displayName =
        user?.first_name || user?.last_name
            ? `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim()
            : user?.username ?? "کاربر";

    const phoneOrUsername = user?.username ?? "------";

    const content = (
        <div className="w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                        {displayName.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold">{displayName}</p>
                        {(user?.first_name || user?.last_name) && (
                            <p className="text-xs text-gray-500 ltr:text-left">{phoneOrUsername}</p>
                        )}
                    </div>
                </div>
            </div>

            <Divider className="my-3" />

            <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex cursor-pointer items-center gap-3 hover:text-main-blue">
                    <FiHeart size={18} />
                    <span>علاقه‌مندی‌های من</span>
                </li>
                <li className="flex cursor-pointer items-center gap-3 hover:text-main-blue">
                    <FiBell size={18} />
                    <span>اعلانات</span>
                </li>
                <li className="flex cursor-pointer items-center gap-3 hover:text-main-blue">
                    <TbPlaneDeparture size={18} />
                    <span>تاریخچه سفر من</span>
                </li>
                <li className="flex cursor-pointer items-center gap-3 hover:text-main-blue">
                    <FiUser size={18} />
                    <span>پروفایل</span>
                </li>
            </ul>


            <button
                onClick={handleLogout}
                disabled={logout.isPending}
                className="my-3 flex w-full cursor-pointer items-center gap-3 text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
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
            <button className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">
          {displayName.charAt(0)}
        </span>
                <span className="hidden text-sm font-medium sm:inline-block">
          {displayName}
        </span>
                {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>
        </Dropdown>
    );
}
