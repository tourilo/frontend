// src/app/(dashboard)/dashboard/user/page.tsx
import DashboardAdminSidebar from "@/components/dashboard/admin/DashboardAdminSidebar";


export default function DashboardHome() {
    return (
        <>
            <div className="md:hidden mb-6">
                <DashboardAdminSidebar/>
            </div>
        </>
    );
}
