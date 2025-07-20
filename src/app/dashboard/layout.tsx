// src/app/(dashboard)/dashboard/layout.tsx
import type { ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Navbar from "@/components/home/Navbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Navbar/>
            <section className="mx-auto max-w-7xl px-4 py-10">
                <div className="flex flex-col gap-8 md:flex-row">
                    <div className="hidden md:block">
                        <DashboardSidebar />
                    </div>
                    <main className="flex-1">{children}</main>
                </div>
            </section>
        </>
    );
}
