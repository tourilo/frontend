// src/app/denied/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { HiOutlineLockClosed, HiOutlineArrowRight } from "react-icons/hi2";

export default function AccessDenied() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white to-gray-50 p-6 text-center">
            <Image
                src="/logo.svg"
                alt="Tourilo logo"
                width={120}
                height={120}
                priority
                className="mb-8 select-none"
            />

            {/* آیکون قفل */}
            <HiOutlineLockClosed className="mb-6 text-6xl text-main-blue" />

            <h1 className="mb-4 font-modam text-3xl font-extrabold text-gray-800">
                دسترسی غیرمجاز
            </h1>

            <p className="mb-8 max-w-xs text-sm text-gray-600">
                متأسفیم! شما اجازهٔ مشاهدهٔ این صفحه را ندارید. لطفاً با حساب دیگری وارد
                شوید یا به صفحهٔ اصلی بازگردید.
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row">
                <Link
                    href="/auth"
                    className="
            inline-flex items-center justify-center gap-2 rounded-lg
            bg-main-blue px-6 py-3 text-sm font-bold text-white shadow
            transition hover:bg-main-blue/90
          "
                >
                    ورود / ثبت‌نام
                </Link>

                <Link
                    href="/"
                    className="
            inline-flex items-center justify-center gap-2 rounded-lg
            border border-main-blue px-6 py-3 text-sm font-bold
            text-main-blue transition hover:bg-main-blue/10
          "
                >
                    بازگشت به خانه
                    <HiOutlineArrowRight size={18} className="rotate-180" />
                </Link>
            </div>
        </main>
    );
}
