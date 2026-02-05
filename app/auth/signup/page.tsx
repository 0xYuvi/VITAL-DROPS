"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Droplet, Search, Hospital } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create Your Account
          </h1>
          <p className="text-gray-600">Choose your role to get started</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/auth/signup/donor" className="block">
            <Button
              variant="outline"
              className="w-full h-32 flex flex-col items-center justify-center gap-2 hover:bg-red-50 hover:border-red-200"
            >
              <Droplet className="h-8 w-8 text-red-700" />
              <span className="font-medium">Donor</span>
              <span className="text-sm text-gray-500">Give Blood</span>
            </Button>
          </Link>

          <Link href="/auth/signup/recipient" className="block">
            <Button
              variant="outline"
              className="w-full h-32 flex flex-col items-center justify-center gap-2 hover:bg-blue-50 hover:border-blue-200"
            >
              <Search className="h-8 w-8 text-blue-700" />
              <span className="font-medium">Recipient</span>
              <span className="text-sm text-gray-500">Find Blood</span>
            </Button>
          </Link>

          <Link href="/auth/signup/hospital" className="block">
            <Button
              variant="outline"
              className="w-full h-32 flex flex-col items-center justify-center gap-2 hover:bg-indigo-50 hover:border-indigo-200"
            >
              <Hospital className="h-8 w-8 text-indigo-700" />
              <span className="font-medium">Hospital</span>
              <span className="text-sm text-gray-500">Manage Blood Bank</span>
            </Button>
          </Link>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Already have an account?{" "}
            <Link href="/auth/login" className="text-blue-600 hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
