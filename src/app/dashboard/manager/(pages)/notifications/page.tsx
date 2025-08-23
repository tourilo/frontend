// src/app/dashboard/notifications/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Button, Pagination, Skeleton, Tooltip } from "antd";
import { HiOutlineBell } from "react-icons/hi2";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import {
    useUserNotifications,
    useUnreadCount,
    useReadAllUserNotifications,
    useUserNotification,
} from "@/hooks/notifications/useNotifications";

export default function NotificationsPage() {
    // صفحه‌بندی (۱-بِیسد)
    const [page, setPage] = useState(1);
    const pageSize = 10;

    // لیست نوتی‌های کاربر
    const { data, isLoading, isFetching, refetch } = useUserNotifications({
        page,
        page_size: pageSize,
    });
    const items = data?.content ?? [];
    const totalItems = data?.pageable?.total_items ?? 0;

    // شمارنده نخوانده‌ها (+ refetch برای تازه‌سازی فوری)
    const { data: unreadData, refetch: refetchUnread } = useUnreadCount();
    const unreadCount = unreadData?.count ?? 0;

    // خواندن همه
    const readAllMut = useReadAllUserNotifications();

    // خواندن تکی با API کاربر (فراخوانی با انتخاب ID)
    const [selectedReadId, setSelectedReadId] = useState<string | undefined>(undefined);
    const singleReadQuery = useUserNotification(selectedReadId);

    // وقتی خواندن تکی تموم شد، هم لیست و هم شمارنده را فوراً تازه کن
    useEffect(() => {
        if (!singleReadQuery.isFetching && selectedReadId) {
            refetch();        // لیست
            refetchUnread();  // شمارنده نخوانده‌ها
            setSelectedReadId(undefined);
        }
    }, [singleReadQuery.isFetching, selectedReadId, refetch, refetchUnread]);

    const hasItems = items.length > 0;

    return (
        <section className="space-y-6" dir="rtl">
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-bold">اعلانات</h1>

                <Button
                    type="default"
                    onClick={() =>
                        readAllMut.mutate(undefined, {
                            onSuccess: () => {
                                // بعد از خواندن همه، سریع تازه‌سازی کن
                                refetch();
                                refetchUnread();
                            },
                        })
                    }
                    loading={readAllMut.isPending}
                    disabled={unreadCount === 0}
                >
                    خواندن همه
                </Button>
            </div>

            {isLoading ? (
                <ul className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <li key={i} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                            <Skeleton active title paragraph={{ rows: 2 }} />
                        </li>
                    ))}
                </ul>
            ) : hasItems ? (
                <>
                    <ul className="space-y-4">
                        {items.map((n) => {
                            const isReadingThis = selectedReadId === n.id && singleReadQuery.isFetching;
                            return (
                                <li
                                    key={n.id}
                                    className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm flex flex-col gap-2"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 font-bold">
                                                {!n.is_read && <span className="h-2 w-2 rounded-full bg-main-orange" />}
                                                {n.link ? (
                                                    <a href={n.link} className={n.is_read ? "text-gray-600" : "text-black"}>
                                                        {n.title}
                                                    </a>
                                                ) : (
                                                    <span className={n.is_read ? "text-gray-400" : "text-black"}>{n.title}</span>
                                                )}
                                            </div>
                                            <p className={n.is_read ? "text-gray-300 text-sm" : "text-gray-400 text-sm"}>
                                                {n.message}
                                            </p>
                                        </div>

                                        <Tooltip title={n.is_read ? "خوانده شده" : "علامت‌گذاری به‌عنوان خوانده"}>
                                            <Button
                                                type="text"
                                                icon={<IoCheckmarkDoneOutline />}
                                                onClick={() => setSelectedReadId(n.id)}
                                                loading={isReadingThis}
                                                disabled={n.is_read || (!!selectedReadId && selectedReadId !== n.id)}
                                                className="!text-main-blue"
                                            />
                                        </Tooltip>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    {totalItems > pageSize && (
                        <Pagination
                            className="pt-4 text-center"
                            current={page}
                            pageSize={pageSize}
                            total={totalItems}
                            onChange={(p) => setPage(p)}
                        />
                    )}

                    {isFetching && !isLoading && (
                        <div className="opacity-70">
                            <Skeleton active title paragraph={{ rows: 1 }} />
                        </div>
                    )}
                </>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl py-20">
                    <HiOutlineBell className="h-12 w-12 text-gray-400" />
                    <p className="font-modam text-gray-500">اعلانی برای نمایش وجود ندارد</p>
                </div>
            )}
        </section>
    );
}
