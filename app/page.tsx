import Link from "next/link";
import {
  ArrowRight,
  Droplet,
  Hospital,
  Users,
  Shield,
  LineChart,
  History,
  Bell,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import BloodDroplet3D from "@/components/blood-droplet-3d";
import BloodPacketTracker from '@/components/BloodPacketTracker';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center space-x-3">
              <Droplet className="h-8 w-8 text-red-700" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">
                Vital Drops
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/auth">
                <Button
                  variant="ghost"
                  className="text-gray-600 hover:text-red-700 font-medium"
                >
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-red-700 hover:bg-red-800 text-white font-medium px-6">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex-1 text-center md:text-left mb-8 md:mb-0 md:pr-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Save Lives with <span className="text-red-600">Every Drop</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                Join our mission to revolutionize blood donation. Your
                contribution today could save someone's life tomorrow. Together,
                we can make a difference.
              </p>
              <Button
                variant="default"
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Learn More
              </Button>
            </div>
            <div className="w-full md:w-1/2 h-[600px] md:h-[700px]">
              <BloodDroplet3D />
            </div>
          </div>
        </div>
      </section>

      {/* Add the blood packet tracker component */}
      <div className="container mx-auto py-8">
        <BloodPacketTracker />
      </div>

      {/* Stakeholders Section */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Features for Every Stakeholder
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive solutions designed to meet the unique needs of each
              participant in our blood donation ecosystem
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Donors */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="bg-red-100 p-4 rounded-xl w-fit mb-6">
                <Droplet className="h-8 w-8 text-red-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                For Donors
              </h3>
              <ul className="space-y-4">
                {[
                  { icon: ArrowRight, text: "Easy Appointment Booking" },
                  { icon: History, text: "Track Donation History" },
                  { icon: Bell, text: "Smart Notifications" },
                  { icon: LineChart, text: "Impact Tracking" },
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <div className="bg-red-50 p-2 rounded-lg">
                      <item.icon className="h-5 w-5 text-red-700" />
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recipients */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="bg-blue-100 p-4 rounded-xl w-fit mb-6">
                <Users className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                For Recipients
              </h3>
              <ul className="space-y-4">
                {[
                  { icon: ArrowRight, text: "Real-time Blood Availability" },
                  { icon: History, text: "Verified Blood Quality" },
                  { icon: Bell, text: "Emergency Alerts" },
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <item.icon className="h-5 w-5 text-blue-700" />
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hospitals */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="bg-indigo-100 p-4 rounded-xl w-fit mb-6">
                <Hospital className="h-8 w-8 text-indigo-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                For Hospitals
              </h3>
              <ul className="space-y-4">
                {[
                  { icon: ArrowRight, text: "Inventory Management" },
                  { icon: History, text: "Demand Forecasting" },
                  { icon: LineChart, text: "Analytics Dashboard" },
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <div className="bg-indigo-50 p-2 rounded-lg">
                      <item.icon className="h-5 w-5 text-indigo-700" />
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Blockchain Section */}
      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Secured by Blockchain Technology
            </h2>
            <p className="text-lg text-gray-600">
              Our platform leverages blockchain for unparalleled security,
              transparency, and trust in blood donation management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Immutable Records",
                description:
                  "All blood donation records are permanently stored on the blockchain",
                icon: Shield,
              },
              {
                title: "End-to-End Traceability",
                description:
                  "Track every blood unit from donation to transfusion",
                icon: History,
              },
              {
                title: "Verified Transactions",
                description:
                  "Smart contracts automatically validate all blood transactions",
                icon: Shield,
              },
              {
                title: "Transparent Analytics",
                description:
                  "Access real-time analytics and insights about blood inventory",
                icon: LineChart,
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="bg-red-100 p-4 rounded-xl w-fit mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-red-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join the Future of Blood Donation
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Be part of a movement that's revolutionizing healthcare through
            transparent, secure blood donation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/auth/signup">
              <Button className="bg-white text-red-700 hover:bg-red-50 px-8 py-6 text-lg font-medium">
                Register as Donor
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/auth/signup/hospital">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium"
              >
                Partner with Us
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
