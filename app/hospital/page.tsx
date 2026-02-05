import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Database, Lock, TrendingUp, Zap } from "lucide-react";

export default function HospitalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-indigo-800 mb-6">
              Blood Management for Healthcare Providers
            </h1>
            <p className="text-xl text-gray-700">
              Streamline your blood inventory management with advanced tools,
              AI-powered forecasting, and secure blockchain records.
            </p>
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              className="bg-indigo-700 hover:bg-indigo-800 text-white"
            >
              Register Your Hospital
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12">
            Powerful Tools for Healthcare Providers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-indigo-100 p-3 rounded-full w-fit mb-4">
                  <Database className="h-6 w-6 text-indigo-700" />
                </div>
                <CardTitle>Inventory Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Track blood inventory in real-time with automated alerts for
                  low stock and expiration dates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-indigo-100 p-3 rounded-full w-fit mb-4">
                  <TrendingUp className="h-6 w-6 text-indigo-700" />
                </div>
                <CardTitle>AI-Powered Forecasting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Predict demand patterns and optimize inventory levels with
                  machine learning algorithms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto bg-indigo-100 p-3 rounded-full w-fit mb-4">
                  <Lock className="h-6 w-6 text-indigo-700" />
                </div>
                <CardTitle>Blockchain Records</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Ensure transparency and security with immutable blockchain
                  records for all transactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12">
              Powerful Dashboard for Blood Management
            </h2>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              <div className="bg-indigo-700 text-white p-4">
                <h3 className="text-xl font-semibold">Hospital Dashboard</h3>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-500">
                        A+ Units
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-indigo-700">42</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-500">
                        O- Units
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-red-600">8</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-500">
                        Expiring Soon
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-amber-500">12</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-500">
                        Requests Today
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-green-600">7</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold">Inventory Overview</h4>
                    <select className="text-sm border rounded p-1">
                      <option>Last 7 days</option>
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>

                  <div className="h-64 bg-white rounded border border-gray-200 p-4">
                    <div className="flex h-full items-end space-x-2">
                      <div className="w-1/8 h-[30%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[60%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[45%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[80%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[65%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[40%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[55%] bg-indigo-700 rounded-t"></div>
                      <div className="w-1/8 h-[70%] bg-indigo-700 rounded-t"></div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-4">Recent Transactions</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                      <div>
                        <p className="font-medium">Incoming Donation</p>
                        <p className="text-sm text-gray-500">
                          April 1, 2025 - 10:30 AM
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-600">+5 units</p>
                        <p className="text-sm text-gray-500">A+ Blood</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white rounded border border-gray-100">
                      <div>
                        <p className="font-medium">Emergency Request</p>
                        <p className="text-sm text-gray-500">
                          March 31, 2025 - 3:45 PM
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-red-600">-2 units</p>
                        <p className="text-sm text-gray-500">O- Blood</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button
                size="lg"
                className="bg-indigo-700 hover:bg-indigo-800 text-white"
              >
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI & Blockchain Section */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="bg-indigo-100 p-3 rounded-full w-fit mb-4">
                  <Zap className="h-6 w-6 text-indigo-700" />
                </div>
                <h3 className="text-2xl font-bold text-indigo-800 mb-4">
                  AI-Powered Demand Forecasting
                </h3>
                <p className="text-gray-700 mb-6">
                  Our advanced machine learning algorithms analyze historical
                  data, seasonal patterns, and local events to predict blood
                  demand with high accuracy.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Reduce wastage by optimizing inventory levels
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Prepare for seasonal fluctuations in demand
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Receive proactive alerts for potential shortages
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <div className="bg-indigo-100 p-3 rounded-full w-fit mb-4">
                  <Lock className="h-6 w-6 text-indigo-700" />
                </div>
                <h3 className="text-2xl font-bold text-indigo-800 mb-4">
                  Secure Blockchain Records
                </h3>
                <p className="text-gray-700 mb-6">
                  Every transaction on our platform is recorded on a secure,
                  immutable blockchain ledger, ensuring transparency,
                  traceability, and trust throughout the blood supply chain.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Tamper-proof records of all blood donations and
                      transfusions
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Complete chain-of-custody tracking from donor to recipient
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-3 mt-1">
                      <svg
                        className="h-3 w-3 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700">
                      Regulatory compliance with automated audit trails
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="py-16 bg-indigo-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-800 mb-6">
              Advanced Analytics for Better Decisions
            </h2>
            <p className="text-xl text-gray-700">
              Gain valuable insights into your blood inventory and usage
              patterns with our comprehensive analytics tools.
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-indigo-800 mb-4 flex items-center">
                  <BarChart className="h-5 w-5 mr-2" /> Usage Analytics
                </h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">A+ Blood</span>
                      <span className="text-indigo-700">42%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-indigo-600 h-2.5 rounded-full"
                        style={{ width: "42%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">O- Blood</span>
                      <span className="text-indigo-700">18%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-indigo-600 h-2.5 rounded-full"
                        style={{ width: "18%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">B+ Blood</span>
                      <span className="text-indigo-700">25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-indigo-600 h-2.5 rounded-full"
                        style={{ width: "25%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-indigo-800 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" /> Demand Forecast
                </h3>
                <div className="bg-gray-50 p-4 rounded-lg h-[calc(100%-32px)]">
                  <div className="flex justify-between mb-4">
                    <span className="font-medium">Next 30 Days</span>
                    <select className="text-sm border rounded p-1">
                      <option>All Blood Types</option>
                      <option>A+</option>
                      <option>O-</option>
                    </select>
                  </div>
                  <div className="h-40 bg-white rounded border border-gray-200 p-4">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12">
            What Healthcare Providers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <p className="text-gray-700 mb-4 italic">
                "Vital Drops has transformed how we manage our blood inventory.
                The AI forecasting has reduced our wastage by 35% while ensuring
                we always have critical supplies on hand."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Dr. Emily Rodriguez</p>
                  <p className="text-sm text-gray-500">City General Hospital</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <p className="text-gray-700 mb-4 italic">
                "The blockchain verification system has eliminated paperwork and
                improved our regulatory compliance. We can now trace every unit
                from donation to transfusion with complete confidence."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">James Wilson</p>
                  <p className="text-sm text-gray-500">Regional Blood Bank</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <p className="text-gray-700 mb-4 italic">
                "The analytics dashboard gives us insights we never had before.
                We can now make data-driven decisions about collection drives
                and inventory management."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-200 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Dr. Sarah Kim</p>
                  <p className="text-sm text-gray-500">
                    University Medical Center
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-700 text-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Blood Management?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of healthcare providers who are using Vital Drops to
            streamline their blood inventory management and improve patient
            outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-indigo-700 hover:bg-indigo-50"
            >
              Register Your Hospital
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-indigo-600"
            >
              Request a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
