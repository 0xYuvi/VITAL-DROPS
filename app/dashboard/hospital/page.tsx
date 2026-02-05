import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Database, AlertCircle, Users, Clock, Plus } from "lucide-react"
import Link from "next/link"

export default function HospitalDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Hospital Dashboard</h1>
        <div className="flex gap-3">
          <Button variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50">
            Add Inventory
          </Button>
          <Link href="/dashboard/hospital/create-nft">
            <Button className="bg-indigo-700 hover:bg-indigo-800 gap-2">
              <Plus className="h-4 w-4" />
              Create NFT
            </Button>
          </Link>
          <Button className="bg-indigo-700 hover:bg-indigo-800">View Requests</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Database className="h-5 w-5 text-indigo-700 mr-2" />
              <p className="text-2xl font-bold text-gray-900">142</p>
              <span className="text-xs text-gray-500 ml-2">units</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-amber-500 mr-2" />
              <p className="text-2xl font-bold text-gray-900">3</p>
              <span className="text-xs text-gray-500 ml-2">blood types</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600 mr-2" />
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Donors Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Users className="h-5 w-5 text-green-600 mr-2" />
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Overview</CardTitle>
          <CardDescription>Current blood supply by type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">A+</span>
                <span className="text-sm text-gray-500">42 units</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "70%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">O-</span>
                <span className="text-sm text-gray-500">8 units</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: "15%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">B+</span>
                <span className="text-sm text-gray-500">25 units</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: "40%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">AB+</span>
                <span className="text-sm text-gray-500">18 units</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">A-</span>
                <span className="text-sm text-gray-500">15 units</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "50%" }}></div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link href="/dashboard/hospital/inventory" className="text-sm text-indigo-700 hover:underline">
              View detailed inventory
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest blood inventory changes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                <div>
                  <p className="font-medium">Incoming Donation</p>
                  <p className="text-sm text-gray-500">April 1, 2025 - 10:30 AM</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-600">+5 units</p>
                  <p className="text-sm text-gray-500">A+ Blood</p>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                <div>
                  <p className="font-medium">Emergency Request</p>
                  <p className="text-sm text-gray-500">March 31, 2025 - 3:45 PM</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-red-600">-2 units</p>
                  <p className="text-sm text-gray-500">O- Blood</p>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                <div>
                  <p className="font-medium">Scheduled Transfusion</p>
                  <p className="text-sm text-gray-500">March 30, 2025 - 9:15 AM</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-red-600">-1 unit</p>
                  <p className="text-sm text-gray-500">AB+ Blood</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demand Forecast</CardTitle>
            <CardDescription>Predicted blood demand for next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-white rounded border border-gray-200 p-4">
              <div className="relative h-full">
                {/* Simplified forecast line */}
                <svg className="w-full h-full" viewBox="0 0 100 50">
                  <path
                    d="M0,35 C10,30 20,40 30,35 C40,30 50,25 60,20 C70,15 80,25 90,15 L90,50 L0,50 Z"
                    fill="rgba(79, 70, 229, 0.1)"
                  />
                  <path
                    d="M0,35 C10,30 20,40 30,35 C40,30 50,25 60,20 C70,15 80,25 90,15"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Link href="/dashboard/hospital/forecasting" className="text-sm text-indigo-700 hover:underline">
                View detailed forecast
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Donor Appointments</CardTitle>
          <CardDescription>Scheduled donations for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-2 rounded-full mr-3">
                  <Users className="h-4 w-4 text-indigo-700" />
                </div>
                <div>
                  <p className="font-medium">Shiva singh</p>
                  <p className="text-sm text-gray-500">O+ Blood</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">10:30 AM</p>
                <p className="text-sm text-gray-500">Whole Blood</p>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-2 rounded-full mr-3">
                  <Users className="h-4 w-4 text-indigo-700" />
                </div>
                <div>
                  <p className="font-medium">Siddhi muthal</p>
                  <p className="text-sm text-gray-500">A- Blood</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">11:45 AM</p>
                <p className="text-sm text-gray-500">Plasma</p>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-2 rounded-full mr-3">
                  <Users className="h-4 w-4 text-indigo-700" />
                </div>
                <div>
                  <p className="font-medium">Yash Devi</p>
                  <p className="text-sm text-gray-500">B+ Blood</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">2:15 PM</p>
                <p className="text-sm text-gray-500">Whole Blood</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link href="/dashboard/hospital/appointments" className="text-sm text-indigo-700 hover:underline">
              View all appointments
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

