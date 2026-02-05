import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Clock, Shield } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function RecipientSearch() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Search Blood</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Find Available Blood</CardTitle>
          <CardDescription>Search for blood availability near you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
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
              <Input type="text" placeholder="City or ZIP code" defaultValue="Pune" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Radius</label>
              <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option>5 km</option>
                <option>10 km</option>
                <option>25 km</option>
                <option>50 km</option>
              </select>
            </div>
          </div>

          <div className="flex justify-center">
            <Button className="bg-blue-700 hover:bg-blue-800 text-white">
              <Search className="h-4 w-4 mr-2" /> Search Availability
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="results" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="results">Search Results</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>

        <TabsContent value="results">
          <Card>
            <CardHeader>
              <CardTitle>Available Blood Near You</CardTitle>
              <CardDescription>3 locations found with AB- blood</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="bg-blue-50 p-2 rounded-lg mr-4">
                      <Shield className="h-6 w-6 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium text-gray-900">Central Blood Bank</h3>
                        <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">In Stock</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">SKN Medical college </p>
                      <div className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">2.3 km away</p>
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">Available today until 6:00 PM</p>
                      </div>

                      <div className="mt-3 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium">
                            Price: <span className="text-blue-700">1350.00</span>
                          </p>
                        </div>
                        <Button className="bg-blue-700 hover:bg-blue-800">Request Blood</Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="bg-blue-50 p-2 rounded-lg mr-4">
                      <Shield className="h-6 w-6 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium text-gray-900">Mangeshkar Memorial Hospital</h3>
                        <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">In Stock</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">Warje</p>
                      <div className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">3.5 km</p>
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">Available today until 8:00 PM</p>
                      </div>

                      <div className="mt-3 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium">
                            Price: <span className="text-blue-700">1375.00</span>
                          </p>
                        </div>
                        <Button className="bg-blue-700 hover:bg-blue-800">Request Blood</Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start">
                    <div className="bg-blue-50 p-2 rounded-lg mr-4">
                      <Shield className="h-6 w-6 text-blue-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium text-gray-900">Community Blood Center</h3>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-xs rounded-full">
                          Limited Stock
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">Sadashiv peth</p>
                      <div className="flex items-center mt-1">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">5.1 km</p>
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock className="h-4 w-4 text-gray-500 mr-1" />
                        <p className="text-sm text-gray-500">Available today until 5:00 PM</p>
                      </div>

                      <div className="mt-3 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium">
                            Price: <span className="text-blue-700">1325.00</span>
                          </p>
                        </div>
                        <Button className="bg-blue-700 hover:bg-blue-800">Request Blood</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map">
          <Card>
            <CardHeader>
              <CardTitle>Map View</CardTitle>
              <CardDescription>Blood availability on map</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-100 rounded-lg h-[400px] flex items-center justify-center">
                <p className="text-gray-500">Map view would be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

