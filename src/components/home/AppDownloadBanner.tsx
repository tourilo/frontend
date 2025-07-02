// src/components/AppDownloadBanner.tsx
"use client";
import Image from "next/image";

export default function AppDownloadBanner() {
    return (
        <section className="mt-15 mb-10 mx-auto max-w-7xl px-4">
            {/* ظرف اصلی */}
            <div
                className="static md:relative flex flex-col-reverse items-center overflow-hidden
             rounded-3xl bg-[url('/appBgMobile.svg')] md:bg-[url('/appBg.svg')]
             bg-no-repeat bg-right py-8 sm:pr-8 md:min-h-[220px] md:flex-row"
                style={{ backgroundSize: 'auto 100%' }}   // ← مهم: ارتفاع کامل، عرض متناسب
            >
                <div
                    className="static w-[400px] select-none  md:absolute md:left-12 md:-bottom-20 md:mt-0  lg:w-[490px]"
                >
                    <Image
                        src="/mobile.png"
                        alt="mobile preview"
                        width={600}
                        height={600}
                        priority
                        className="h-auto w-full"
                    />
                </div>

                {/* کادر متن و دکمه‌ها */}
                <div className="mt-6 w-full md:ml-auto md:max-w-md">
                    <div className="p-6 text-white text-center md:text-right">
                        <h2 className="font-modam text-3xl font-bold leading-9">
                            همهٔ سفرات تو جیبت! <br />
                            توریلو رو نصب کن.
                        </h2>

                        <p className="mt-3 text-xs leading-6">
                            با نصب اپلیکیشن ما، همیشه به پیشنهادهای اختصاصی، تورهای مطابق
                            سلیقه‌ت، اطلاعات سفر و پشتیبانی سریع دسترسی داری.
                        </p>

                        <div
                            className="mt-3 md:mt-5 flex flex-wrap justify-center md:justify-start gap-3 md:justify-end"
                        >
                            <a
                                href="#"
                                target="_blank"
                                rel="noreferrer"
                            >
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
