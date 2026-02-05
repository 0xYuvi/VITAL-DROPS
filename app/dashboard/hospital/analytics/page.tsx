"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Calendar, Download, Filter } from "lucide-react";

const bloodTypeData = [
  { name: "A+", units: 142, color: "#ef4444" },
  { name: "B+", units: 98, color: "#f97316" },
  { name: "O+", units: 205, color: "#eab308" },
  { name: "AB+", units: 32, color: "#22c55e" },
  { name: "A-", units: 67, color: "#3b82f6" },
  { name: "B-", units: 45, color: "#6366f1" },
  { name: "O-", units: 23, color: "#8b5cf6" },
  { name: "AB-", units: 12, color: "#ec4899" },
];

const inventoryTrendData = [
  { date: "Jan", A: 120, B: 85, O: 180, AB: 28 },
  { date: "Feb", A: 132, B: 92, O: 195, AB: 30 },
  { date: "Mar", A: 101, B: 78, O: 162, AB: 25 },
  { date: "Apr", A: 142, B: 98, O: 205, AB: 32 },
  { date: "May", A: 156, B: 108, O: 223, AB: 35 },
  { date: "Jun", A: 123, B: 87, O: 198, AB: 29 },
];

const requestStatusData = [
  { name: "Pending", value: 12 },
  { name: "Approved", value: 24 },
  { name: "Fulfilled", value: 42 },
  { name: "Rejected", value: 3 },
];

const COLORS = ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b"];

export default function HospitalAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-500">Comprehensive insights into your blood bank operations</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" />
            Last 30 days
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">724</p>
            <p className="text-sm text-green-600">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Requests Fulfilled</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">86%</p>
            <p className="text-sm text-green-600">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Avg. Turnaround</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">2.3h</p>
            <p className="text-sm text-red-600">+0.2h from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Donor Retention</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">78%</p>
            <p className="text-sm text-green-600">+3% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Type Distribution */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Blood Type Distribution</CardTitle>
            <CardDescription>Current inventory levels by blood type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bloodTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="units"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {bloodTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} units`, "Inventory"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Request Status Distribution */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Request Status Distribution</CardTitle>
            <CardDescription>Breakdown of blood requests by status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={requestStatusData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" name="Requests">
                    {requestStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Inventory Trend</CardTitle>
            <CardDescription>Monthly inventory changes by blood type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={inventoryTrendData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="A" stroke="#ef4444" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="B" stroke="#f97316" />
                  <Line type="monotone" dataKey="O" stroke="#eab308" />
                  <Line type="monotone" dataKey="AB" stroke="#22c55e" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Analytics</CardTitle>
          <CardDescription>Comprehensive data on blood bank operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Metric</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Current</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Target</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Variance</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">Trend</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">Critical Inventory Levels</td>
                  <td className="py-3 px-4 font-medium">2 blood types</td>
                  <td className="py-3 px-4">0 blood types</td>
                  <td className="py-3 px-4 text-red-600">+2</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center text-red-600">
                      <span>↑</span>
                      <span className="ml-1">Worsening</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">Donor Conversion Rate</td>
                  <td className="py-3 px-4 font-medium">64%</td>
                  <td className="py-3 px-4">70%</td>
                  <td className="py-3 px-4 text-red-600">-6%</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center text-red-600">
                      <span>↓</span>
                      <span className="ml-1">Declining</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">Emergency Response Time</td>
                  <td className="py-3 px-4 font-medium">42 min</td>
                  <td className="py-3 px-4">30 min</td>
                  <td className="py-3 px-4 text-red-600">+12 min</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center text-red-600">
                      <span>↑</span>
                      <span className="ml-1">Slower</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">Plasma Utilization</td>
                  <td className="py-3 px-4 font-medium">87%</td>
                  <td className="py-3 px-4">90%</td>
                  <td className="py-3 px-4 text-red-600">-3%</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center text-red-600">
                      <span>↓</span>
                      <span className="ml-1">Underutilized</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4">Platelet Shelf Life</td>
                  <td className="py-3 px-4 font-medium">4.2 days</td>
                  <td className="py-3 px-4">5 days</td>
                  <td className="py-3 px-4 text-green-600">-0.8 days</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center text-green-600">
                      <span>↓</span>
                      <span className="ml-1">Improving</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}