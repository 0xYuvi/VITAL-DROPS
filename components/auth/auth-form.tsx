"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useToast } from "@/contexts/toast-context";

interface AuthFormProps {
  type: "login" | "signup";
  stakeholder: "donor" | "recipient" | "hospital";
}

export function AuthForm({ type, stakeholder }: AuthFormProps) {
  const router = useRouter();
  const { success, error } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bloodType: "",
    hospitalName: "",
    licenseNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (type === "login") {
        // Store user info in localStorage - set both keys for compatibility
        localStorage.setItem("authToken", "dummy-token");
        localStorage.setItem("userType", stakeholder);
        localStorage.setItem("userRole", stakeholder);  // Also set userRole for dashboard compatibility
        localStorage.setItem("userName", formData.name || "User");

        success("Login successful!");
        router.push(`/dashboard/${stakeholder}`);
      } else {
        // Store user info in localStorage - set both keys for compatibility
        localStorage.setItem("authToken", "dummy-token");
        localStorage.setItem("userType", stakeholder);
        localStorage.setItem("userRole", stakeholder);  // Also set userRole for dashboard compatibility
        localStorage.setItem("userName", formData.name);

        success("Account created successfully!");
        router.push(`/dashboard/${stakeholder}`);
      }
    } catch (err) {
      error(type === "login" ? "Login failed" : "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {type === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-gray-600">
          {type === "login"
            ? "Sign in to your account"
            : "Join our blood donation ecosystem"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {type === "signup" && (
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>

        {type === "signup" && stakeholder === "donor" && (
          <div className="space-y-2">
            <Label htmlFor="bloodType">Blood Type</Label>
            <Input
              id="bloodType"
              name="bloodType"
              type="text"
              required
              value={formData.bloodType}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>
        )}

        {type === "signup" && stakeholder === "hospital" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="hospitalName">Hospital Name</Label>
              <Input
                id="hospitalName"
                name="hospitalName"
                type="text"
                required
                value={formData.hospitalName}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">License Number</Label>
              <Input
                id="licenseNumber"
                name="licenseNumber"
                type="text"
                required
                value={formData.licenseNumber}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>
          </>
        )}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
              {type === "login" ? "Signing in..." : "Creating account..."}
            </div>
          ) : type === "login" ? (
            "Sign In"
          ) : (
            "Create Account"
          )}
        </Button>

        <div className="text-center text-sm text-gray-600">
          {type === "login" ? (
            <p>
              Don't have an account?{" "}
              <Link
                href={`/auth/signup/${stakeholder}`}
                className="text-blue-600 hover:underline"
              >
                Sign up
              </Link>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <Link
                href={`/auth/login/${stakeholder}`}
                className="text-blue-600 hover:underline"
              >
                Sign in
              </Link>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}