"use client";

import { Menu } from "antd";
import {
    HomeOutlined,
    EnvironmentOutlined,
    BellOutlined,
    HeartOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

const items = [
    { key: "/",            label: "خانه",         icon: <HomeOutlined /> },
    { key: "/destinations",label: "مقاصد",       icon: <EnvironmentOutlined /> },
    { key: "/notifications",label:"اعلانات",     icon: <BellOutlined /> },
    { key: "/favorites",   label: "علاقه‌مندی‌ها", icon: <HeartOutlined /> },
    { key: "/profile",     label: "پروفایل",     icon: <UserOutlined /> },
];

export default function BottomNav() {
    const { accessToken } = useAuthStore();   // وضعیت لاگین
    const pathname        = usePathname();
    const router          = useRouter();

    if (!accessToken) return null;

    const activeKey =
        pathname === "/" ? "/" : `/${pathname.split("/")[1]}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white md:hidden">
            <Menu
                mode="horizontal"
                selectedKeys={[activeKey]}
                onClick={({ key }) => router.push(key as string)}
                className="flex justify-around py-1 text-[13px] leading-tight"
            >
                {items.map(({ key, label, icon }) => (
                    <Menu.Item key={key} icon={icon} className="!flex-1 !text-center">
                        {label}
                    </Menu.Item>
                ))}
            </Menu>
        </div>
    );
}
