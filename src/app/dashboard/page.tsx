// src/app/(dashboard)/dashboard/page.tsx
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export const metadata = { title: "پروفایل" };

export default function DashboardHome() {
    return (
        <>
            <div className="md:hidden mb-6">
                <DashboardSidebar />
            </div>
        </>
    );
}
