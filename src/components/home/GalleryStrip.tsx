"use client";

import Image from "next/image";
import clsx from "clsx";

/* ───────── ارتفاع ثابت برای همهٔ تصاویر ───────── */
const CARD_HEIGHT = "h-40";

/* ───────── عرض‌های متنوع (فقط کلاس w-*) ───────── */
const sizes = [
    "w-50", // 224 px
    "w-30", // 192 px
    "w-45", // 240 px
    "w-70", // 176 px
    "w-30", // 208 px
    "w-45", // 256 px
    "w-60", // 192 px
];

/* ───────── مسیر و برچسب تصاویر ───────── */
const imgs = [
    { src: "/gallery/1.jpg" },
    { src: "/gallery/2.jpg" },
    { src: "/gallery/3.jpg"},
    { src: "/gallery/4.jpg" },
    { src: "/gallery/5.jpg" },
    { src: "/gallery/6.png" },
    { src: "/gallery/7.jpg" },
];

/* ───────── ترتیب دو ردیف (ایندکس‌های imgs) ───────── */
const row1Order = [4, 2, 0, 1, 2, 0, 3, 2, 4];
const row2Order = [0, 6, 5, 4, 1, 5 ,2, 6];

const OFFSETS = ["-translate-x-5", "translate-x-10"];
export default function GalleryTwoRowsStatic() {
    return (
        <section className="relative w-full py-6 overflow-hidden">
            <div className="flex flex-col gap-4">
                {[row1Order, row2Order].map((order, rIdx) => (
                    <ul
                        key={rIdx}
                        className={clsx(
                            "flex flex-nowrap gap-4 items-start",
                            OFFSETS[rIdx]
                        )}
                    >
                        {order.map((imgIdx, colIdx) => {
                            const { src, label } = imgs[imgIdx];
                            const widthClass = sizes[colIdx % sizes.length]; // عرض از آرایه
                            return (
                                <li
                                    key={colIdx}
                                    className={clsx(
                                        "relative overflow-hidden rounded-2xl shadow shrink-0",
                                        widthClass,
                                        CARD_HEIGHT
                                    )}
                                >
                                    <Image
                                        src={src}
                                        alt={label ?? `gallery-${rIdx}-${colIdx}`}
                                        fill
                                        sizes="224px"
                                        className="object-cover"
                                        priority={rIdx === 0 && colIdx < 2}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                ))}
            </div>
        </section>
    );
}
