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
  Search,
  Filter,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Droplet,
  User,
  Phone,
  MapPin,
} from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function RequestsPage() {
  const { success, error, warning } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const requests = [
    {
      id: "REQ001",
      patient: "Rahul Sharma",
      bloodType: "A+",
      units: 2,
      urgency: "high",
      status: "pending",
      requestedBy: "Dr. Smith",
      hospital: "Apollo Hospital",
      contact: "+91 98765 43210",
      requestedAt: "2024-03-20 14:30",
    },
    {
      id: "REQ002",
      patient: "Priya Patel",
      bloodType: "O-",
      units: 3,
      urgency: "critical",
      status: "approved",
      requestedBy: "Dr. Johnson",
      hospital: "Ruby Hall Clinic",
      contact: "+91 98765 43211",
      requestedAt: "2024-03-20 13:15",
    },
    {
      id: "REQ003",
      patient: "Amit Kumar",
      bloodType: "B+",
      units: 1,
      urgency: "medium",
      status: "fulfilled",
      requestedBy: "Dr. Williams",
      hospital: "Jehangir Hospital",
      contact: "+91 98765 43212",
      requestedAt: "2024-03-20 12:00",
    },
    {
      id: "REQ004",
      patient: "Sneha Desai",
      bloodType: "AB+",
      units: 2,
      urgency: "high",
      status: "rejected",
      requestedBy: "Dr. Brown",
      hospital: "Columbia Asia",
      contact: "+91 98765 43213",
      requestedAt: "2024-03-20 11:30",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-blue-100 text-blue-800";
      case "fulfilled":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.id.includes(searchQuery) || 
                          request.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          request.bloodType.includes(searchQuery);
    const matchesStatus = filterStatus === "all" || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blood Requests</h1>
          <p className="text-gray-600">Manage and track blood requests from hospitals</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <Droplet className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search by request ID, patient, or blood type..."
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
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="fulfilled">Fulfilled</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Request Management</CardTitle>
          <CardDescription>
            Track and manage blood requests from various hospitals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="space-y-2 mb-4 md:mb-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">Request {request.id}</h3>
                    <Badge className={getUrgencyColor(request.urgency)}>
                      {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
                    </Badge>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      <span>{request.patient}</span>
                    </div>
                    <div className="flex items-center">
                      <Droplet className="h-4 w-4 mr-2" />
                      <span>{request.bloodType} ({request.units} units)</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>{request.contact}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{request.hospital}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Requested by {request.requestedBy} at {request.requestedAt}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {request.status === "pending" && (
                    <>
                      <Button size="sm" variant="outline">
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                    </>
                  )}
                  {request.status === "approved" && (
                    <Button size="sm">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Fulfilled
                    </Button>
                  )}
                  {request.status === "fulfilled" && (
                    <Button size="sm" variant="outline" disabled>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Fulfilled
                    </Button>
                  )}
                  {request.status === "rejected" && (
                    <Button size="sm" variant="outline" disabled>
                      <XCircle className="h-4 w-4 mr-2" />
                      Rejected
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No requests found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
            <Button>
              <Droplet className="h-4 w-4 mr-2" />
              Create New Request
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}