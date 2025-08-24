import React from "react";
import type {Metadata} from "next";
import {Providers} from "@/components/Providers";
import "../styles/globals.css"
import {iranYekanX, modam, robotoCondensed} from '@/utils/fonts';
import BottomNav from "@/components/mobile/BottomNav";
import Script from "next/script";
import "swiper/css";
import "swiper/css/pagination";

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
        <html lang="fa" dir="rtl"
              className={`${iranYekanX.variable} ${robotoCondensed.variable} ${iranYekanX.className} ${modam.variable}`}>
        <head>
            <meta name="apple-mobile-web-app-title" content="Tourilo" />
        </head>
        <body>
        <Script id="goftino-toggle-bottom" strategy="afterInteractive">
            {`window.addEventListener('goftino_openWidget',()=>document.body.classList.add('gf-chat-open'));window.addEventListener('goftino_closeWidget',()=>document.body.classList.remove('gf-chat-open'));`}
        </Script>
        <Script
            id="goftino-widget"
            strategy="afterInteractive"
        >
            {`!function(){var i="mxsTQg",a=window,d=document;function g(){var g=d.createElement("script"),s="https://www.goftino.com/widget/"+i,l=localStorage.getItem("goftino_"+i);g.async=!0,g.src=l?s+"?o="+l:s;d.getElementsByTagName("head")[0].appendChild(g);}"complete"===d.readyState?g():a.attachEvent?a.attachEvent("onload",g):a.addEventListener("load",g,!1);}();`}
        </Script>
        <Providers>
            <div className="mb-16 md:mb-0">
                {children}
                <BottomNav/>
            </div>
        </Providers>
        </body>
        </html>

    );
}
