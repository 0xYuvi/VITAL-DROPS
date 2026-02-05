"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  Droplet,
  Hospital,
  Ambulance,
  Bell,
  CheckCircle,
  XCircle
} from "lucide-react";

export default function UnifiedEmergencyPage() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Determine user role
    const storedRole = localStorage.getItem("userRole") || "donor";
    setUserRole(storedRole);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  // Sample emergency requests data
  const emergencyRequests = [
    {
      id: 1,
      patient: "Rajesh Kumar",
      bloodType: "O-",
      unitsNeeded: 4,
      hospital: "Apollo Hospital, Pune",
      contact: "+91 98765 43210",
      urgency: "critical",
      posted: "15 minutes ago",
      status: "active"
    },
    {
      id: 2,
      patient: "Priya Sharma",
      bloodType: "A+",
      unitsNeeded: 2,
      hospital: "Ruby Hall Clinic",
      contact: "+91 98765 43211",
      urgency: "high",
      posted: "1 hour ago",
      status: "active"
    },
    {
      id: 3,
      patient: "Amit Patel",
      bloodType: "B+",
      unitsNeeded: 3,
      hospital: "Jehangir Hospital",
      contact: "+91 98765 43212",
      urgency: "medium",
      posted: "3 hours ago",
      status: "fulfilled"
    }
  ];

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "fulfilled":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            Emergency Requests
          </h1>
          <p className="text-gray-600">Urgent blood requirements needing immediate attention</p>
        </div>
        {userRole === "hospital" && (
          <Button className="bg-red-700 hover:bg-red-800">
            <Bell className="h-4 w-4 mr-2" />
            Post Emergency Request
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Requests</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-gray-500">+2 from last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-blue-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18 min</div>
            <p className="text-xs text-gray-500">Average response time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fulfilled Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-700" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-gray-500">Out of 12 requests</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {emergencyRequests.map((request) => (
          <Card key={request.id} className="border-l-4 border-l-red-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <Hospital className="h-5 w-5 text-red-700" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {request.patient}
                      <Badge className={getUrgencyColor(request.urgency)}>
                        {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      Request #{request.id}
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getStatusColor(request.status)}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Droplet className="h-4 w-4 text-red-700" />
                  <span className="font-medium">{request.bloodType}</span>
                  <span className="text-gray-500">({request.unitsNeeded} units)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>{request.posted}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span>{request.hospital}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>{request.contact}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {userRole === "donor" && (
                  <Button className="bg-red-700 hover:bg-red-800">
                    <Ambulance className="h-4 w-4 mr-2" />
                    Respond to Request
                  </Button>
                )}
                {userRole === "hospital" && (
                  <Button variant="outline">
                    <Bell className="h-4 w-4 mr-2" />
                    Send Notifications
                  </Button>
                )}
                <Button variant="outline">
                  <User className="h-4 w-4 mr-2" />
                  View Patient Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {emergencyRequests.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No emergency requests</h3>
            <p className="text-gray-500 mb-4">There are currently no active emergency blood requests</p>
            <Button variant="outline">
              <Bell className="h-4 w-4 mr-2" />
              Check Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}