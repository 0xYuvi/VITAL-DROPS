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
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  Filter,
  Download,
  ExternalLink,
  Droplet,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function BlockchainPage() {
  const { success, error, warning } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const transactions = [
    {
      id: "TX001",
      type: "donation",
      donor: "Rahul Sharma",
      bloodType: "A+",
      units: 2,
      timestamp: "2024-03-20 14:30",
      status: "verified",
      hash: "0x1234...5678",
      blockNumber: 12345,
    },
    {
      id: "TX002",
      type: "transfusion",
      recipient: "Priya Patel",
      bloodType: "O-",
      units: 3,
      timestamp: "2024-03-20 13:15",
      status: "pending",
      hash: "0x8765...4321",
      blockNumber: 12344,
    },
    {
      id: "TX003",
      type: "storage",
      location: "Main Storage",
      bloodType: "B+",
      units: 5,
      timestamp: "2024-03-20 12:00",
      status: "verified",
      hash: "0xabcd...efgh",
      blockNumber: 12343,
    },
    {
      id: "TX004",
      type: "transfer",
      from: "Main Storage",
      to: "Emergency Unit",
      bloodType: "AB+",
      units: 2,
      timestamp: "2024-03-20 11:30",
      status: "verified",
      hash: "0xijkl...mnop",
      blockNumber: 12342,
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
      case "transfer":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Blockchain Verification
          </h1>
          <p className="text-gray-600">Track and verify blood transactions</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Records
          </Button>
          <Button>
            <Shield className="h-4 w-4 mr-2" />
            Verify New Transaction
          </Button>
        </div>
      </div>

      {/* Blockchain Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Transactions
            </CardTitle>
            <Shield className="h-4 w-4 text-blue-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-gray-500">On-chain records</p>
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
            <p className="text-xs text-gray-500">Awaiting confirmation</p>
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
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="donation">Donations</SelectItem>
            <SelectItem value="transfusion">Transfusions</SelectItem>
            <SelectItem value="storage">Storage</SelectItem>
            <SelectItem value="transfer">Transfers</SelectItem>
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
          <CardDescription>
            Complete history of blockchain-verified blood transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-start justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">Transaction {tx.id}</h3>
                    <Badge className={getTypeColor(tx.type)}>
                      {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Droplet className="h-4 w-4 mr-1" />
                      {tx.bloodType} ({tx.units} units)
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {tx.timestamp}
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 mr-1" />
                      Block #{tx.blockNumber}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {tx.type === "donation" && `Donor: ${tx.donor}`}
                    {tx.type === "transfusion" && `Recipient: ${tx.recipient}`}
                    {tx.type === "storage" && `Location: ${tx.location}`}
                    {tx.type === "transfer" &&
                      `From: ${tx.from} → To: ${tx.to}`}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge className={getStatusColor(tx.status)}>
                    {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button size="sm">Verify</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}