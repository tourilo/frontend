import React from "react";
import type {Metadata} from "next";
import {Providers} from "@/components/Providers";
import "../styles/globals.css"
import {iranSans, robotoCondensed} from '@/utils/fonts';

export const metadata: Metadata = {
    title: "Tourilo",
    description: "Tourilo",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl" className={`${iranSans.variable} ${robotoCondensed.variable} ${iranSans.className}`}>
            <body>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
