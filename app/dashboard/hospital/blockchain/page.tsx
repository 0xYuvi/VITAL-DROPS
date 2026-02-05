"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Eye, CheckCircle, AlertCircle, Clock, Copy, ExternalLink, Image as ImageIcon, QrCode, Info, Plus } from "lucide-react";
import Link from "next/link";

// Mock data for blockchain transactions (in a real app, this would come from the backend)
const blockchainTransactions = [
  {
    id: "BP_1234567_abc123def456",
    bloodUnitId: "BLD-2025-04-001",
    bloodType: "O+",
    donor: "Yash Bidawe",
    recipient: "Sasoon Hospital",
    status: "Verified",
    timestamp: "2025-04-01 10:30:24",
    transactionId: "PKAFQ2T7I3SNCYDJDG7UXIY3JPCHJLSH5LVSBM5JDAU5BS5RZMWA",
    imageUrl: "https://images.unsplash.com/photo-1589411745462-1d8d2c0f0eaf?w=150&h=150&fit=crop&crop=entropy",
    assetId: 748924705
  },
  {
    id: "BP_1234568_def456ghi789",
    bloodUnitId: "BLD-2025-04-002",
    bloodType: "A-",
    donor: "Manas Devi",
    recipient: "Sahyadri Hospital",
    status: "Pending",
    timestamp: "2025-04-01 09:15:42",
    transactionId: "ABC1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    imageUrl: "https://images.unsplash.com/photo-1589411745462-1d8d2c0f0eaf?w=150&h=150&fit=crop&crop=entropy",
    assetId: 748924716
  },
  {
    id: "BP_1234569_ghi789jkl012",
    bloodUnitId: "BLD-2025-03-045",
    bloodType: "B+",
    donor: "Karan Mali",
    recipient: "Silver birch dhayri",
    status: "Verified",
    timestamp: "2025-03-31 14:22:18",
    transactionId: "DEF1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    imageUrl: "https://images.unsplash.com/photo-1589411745462-1d8d2c0f0eaf?w=150&h=150&fit=crop&crop=entropy",
    assetId: 748924727
  }
];

export default function HospitalBlockchain() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTransactions = blockchainTransactions.filter(transaction => {
    const matchesSearch = transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.bloodUnitId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.donor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.recipient.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || transaction.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Pending": return "secondary";
      case "Verified": return "default";
      case "Rejected": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending": return <Clock className="h-4 w-4" />;
      case "Verified": return <CheckCircle className="h-4 w-4" />;
      case "Rejected": return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const viewOnAlgoExplorer = (assetId: number) => {
    // Correct URL format for viewing ASA on AlgoExplorer
    window.open(`https://testnet.algoexplorer.io/asset/${assetId}`, '_blank');
  };

  const viewTransactionOnAlgoExplorer = (transactionId: string) => {
    // View the transaction on AlgoExplorer
    window.open(`https://testnet.algoexplorer.io/tx/${transactionId}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blockchain Verification</h1>
          <p className="text-gray-500">Track and verify blood unit transactions on the Algorand blockchain</p>
        </div>
        <Link href="/dashboard/hospital/create-nft">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create New Blood Packet NFT
          </Button>
        </Link>
      </div>

      {/* Important Note About ASA IDs */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-blue-800 flex items-center gap-2">
            <Info className="h-4 w-4" />
            Important: How to View ASAs on AlgoExplorer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-700">
            To view blood packet NFTs on AlgoExplorer, use the <strong>Asset ID</strong> (a number like 123456789), 
            not the NFT ID (like BP_123456789). Click the "View ASA" button in the table below to go directly 
            to the correct URL.
          </p>
        </CardContent>
      </Card>

      {/* Algorand Network Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Algorand Network</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-bold text-gray-900">TestNet</p>
            <p className="text-sm text-gray-500">Connected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">1,248</p>
            <p className="text-sm text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">1,192</p>
            <p className="text-sm text-green-600">95.5% verification rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction Search</CardTitle>
          <CardDescription>Find specific blockchain transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search by transaction ID, blood unit ID, donor, or recipient..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Blockchain Transactions</CardTitle>
          <CardDescription>Recent blood unit tracking records on Algorand</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blood Packet ID</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blood Unit</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recipient</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        {transaction.imageUrl ? (
                          <img 
                            src={transaction.imageUrl} 
                            alt="Blood Packet" 
                            className="w-12 h-12 rounded-md object-cover border"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "https://placehold.co/48x48?text=NFT";
                            }}
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-md bg-gray-200 flex items-center justify-center border">
                            <ImageIcon className="h-6 w-6 text-gray-400" />
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="font-medium">{transaction.bloodUnitId}</div>
                        <div className="text-gray-500 text-xs">NFT ID: {transaction.id}</div>
                        <div className="text-gray-500 text-xs">Asset ID: {transaction.assetId}</div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="font-medium">{transaction.bloodType}</div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{transaction.donor}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">{transaction.recipient}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(transaction.status)}
                          <Badge variant={getStatusBadgeVariant(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{transaction.timestamp}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex flex-col space-y-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="gap-1"
                            onClick={() => viewOnAlgoExplorer(transaction.assetId)}
                          >
                            <ExternalLink className="h-4 w-4" />
                            <span>View ASA</span>
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="gap-1"
                            onClick={() => viewTransactionOnAlgoExplorer(transaction.transactionId)}
                          >
                            <QrCode className="h-4 w-4" />
                            <span>View Tx</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No transactions found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Algorand Info */}
      <Card>
        <CardHeader>
          <CardTitle>Algorand Network</CardTitle>
          <CardDescription>Current network status and information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Network Status</p>
                  <p className="text-sm text-green-600">Operational</p>
                </div>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Block Time</p>
                  <p className="text-sm text-gray-500">~4.5 seconds</p>
                </div>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-full">
                  <AlertCircle className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Transaction Fee</p>
                  <p className="text-sm text-gray-500">0.001 ALGO</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-800">About Algorand Integration</h4>
            <p className="text-sm text-blue-700 mt-2">
              Vital Drops uses Algorand's blockchain technology to provide immutable tracking of blood packets. 
              Each blood packet is represented as an ASA (Algorand Standard Asset) with a unique identifier. 
              All transactions are publicly verifiable on the Algorand TestNet.
            </p>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="text-blue-700 border-blue-300 hover:bg-blue-100"
                onClick={() => window.open('https://algorand.com', '_blank')}
              >
                Learn More About Algorand
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-blue-700 border-blue-300 hover:bg-blue-100"
                onClick={() => window.open('/dashboard/hospital/nft-gallery', '_blank')}
              >
                View NFT Gallery
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}