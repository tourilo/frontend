
"use client";

import Link from "next/link";
import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi2";

export default function NotFound() {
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

            <h1 className="mb-4 font-modam text-5xl font-extrabold text-main-blue">
                ۴۰۴
            </h1>
            <p className="mb-8 text-lg font-bold text-gray-700">
                صفحه‌ای با این آدرس پیدا نشد!
            </p>

            <Link
                href="/"
                className="
          inline-flex items-center gap-2 rounded-lg
          bg-main-blue px-6 py-3 font-bold !text-white !shadow
          !transition hover:!bg-main-blue/90
        "
            >
                برگشت به خانه
                <HiOutlineArrowRight size={20} className="rotate-180" />
            </Link>
        </main>
    );
}
