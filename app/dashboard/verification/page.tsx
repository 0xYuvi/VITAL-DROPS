"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Shield, 
  CheckCircle, 
  Clock, 
  XCircle,
  Upload,
  Camera,
  FileText,
  Award,
  Heart,
  Droplet
} from "lucide-react";

export default function UnifiedVerificationPage() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState("pending");

  useEffect(() => {
    // Determine user role
    const storedRole = localStorage.getItem("userRole") || "donor";
    setUserRole(storedRole);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  // Verification requirements based on user role
  const verificationRequirements = userRole === "donor" 
    ? [
        { id: 1, title: "Identity Proof", description: "Government-issued ID (Aadhar, Passport, etc.)", status: "completed" },
        { id: 2, title: "Address Proof", description: "Utility bill, bank statement, etc.", status: "completed" },
        { id: 3, title: "Medical Certificate", description: "Health certificate from registered physician", status: "pending" },
        { id: 4, title: "Blood Test Report", description: "Recent blood test results", status: "pending" },
      ]
    : userRole === "hospital"
    ? [
        { id: 1, title: "Hospital Registration", description: "Valid hospital registration certificate", status: "completed" },
        { id: 2, title: "License Verification", description: "Blood bank license and certifications", status: "completed" },
        { id: 3, title: "Staff Credentials", description: "Medical staff certifications", status: "pending" },
        { id: 4, title: "Facility Photos", description: "Photos of blood bank facilities", status: "pending" },
      ]
    : [
        { id: 1, title: "Identity Proof", description: "Government-issued ID (Aadhar, Passport, etc.)", status: "completed" },
        { id: 2, title: "Medical Documents", description: "Prescription and medical history", status: "pending" },
        { id: 3, title: "Hospital Referral", description: "Referral letter from registered hospital", status: "pending" },
      ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Shield className="h-8 w-8 text-red-600" />
          Profile Verification
        </h1>
        <p className="text-gray-600">Complete your verification to unlock all platform features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Verification Status</CardTitle>
            <CardDescription>Track your verification progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 p-3 rounded-full">
                    <Shield className="h-6 w-6 text-red-700" />
                  </div>
                  <div>
                    <h3 className="font-medium">Profile Verification</h3>
                    <p className="text-sm text-gray-500">
                      {verificationStatus === "pending" 
                        ? "Your documents are under review" 
                        : verificationStatus === "approved" 
                        ? "Your profile is fully verified" 
                        : "Additional documents required"}
                    </p>
                  </div>
                </div>
                <Badge className={verificationStatus === "approved" 
                  ? "bg-green-100 text-green-800" 
                  : verificationStatus === "pending" 
                  ? "bg-yellow-100 text-yellow-800" 
                  : "bg-red-100 text-red-800"}>
                  {verificationStatus === "approved" 
                    ? "Verified" 
                    : verificationStatus === "pending" 
                    ? "In Review" 
                    : "Action Required"}
                </Badge>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Required Documents</h3>
                {verificationRequirements.map((requirement) => (
                  <div key={requirement.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(requirement.status)}
                      <div>
                        <h4 className="font-medium">{requirement.title}</h4>
                        <p className="text-sm text-gray-500">{requirement.description}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(requirement.status)}>
                      {requirement.status.charAt(0).toUpperCase() + requirement.status.slice(1)}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Verification Benefits</CardTitle>
            <CardDescription>Why verification matters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Enhanced Trust</h4>
                <p className="text-sm text-gray-500">Build trust with other users on the platform</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Priority Access</h4>
                <p className="text-sm text-gray-500">Get priority for appointments and requests</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Full Platform Access</h4>
                <p className="text-sm text-gray-500">Unlock all features and capabilities</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Secure Transactions</h4>
                <p className="text-sm text-gray-500">Ensure secure and verified transactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Documents</CardTitle>
          <CardDescription>Submit required documents for verification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-medium mb-2">Take a Photo</h3>
              <p className="text-sm text-gray-500 mb-4">Capture document with your camera</p>
              <Button variant="outline">Use Camera</Button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-medium mb-2">Upload File</h3>
              <p className="text-sm text-gray-500 mb-4">Upload document from your device</p>
              <Button variant="outline">Choose File</Button>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button className="bg-red-700 hover:bg-red-800">
              <FileText className="h-4 w-4 mr-2" />
              Submit for Review
            </Button>
          </div>
        </CardContent>
      </Card>

      {verificationStatus === "approved" && (
        <Card className="mt-6 border-green-200 bg-green-50">
          <CardContent className="py-6">
            <div className="text-center">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-green-800 mb-2">Verification Complete!</h3>
              <p className="text-green-700 mb-4">
                Your profile has been successfully verified. You now have access to all platform features.
              </p>
              <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-100">
                View Verified Badge
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}