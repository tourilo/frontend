"use client";

import { useState } from "react";
import {Divider, Dropdown} from "antd";
import {
    FiChevronDown,
    FiChevronUp,
    FiHeart,
    FiBell,
    FiLogOut,
} from "react-icons/fi";
import { TbPlaneDeparture } from "react-icons/tb";
import { RiCustomerService2Line } from "react-icons/ri";
import {useAuthStore} from "@/store/authStore";


type User = { name: string; phone: string };
const user: User = { name: "نام کاربری", phone: "09123456789" };

export default function UserDropdown() {
    const [open, setOpen] = useState(false);
    const {clearTokens} = useAuthStore();

    const handleLogout = () =>{
        clearTokens()
    }
    const overlay = (
        <div className="w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg">
            <div  className="flex items-start justify-between">
                <div className="flex items-start gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold">{user.name}</p>
                        <p className="text-xs text-gray-500 ltr:text-left">
                            {user.phone}
                        </p>
                    </div>
                </div>
                <div>

                </div>
            </div>

            <Divider className="my-3" />

            {/* آیتم‌های منو */}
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
                    <RiCustomerService2Line size={18} />
                    <span>پشتیبانی</span>
                </li>
            </ul>

            {/* خروج */}
            <button
                onClick={handleLogout}
                className="my-3 cursor-pointer flex w-full items-center gap-3 text-sm text-red-600 hover:text-red-700">
                <FiLogOut size={18} className="rotate-180" />
                خروج از حساب
            </button>
        </div>
    );

    return (
        <Dropdown
            open={open}
            onOpenChange={setOpen}
            overlay={overlay}
            placement="bottomLeft"
            arrow
            trigger={["click"]}
        >
            <button className="flex items-center gap-2">
                {/* آواتار کوچک */}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">{user.name.charAt(0)}</span>
                <span className="hidden sm:inline-block text-sm font-medium">{user.name}</span>
                {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>
        </Dropdown>
    );
}
