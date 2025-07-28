// src/app/(dashboard)/dashboard/user/page.tsx
import DashboardSidebar from "@/components/dashboard/user/DashboardSidebar";


export default function DashboardHome() {
    return (
        <>
            <div className="md:hidden mb-6">
                <DashboardSidebar />
            </div>
        </>
    );
}
