"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Calendar,
  ChevronLeft,
  Droplet,
  FileText,
  Home,
  LogOut,
  Search,
  Settings,
  User,
  BarChart,
  Database,
  Bell,
  CreditCard,
  Clock,
  AlertCircle,
  Users,
  TrendingUp,
  Lock,
  Image as ImageIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type SidebarProps = {
  userType: "donor" | "recipient" | "hospital"
}

export default function Sidebar({ userType }: SidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const donorLinks = [
    { href: "/dashboard/donor", label: "Overview", icon: Home },
    { href: "/dashboard/donor/appointments", label: "Appointments", icon: Calendar },
    { href: "/dashboard/donor/history", label: "Donation History", icon: FileText },
    { href: "/dashboard/donor/eligibility", label: "Eligibility", icon: AlertCircle },
    { href: "/dashboard/donor/profile", label: "Profile", icon: User },
    { href: "/dashboard/donor/settings", label: "Settings", icon: Settings },
  ]

  const recipientLinks = [
    { href: "/dashboard/recipient", label: "Overview", icon: Home },
    { href: "/dashboard/recipient/search", label: "Search Blood", icon: Search },
    { href: "/dashboard/recipient/requests", label: "My Requests", icon: Clock },
    { href: "/dashboard/recipient/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/recipient/payments", label: "Payments", icon: CreditCard },
    { href: "/dashboard/recipient/profile", label: "Profile", icon: User },
    { href: "/dashboard/recipient/settings", label: "Settings", icon: Settings },
  ]

  const hospitalLinks = [
    { href: "/dashboard/hospital", label: "Overview", icon: Home },
    { href: "/dashboard/hospital/inventory", label: "Inventory", icon: Database },
    { href: "/dashboard/hospital/analytics", label: "Analytics", icon: BarChart },
    { href: "/dashboard/hospital/donors", label: "Donors", icon: Users },
    { href: "/dashboard/hospital/requests", label: "Requests", icon: Bell },
    { href: "/dashboard/hospital/forecasting", label: "Forecast", icon: TrendingUp },
    { href: "/dashboard/hospital/create-nft", label: "Create NFT", icon: ImageIcon },
    { href: "/dashboard/hospital/blockchain", label: "Blockchain", icon: Lock },
    { href: "/dashboard/hospital/nft-gallery", label: "NFT Gallery", icon: ImageIcon },
    { href: "/dashboard/hospital/settings", label: "Settings", icon: Settings },
  ]

  const links = userType === "donor" ? donorLinks : userType === "recipient" ? recipientLinks : hospitalLinks

  const userTypeColor =
    userType === "donor" ? "text-red-700" : userType === "recipient" ? "text-blue-700" : "text-indigo-700"

  const userTypeBg = userType === "donor" ? "bg-red-700" : userType === "recipient" ? "bg-blue-700" : "bg-indigo-700"

  return (
    <div
      className={cn(
        "h-screen border-r border-gray-200 bg-white transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-gray-100">
        <div className={cn("flex items-center", collapsed ? "justify-center w-full" : "")}>
          {userType === "donor" && <Droplet className="h-6 w-6 text-red-700" />}
          {userType === "recipient" && <Users className="h-6 w-6 text-blue-700" />}
          {userType === "hospital" && <Database className="h-6 w-6 text-indigo-700" />}
          {!collapsed && (
            <span className={cn("ml-2 font-semibold", userTypeColor)}>
              {userType === "donor" ? "Donor" : userType === "recipient" ? "Recipient" : "Hospital"} Portal
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={collapsed ? "hidden" : ""}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center px-2 py-2 text-sm font-medium rounded-md",
                pathname === link.href ? `${userTypeBg} text-white` : "text-gray-600 hover:bg-gray-50",
                collapsed ? "justify-center" : "",
              )}
            >
              <link.icon className={cn("h-5 w-5", pathname === link.href ? "" : userTypeColor)} />
              {!collapsed && <span className="ml-3">{link.label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-100">
        <Link
          href="/"
          className={cn(
            "flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50",
            collapsed ? "justify-center" : "",
          )}
        >
          <LogOut className="h-5 w-5 text-gray-500" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </Link>
      </div>
    </div>
  )
}