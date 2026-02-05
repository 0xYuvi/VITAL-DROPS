import Link from "next/link"
import { Droplet, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Droplet className="h-5 w-5 text-red-500" />
              <span className="font-bold text-lg">Vital Drops</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Connecting donors, recipients, and healthcare providers through transparent blood donation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-gray-300">For Donors</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/donor/register" className="text-gray-400 hover:text-white transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/donor/appointments" className="text-gray-400 hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/donor/eligibility" className="text-gray-400 hover:text-white transition-colors">
                  Eligibility
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-gray-300">For Recipients</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/recipient/search" className="text-gray-400 hover:text-white transition-colors">
                  Search Blood
                </Link>
              </li>
              <li>
                <Link href="/recipient/register" className="text-gray-400 hover:text-white transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/recipient/emergency" className="text-gray-400 hover:text-white transition-colors">
                  Emergency
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-gray-300">For Hospitals</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/hospital/register" className="text-gray-400 hover:text-white transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/hospital/inventory" className="text-gray-400 hover:text-white transition-colors">
                  Inventory
                </Link>
              </li>
              <li>
                <Link href="/hospital/analytics" className="text-gray-400 hover:text-white transition-colors">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Vital Drops. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-3">
            <Link href="/privacy" className="hover:text-white transition-colors text-xs">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors text-xs">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors text-xs">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

