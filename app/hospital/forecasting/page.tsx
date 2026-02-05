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
  LineChart,
  Brain,
  TrendingUp,
  AlertCircle,
  Calendar,
  Download,
  Droplet,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function ForecastingPage() {
  const { success, error, warning } = useToast();
  const [timeframe, setTimeframe] = useState("week");

  const predictions = [
    {
      bloodType: "A+",
      current: 234,
      predicted: 280,
      trend: "up",
      confidence: 85,
      risk: "low",
    },
    {
      bloodType: "A-",
      current: 156,
      predicted: 120,
      trend: "down",
      confidence: 92,
      risk: "high",
    },
    {
      bloodType: "B+",
      current: 189,
      predicted: 200,
      trend: "up",
      confidence: 78,
      risk: "medium",
    },
    {
      bloodType: "B-",
      current: 98,
      predicted: 85,
      trend: "down",
      confidence: 88,
      risk: "high",
    },
    {
      bloodType: "O+",
      current: 312,
      predicted: 350,
      trend: "up",
      confidence: 90,
      risk: "low",
    },
    {
      bloodType: "O-",
      current: 145,
      predicted: 130,
      trend: "down",
      confidence: 85,
      risk: "medium",
    },
    {
      bloodType: "AB+",
      current: 78,
      predicted: 90,
      trend: "up",
      confidence: 75,
      risk: "low",
    },
    {
      bloodType: "AB-",
      current: 45,
      predicted: 40,
      trend: "down",
      confidence: 82,
      risk: "high",
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Forecasting</h1>
          <p className="text-gray-600">Predictive analytics for blood demand</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Drive
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Confidence</CardTitle>
            <Brain className="h-4 w-4 text-blue-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-gray-500">Model accuracy rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Demand Trend</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12%</div>
            <p className="text-xs text-gray-500">Expected increase</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-500">High-risk blood types</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeframe Selection */}
      <div className="flex items-center space-x-4 mb-6">
        <Select value={timeframe} onValueChange={setTimeframe}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Next Week</SelectItem>
            <SelectItem value="month">Next Month</SelectItem>
            <SelectItem value="quarter">Next Quarter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Predictions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Blood Demand Predictions</CardTitle>
          <CardDescription>
            AI-powered forecasts for blood type demand
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {predictions.map((prediction) => (
              <div
                key={prediction.bloodType}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Droplet className="h-5 w-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-medium">
                      Blood Type {prediction.bloodType}
                    </p>
                    <p className="text-sm text-gray-500">
                      Current: {prediction.current} units
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="font-medium">
                      Predicted: {prediction.predicted} units
                    </p>
                    <p className="text-sm text-gray-500">
                      {prediction.trend === "up" ? "+" : "-"}
                      {Math.abs(prediction.predicted - prediction.current)}{" "}
                      units
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{prediction.confidence}%</p>
                    <p className="text-sm text-gray-500">Confidence</p>
                  </div>
                  <Badge className={getRiskColor(prediction.risk)}>
                    {prediction.risk.charAt(0).toUpperCase() +
                      prediction.risk.slice(1)}{" "}
                    Risk
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>
            Suggested actions based on predictions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
              <Brain className="h-5 w-5 text-blue-700 mt-1" />
              <div>
                <p className="font-medium">Schedule Donation Drive</p>
                <p className="text-sm text-gray-600">
                  Recommended for A- and B- blood types due to predicted
                  shortage
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-700 mt-1" />
              <div>
                <p className="font-medium">Optimize Storage</p>
                <p className="text-sm text-gray-600">
                  Consider increasing storage capacity for O+ blood type
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-lg">
              <AlertCircle className="h-5 w-5 text-yellow-700 mt-1" />
              <div>
                <p className="font-medium">Review Distribution</p>
                <p className="text-sm text-gray-600">
                  Monitor AB+ distribution to prevent overstock
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
