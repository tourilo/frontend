import React, {Suspense} from "react";
import ClearAuthOnAuthPages from "@/components/auth/ClearAuthOnAuthPages";

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="bg-white flex justify-center items-center min-h-screen">
            <Suspense>
                <ClearAuthOnAuthPages/>
                {children}
            </Suspense>
        </div>
    );
}
