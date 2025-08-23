//src/app/dashboard/user/(pages)/layout.tsx
import type { ReactNode } from "react";
import {IoIosArrowForward} from "react-icons/io";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <>
           <>
               <div className="md:hidden mb-5" >
                   <Link href={"/dashboard/manager"} >
                       <IoIosArrowForward />
                   </Link>
               </div>
               <div>
                   {children}
               </div>
           </>
        </>
    );
}
