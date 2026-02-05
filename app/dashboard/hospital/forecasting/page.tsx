"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";
import { Calendar, Download, Filter, AlertTriangle, TrendingUp, Droplet } from "lucide-react";

const demandForecastData = [
  { date: "2025-04-01", actual: 120, predicted: 115, low: 105, high: 125 },
  { date: "2025-04-02", actual: 135, predicted: 142, low: 130, high: 155 },
  { date: "2025-04-03", actual: 148, predicted: 150, low: 135, high: 165 },
  { date: "2025-04-04", actual: null, predicted: 132, low: 120, high: 145 },
  { date: "2025-04-05", actual: null, predicted: 125, low: 110, high: 140 },
  { date: "2025-04-06", actual: null, predicted: 140, low: 125, high: 155 },
  { date: "2025-04-07", actual: null, predicted: 138, low: 120, high: 158 },
];

const bloodTypeForecastData = [
  { type: "A+", current: 142, forecast: 156, change: "+14" },
  { type: "B+", current: 98, forecast: 108, change: "+10" },
  { type: "O+", current: 205, forecast: 195, change: "-10" },
  { type: "AB+", current: 32, forecast: 35, change: "+3" },
  { type: "A-", current: 67, forecast: 72, change: "+5" },
  { type: "B-", current: 45, forecast: 42, change: "-3" },
  { type: "O-", current: 23, forecast: 28, change: "+5" },
  { type: "AB-", current: 12, forecast: 15, change: "+3" },
];

const seasonalTrendData = [
  { month: "Jan", demand: 3200, supply: 3100 },
  { month: "Feb", demand: 2800, supply: 2900 },
  { month: "Mar", demand: 3500, supply: 3400 },
  { month: "Apr", demand: 3800, supply: 3600 },
  { month: "May", demand: 4200, supply: 3900 },
  { month: "Jun", demand: 4500, supply: 4100 },
];

export default function HospitalForecasting() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI-Powered Forecasting</h1>
          <p className="text-gray-500">Predictive analytics for blood demand and supply planning</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" />
            Next 7 days
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Forecast Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">92.4%</p>
            <p className="text-sm text-green-600">+3.2% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Predicted Shortage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <p className="text-3xl font-bold text-gray-900">2</p>
              <span className="text-sm text-gray-500">blood types</span>
            </div>
            <p className="text-sm text-amber-600">O+, AB+</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Surplus Prediction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <p className="text-3xl font-bold text-gray-900">3</p>
              <span className="text-sm text-gray-500">blood types</span>
            </div>
            <p className="text-sm text-green-600">A+, B+, A-</p>
          </CardContent>
        </Card>
      </div>

      {/* Demand Forecast Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Demand Forecast</CardTitle>
          <CardDescription>Predicted vs actual blood demand for the next 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={demandForecastData}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="Actual Demand"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  name="Predicted Demand"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.2}
                />
                <Area
                  type="monotone"
                  dataKey="low"
                  name="Lower Bound"
                  stroke="#f3f4f6"
                  fill="#f3f4f6"
                  fillOpacity={0.5}
                />
                <Area
                  type="monotone"
                  dataKey="high"
                  name="Upper Bound"
                  stroke="#f3f4f6"
                  fill="#f3f4f6"
                  fillOpacity={0.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Blood Type Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Blood Type Forecast</CardTitle>
            <CardDescription>Predicted changes in inventory by blood type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Blood Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Current</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Forecast</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {bloodTypeForecastData.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">
                        <div className="flex items-center gap-2">
                          <Droplet className="h-4 w-4 text-red-600" />
                          {item.type}
                        </div>
                      </td>
                      <td className="py-3 px-4">{item.current}</td>
                      <td className="py-3 px-4">{item.forecast}</td>
                      <td className={`py-3 px-4 font-medium ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {item.change}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Seasonal Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Seasonal Trends</CardTitle>
            <CardDescription>Historical demand and supply patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={seasonalTrendData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="demand" name="Demand" fill="#3b82f6" />
                  <Bar dataKey="supply" name="Supply" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>Actionable insights based on forecast data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-800">Potential Shortage Alert</h4>
                <p className="text-sm text-amber-700">
                  Forecast indicates potential shortage of O+ blood in the next 5 days. 
                  Consider scheduling additional donor appointments.
                </p>
                <Button variant="outline" size="sm" className="mt-2 text-amber-700 border-amber-300 hover:bg-amber-100">
                  Schedule Donors
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-800">Surplus Opportunity</h4>
                <p className="text-sm text-green-700">
                  A+ blood inventory is forecasted to exceed optimal levels. 
                  Consider coordinating with nearby hospitals for redistribution.
                </p>
                <Button variant="outline" size="sm" className="mt-2 text-green-700 border-green-300 hover:bg-green-100">
                  Coordinate Distribution
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Droplet className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800">Donor Campaign Suggestion</h4>
                <p className="text-sm text-blue-700">
                  Based on seasonal trends, April typically sees 15% higher demand. 
                  Recommend launching a donor awareness campaign.
                </p>
                <Button variant="outline" size="sm" className="mt-2 text-blue-700 border-blue-300 hover:bg-blue-100">
                  Plan Campaign
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}