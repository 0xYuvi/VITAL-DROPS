import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Clock, Bell, CreditCard } from "lucide-react"
import Link from "next/link"

export default function RecipientDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Recipient Dashboard</h1>
        <Button className="bg-blue-700 hover:bg-blue-800">Search for Blood</Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Blood Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <p className="text-2xl font-bold text-blue-700">AB-</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Active Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-700 mr-2" />
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Bell className="h-5 w-5 text-amber-500 mr-2" />
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Search */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Blood Search</CardTitle>
          <CardDescription>Find available blood near you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
              <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option>AB-</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Component</label>
              <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option>Whole Blood</option>
                <option>Red Blood Cells</option>
                <option>Plasma</option>
                <option>Platelets</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                placeholder="City or ZIP code"
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                defaultValue="New York, NY"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Button className="bg-blue-700 hover:bg-blue-800 text-white">
              <Search className="h-4 w-4 mr-2" /> Search Availability
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Active Requests</CardTitle>
          <CardDescription>Your current blood requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                  <Clock className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <div className="flex items-center">
                    <h3 className="font-medium text-gray-900">AB- Whole Blood</h3>
                    <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-800 text-xs rounded-full">Pending</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">Memorial Hospital</p>
                  <p className="text-sm text-gray-500">Requested: April 1, 2025</p>
                </div>
                <div className="ml-auto">
                  <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50">
                    View Details
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-100 rounded-lg p-4">
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                  <CreditCard className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="flex items-center">
                    <h3 className="font-medium text-gray-900">O- Plasma</h3>
                    <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">Confirmed</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">Central Blood Bank</p>
                  <p className="text-sm text-gray-500">Ready for pickup: April 3, 2025</p>
                </div>
                <div className="ml-auto">
                  <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link href="/dashboard/recipient/requests" className="text-sm text-blue-700 hover:underline">
              View all requests
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Nearby Blood Banks */}
      <Card>
        <CardHeader>
          <CardTitle>Nearby Blood Banks</CardTitle>
          <CardDescription>Blood banks and hospitals near your location</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Central Blood Bank</p>
                <p className="text-sm text-gray-500">2.3 miles away</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-600 font-medium">AB- Available</p>
                <Button variant="link" size="sm" className="text-blue-700 p-0 h-auto">
                  View Inventory
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Memorial Hospital</p>
                <p className="text-sm text-gray-500">3.5 miles away</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-600 font-medium">AB- Available</p>
                <Button variant="link" size="sm" className="text-blue-700 p-0 h-auto">
                  View Inventory
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div>
                <p className="font-medium">Community Blood Center</p>
                <p className="text-sm text-gray-500">5.1 miles away</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-amber-600 font-medium">Limited AB-</p>
                <Button variant="link" size="sm" className="text-blue-700 p-0 h-auto">
                  View Inventory
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

