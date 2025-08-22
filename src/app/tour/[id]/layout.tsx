import React from "react";
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Navbar/>
                {children}
            <Footer/>
        </div>
    );
}
