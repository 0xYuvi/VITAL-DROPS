"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Activity,
  Bell,
  Calendar,
  Heart,
  FileText,
  Home,
  Settings,
  User,
  Award,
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
    href: "/dashboard/donor",
    description: "View your donation overview and statistics",
  },
  {
    title: "Appointments",
    icon: Calendar,
    href: "/donor/appointments",
    description: "Schedule and manage your donation appointments",
  },
  {
    title: "Donation History",
    icon: Heart,
    href: "/donor/history",
    description: "Track your blood donation history",
  },
  {
    title: "Activity",
    icon: Activity,
    href: "/donor/activity",
    description: "Monitor your recent activities and interactions",
  },
  {
    title: "Notifications",
    icon: Bell,
    href: "/donor/notifications",
    description: "View your alerts and notifications",
  },
  {
    title: "Achievements",
    icon: Award,
    href: "/donor/achievements",
    description: "Check your donor achievements and rewards",
  },
  {
    title: "Reports",
    icon: FileText,
    href: "/donor/reports",
    description: "Access your donation reports and certificates",
  },
];

const profileItems = [
  {
    title: "Profile",
    icon: User,
    href: "/donor/profile",
    description: "Manage your donor profile",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/donor/settings",
    description: "Adjust your account settings",
  },
];

export function DonorSidebar() {
  const pathname = usePathname();
  const router = useRouter();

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
          <Link href="/dashboard/donor" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-red-700 font-semibold text-lg">D</span>
            </div>
            <span className="font-semibold text-lg">Donor Portal</span>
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
                        <Link href={item.href}>
                          <item.icon className="mr-3 h-4 w-4" />
                          {item.title}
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
                        <Link href={item.href}>
                          <item.icon className="mr-3 h-4 w-4" />
                          {item.title}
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
                      <LogOut className="mr-3 h-4 w-4" />
                      Logout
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
                John Doe
              </p>
              <p className="text-xs text-gray-500 truncate">
                john.doe@example.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
