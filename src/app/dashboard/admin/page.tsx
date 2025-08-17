// src/app/(dashboard)/dashboard/user/page.tsx
import DashboardManagerSidebar from "@/components/dashboard/manager/DashboardManagerSidebar";


export default function DashboardHome() {
    return (
        <>
            <div className="md:hidden mb-6">
                <DashboardManagerSidebar />
            </div>
        </>
    );
}
