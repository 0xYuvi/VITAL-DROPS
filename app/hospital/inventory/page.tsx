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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Droplet,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function InventoryPage() {
  const { success, error, warning } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const bloodTypes = [
    { type: "A+", current: 234, minimum: 200, maximum: 500 },
    { type: "A-", current: 156, minimum: 150, maximum: 400 },
    { type: "B+", current: 189, minimum: 180, maximum: 450 },
    { type: "B-", current: 98, minimum: 100, maximum: 300 },
    { type: "O+", current: 312, minimum: 250, maximum: 600 },
    { type: "O-", current: 145, minimum: 150, maximum: 400 },
    { type: "AB+", current: 78, minimum: 80, maximum: 200 },
    { type: "AB-", current: 45, minimum: 50, maximum: 150 },
  ];

  const getStatusColor = (
    current: number,
    minimum: number,
    maximum: number
  ) => {
    if (current <= minimum) return "bg-red-100 text-red-800";
    if (current >= maximum * 0.9) return "bg-green-100 text-green-800";
    return "bg-yellow-100 text-yellow-800";
  };

  const getStatusText = (current: number, minimum: number, maximum: number) => {
    if (current <= minimum) return "Low";
    if (current >= maximum * 0.9) return "Optimal";
    return "Adequate";
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blood Inventory</h1>
          <p className="text-gray-600">Manage and track blood stock levels</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Blood Unit
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Units</CardTitle>
            <Droplet className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,257 units</div>
            <p className="text-xs text-gray-500">Across all blood types</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Alerts
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-500">Blood types below minimum</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15 units</div>
            <p className="text-xs text-gray-500">Within 7 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search blood type..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="low">Low Stock</SelectItem>
            <SelectItem value="adequate">Adequate</SelectItem>
            <SelectItem value="optimal">Optimal</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Blood Type Table */}
      <Card>
        <CardHeader>
          <CardTitle>Blood Type Inventory</CardTitle>
          <CardDescription>
            Current stock levels and status for each blood type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Blood Type</TableHead>
                <TableHead>Current Units</TableHead>
                <TableHead>Minimum Required</TableHead>
                <TableHead>Maximum Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bloodTypes.map((blood) => (
                <TableRow key={blood.type}>
                  <TableCell className="font-medium">{blood.type}</TableCell>
                  <TableCell>{blood.current}</TableCell>
                  <TableCell>{blood.minimum}</TableCell>
                  <TableCell>{blood.maximum}</TableCell>
                  <TableCell>
                    <Badge
                      className={getStatusColor(
                        blood.current,
                        blood.minimum,
                        blood.maximum
                      )}
                    >
                      {getStatusText(
                        blood.current,
                        blood.minimum,
                        blood.maximum
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell className="w-[200px]">
                    <Progress
                      value={(blood.current / blood.maximum) * 100}
                      className="h-2"
                    />
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
