import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DonorAppointments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
        <Button className="bg-red-700 hover:bg-red-800">
          <Plus className="h-4 w-4 mr-2" /> Schedule New Donation
        </Button>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled blood donations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                      <Calendar className="h-8 w-8 text-red-700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        Sahyadri Hospital
                      </h3>
                      <p className="text-sm text-gray-500 mb-1">
                        Kothrud, Pune
                      </p>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">
                          June 5, 2025 - 10:30 AM
                        </p>
                      </div>
                      <div className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">
                          Whole Blood Donation
                        </p>
                      </div>
                    </div>
                    <div className="ml-auto flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-700 border-red-200 hover:bg-red-50"
                      >
                        Reschedule
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-500 hover:text-red-700"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                      <Calendar className="h-8 w-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        Ruby Hall Clinic
                      </h3>
                      <p className="text-sm text-gray-500 mb-1">
                        Sassoon Road, Pune
                      </p>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">
                          July 15, 2025 - 2:00 PM
                        </p>
                      </div>
                      <div className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">Plasma Donation</p>
                      </div>
                    </div>
                    <div className="ml-auto flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-700 border-red-200 hover:bg-red-50"
                      >
                        Reschedule
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-500 hover:text-red-700"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  Remember to eat a healthy meal and drink plenty of water
                  before your donation.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="past">
          <Card>
            <CardHeader>
              <CardTitle>Past Appointments</CardTitle>
              <CardDescription>Your completed blood donations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div>
                    <p className="font-medium">Central Blood Bank</p>
                    <p className="text-sm text-gray-500">March 20, 2025</p>
                    <p className="text-xs text-gray-500">Whole Blood</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Completed
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-red-700 p-0 h-auto block mt-1"
                    >
                      View Details
                    </Button>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div>
                    <p className="font-medium">Memorial Hospital</p>
                    <p className="text-sm text-gray-500">January 5, 2025</p>
                    <p className="text-xs text-gray-500">Whole Blood</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Completed
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-red-700 p-0 h-auto block mt-1"
                    >
                      View Details
                    </Button>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div>
                    <p className="font-medium">Community Blood Center</p>
                    <p className="text-sm text-gray-500">November 12, 2024</p>
                    <p className="text-xs text-gray-500">Whole Blood</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Completed
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-red-700 p-0 h-auto block mt-1"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cancelled">
          <Card>
            <CardHeader>
              <CardTitle>Cancelled Appointments</CardTitle>
              <CardDescription>Your cancelled blood donations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div>
                    <p className="font-medium">Central Blood Bank</p>
                    <p className="text-sm text-gray-500">February 10, 2025</p>
                    <p className="text-xs text-gray-500">Whole Blood</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                      Cancelled
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-red-700 p-0 h-auto block mt-1"
                    >
                      Reschedule
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  No other cancelled appointments found.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
