
import type { ReactNode } from "react";
import Navbar from "@/components/home/Navbar";
import DashboardManagerSidebar from "@/components/dashboard/manager/DashboardManagerSidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <div className="hidden md:block">
                <Navbar/>
            </div>
            <section className="mx-auto max-w-7xl px-4 py-5 md:py-10">
                <div className="flex flex-col gap-8 md:flex-row">
                    <div className="hidden md:block">
                        <DashboardManagerSidebar />
                    </div>
                    <main className="flex-1 min-w-0">{children}</main>
                </div>
            </section>
        </>
    );
}
