import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Clock, Shield, Map, AlertCircle } from "lucide-react";

export default function RecipientPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6">
              Find Blood When You Need It
            </h1>
            <p className="text-xl text-gray-700">
              Access verified blood supplies with transparent pricing and
              real-time availability.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">
              Search for Blood
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Blood Type
                </label>
                <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                  <option>Any</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                  <option>O+</option>
                  <option>O-</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Component
                </label>
                <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                  <option>Whole Blood</option>
                  <option>Red Blood Cells</option>
                  <option>Plasma</option>
                  <option>Platelets</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="City or ZIP code"
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                size="lg"
                className="bg-blue-700 hover:bg-blue-800 text-white"
              >
                <Search className="h-4 w-4 mr-2" /> Search Availability
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            Why Choose Vital Drops
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit mb-4">
                  <Clock className="h-6 w-6 text-blue-700" />
                </div>
                <CardTitle>Real-Time Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Search and find blood availability in real-time from verified
                  sources near you.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit mb-4">
                  <Shield className="h-6 w-6 text-blue-700" />
                </div>
                <CardTitle>Verified Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  All blood banks and hospitals on our platform are verified and
                  follow strict safety protocols.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit mb-4">
                  <Map className="h-6 w-6 text-blue-700" />
                </div>
                <CardTitle>Transparent Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Clear pricing information with no hidden fees or unexpected
                  charges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 bg-red-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-8 border-l-4 border-red-600 shadow-sm">
              <div className="flex items-start">
                <AlertCircle className="h-6 w-6 text-red-600 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-red-800 mb-2">
                    Emergency Blood Request
                  </h3>
                  <p className="text-gray-700 mb-4">
                    For urgent medical situations requiring immediate blood
                    supply, use our emergency request system. Our platform
                    prioritizes emergency requests and connects you with the
                    nearest available supply.
                  </p>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Submit Emergency Request
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            How It Works
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>

              {/* Steps */}
              <div className="relative z-10">
                {/* Step 1 */}
                <div className="flex flex-col md:flex-row items-center mb-12">
                  <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 text-right">
                    <h3 className="text-xl font-bold text-blue-800 mb-2">
                      Register as a Recipient
                    </h3>
                    <p className="text-gray-700">
                      Create an account with your basic information and medical
                      details.
                    </p>
                  </div>
                  <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0"></div>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col md:flex-row items-center mb-12">
                  <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 text-right"></div>
                  <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0">
                    <h3 className="text-xl font-bold text-blue-800 mb-2">
                      Search for Blood
                    </h3>
                    <p className="text-gray-700">
                      Use our search tool to find available blood supplies near
                      you.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col md:flex-row items-center mb-12">
                  <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 text-right">
                    <h3 className="text-xl font-bold text-blue-800 mb-2">
                      Request and Confirm
                    </h3>
                    <p className="text-gray-700">
                      Submit your request and receive confirmation from the
                      blood bank or hospital.
                    </p>
                  </div>
                  <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0"></div>
                </div>

                {/* Step 4 */}
                <div className="flex flex-col md:flex-row items-center">
                  <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 text-right"></div>
                  <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center text-white font-bold">
                    4
                  </div>
                  <div className="md:w-1/2 md:pl-12 mt-6 md:mt-0">
                    <h3 className="text-xl font-bold text-blue-800 mb-2">
                      Secure Transaction
                    </h3>
                    <p className="text-gray-700">
                      Complete the transaction securely through our platform
                      with transparent pricing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-blue-50">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            Success Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-700 mb-4 italic">
                "When my father needed emergency surgery, finding the right
                blood type quickly was crucial. Vital Drops connected us with a
                nearby hospital that had his rare blood type available. The
                transparent process gave us peace of mind during a stressful
                time."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-200 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Los Angeles, CA</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-700 mb-4 italic">
                "As a hospital administrator, Vital Drops has revolutionized how
                we manage blood requests. The platform's real-time inventory and
                blockchain verification ensure we always have accurate
                information about available supplies."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-200 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Dr. Michael Chen</p>
                  <p className="text-sm text-gray-500">Memorial Hospital</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Blood? Register Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our platform to access verified blood supplies with transparent
            pricing and real-time availability.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
            Register as Recipient
          </Button>
        </div>
      </section>
    </div>
  );
}
