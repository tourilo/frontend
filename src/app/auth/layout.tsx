import React from "react";
import { Suspense } from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-white flex justify-center items-center min-h-screen">
      <Suspense>
        {children}
      </Suspense>
    </div>
  );
}
