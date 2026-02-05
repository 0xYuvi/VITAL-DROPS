"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, MapPin, User, Phone, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function UnifiedAppointmentsPage() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Determine user role
    const storedRole = localStorage.getItem("userRole");
    
    if (storedRole) {
      setUserRole(storedRole);
    } else if (pathname.includes("/dashboard/donor")) {
      setUserRole("donor");
      localStorage.setItem("userRole", "donor");
    } else if (pathname.includes("/dashboard/hospital")) {
      setUserRole("hospital");
      localStorage.setItem("userRole", "hospital");
    } else if (pathname.includes("/dashboard/recipient")) {
      setUserRole("recipient");
      localStorage.setItem("userRole", "recipient");
    } else {
      // Default to donor if no role is determined
      setUserRole("donor");
    }
    
    setIsLoading(false);
  }, [pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  // Sample data for appointments
  const upcomingAppointments = [
    {
      id: 1,
      type: "Blood Donation",
      date: "2023-06-15",
      time: "09:00 AM",
      location: "Apollo Hospital, Pune",
      status: "confirmed",
      donor: "Manas ",
      contact: "+91 98765 43210"
    },
    {
      id: 2,
      type: "Follow-up Checkup",
      date: "2023-06-20",
      time: "11:30 AM",
      location: "City Blood Bank",
      status: "pending",
      donor: "Manas Karan Mahajan",
      contact: "+91 98765 43211"
    }
  ];

  const pastAppointments = [
    {
      id: 3,
      type: "Blood Donation",
      date: "2023-05-15",
      time: "10:00 AM",
      location: "Apollo Hospital, Pune",
      status: "completed",
      donor: "Manas Yuvraj Kakade",
      contact: "+91 98765 43210"
    },
    {
      id: 4,
      type: "Blood Donation",
      date: "2023-04-10",
      time: "09:30 AM",
      location: "City Blood Bank",
      status: "completed",
      donor: "Manas yash devi",
      contact: "+91 98765 43211"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "pending":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case "completed":
        return <CheckCircle className="h-5 w-5 text-blue-600" />;
      default:
        return <XCircle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmed";
      case "pending":
        return "Pending";
      case "completed":
        return "Completed";
      default:
        return "Unknown";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage your blood donation appointments</p>
        </div>
        <Button 
          onClick={() => router.push("/dashboard/schedule")}
          className="bg-red-700 hover:bg-red-800"
        >
          <Calendar className="h-4 w-4 mr-2" />
          Schedule New
        </Button>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          {userRole === "hospital" && <TabsTrigger value="requests">Requests</TabsTrigger>}
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-red-700" />
                      {appointment.type}
                    </CardTitle>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusText(appointment.status)}
                    </span>
                  </div>
                  <CardDescription>
                    Appointment #{appointment.id}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{appointment.date} at {appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{appointment.location}</span>
                    </div>
                    {userRole !== "donor" && (
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-500" />
                        <span>{appointment.donor}</span>
                      </div>
                    )}
                    {userRole !== "donor" && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span>{appointment.contact}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    {appointment.status === "pending" && (
                      <Button size="sm">
                        Confirm
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No upcoming appointments</h3>
                <p className="text-gray-500">Schedule a new blood donation appointment to get started</p>
                <Button 
                  onClick={() => router.push("/dashboard/schedule")}
                  className="mt-4"
                >
                  Schedule Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastAppointments.length > 0 ? (
            pastAppointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-red-700" />
                      {appointment.type}
                    </CardTitle>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusText(appointment.status)}
                    </span>
                  </div>
                  <CardDescription>
                    Appointment #{appointment.id}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{appointment.date} at {appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{appointment.location}</span>
                    </div>
                    {userRole !== "donor" && (
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-500" />
                        <span>{appointment.donor}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-8 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No past appointments</h3>
                <p className="text-gray-500">Your past appointments will appear here</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {userRole === "hospital" && (
          <TabsContent value="requests" className="space-y-4">
            <Card>
              <CardContent className="py-8 text-center">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No appointment requests</h3>
                <p className="text-gray-500">Appointment requests from donors will appear here</p>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}