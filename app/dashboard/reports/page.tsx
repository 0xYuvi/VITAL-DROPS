"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Calendar, 
  Droplet,
  TrendingUp,
  BarChart3,
  PieChart,
  LineChart,
  Filter,
  Printer
} from "lucide-react";
import {
  LineChart as RechartsLineChart,
  BarChart as RechartsBarChart,
  PieChart as RechartsPieChart,
  Line,
  Bar,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from "recharts";

export default function UnifiedReportsPage() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Determine user role
    const storedRole = localStorage.getItem("userRole") || "donor";
    setUserRole(storedRole);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  // Sample data for charts
  const donationData = [
    { month: "Jan", donations: 45 },
    { month: "Feb", donations: 52 },
    { month: "Mar", donations: 48 },
    { month: "Apr", donations: 61 },
    { month: "May", donations: 55 },
    { month: "Jun", donations: 67 },
  ];

  const bloodTypeData = [
    { name: "A+", value: 35 },
    { name: "B+", value: 20 },
    { name: "O+", value: 30 },
    { name: "AB+", value: 5 },
    { name: "A-", value: 8 },
    { name: "B-", value: 2 },
  ];

  const COLORS = ["#dc2626", "#ea580c", "#d97706", "#ca8a04", "#65a30d", "#059669"];

  const inventoryData = [
    { type: "A+", current: 120, capacity: 200 },
    { type: "B+", current: 85, capacity: 150 },
    { type: "O+", current: 150, capacity: 200 },
    { type: "AB+", current: 40, capacity: 100 },
    { type: "A-", current: 60, capacity: 100 },
    { type: "B-", current: 30, capacity: 80 },
  ];

  // Report templates based on user role
  const reportTemplates = userRole === "donor" 
    ? [
        { id: 1, title: "Donation History", description: "Your complete donation history", icon: FileText },
        { id: 2, title: "Health Reports", description: "Post-donation health checkups", icon: TrendingUp },
        { id: 3, title: "Impact Report", description: "Lives impacted by your donations", icon: BarChart3 },
      ]
    : userRole === "hospital"
    ? [
        { id: 1, title: "Inventory Report", description: "Current blood inventory status", icon: FileText },
        { id: 2, title: "Donation Trends", description: "Monthly donation trends", icon: LineChart },
        { id: 3, title: "Request Fulfillment", description: "Emergency request fulfillment rates", icon: PieChart },
        { id: 4, title: "Donor Demographics", description: "Donor age and gender distribution", icon: BarChart3 },
      ]
    : [
        { id: 1, title: "Request History", description: "Your blood request history", icon: FileText },
        { id: 2, title: "Treatment Reports", description: "Medical reports related to transfusions", icon: TrendingUp },
      ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="h-8 w-8 text-red-600" />
            Reports & Analytics
          </h1>
          <p className="text-gray-600">Detailed insights and downloadable reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {reportTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="bg-gray-100 p-3 rounded-full w-fit">
                <template.icon className="h-6 w-6 text-red-700" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg mb-2">{template.title}</CardTitle>
              <CardDescription className="mb-4">{template.description}</CardDescription>
              <Button variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {userRole === "donor" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Donation History</CardTitle>
              <CardDescription>Your monthly donation trend</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsLineChart data={donationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="donations" 
                      stroke="#dc2626" 
                      activeDot={{ r: 8 }} 
                      strokeWidth={2}
                    />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blood Type Distribution</CardTitle>
              <CardDescription>Most needed blood types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={bloodTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {bloodTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {userRole === "hospital" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Donation Trends</CardTitle>
              <CardDescription>Donation volumes over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsBarChart data={donationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="donations" fill="#dc2626" />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inventory Status</CardTitle>
              <CardDescription>Current blood inventory levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsBarChart data={inventoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="type" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="current" fill="#dc2626" name="Current" />
                    <Bar dataKey="capacity" fill="#9ca3af" name="Capacity" />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Download your most recently generated reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: 1, title: "Monthly Donation Summary", date: "2023-06-01", type: "PDF" },
              { id: 2, title: "Inventory Status Report", date: "2023-05-31", type: "Excel" },
              { id: 3, title: "Emergency Request Fulfillment", date: "2023-05-28", type: "PDF" },
            ].map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 p-2 rounded-full">
                    <FileText className="h-5 w-5 text-red-700" />
                  </div>
                  <div>
                    <h3 className="font-medium">{report.title}</h3>
                    <p className="text-sm text-gray-500">Generated on {report.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{report.type}</Badge>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Printer className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}