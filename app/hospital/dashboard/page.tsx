"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Droplet,
  Calendar,
  Bell,
  Heart,
  HelpCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  LineChart,
  Users,
  AlertCircle,
  Shield,
  FileText,
  TrendingUp,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/contexts/toast-context";
import { redirect } from 'next/navigation'

export default function HospitalDashboardRedirect() {
  redirect('/dashboard/hospital')
}

export default function HospitalDashboard() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { success, error, warning } = useToast();

  const bloodInventory = [
    { type: "A+", units: 234, capacity: 300, status: "optimal" },
    { type: "B+", units: 156, capacity: 300, status: "adequate" },
    { type: "O+", units: 89, capacity: 300, status: "low" },
    { type: "AB+", units: 45, capacity: 150, status: "low" },
    { type: "A-", units: 123, capacity: 200, status: "optimal" },
    { type: "B-", units: 78, capacity: 200, status: "adequate" },
    { type: "O-", units: 167, capacity: 250, status: "optimal" },
    { type: "AB-", units: 34, capacity: 100, status: "adequate" },
  ];

  const recentActivity = [
    {
      type: "donation",
      bloodType: "A+",
      units: 3,
      time: "10 minutes ago",
      status: "success",
    },
    {
      type: "request",
      bloodType: "O-",
      units: 2,
      time: "30 minutes ago",
      status: "pending",
    },
    {
      type: "emergency",
      bloodType: "B+",
      units: 4,
      time: "1 hour ago",
      status: "urgent",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "text-green-600";
      case "adequate":
        return "text-yellow-600";
      case "low":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const navigationItems = [
    { icon: Activity, label: "Dashboard", href: "/dashboard/hospital" },
    { icon: Droplet, label: "Blood Inventory", href: "/hospital/inventory" },
    { icon: LineChart, label: "Analytics", href: "/hospital/analytics" },
    { icon: Calendar, label: "Appointments", href: "/hospital/appointments" },
    { icon: AlertCircle, label: "Emergency", href: "/hospital/emergency" },
    { icon: Shield, label: "Blockchain", href: "/hospital/blockchain" },
    { icon: FileText, label: "Reports", href: "/hospital/reports" },
    { icon: Settings, label: "Settings", href: "/hospital/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-50 ${
          isSidebarExpanded ? "w-64" : "w-20"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div
            className={`flex items-center ${
              isSidebarExpanded ? "space-x-3" : ""
            }`}
          >
            <Droplet className="h-8 w-8 text-red-700" />
            {isSidebarExpanded && (
              <span className="font-bold text-xl text-gray-900">
                Vital Drops
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
            className="hover:bg-gray-100"
          >
            {isSidebarExpanded ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </Button>
        </div>

        <ScrollArea className="h-[calc(100vh-5rem)]">
          <nav className="p-4 space-y-2">
            {navigationItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className={`w-full justify-start ${
                  isSidebarExpanded ? "px-4" : "px-2"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {isSidebarExpanded && (
                  <span className="ml-3">{item.label}</span>
                )}
              </Button>
            ))}
          </nav>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          isSidebarExpanded ? "ml-64" : "ml-20"
        }`}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Hospital Dashboard
              </h1>
              <p className="text-gray-600">Welcome back, Apollo Hospital</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Inventory Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Blood Units
                </CardTitle>
                <Droplet className="h-4 w-4 text-red-700" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">926 units</div>
                <p className="text-xs text-gray-500">Across all blood types</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Critical Levels
                </CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-700" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2 types</div>
                <p className="text-xs text-gray-500">Below minimum threshold</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Monthly Trend
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-700" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+12.5%</div>
                <p className="text-xs text-gray-500">Compared to last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Requests Today
                </CardTitle>
                <Activity className="h-4 w-4 text-blue-700" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-gray-500">8 urgent requests</p>
              </CardContent>
            </Card>
          </div>

          {/* Blood Inventory Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Blood Type Distribution</CardTitle>
                <CardDescription>
                  Current inventory levels by blood type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  {bloodInventory.map((blood) => (
                    <div key={blood.type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {blood.type}
                        </span>
                        <span
                          className={`text-sm ${getStatusColor(blood.status)}`}
                        >
                          {blood.units} units
                        </span>
                      </div>
                      <Progress
                        value={(blood.units / blood.capacity) * 100}
                        className="h-2"
                      />
                      <p className="text-xs text-gray-500">
                        {Math.round((blood.units / blood.capacity) * 100)}% of
                        capacity
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest inventory changes and requests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`p-2 rounded-full ${
                            activity.status === "urgent"
                              ? "bg-red-100"
                              : activity.status === "success"
                              ? "bg-green-100"
                              : "bg-yellow-100"
                          }`}
                        >
                          {activity.status === "urgent" ? (
                            <AlertTriangle className="h-5 w-5 text-red-700" />
                          ) : activity.status === "success" ? (
                            <Droplet className="h-5 w-5 text-green-700" />
                          ) : (
                            <Clock className="h-5 w-5 text-yellow-700" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            {activity.type.charAt(0).toUpperCase() +
                              activity.type.slice(1)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={
                            activity.status === "urgent"
                              ? "bg-red-100 text-red-800"
                              : activity.status === "success"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {activity.bloodType} ({activity.units} units)
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Predictions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>AI-Powered Predictions</CardTitle>
              <CardDescription>
                Forecasted demand for next 7 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <TrendingUp className="h-6 w-6 text-blue-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Expected Demand</p>
                      <p className="text-2xl font-bold">+125 units</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <AlertCircle className="h-6 w-6 text-green-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Stock Sufficiency</p>
                      <p className="text-2xl font-bold">92%</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <Shield className="h-6 w-6 text-yellow-700" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Risk Level</p>
                      <p className="text-2xl font-bold">Low</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
