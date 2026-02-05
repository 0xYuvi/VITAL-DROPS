"use client";

import { redirect } from 'next/navigation';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Heart,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Clock,
  Utensils,
  Activity,
  Droplet,
} from "lucide-react";
import { DonorSidebar } from "@/components/donor/sidebar";

const healthTips = [
  {
    id: 1,
    title: "Pre-donation Checklist",
    icon: CheckCircle,
    tips: [
      "Get a good night's sleep (7-8 hours)",
      "Eat a healthy meal before donating",
      "Stay hydrated (drink plenty of water)",
      "Avoid fatty foods",
      "Bring a valid ID",
    ],
  },
  {
    id: 2,
    title: "Post-donation Care",
    icon: Heart,
    tips: [
      "Rest for 10-15 minutes after donation",
      "Drink extra fluids for 48 hours",
      "Avoid heavy lifting for 24 hours",
      "Keep the bandage on for several hours",
      "Eat iron-rich foods",
    ],
  },
  {
    id: 3,
    title: "Iron-Rich Foods",
    icon: Utensils,
    tips: [
      "Red meat",
      "Leafy green vegetables",
      "Beans and lentils",
      "Fortified cereals",
      "Dried fruits",
    ],
  },
  {
    id: 4,
    title: "Exercise Guidelines",
    icon: Activity,
    tips: [
      "Avoid strenuous exercise for 24 hours",
      "Light walking is encouraged",
      "Wait 5 hours before swimming",
      "Avoid contact sports for 24 hours",
      "Listen to your body",
    ],
  },
];

const eligibilityCriteria = [
  {
    title: "Age",
    description: "Must be between 18-65 years old",
    icon: Clock,
  },
  {
    title: "Weight",
    description: "Minimum 50kg (110 lbs)",
    icon: Activity,
  },
  {
    title: "Health",
    description: "Must be in good health",
    icon: Heart,
  },
  {
    title: "Blood Pressure",
    description: "Between 90/60 and 160/100",
    icon: Droplet,
  },
];

export default function HealthPage() {
  // Redirect to the new dashboard structure
  // For now, redirecting to the main donor dashboard
  // In a real implementation, this would redirect to the appropriate health page
  redirect('/dashboard/donor');

  const [selectedTip, setSelectedTip] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <DonorSidebar />

      {/* Main Content */}
      <div className="pl-16">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-8 w-8 text-red-700" />
                <h1 className="text-2xl font-bold text-gray-900">
                  Health Tips
                </h1>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Eligibility Criteria */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {eligibilityCriteria.map((criteria) => (
              <Card key={criteria.title}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <criteria.icon className="h-8 w-8 text-red-700" />
                    <div>
                      <h3 className="font-medium">{criteria.title}</h3>
                      <p className="text-sm text-gray-500">
                        {criteria.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Health Tips */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Tips Navigation */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Health Guides</CardTitle>
                <CardDescription>Select a topic to learn more</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {healthTips.map((tip) => (
                    <button
                      key={tip.id}
                      onClick={() => setSelectedTip(tip.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-3 ${
                        selectedTip === tip.id
                          ? "bg-red-50 text-red-700"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <tip.icon className="h-5 w-5" />
                      <span>{tip.title}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Tip Content */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>
                  {healthTips.find((tip) => tip.id === selectedTip)?.title}
                </CardTitle>
                <CardDescription>
                  Follow these guidelines for a safe donation experience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {healthTips
                    .find((tip) => tip.id === selectedTip)
                    ?.tips.map((tip, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <CheckCircle className="h-5 w-5 text-red-700 mt-0.5" />
                        <span>{tip}</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Resources */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Additional Resources</CardTitle>
              <CardDescription>
                Learn more about blood donation and health
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="justify-start gap-2">
                  <BookOpen className="h-4 w-4" />
                  Download Health Guide PDF
                </Button>
                <Button variant="outline" className="justify-start gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Common Questions
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
