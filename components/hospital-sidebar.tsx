"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Activity,
  Bell,
  Calendar,
  ClipboardList,
  FileText,
  Home,
  Settings,
  User,
  Database,
  Brain,
  AlertTriangle,
  Shield,
  QrCode,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const sidebarItems = [
  {
    title: "Dashboard",
    icon: Home,
    href: "/dashboard/hospital",
    description: "View hospital overview and statistics",
  },
  {
    title: "Blood Inventory",
    icon: Database,
    href: "/hospital/inventory",
    description: "Manage blood bank inventory levels",
  },
  {
    title: "Appointments",
    icon: Calendar,
    href: "/hospital/appointments",
    description: "Manage donation and transfusion appointments",
  },
  {
    title: "Requests",
    icon: ClipboardList,
    href: "/hospital/requests",
    description: "Handle blood requests and transfers",
  },
  {
    title: "AI Forecasting",
    icon: Brain,
    href: "/hospital/forecasting",
    description: "View AI-powered demand predictions",
  },
  {
    title: "Emergency",
    icon: AlertTriangle,
    href: "/hospital/emergency",
    description: "Manage emergency blood requirements",
  },
  {
    title: "Activity",
    icon: Activity,
    href: "/hospital/activity",
    description: "Track hospital activities and events",
  },
  {
    title: "Notifications",
    icon: Bell,
    href: "/hospital/notifications",
    description: "View alerts and system notifications",
  },
  {
    title: "Verification",
    icon: Shield,
    href: "/hospital/verification",
    description: "Verify donors and recipients",
  },
  {
    title: "Reports",
    icon: FileText,
    href: "/hospital/reports",
    description: "Access hospital reports and analytics",
  },
  {
    title: "Create NFT",
    icon: QrCode,
    href: "/dashboard/hospital/create-nft",
    description: "Create new blood packet NFTs on blockchain",
  },
  {
    title: "NFT Gallery",
    icon: QrCode,
    href: "/dashboard/hospital/nft-gallery",
    description: "View blood packet NFTs on blockchain",
  },
];

const profileItems = [
  {
    title: "Profile",
    icon: User,
    href: "/hospital/profile",
    description: "Manage hospital profile",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/hospital/settings",
    description: "Configure hospital settings",
  },
];

export function HospitalSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const hospitalName =
    typeof window !== "undefined" ? localStorage.getItem("userName") : null;
  const hospitalEmail =
    typeof window !== "undefined" ? localStorage.getItem("userEmail") : null;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userType");
    router.push("/auth");
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col h-full bg-white border-r">
        <div className="p-6">
          <Link
            href="/dashboard/hospital"
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-red-700 font-semibold text-lg">H</span>
            </div>
            <span className="font-semibold text-lg">Hospital Portal</span>
          </Link>
        </div>
        <ScrollArea className="flex-1 px-4">
          <div className="space-y-4">
            <div className="py-2">
              <h2 className="px-2 mb-2 text-sm font-medium text-gray-500">
                Menu
              </h2>
              <div className="space-y-1">
                {sidebarItems.map((item) => (
                  <Tooltip key={item.href} delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        asChild
                        className={cn(
                          "w-full justify-start hover:bg-red-50 hover:text-red-700",
                          pathname === item.href && "bg-red-50 text-red-700"
                        )}
                      >
                        <Link
                          href={item.href}
                          className="flex items-center w-full"
                        >
                          <item.icon className="h-5 w-5 mr-3" />
                          <span className="text-sm">{item.title}</span>
                        </Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      {item.description}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
            <Separator />
            <div className="py-2">
              <h2 className="px-2 mb-2 text-sm font-medium text-gray-500">
                Account
              </h2>
              <div className="space-y-1">
                {profileItems.map((item) => (
                  <Tooltip key={item.href} delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        asChild
                        className={cn(
                          "w-full justify-start hover:bg-red-50 hover:text-red-700",
                          pathname === item.href && "bg-red-50 text-red-700"
                        )}
                      >
                        <Link
                          href={item.href}
                          className="flex items-center w-full"
                        >
                          <item.icon className="h-5 w-5 mr-3" />
                          <span className="text-sm">{item.title}</span>
                        </Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      {item.description}
                    </TooltipContent>
                  </Tooltip>
                ))}
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      onClick={handleLogout}
                      className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      <LogOut className="h-5 w-5 mr-3" />
                      <span className="text-sm">Logout</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Sign out of your account
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>
        </ScrollArea>
        <div className="p-4 mt-auto border-t">
          <div className="flex items-center space-x-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <User className="h-5 w-5 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {hospitalName || "Hospital Name"}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {hospitalEmail || "hospital@example.com"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
