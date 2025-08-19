//src/app/questionnaires/plans/layout.tsx
import React from "react";
import WhiteNavbar from "@/components/home/WhiteNavbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <WhiteNavbar/>
      {children}
    </div>
  );
}
