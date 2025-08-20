import React from "react";
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";
import {Suspense} from "react";

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Navbar/>
            <Suspense>
                {children}
            </Suspense>
            <Footer/>
        </div>
    );
}
