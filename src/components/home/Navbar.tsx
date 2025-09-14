"use client"
import React, {useState} from 'react';
import {Badge, Button, Drawer} from 'antd';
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


const Navbar: React.FC = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { user } = useAuthStore();
    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };

    const { data: unreadData } = useUnreadCount(!!user);
    const unreadCount = unreadData?.count ?? 0;

    return (
        <nav className="flex flex-row-reverse md:flex-row items-center justify-between px-5 lg:px-20 h-16">
            <div className="logo-brand">
                <Link href="/">
                    <Image src="/logo.svg" width="100" height="50" alt='logo'/>
                </Link>
            </div>

            <div className="flex flex-row-reverse md:flex-row  items-center gap-10">
                <div className="hidden md:flex gap-10 items-center text-[0.9rem]">
                    <Link
                        href="/"
                        className={`flex gap-2 items-center py-2  ${pathname === '/' ? 'text-main-blue border-b border-main-blue' : 'text-black'}`}>
                        <span>صفحه اصلی</span>
                    </Link>
                    <Link
                        href="/destinations"
                        className={`flex gap-2 items-center py-2  ${pathname === '/destinations' ? 'text-main-blue border-b border-main-blue' : 'text-black'}`}>
                        <span>مقاصد گردشگری</span>
                    </Link>
                    <Link
                        href="/about-us"
                        className={`flex gap-2 items-center py-2  ${pathname === '/about-us' ? 'text-main-blue border-b border-main-blue' : 'text-black'}`}>
                        <span>درباره ما</span>
                    </Link>
                    <Link
                        href="/contact-us"
                        className={`flex gap-2 items-center py-2  ${pathname === '/contact-us' ? 'text-main-blue border-b border-main-blue' : 'text-black'}`}>
                        <span>تماس با ما</span>
                    </Link>
                    <Link
                        href="https://mag.tourilo.co"
                        className={`flex gap-2 items-center py-2  ${pathname === '/blog' ? 'text-main-blue border-b border-main-blue' : 'text-black'}`}>
                        <span>بلاگ</span>
                    </Link>
                </div>
                <div>
                    <div>
                        {user ? (
                            user?.role === "manager" ? (
                                <div className="flex gap-3">
                                    <Link
                                        href={"/dashboard/manager/notifications"}
                                        className="flex !text-gray-700 cursor-pointer items-center gap-3 hover:!text-main-blue"
                                    >
                                        <Badge count={unreadCount} overflowCount={99} showZero={false} size="small" offset={[-3, 3]}>
                                            <FiBell className="text-gray-700 hover:text-main-blue" size={20} />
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
                                            <FiBell className="text-gray-700 hover:text-main-blue" size={20} />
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
                                            <FiBell className="text-gray-700 hover:text-main-blue" size={20} />
                                        </Badge>
                                    </Link>
                                    <UserDropdown />
                                </div>
                            )
                        ) : (
                            <Button onClick={() => router.push("/auth")} type="primary">
                                ورود و ثبت‌نام
                            </Button>
                        )}
                    </div>
                </div>
                <div className="flex items-center block md:hidden">
                    <button className="cursor-pointer text-2xl" onClick={toggleDrawer}>
                        <MdMenu />
                    </button>
                </div>
            </div>

            <Drawer
                placement="right"
                onClose={toggleDrawer}
                open={drawerOpen}
            >
                <div className="mb-10">
                    <Link href="/">
                        <Image src="/logo.svg" width="100" height="50" alt='logo'/>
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
};

export default Navbar;
