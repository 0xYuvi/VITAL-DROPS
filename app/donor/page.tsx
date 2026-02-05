import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, MapPin, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function DonorPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-12 md:py-16 border-b border-gray-100">
        <div className="container px-4 mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Become a Blood Donor</h1>
            <p className="text-gray-600">Your donation can save up to three lives. Join our community today.</p>
          </div>

          <div className="flex justify-center">
            <Button className="bg-red-700 hover:bg-red-800 text-white">Schedule a Donation</Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">The Donation Process</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="border-0 shadow-sm">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-red-100 p-2 rounded-full w-fit mb-3">
                  <Calendar className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-base">1. Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm text-center">Book an appointment at your preferred location.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-red-100 p-2 rounded-full w-fit mb-3">
                  <MapPin className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-base">2. Arrive</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm text-center">Check in at the donation center.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-red-100 p-2 rounded-full w-fit mb-3">
                  <Clock className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-base">3. Donate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm text-center">The donation takes about 10-15 minutes.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-red-100 p-2 rounded-full w-fit mb-3">
                  <CheckCircle className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-base">4. Track</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm text-center">Monitor your donation history and impact.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-12 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Eligibility Requirements</h2>

            <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">
                    Be at least 17 years old (16 with parental consent in some states)
                  </p>
                </div>

                <div className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Weigh at least 110 pounds</p>
                </div>

                <div className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Be in good general health and feeling well</p>
                </div>

                <div className="flex items-start">
                  <AlertCircle className="h-4 w-4 text-amber-600 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Must wait at least 56 days between whole blood donations</p>
                </div>
              </div>

              <div className="mt-4 text-center">
                <Link href="/donor/eligibility" className="text-red-700 text-sm font-medium hover:underline">
                  View complete eligibility criteria
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-12 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Track Your Donations</h2>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
              <div className="bg-red-700 text-white p-3">
                <h3 className="text-base font-medium">Donor Dashboard</h3>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-gray-500">Total Donations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-red-700">8</p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-gray-500">Lives Impacted</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-red-700">24</p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-gray-500">Next Eligible Date</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-green-600">May 15, 2025</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-gray-50 rounded p-3">
                  <h4 className="font-medium text-sm mb-3">Recent Donations</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-white rounded border border-gray-100">
                      <div>
                        <p className="font-medium text-sm">Central Blood Bank</p>
                        <p className="text-xs text-gray-500">March 20, 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm text-red-700">Whole Blood</p>
                        <p className="text-xs text-gray-500">1 unit</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-2 bg-white rounded border border-gray-100">
                      <div>
                        <p className="font-medium text-sm">Memorial Hospital</p>
                        <p className="text-xs text-gray-500">January 5, 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm text-red-700">Whole Blood</p>
                        <p className="text-xs text-gray-500">1 unit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button className="bg-red-700 hover:bg-red-800 text-white">Sign Up to Access Your Dashboard</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Save Lives?</h2>
          <p className="text-red-100 mb-6 max-w-md mx-auto text-sm">
            Your donation can make all the difference. Schedule your appointment today.
          </p>
          <Button className="bg-white text-red-700 hover:bg-red-50">Schedule a Donation Now</Button>
        </div>
      </section>
    </div>
  )
}

