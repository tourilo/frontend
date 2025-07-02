"use client";

import Image from "next/image";
import clsx from "clsx";

const CARD_HEIGHT = "h-40";


const sizes = [
    "w-50",
    "w-30",
    "w-45",
    "w-70",
    "w-30",
    "w-45",
    "w-60",
];

const imgs = [
    { src: "/gallery/1.jpg" },
    { src: "/gallery/2.jpg" },
    { src: "/gallery/3.jpg"},
    { src: "/gallery/4.jpg" },
    { src: "/gallery/5.jpg" },
    { src: "/gallery/6.png" },
    { src: "/gallery/7.jpg" },
];

const row1Order = [4, 2, 0, 1, 2, 0, 3, 2, 4, 2, 0, 1, 2, 0, 3, 2, 4];
const row2Order = [0, 6, 5, 4, 1, 5 ,2, 6,0, 6, 5, 4, 1, 5 ,2, 6];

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
                            const { src } = imgs[imgIdx];
                            const widthClass = sizes[colIdx % sizes.length];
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
                                        alt={`gallery-${rIdx}-${colIdx}`}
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
