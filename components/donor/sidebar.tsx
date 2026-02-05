"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  Heart,
  HelpCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard/donor", icon: LayoutDashboard },
  { name: "Schedule", href: "/donor/schedule", icon: Calendar },
  { name: "Community", href: "/donor/community", icon: MessageSquare },
  { name: "Health", href: "/donor/health", icon: Heart },
  { name: "Support", href: "/donor/support", icon: HelpCircle },
  { name: "Settings", href: "/donor/settings", icon: Settings },
];

export function DonorSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r transition-all duration-300 ${
        isExpanded ? "w-64" : "w-16"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-4 flex items-center justify-between">
          <div className={`flex items-center gap-2 ${!isExpanded && "hidden"}`}>
            <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-lg font-medium text-red-700">VD</span>
            </div>
            <span className="font-semibold text-lg">Vital Drops</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {isExpanded ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-red-50 text-red-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {isExpanded && <span>{item.name}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Profile Summary */}
        <div className="p-4 border-t">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-sm font-medium text-red-700">RD</span>
            </div>
            {isExpanded && (
              <div>
                <p className="text-sm font-medium">Rahul Desai</p>
                <p className="text-xs text-gray-500">Blood Type: A+</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}