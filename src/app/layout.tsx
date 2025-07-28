import React from "react";
import type {Metadata} from "next";
import {Providers} from "@/components/Providers";
import "../styles/globals.css"
import {iranYekanX,modam, robotoCondensed} from '@/utils/fonts';
import BottomNav from "@/components/mobile/BottomNav";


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
        <html lang="fa" dir="rtl" className={`${iranYekanX.variable} ${robotoCondensed.variable} ${iranYekanX.className} ${modam.variable}`}>
            <body>
                <Providers>
                    {children}
                    <BottomNav/>
                </Providers>
            </body>
        </html>
    );
}
