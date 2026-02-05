"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Plus, Eye, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data for blood requests
const bloodRequests = [
  {
    id: "REQ-001",
    patient: "Manas",
    bloodType: "O+",
    units: 2,
    urgency: "Routine",
    status: "Pending",
    date: "2025-04-01",
    hospital: "Sasoon Hospital",
  },
  {
    id: "REQ-002",
    patient: "Karan",
    bloodType: "A-",
    units: 1,
    urgency: "Urgent",
    status: "Approved",
    date: "2025-04-01",
    hospital: "Sahyadri hospital",
  },
  {
    id: "REQ-003",
    patient: "Swapnil",
    bloodType: "B+",
    units: 3,
    urgency: "Emergency",
    status: "Fulfilled",
    date: "2025-03-31",
    hospital: "Silver birch dhayri",
  },
  {
    id: "REQ-004",
    patient: "Tanishqa",
    bloodType: "AB-",
    units: 1,
    urgency: "Routine",
    status: "Rejected",
    date: "2025-03-30",
    hospital: "Silver birch Narhe",
  },
  {
    id: "REQ-005",
    patient: "Krutika",
    bloodType: "O-",
    units: 4,
    urgency: "Urgent",
    status: "Pending",
    date: "2025-03-30",
    hospital: "Ruby Hall",
  },
];

export default function HospitalRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [urgencyFilter, setUrgencyFilter] = useState("All");

  const filteredRequests = bloodRequests.filter(request => {
    const matchesSearch = request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || request.status === statusFilter;
    const matchesUrgency = urgencyFilter === "All" || request.urgency === urgencyFilter;
    
    return matchesSearch && matchesStatus && matchesUrgency;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Pending": return "secondary";
      case "Approved": return "default";
      case "Fulfilled": return "default";
      case "Rejected": return "destructive";
      default: return "secondary";
    }
  };

  const getUrgencyBadgeVariant = (urgency: string) => {
    switch (urgency) {
      case "Routine": return "secondary";
      case "Urgent": return "default";
      case "Emergency": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blood Requests</h1>
          <p className="text-gray-500">Manage incoming blood requests from hospitals</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Request
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Refine your search for blood requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search by patient, hospital, or request ID..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Statuses</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Fulfilled">Fulfilled</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Urgencies</SelectItem>
                <SelectItem value="Routine">Routine</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
                <SelectItem value="Emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Request Management</CardTitle>
          <CardDescription>Review and process blood requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request ID</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blood Type</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Units</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Urgency</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{request.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">
                        <div>
                          <div className="font-medium">{request.patient}</div>
                          <div className="text-gray-400 text-xs">{request.hospital}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant="outline">{request.bloodType}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{request.units}</td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant={getUrgencyBadgeVariant(request.urgency)}>
                          {request.urgency}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant={getStatusBadgeVariant(request.status)}>
                          {request.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{request.date}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="gap-1">
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View</span>
                          </Button>
                          {request.status === "Pending" && (
                            <>
                              <Button variant="outline" size="sm" className="gap-1 text-green-600 hover:text-green-700">
                                <Check className="h-4 w-4" />
                                <span className="sr-only">Approve</span>
                              </Button>
                              <Button variant="outline" size="sm" className="gap-1 text-red-600 hover:text-red-700">
                                <X className="h-4 w-4" />
                                <span className="sr-only">Reject</span>
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {filteredRequests.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No requests found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">24</p>
            <p className="text-sm text-gray-500">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">8</p>
            <p className="text-sm text-gray-500">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Fulfilled</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">14</p>
            <p className="text-sm text-green-600">87% success rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Emergency</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">5</p>
            <p className="text-sm text-red-600">21% of total</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}