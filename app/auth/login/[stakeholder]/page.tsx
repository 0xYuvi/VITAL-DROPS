"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/contexts/toast-context";
import { Droplet } from "lucide-react";
import { use } from "react";

interface LoginPageProps {
  params: Promise<{
    stakeholder: string;
  }>;
}

export default function LoginPage({ params }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { success, error } = useToast();

  const { stakeholder } = use(params);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Add your authentication logic here
      // For now, we'll just simulate a successful login
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store user info in localStorage
      localStorage.setItem("authToken", "dummy-token");
      localStorage.setItem("userType", stakeholder);
      localStorage.setItem("userName", email.split("@")[0]); // Using email username as name for now
      localStorage.setItem("userEmail", email); // Store the full email

      // Redirect based on stakeholder type
      switch (stakeholder) {
        case "donor":
          router.push("/dashboard/donor");
          break;
        case "recipient":
          router.push("/dashboard/recipient");
          break;
        case "hospital":
          router.push("/dashboard/hospital");
          break;
        default:
          error("Invalid stakeholder type");
      }

      success("Login successful!");
    } catch (err) {
      error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getStakeholderTitle = () => {
    switch (stakeholder) {
      case "donor":
        return "Blood Donor";
      case "recipient":
        return "Blood Recipient";
      case "hospital":
        return "Hospital Staff";
      default:
        return "User";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center">
            <Droplet className="h-12 w-12 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">
            {getStakeholderTitle()} Login
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}