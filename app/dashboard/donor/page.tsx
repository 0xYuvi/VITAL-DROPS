import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Droplet, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function DonorDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Donor Dashboard</h1>
        <Button className="bg-red-700 hover:bg-red-800">Schedule Donation</Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Droplet className="h-5 w-5 text-red-700 mr-2" />
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Lives Impacted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Next Eligible Date</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-green-600 mr-2" />
              <p className="text-2xl font-bold text-green-600">Sept 23, 2025</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Blood Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <p className="text-2xl font-bold text-red-700">O+</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointment */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointment</CardTitle>
          <CardDescription>Your next scheduled blood donation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-red-50 border border-red-100 rounded-lg p-4">
            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                <Calendar className="h-8 w-8 text-red-700" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Central Blood Bank</h3>
                <p className="text-sm text-gray-500 mb-1">SKN medical college, narhe</p>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-500 mr-1" />
                  <p className="text-sm text-gray-500">June 5, 2025 - 10:30 AM</p>
                </div>
              </div>
              <div className="ml-auto">
                <Button variant="outline" size="sm" className="text-red-700 border-red-200 hover:bg-red-50">
                  Reschedule
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Donations */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Donations</CardTitle>
          <CardDescription>Your donation history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Sasoon Hospital</p>
                <p className="text-sm text-gray-500">March 20, 2025</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-red-700">Whole Blood</p>
                <p className="text-sm text-gray-500">1 unit</p>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Bharti vidypeeth medical college</p>
                <p className="text-sm text-gray-500">January 5, 2025</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-red-700">Whole Blood</p>
                <p className="text-sm text-gray-500">1 unit</p>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Dinanath mangeshkar memorial hospital</p>
                <p className="text-sm text-gray-500">November 12, 2024</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-red-700">Whole Blood</p>
                <p className="text-sm text-gray-500">1 unit</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link href="/dashboard/donor/history" className="text-sm text-red-700 hover:underline">
              View complete donation history
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Eligibility Status */}
      <Card>
        <CardHeader>
          <CardTitle>Eligibility Status</CardTitle>
          <CardDescription>Your current donation eligibility</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-start bg-green-50 p-4 rounded-lg border border-green-100">
            <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
              <AlertCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">You are eligible to donate</h3>
              <p className="text-sm text-gray-600">
                Based on your last donation date and health information, you are eligible to donate blood. Schedule your
                next appointment today!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}