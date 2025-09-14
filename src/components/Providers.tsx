"use client";

import React from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {AntdRegistry} from "@ant-design/nextjs-registry";
import {ConfigProvider} from "antd";
import theme from "../utils/themConfigAnt";
import {ToastContainer} from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "dayjs/locale/fa";
import updateLocale from "dayjs/plugin/updateLocale";
import "dayjs/locale/fa";
import dayjs from "dayjs";
import SessionHydrator from "@/components/auth/SessionHydrator";
import BottomNav from "@/components/mobile/BottomNav";
import {useAuthStore} from "@/store/authStore";

dayjs.extend(updateLocale);

dayjs.updateLocale("fa", {
    months: [
        "فروردین", "اردیبهشت", "خرداد", "تیر",
        "مرداد", "شهریور", "مهر", "آبان",
        "آذر", "دی", "بهمن", "اسفند",
    ],
    monthsShort: [
        "فرو", "ارد", "خرد", "تیر",
        "مرد", "شهر", "مهر", "آبا",
        "آذر", "دی", "بهم", "اسف",
    ],
});

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
        },

    },
});

export function Providers({children}: { children: React.ReactNode }) {
    const {user} = useAuthStore()
    return (
        <QueryClientProvider client={queryClient}>
            <AntdRegistry>
                <ConfigProvider direction="rtl" theme={theme}>
                    <SessionHydrator />
                    <div className={user ? "mb-16 md:mb-0" : "mb-0"}>
                        {children}
                        <BottomNav />
                    </div>
                    <ToastContainer newestOnTop closeOnClick draggable/>
                </ConfigProvider>
            </AntdRegistry>
        </QueryClientProvider>
    );
}