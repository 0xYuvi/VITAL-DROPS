"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Phone, Mail, Calendar, Droplet, MapPin } from "lucide-react";

// Mock data for donors
const donors = [
  {
    id: "DON-001",
    name: "Manas Bidawe",
    bloodType: "O+",
    lastDonation: "2025-03-15",
    nextEligible: "2025-09-15",
    status: "Eligible",
    phone: "3141592653",
    email: "ManasRocketry@gmail.com",
    address: "Pink building SCOE Campus",
    totalDonations: 12,
  },
  {
    id: "DON-002",
    name: "Karan Mahajan",
    bloodType: "A-",
    lastDonation: "2025-03-22",
    nextEligible: "2025-09-22",
    status: "Eligible",
    phone: "3141592653",
    email: "dahajan@gmail.com",
    address: "Polyhub ",
    totalDonations: 8,
  },
  {
    id: "DON-003",
    name: "Swapnil Mali",
    bloodType: "B+",
    lastDonation: "2025-04-01",
    nextEligible: "2025-04-15",
    status: "Pending",
    phone: "1223334444",
    email: "Smali@gmail.com",
    address: "vadgaon pathar",
    totalDonations: 15,
  },
  {
    id: "DON-004",
    name: "Vaibhav Marne",
    bloodType: "AB-",
    lastDonation: "2025-02-28",
    nextEligible: "2025-08-28",
    status: "Eligible",
    phone: "1234567890",
    email: "DOn@email.com",
    address: "guruji idli,Kothrud",
    totalDonations: 6,
  },
  {
    id: "DON-005",
    name: "Abhishek singh",
    bloodType: "O-",
    lastDonation: "2025-03-10",
    nextEligible: "2025-09-10",
    status: "Eligible",
    phone: "0987654321",
    email: "punjabi@gmail.com",
    address: "shiv smith,tulip hostel",
    totalDonations: 10,
  },
];

export default function HospitalDonors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredDonors = donors.filter(donor => {
    const matchesSearch = donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.bloodType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || donor.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Eligible": return "default";
      case "Pending": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Donor Management</h1>
          <p className="text-gray-500">Manage and communicate with your blood donors</p>
        </div>
        <Button>Invite New Donors</Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Donors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">1,248</p>
            <p className="text-sm text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Eligible Donors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">892</p>
            <p className="text-sm text-green-600">71.5% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Donors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">156</p>
            <p className="text-sm text-amber-600">12.5% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Avg. Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">9.2</p>
            <p className="text-sm text-gray-500">Per donor</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Donor Search</CardTitle>
          <CardDescription>Find and filter donors in your database</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search by donor name, ID, or blood type..."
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
              <option value="Eligible">Eligible</option>
              <option value="Pending">Pending</option>
            </select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Donors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Donor Database</CardTitle>
          <CardDescription>List of registered blood donors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor ID</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blood Type</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Donation</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Eligible</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Donations</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredDonors.map((donor) => (
                    <tr key={donor.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{donor.id}</td>
                      <td className="py-3 px-4 text-sm">
                        <div>
                          <div className="font-medium">{donor.name}</div>
                          <div className="text-gray-500 text-xs flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {donor.address}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant="outline">{donor.bloodType}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{donor.lastDonation}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">{donor.nextEligible}</td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant={getStatusBadgeVariant(donor.status)}>
                          {donor.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{donor.totalDonations}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="gap-1">
                            <Phone className="h-4 w-4" />
                            <span className="sr-only">Call</span>
                          </Button>
                          <Button variant="outline" size="sm" className="gap-1">
                            <Mail className="h-4 w-4" />
                            <span className="sr-only">Email</span>
                          </Button>
                          <Button variant="outline" size="sm" className="gap-1">
                            <Calendar className="h-4 w-4" />
                            <span className="sr-only">Schedule</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {filteredDonors.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No donors found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Donor Communication */}
      <Card>
        <CardHeader>
          <CardTitle>Donor Communication</CardTitle>
          <CardDescription>Send messages and reminders to donors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
              <Mail className="h-5 w-5" />
              <span>Email Campaign</span>
              <span className="text-xs text-gray-500">Send bulk emails</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>SMS Blast</span>
              <span className="text-xs text-gray-500">Send text messages</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>Appointment Reminders</span>
              <span className="text-xs text-gray-500">Send appointment notifications</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}