"use client";

import { HiOutlineBell } from "react-icons/hi2";

type Notif = { id: number; title: string; body: string; unread: boolean };

const notifications: Notif[] = [
    { id: 1, title: "توریلو",     body: "به توریلو خوش اومدی!",           unread: true  },
    { id: 2, title: "۲۰٪ تخفیف",   body: "۲۰٪ تخفیف برای اولین سفر!",       unread: false },
    { id: 3, title: "توریلو",     body: "به توریلو خوش اومدی!",           unread: true  },
    { id: 4, title: "۲۰٪ تخفیف",   body: "۲۰٪ تخفیف برای اولین سفر!",       unread: false },
];

export default function NotificationsPage() {
    const hasItems = notifications.length > 0;

    return (
        <section className="space-y-6">
            <h1 className="text-lg font-bold">اعلانات</h1>

            {hasItems ? (
                <ul className="space-y-4">
                    {notifications.map((n) => (
                        <li
                            key={n.id}
                            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-smflex flex-col gap-1">
                            <div className="flex items-center gap-2 font-bold">
                                {n.unread && (<span className="h-2 w-2 rounded-full bg-main-orange" />)}
                                <span className={n.unread ? ("text-black"):("text-gray-600") }>{n.title}</span>
                            </div>
                            <p className="text-sm text-gray-600">{n.body}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl py-20">
                    <HiOutlineBell className="h-12 w-12 text-gray-400" />
                    <p className="font-modam text-gray-500">اعلانی برای نمایش وجود ندارد</p>
                </div>
            )}
        </section>
    );
}
