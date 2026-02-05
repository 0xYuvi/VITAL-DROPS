"use client";

import RecipientSidebar from "@/components/recipient/sidebar";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/contexts/toast-context";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function RecipientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const authToken = localStorage.getItem("authToken");
    const userType = localStorage.getItem("userType");
    setIsLoggedIn(!!authToken && userType === "recipient");
  }, []);

  // Don't show sidebar on the main recipient landing page
  const showSidebar = isLoggedIn && pathname !== "/recipient";

  return (
    <ToastProvider>
      <div className="flex min-h-screen">
        {showSidebar && <RecipientSidebar />}
        <main className={`flex-1 bg-gray-50 ${!showSidebar ? "w-full" : ""}`}>
          {children}
        </main>
      </div>
      <Toaster />
    </ToastProvider>
  );
}
