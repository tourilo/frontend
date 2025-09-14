// src/components/navbar/Navbar.tsx
"use client";

import React, {useState} from "react";
import {Badge, Button, Drawer} from "antd";
import Link from "next/link";
import {MdMenu} from "react-icons/md";
import {usePathname, useRouter} from "next/navigation";
import Image from "next/image";
import {useAuthStore} from "@/store/authStore";
import UserDropdown from "@/components/dashboard/user/UserDropdown";
import ManagerDropdown from "@/components/dashboard/manager/ManagerDropdown";
import AdminDropdown from "@/components/dashboard/admin/AdminDropdown";
import {FiBell} from "react-icons/fi";
import {useUnreadCount} from "@/hooks/notifications/useNotifications";

const links = [
    {href: "/", label: "صفحه اصلی"},
    {href: "/destinations", label: "مقاصد گردشگری"},
    {href: "/about-us", label: "درباره ما"},
    {href: "/contact-us", label: "تماس با ما"},
    {href: "https://mag.tourilo.co", label: "بلاگ"},
];

export default function WhiteNavbar() {
    const pathname = usePathname();
    const router = useRouter();
    const {user} = useAuthStore();
    const [open, setOpen] = useState(false);
    const toggleDrawer = () => {
        setOpen(!open);
    };
    const navLinkCls = (href: string) =>
        `py-2 flex items-center gap-2 ${
            pathname === href ? "border-b-1 border-white" : ""
        }`;
    const { data: unreadData } = useUnreadCount(!!user);
    const unreadCount = unreadData?.count ?? 0;
    return (
        <nav className="absolute inset-x-0 top-0 z-50 h-16 px-5 lg:px-20 text-white">
            <div className="flex h-full flex-row-reverse items-center justify-between md:flex-row">
                <Link href="/" className="flex items-center">
                    <Image src="/whiteLogo.svg" alt="logo" width={100} height={50} priority/>
                </Link>

                <div className="flex flex-row-reverse md:flex-row  items-center gap-10">
                    <div className="hidden md:flex gap-10 items-center text-[0.9rem]">
                        {links.map((l) => (
                            <Link key={l.href} href={l.href} className={navLinkCls(l.href)}>
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    <div>
                        {user ? (
                            user?.role === "manager" ? (
                                <div className="flex gap-3">
                                    <Link
                                        href={"/dashboard/manager/notifications"}
                                        className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                                    >
                                        <Badge count={unreadCount} overflowCount={99} showZero={false} size="small" offset={[-3, 3]}>
                                            <FiBell className="text-white hover:text-gray-200" size={20} />
                                        </Badge>
                                    </Link>
                                    <ManagerDropdown />
                                </div>
                            ) : user?.role === "admin" ? (
                                <div className="flex gap-4">
                                    <Link
                                        href={"/dashboard/admin/notifications"}
                                        className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                                    >
                                        <Badge count={unreadCount} overflowCount={99} showZero={false} size="small" offset={[-3, 3]}>
                                            <FiBell className="text-white hover:text-gray-200" size={20} />
                                        </Badge>
                                    </Link>
                                    <AdminDropdown />
                                </div>
                            ) : (
                                <div className="flex gap-4">
                                    <Link
                                        href={"/dashboard/user/notifications"}
                                        className="flex !text-gray-600 cursor-pointer items-center gap-3 hover:!text-main-blue"
                                    >
                                        <Badge count={unreadCount} overflowCount={99} showZero={false} size="small" offset={[-3, 3]}>
                                            <FiBell className="text-white hover:text-gray-200" size={20} />
                                        </Badge>
                                    </Link>
                                    <UserDropdown />
                                </div>
                            )
                        ) : (
                            <Button
                                ghost
                                size="middle"
                                className="!border-2 font-medium !border-white !text-white hover:!bg-white hover:!text-gray-600"
                                onClick={() => router.push("/auth")}
                            >
                                ورود و ثبت نام
                            </Button>
                        )}
                    </div>
                    <button onClick={() => setOpen(true)} className="cursor-pointer block text-2xl md:hidden">
                        <MdMenu/>
                    </button>

                </div>


            </div>

            <Drawer
                placement="right"
                open={open}
                onClose={() => setOpen(false)}
            >
                <div className="mb-10">
                    <Link href="/">
                        <Image src="/whiteLogo.svg" width="100" height="50" alt='logo'/>
                    </Link>
                </div>
                <div className="flex flex-col gap-10">
                    <Link
                        href="/"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/' ? '!text-main-blue !border-b !border-main-blue' : '!text-black'}`}>
                        <span>صفحه اصلی</span>
                    </Link>
                    <Link
                        href="/destinations"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/destinations' ? '!text-main-blue !border-b !border-main-blue' : '!text-black'}`}>
                        <span>مقاصد گردشگری</span>
                    </Link>
                    <Link
                        href="/about-us"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/about-us' ? '!text-main-blue !border-b !border-main-blue' : '!text-black'}`}>
                        <span>درباره ما</span>
                    </Link>
                    <Link
                        href="/contact-us"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/contact-us' ? '!text-main-blue !border-b !border-main-blue' : '!text-black'}`}>
                        <span>تماس با ما</span>
                    </Link>
                    <Link
                        href="https://mag.tourilo.co"
                        onClick={toggleDrawer}
                        className={`flex gap-2 items-center py-2  ${pathname === '/blog' ? '!text-main-blue border-b border-main-blue' : '!text-black'}`}>
                        <span>بلاگ</span>
                    </Link>
                </div>
            </Drawer>
        </nav>
    );
}
