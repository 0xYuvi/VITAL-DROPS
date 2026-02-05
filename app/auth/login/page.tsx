"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Droplet, Hospital, Users } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [userType, setUserType] = useState("donor")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would authenticate the user
    // Store the user role in localStorage for the dashboard to use
    localStorage.setItem("userRole", userType)
    // Redirect to the correct dashboard path
    router.push(`/dashboard/${userType}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Sign in to Vital Drops</CardTitle>
          <CardDescription className="text-center">Choose your account type to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="donor" className="w-full" onValueChange={setUserType}>
            <TabsList className="grid grid-cols-3 mb-6">
              <TabsTrigger value="donor" className="flex items-center gap-2">
                <Droplet className="h-4 w-4" /> Donor
              </TabsTrigger>
              <TabsTrigger value="recipient" className="flex items-center gap-2">
                <Users className="h-4 w-4" /> Recipient
              </TabsTrigger>
              <TabsTrigger value="hospital" className="flex items-center gap-2">
                <Hospital className="h-4 w-4" /> Hospital
              </TabsTrigger>
            </TabsList>

            <TabsContent value="donor">
              <form onSubmit={handleLogin}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="donor-email">Email</Label>
                    <Input id="donor-email" type="email" placeholder="donor@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="donor-password">Password</Label>
                      <Link href="/auth/reset-password" className="text-xs text-red-700 hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input id="donor-password" type="password" required />
                  </div>
                  <Button type="submit" className="w-full bg-red-700 hover:bg-red-800">
                    Sign in as Donor
                  </Button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="recipient">
              <form onSubmit={handleLogin}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="recipient-email">Email</Label>
                    <Input id="recipient-email" type="email" placeholder="recipient@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="recipient-password">Password</Label>
                      <Link href="/auth/reset-password" className="text-xs text-blue-700 hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input id="recipient-password" type="password" required />
                  </div>
                  <Button type="submit" className="w-full bg-blue-700 hover:bg-blue-800">
                    Sign in as Recipient
                  </Button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="hospital">
              <form onSubmit={handleLogin}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="hospital-email">Email</Label>
                    <Input id="hospital-email" type="email" placeholder="hospital@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="hospital-password">Password</Label>
                      <Link href="/auth/reset-password" className="text-xs text-indigo-700 hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input id="hospital-password" type="password" required />
                  </div>
                  <Button type="submit" className="w-full bg-indigo-700 hover:bg-indigo-800">
                    Sign in as Hospital
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-center text-gray-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/signup"
              className={
                userType === "donor"
                  ? "text-red-700 hover:underline"
                  : userType === "recipient"
                    ? "text-blue-700 hover:underline"
                    : "text-indigo-700 hover:underline"
              }
            >
              Sign up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}