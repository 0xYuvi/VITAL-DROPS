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
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  LineChart,
  PieChart,
  BarChart3,
  TrendingUp,
  Calendar,
  Download,
  Filter,
  Droplet,
} from "lucide-react";
import {
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
  PieChart as RechartsPieChart,
  Bar,
  Line,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useToast } from "@/contexts/toast-context";

export default function AnalyticsPage() {
  const { success, error, warning } = useToast();
  const [timeframe, setTimeframe] = useState("month");
  const [chartType, setChartType] = useState("inventory");

  // Sample data for charts
  const inventoryData = [
    { name: "A+", current: 234, predicted: 280 },
    { name: "A-", current: 156, predicted: 120 },
    { name: "B+", current: 189, predicted: 200 },
    { name: "B-", current: 98, predicted: 85 },
    { name: "O+", current: 312, predicted: 350 },
    { name: "O-", current: 145, predicted: 130 },
    { name: "AB+", current: 78, predicted: 90 },
    { name: "AB-", current: 45, predicted: 40 },
  ];

  const donationTrendData = [
    { date: "Jan", donations: 120, requests: 95 },
    { date: "Feb", donations: 145, requests: 110 },
    { date: "Mar", donations: 160, requests: 130 },
    { date: "Apr", donations: 135, requests: 105 },
    { date: "May", donations: 180, requests: 140 },
    { date: "Jun", donations: 195, requests: 160 },
  ];

  const bloodTypeDistribution = [
    { name: "A+", value: 35 },
    { name: "A-", value: 8 },
    { name: "B+", value: 20 },
    { name: "B-", value: 5 },
    { name: "O+", value: 25 },
    { name: "O-", value: 3 },
    { name: "AB+", value: 3 },
    { name: "AB-", value: 1 },
  ];

  const COLORS = ["#dc2626", "#ea580c", "#d97706", "#ca8a04", "#65a30d", "#059669", "#0891b2", "#7c3aed"];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights and data visualization</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Custom Range
          </Button>
        </div>
      </div>

      {/* Analytics Controls */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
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
        
        <Select value={chartType} onValueChange={setChartType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select chart type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="inventory">Inventory Levels</SelectItem>
            <SelectItem value="trend">Donation Trends</SelectItem>
            <SelectItem value="distribution">Blood Type Distribution</SelectItem>
          </SelectContent>
        </Select>
        
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Inventory Analysis</CardTitle>
            <CardDescription>Current vs predicted inventory levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={inventoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="current" fill="#dc2626" name="Current Inventory" />
                  <Bar dataKey="predicted" fill="#9ca3af" name="Predicted Inventory" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Donation Trends</CardTitle>
            <CardDescription>Monthly donation and request patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsLineChart data={donationTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="donations" 
                    stroke="#dc2626" 
                    activeDot={{ r: 8 }} 
                    strokeWidth={2}
                    name="Donations"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="requests" 
                    stroke="#0891b2" 
                    strokeWidth={2}
                    name="Requests"
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Blood Type Distribution</CardTitle>
            <CardDescription>Percentage distribution of blood types in inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={bloodTypeDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {bloodTypeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
            <CardDescription>Important performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-red-100 p-3 rounded-full">
                    <Droplet className="h-6 w-6 text-red-700" />
                  </div>
                  <div>
                    <p className="font-medium">Total Units</p>
                    <p className="text-sm text-gray-500">Current inventory</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">1,234</p>
                  <Badge variant="secondary">+12%</Badge>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <TrendingUp className="h-6 w-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-medium">Utilization Rate</p>
                    <p className="text-sm text-gray-500">Monthly usage</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">87%</p>
                  <Badge variant="secondary">+5%</Badge>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <BarChart3 className="h-6 w-6 text-green-700" />
                  </div>
                  <div>
                    <p className="font-medium">Donor Retention</p>
                    <p className="text-sm text-gray-500">Repeat donors</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">72%</p>
                  <Badge variant="secondary">+3%</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}