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
  Shield,
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Droplet,
  Hash,
  FileText,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function VerificationPage() {
  const { success, error, warning } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const transactions = [
    {
      id: "TXN001",
      type: "donation",
      donor: "Rahul Sharma",
      bloodType: "A+",
      units: 2,
      timestamp: "2024-03-25 10:00 AM",
      status: "verified",
      hash: "0x1234...5678",
      blockNumber: "12345",
      verificationTime: "2 min",
    },
    {
      id: "TXN002",
      type: "transfusion",
      recipient: "Priya Patel",
      bloodType: "O-",
      units: 3,
      timestamp: "2024-03-26 2:30 PM",
      status: "pending",
      hash: "0x8765...4321",
      blockNumber: "12346",
      verificationTime: "Pending",
    },
    {
      id: "TXN003",
      type: "storage",
      bloodType: "B+",
      units: 1,
      timestamp: "2024-03-27 11:00 AM",
      status: "failed",
      hash: "0x9876...5432",
      blockNumber: "12347",
      verificationTime: "Failed",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "donation":
        return "bg-blue-100 text-blue-800";
      case "transfusion":
        return "bg-purple-100 text-purple-800";
      case "storage":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Verification</h1>
          <p className="text-gray-600">Track and verify blood transactions</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Records
          </Button>
          <Button>
            <Shield className="h-4 w-4 mr-2" />
            Verify New
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Transactions
            </CardTitle>
            <Hash className="h-4 w-4 text-blue-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-gray-500">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Verification Rate
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.9%</div>
            <p className="text-xs text-gray-500">Success rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Verifications
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-500">Awaiting verification</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search by transaction ID or hash..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="donation">Donation</SelectItem>
            <SelectItem value="transfusion">Transfusion</SelectItem>
            <SelectItem value="storage">Storage</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>View and verify blood transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="border-l-4 border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">
                          {transaction.type.charAt(0).toUpperCase() +
                            transaction.type.slice(1)}
                        </h3>
                        <Badge className={getTypeColor(transaction.type)}>
                          {transaction.type.charAt(0).toUpperCase() +
                            transaction.type.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Droplet className="h-4 w-4 mr-1" />
                          {transaction.bloodType} - {transaction.units} units
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {transaction.timestamp}
                        </div>
                        <div className="flex items-center">
                          <Hash className="h-4 w-4 mr-1" />
                          Block #{transaction.blockNumber}
                        </div>
                      </div>
                      <div className="flex items-center mt-2">
                        <FileText className="h-4 w-4 mr-1 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          Hash: {transaction.hash}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status.charAt(0).toUpperCase() +
                          transaction.status.slice(1)}
                      </Badge>
                      <div className="text-sm text-gray-500">
                        {transaction.verificationTime}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
