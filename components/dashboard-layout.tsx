"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Droplet,
  Bell,
  FileText,
  User,
  Settings,
  Menu,
  X,
  LogOut,
  Shield,
  Search,
  Hospital,
  TrendingUp,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Determine user role from localStorage or URL
    // Prioritize based on current path if there's a mismatch
    const storedUserType = localStorage.getItem("userType");
    const storedUserRole = localStorage.getItem("userRole");
    
    // Check if we're on a specific dashboard route
    const isOnDonorRoute = pathname.includes("/dashboard/donor");
    const isOnHospitalRoute = pathname.includes("/dashboard/hospital");
    const isOnRecipientRoute = pathname.includes("/dashboard/recipient");
    
    // If we're on a specific dashboard route, use that role regardless of stored value
    if (isOnHospitalRoute) {
      setUserRole("hospital");
      localStorage.setItem("userRole", "hospital");
      if (storedUserType) {
        localStorage.setItem("userType", "hospital"); // Sync both for consistency
      }
    } else if (isOnDonorRoute) {
      setUserRole("donor");
      localStorage.setItem("userRole", "donor");
      if (storedUserType) {
        localStorage.setItem("userType", "donor"); // Sync both for consistency
      }
    } else if (isOnRecipientRoute) {
      setUserRole("recipient");
      localStorage.setItem("userRole", "recipient");
      if (storedUserType) {
        localStorage.setItem("userType", "recipient"); // Sync both for consistency
      }
    } else if (storedUserRole) {
      // Otherwise, use stored values with priority to userRole
      setUserRole(storedUserRole);
    } else if (storedUserType) {
      setUserRole(storedUserType);
    }
  }, [pathname]);

  const getNavigation = () => {
    let baseNav = [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "View your dashboard overview",
      },
    ];

    // Role-specific navigation
    if (userRole === "donor") {
      baseNav = baseNav.concat([
        {
          name: "Appointments",
          href: "/dashboard/donor/appointments",
          icon: Droplet,
          description: "Manage your blood donation appointments",
        },
        {
          name: "Health Records",
          href: "/dashboard/donor/health",
          icon: Droplet,
          description: "View your health records",
        },
        {
          name: "Schedule",
          href: "/dashboard/donor/schedule",
          icon: Droplet,
          description: "Schedule donation appointments",
        },
        {
          name: "Community",
          href: "/dashboard/donor/community",
          icon: Droplet,
          description: "Join donor community",
        }
      ]);
    } else if (userRole === "recipient") {
      baseNav = baseNav.concat([
        {
          name: "Requests",
          href: "/dashboard/recipient/requests",
          icon: Droplet,
          description: "View blood requests",
        },
        {
          name: "Appointments",
          href: "/dashboard/recipient/appointments",
          icon: Droplet,
          description: "Manage appointments",
        },
        {
          name: "Reports",
          href: "/dashboard/recipient/reports",
          icon: FileText,
          description: "View reports",
        }
      ]);
    } else if (userRole === "hospital") {
      baseNav = baseNav.concat([
        {
          name: "Analytics",
          href: "/dashboard/hospital/analytics",
          icon: LayoutDashboard,
          description: "View analytics and reports",
        },
        {
          name: "Requests",
          href: "/dashboard/hospital/requests",
          icon: Droplet,
          description: "Manage blood requests",
        },
        {
          name: "Create NFT",
          href: "/dashboard/hospital/create-nft",
          icon: Shield,
          description: "Create blood packet NFTs",
        },
        {
          name: "NFT Gallery",
          href: "/dashboard/hospital/nft-gallery",
          icon: Shield,
          description: "View blood packet NFTs",
        },
        {
          name: "Blockchain",
          href: "/dashboard/hospital/blockchain",
          icon: Shield,
          description: "View blockchain verification",
        },
        {
          name: "Forecasting",
          href: "/dashboard/hospital/forecasting",
          icon: TrendingUp,
          description: "View demand forecasting",
        },
        {
          name: "Inventory",
          href: "/dashboard/hospital/inventory",
          icon: Search,
          description: "Manage blood inventory",
        }
      ]);
    }

    // Common navigation items for all roles
    baseNav.push(
      {
        name: "Reports",
        href: `/dashboard/${userRole}/reports`,
        icon: FileText,
        description: "Access your reports",
      },
      {
        name: "Verification",
        href: `/dashboard/${userRole}/verification`,
        icon: Shield,
        description: "Complete your profile verification",
      },
      {
        name: "Settings",
        href: `/dashboard/${userRole}/settings`,
        icon: Settings,
        description: "Manage your account settings",
      }
    );

    return baseNav;
  };

  const navigation = useMemo(() => getNavigation(), [userRole]);

  const handleLogout = () => {
    // Clear any stored authentication data
    localStorage.removeItem("authToken");
    localStorage.removeItem("userType");
    localStorage.removeItem("userRole");

    // Redirect to login page
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md bg-white shadow-md"
        >
          {isSidebarOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 border-b">
            <Link href={`/dashboard/${userRole || 'hospital'}`} className="flex items-center gap-2">
              <Droplet className="h-6 w-6 text-red-700" />
              <h1 className="text-lg font-bold text-red-600">Vital Drops</h1>
            </Link>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-1">
            <TooltipProvider>
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href);
                return (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center px-4 py-2 text-sm font-medium rounded-md",
                          isActive
                            ? "bg-red-50 text-red-700"
                            : "text-gray-600 hover:bg-gray-50"
                        )}
                      >
                        <item.icon className="mr-3 h-5 w-5" />
                        {item.name}
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.description}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </TooltipProvider>
          </nav>

          {/* User Role Indicator */}
          {userRole && (
            <div className="px-4 py-2 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {userRole === "donor" && <Droplet className="h-4 w-4" />}
                {userRole === "recipient" && <Search className="h-4 w-4" />}
                {userRole === "hospital" && <Hospital className="h-4 w-4" />}
                <span className="capitalize">{userRole}</span>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <div className="p-4 border-t">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-red-600"
                  >
                    <LogOut className="mr-3 h-5 w-5" />
                    Logout
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click to log out of your account</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div
        className={cn(
          "flex-1 transition-all duration-200",
          isSidebarOpen ? "lg:ml-64" : "lg:ml-0"
        )}
      >
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">{children}</div>
      </div>
    </div>
  );
}