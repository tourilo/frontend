// src/components/common/AppDownloadBanner.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getStr, isRecord } from "@/utils/functions";
import { Button } from "antd";
import { toastSuccess, toastError } from "@/utils/toast";


type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

declare global {
    interface WindowEventMap {
        beforeinstallprompt: BeforeInstallPromptEvent;
    }
}

interface AppDownloadBannerProps {
    data?: unknown;
}

export default function AppDownloadBanner({ data }: AppDownloadBannerProps) {
    const install = isRecord(data) ? data : ({} as Record<string, unknown>);

    const title = getStr(install, "install_title", "همهٔ سفرات تو جیبت! توریلو رو نصب کن.");
    const subtitle = getStr(
        install,
        "install_subtitle",
        "با نصب اپ، همیشه به پیشنهادهای اختصاصی مطابق سلیقه‌ت، اطلاعات سفر و پشتیبانی سریع دسترسی داری."
    );

    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [canInstall, setCanInstall] = useState(false);

    useEffect(() => {
        // اگر اپ از قبل نصب‌شده/standalone است، دکمه را غیرفعال کن
        const isStandalone =
            typeof window !== "undefined" &&
            (window.matchMedia?.("(display-mode: standalone)")?.matches ||
                //@ts-expect-error it okey
                (window.navigator as unknown)?.standalone === true);

        if (isStandalone) {
            setCanInstall(false);
            setDeferredPrompt(null);
        }

        function onBeforeInstallPrompt(e: BeforeInstallPromptEvent) {
            // جلوی اینفو‌بار خودکار کروم را بگیر
            e.preventDefault();
            setDeferredPrompt(e);
            setCanInstall(true);
        }

        function onAppInstalled() {
            setCanInstall(false);
            setDeferredPrompt(null);
            toastSuccess("اپ توریلو نصب شد!");
        }

        window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
        window.addEventListener("appinstalled", onAppInstalled);

        return () => {
            window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
            window.removeEventListener("appinstalled", onAppInstalled);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) {
            toastError("در حال حاضر نصب مستقیم توسط مرورگر پشتیبانی نمی‌شود.");
            return;
        }
        try {
            await deferredPrompt.prompt();
            const choice = await deferredPrompt.userChoice;
            if (choice.outcome === "accepted") {
                toastSuccess("در حال نصب توریلو…");
            }
            // بعد از یک‌بار استفاده، لازم است نال شود
            setDeferredPrompt(null);
            setCanInstall(false);
        } catch {
            toastError("فرآیند نصب لغو شد.");
        }
    };

    return (
        <section className="mt-15 mb-10 mx-auto max-w-7xl px-4">
            <div
                className="static md:relative flex flex-col-reverse items-center overflow-hidden
             rounded-3xl bg-[url('/appBgMobile.svg')] md:bg-[url('/appBg.svg')]
             bg-no-repeat bg-right py-8 sm:pr-8 md:min-h[220px] md:flex-row"
                style={{ backgroundSize: "auto 100%" }}
            >
                {/* موبایل مَکاپ */}
                <div className="static w-[400px] select-none md:absolute md:left-12 md:-bottom-20 md:mt-0 lg:w-[490px]">
                    <Image src="/mobile.png" alt="mobile preview" width={600} height={600} priority className="h-auto w-full" />
                </div>

                {/* متن و دکمه */}
                <div className="mt-6 w-full md:ml-auto md:max-w-md">
                    <div className="p-6 text-white text-center md:text-right">
                        <h2 className="font-modam text-3xl font-bold leading-9">{title}</h2>

                        <p className="mt-3 text-xs leading-6">{subtitle}</p>

                        <div className="mt-3 md:mt-5 flex flex-wrap justify-center md:justify-start gap-3 md:justify-end">
                            <Button
                                type="primary"
                                size="large"
                                onClick={handleInstallClick}
                                disabled={!canInstall}
                                className="!h-auto !p-0 bg-transparent hover:bg-transparent border-0 shadow-none"
                                aria-label="نصب وب اپ (PWA)"
                            >
                                {/* همون تصویر قبلی؛ الان به‌صورت دکمه کلیک‌پذیر */}
                                <Image src="/pwa.png" alt="نصب وب اپ (pwa)" width={180} height={40} />
                            </Button>
                            {!canInstall && (
                                <span className="block w-full text-center md:text-right text-[11px] text-white/80">
                  برای نمایش دکمه نصب، وب‌اپ را در مرورگر پشتیبانی‌شده (Chrome/Edge/Android) باز کنید.
                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
