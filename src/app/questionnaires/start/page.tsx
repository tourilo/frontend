"use client";

import { useRouter } from "next/navigation";
import { Button } from "antd";
import Image from "next/image";

export default function StartPage() {
    const router = useRouter();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <Image
                src="/startImage.png"
                alt="start"
                width={300}
                height={300}
                priority
            />
            <h2 className="mt-6 text-lg font-bold">
                دوست داری بهترین مقصدت رو پیدا کنی؟
            </h2>
            <p className="text-gray-500 mt-2">
                دکمه شروع رو بزن و به سوالات پاسخ بده.
            </p>
            <Button
                type="primary"
                size="large"
                className="mt-6 w-full max-w-xs rounded-xl font-bold"
                onClick={() => router.push("/questionnaires/questions")}
            >
                شروع
            </Button>
            <Button
                size="large"
                className="mt-3 w-full max-w-xs rounded-xl bg-gray-100 border-0 text-gray-600 hover:!bg-gray-200"
                onClick={() => router.push("/")}
            >
                بعداً
            </Button>
        </div>
    );
}
