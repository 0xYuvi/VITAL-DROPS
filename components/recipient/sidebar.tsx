"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Droplet,
  Calendar,
  AlertTriangle,
  Shield,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard/recipient",
    icon: LayoutDashboard,
  },
  {
    name: "Blood Requests",
    href: "/recipient/requests",
    icon: Droplet,
  },
  {
    name: "Appointments",
    href: "/recipient/appointments",
    icon: Calendar,
  },
  {
    name: "Emergency",
    href: "/recipient/emergency",
    icon: AlertTriangle,
  },
  {
    name: "Verification",
    href: "/recipient/verification",
    icon: Shield,
  },
  {
    name: "Reports",
    href: "/recipient/reports",
    icon: FileText,
  },
  {
    name: "Settings",
    href: "/recipient/settings",
    icon: Settings,
  },
];

export default function RecipientSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const handleSignOut = () => {
    // Add sign-out logic here
    window.location.href = "/auth/login";
  };

  return (
    <div
      className={`relative min-h-screen bg-white border-r transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-4 top-6 z-10 bg-white border rounded-full shadow-sm"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </Button>

      {/* Logo */}
      <div className="p-4 border-b">
        <h1
          className={`font-bold text-xl text-blue-600 ${
            isCollapsed ? "text-center" : ""
          }`}
        >
          {isCollapsed ? "VD" : "Vital Drops"}
        </h1>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {!isCollapsed && <span className="ml-3">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Sign Out Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={handleSignOut}
        >
          <LogOut className="h-5 w-5" />
          {!isCollapsed && <span className="ml-3">Sign Out</span>}
        </Button>
      </div>
    </div>
  );
}