"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Download,
  Calendar,
  Clock,
  Droplet,
  Users,
  Shield,
  BarChart,
  PieChart,
  LineChart,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function ReportsPage() {
  const { success, error, warning } = useToast();
  const [reportType, setReportType] = useState("inventory");
  const [timeframe, setTimeframe] = useState("month");

  const reportTypes = [
    {
      id: "inventory",
      title: "Inventory Report",
      description: "Blood inventory levels and distribution",
      icon: Droplet,
    },
    {
      id: "donation",
      title: "Donation Report",
      description: "Blood donation patterns and trends",
      icon: Users,
    },
    {
      id: "transfusion",
      title: "Transfusion Report",
      description: "Blood transfusion statistics",
      icon: Shield,
    },
    {
      id: "analytics",
      title: "Analytics Report",
      description: "Comprehensive analytics and insights",
      icon: BarChart,
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600">Generate and view detailed reports</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {reportTypes.map((type) => (
          <Card
            key={type.id}
            className={`cursor-pointer transition-colors ${
              reportType === type.id
                ? "border-blue-500 bg-blue-50"
                : "hover:border-gray-300"
            }`}
            onClick={() => setReportType(type.id)}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {type.title}
              </CardTitle>
              <type.icon className="h-4 w-4 text-blue-700" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-500">{type.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Controls */}
      <div className="flex items-center space-x-4 mb-6">
        <Select value={timeframe} onValueChange={setTimeframe}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Last Week</SelectItem>
            <SelectItem value="month">Last Month</SelectItem>
            <SelectItem value="quarter">Last Quarter</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Calendar className="h-4 w-4 mr-2" />
          Custom Range
        </Button>
      </div>

      {/* Report Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Blood Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Blood Type Distribution</CardTitle>
            <CardDescription>Current inventory by blood type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Droplet className="h-4 w-4 mr-2 text-red-500" />
                  <span>A+</span>
                </div>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-3/4 h-full bg-red-500 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Droplet className="h-4 w-4 mr-2 text-blue-500" />
                  <span>O-</span>
                </div>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-1/2 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Droplet className="h-4 w-4 mr-2 text-green-500" />
                  <span>B+</span>
                </div>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-2/3 h-full bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Donation Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Donation Trends</CardTitle>
            <CardDescription>Monthly donation patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">January</span>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-1/4 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">February</span>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-1/2 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">March</span>
                <div className="w-48 h-2 bg-gray-200 rounded-full">
                  <div className="w-3/4 h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Actions */}
      <div className="mt-6 flex items-center justify-end space-x-4">
        <Button variant="outline">
          <FileText className="h-4 w-4 mr-2" />
          Save as Template
        </Button>
        <Button variant="outline">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule
        </Button>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Download Excel
        </Button>
      </div>
    </div>
  );
}
