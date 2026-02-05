"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // In a real application, this would come from authentication context or API
    // For now, we'll determine role from the URL or localStorage
    // Check for both userRole and userType for compatibility
    const storedRole = localStorage.getItem("userRole") || localStorage.getItem("userType");
    
    if (storedRole) {
      setUserRole(storedRole);
    } else if (pathname.includes("/dashboard/donor")) {
      setUserRole("donor");
      localStorage.setItem("userRole", "donor");
    } else if (pathname.includes("/dashboard/hospital")) {
      setUserRole("hospital");
      localStorage.setItem("userRole", "hospital");
    } else if (pathname.includes("/dashboard/recipient")) {
      setUserRole("recipient");
      localStorage.setItem("userRole", "recipient");
    } else {
      // Redirect to role selection if no role is determined
      router.push("/auth");
    }
    
    setIsLoading(false);
  }, [pathname, router]);

  // Redirect to the appropriate dashboard based on user role
  useEffect(() => {
    if (userRole && pathname === "/dashboard") {
      router.push(`/dashboard/${userRole}`);
    }
  }, [userRole, pathname, router]);

  // Effect to handle role mismatch when visiting a dashboard route
  useEffect(() => {
    if (userRole && pathname.startsWith("/dashboard/")) {
      const pathRole = pathname.split('/')[2]; // Get role from /dashboard/role/...
      if (pathRole && pathRole !== userRole) {
        // User is trying to access a different dashboard than their role
        router.push(`/dashboard/${userRole}`);
      }
    }
  }, [userRole, pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-4">Please log in to access the dashboard</p>
          <button 
            onClick={() => router.push("/auth")}
            className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // If we're on the generic dashboard page and have a user role, redirect to role-specific dashboard
  if (pathname === "/dashboard" && userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  // If we're already on a role-specific dashboard, render the appropriate content
  // This would typically be handled by Next.js routing, but we'll show a message for clarity
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Redirecting...</h2>
        <p className="text-gray-600">If you are not redirected automatically, please navigate to your dashboard.</p>
      </div>
    </div>
  );
}