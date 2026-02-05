import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Database, Plus, AlertCircle, Clock, Filter } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"

export default function HospitalInventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Blood Inventory</h1>
        <Button className="bg-indigo-700 hover:bg-indigo-800">
          <Plus className="h-4 w-4 mr-2" /> Add Inventory
        </Button>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Input placeholder="Search inventory..." className="pl-8" />
            <Filter className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <select className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
            <option>All Blood Types</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>
          <select className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">
            <option>All Components</option>
            <option>Whole Blood</option>
            <option>Red Blood Cells</option>
            <option>Plasma</option>
            <option>Platelets</option>
          </select>
        </div>
        <div>
          <Button variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50">
            Export Data
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="all">All Inventory</TabsTrigger>
          <TabsTrigger value="low">Low Stock</TabsTrigger>
          <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
          <TabsTrigger value="recent">Recent Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>Complete Inventory</CardTitle>
              <CardDescription>All blood units in stock</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-3">Blood Type</th>
                      <th className="px-4 py-3">Component</th>
                      <th className="px-4 py-3">Units</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Expiration</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">A+</td>
                      <td className="px-4 py-3">Whole Blood</td>
                      <td className="px-4 py-3">42</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Adequate</span>
                      </td>
                      <td className="px-4 py-3">Various</td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          View Details
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">O-</td>
                      <td className="px-4 py-3">Whole Blood</td>
                      <td className="px-4 py-3">8</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Low Stock</span>
                      </td>
                      <td className="px-4 py-3">Various</td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          View Details
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">B+</td>
                      <td className="px-4 py-3">Whole Blood</td>
                      <td className="px-4 py-3">25</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">Moderate</span>
                      </td>
                      <td className="px-4 py-3">Various</td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          View Details
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">AB+</td>
                      <td className="px-4 py-3">Plasma</td>
                      <td className="px-4 py-3">18</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Adequate</span>
                      </td>
                      <td className="px-4 py-3">Various</td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          View Details
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">A-</td>
                      <td className="px-4 py-3">Red Blood Cells</td>
                      <td className="px-4 py-3">15</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Adequate</span>
                      </td>
                      <td className="px-4 py-3">Various</td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          View Details
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="low">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Alert</CardTitle>
              <CardDescription>Blood types that need replenishment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">O- Whole Blood</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Current stock: 8 units (Below minimum threshold of 15 units)
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: "15%" }}></div>
                      </div>
                      <Button className="bg-indigo-700 hover:bg-indigo-800">Schedule Donation Drive</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                      <AlertCircle className="h-6 w-6 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">AB- Whole Blood</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Current stock: 5 units (Below minimum threshold of 10 units)
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: "25%" }}></div>
                      </div>
                      <Button className="bg-indigo-700 hover:bg-indigo-800">Schedule Donation Drive</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-white p-2 rounded-lg shadow-sm mr-4">
                      <AlertCircle className="h-6 w-6 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">B- Platelets</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Current stock: 7 units (Below minimum threshold of 12 units)
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: "30%" }}></div>
                      </div>
                      <Button className="bg-indigo-700 hover:bg-indigo-800">Schedule Donation Drive</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expiring">
          <Card>
            <CardHeader>
              <CardTitle>Expiring Soon</CardTitle>
              <CardDescription>Blood units expiring in the next 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-3">Blood Type</th>
                      <th className="px-4 py-3">Component</th>
                      <th className="px-4 py-3">Units</th>
                      <th className="px-4 py-3">Expiration Date</th>
                      <th className="px-4 py-3">Days Left</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">A+</td>
                      <td className="px-4 py-3">Whole Blood</td>
                      <td className="px-4 py-3">3</td>
                      <td className="px-4 py-3">April 5, 2025</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">4 days</span>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          Prioritize
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">B+</td>
                      <td className="px-4 py-3">Platelets</td>
                      <td className="px-4 py-3">5</td>
                      <td className="px-4 py-3">April 7, 2025</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">6 days</span>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          Prioritize
                        </Button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-4 py-3 font-medium">O+</td>
                      <td className="px-4 py-3">Plasma</td>
                      <td className="px-4 py-3">4</td>
                      <td className="px-4 py-3">April 8, 2025</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">7 days</span>
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="link" size="sm" className="text-indigo-700 p-0 h-auto">
                          Prioritize
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest inventory changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div className="flex items-center">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <Plus className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Incoming Donation</p>
                      <p className="text-sm text-gray-500">April 1, 2025 - 10:30 AM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">+5 units</p>
                    <p className="text-sm text-gray-500">A+ Blood</p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div className="flex items-center">
                    <div className="bg-red-100 p-2 rounded-full mr-3">
                      <Clock className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium">Emergency Request</p>
                      <p className="text-sm text-gray-500">March 31, 2025 - 3:45 PM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-red-600">-2 units</p>
                    <p className="text-sm text-gray-500">O- Blood</p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <Database className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Inventory Adjustment</p>
                      <p className="text-sm text-gray-500">March 30, 2025 - 9:15 AM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-blue-600">-1 unit</p>
                    <p className="text-sm text-gray-500">AB+ Blood (Expired)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

