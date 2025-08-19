"use client";
import Image from "next/image";
import React from "react";
import {getStr, isRecord} from "@/utils/functions";

interface AppDownloadBannerProps {
    data?: unknown;
}

export default function AppDownloadBanner({ data }: AppDownloadBannerProps) {
    const install = isRecord(data) ? data : ({} as Record<string, unknown>);

    const title = getStr(
        install,
        "install_title",
        "همهٔ سفرات تو جیبت! توریلو رو نصب کن."
    );

    const subtitle = getStr(
        install,
        "install_subtitle",
        "با نصب اپ، همیشه به پیشنهادهای اختصاصی مطابق سلیقه‌ت، اطلاعات سفر و پشتیبانی سریع دسترسی داری."
    );

    return (
        <section className="mt-15 mb-10 mx-auto max-w-7xl px-4">
            <div
                className="static md:relative flex flex-col-reverse items-center overflow-hidden
             rounded-3xl bg-[url('/appBgMobile.svg')] md:bg-[url('/appBg.svg')]
             bg-no-repeat bg-right py-8 sm:pr-8 md:min-h-[220px] md:flex-row"
                style={{ backgroundSize: "auto 100%" }}
            >
                {/* موبایل مَکاپ */}
                <div className="static w-[400px] select-none  md:absolute md:left-12 md:-bottom-20 md:mt-0  lg:w-[490px]">
                    <Image
                        src="/mobile.png"
                        alt="mobile preview"
                        width={600}
                        height={600}
                        priority
                        className="h-auto w-full"
                    />
                </div>

                {/* متن و دکمه */}
                <div className="mt-6 w-full md:ml-auto md:max-w-md">
                    <div className="p-6 text-white text-center md:text-right">
                        <h2 className="font-modam text-3xl font-bold leading-9">
                            {title}
                        </h2>

                        <p className="mt-3 text-xs leading-6">{subtitle}</p>

                        <div className="mt-3 md:mt-5 flex flex-wrap justify-center md:justify-start gap-3 md:justify-end">
                            <a href="#" target="_blank" rel="noreferrer">
                                <Image
                                    src="/pwa.png"
                                    alt="نصب وب اپ (pwa)"
                                    width={180}
                                    height={40}
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
