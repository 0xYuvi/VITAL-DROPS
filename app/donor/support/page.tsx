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
  HelpCircle,
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { DonorSidebar } from "@/components/donor/sidebar";

const supportOptions = [
  {
    title: "24/7 Helpline",
    description: "Call us anytime for immediate assistance",
    icon: Phone,
    action: "Call Now",
    value: "+91 1800 123 4567",
  },
  {
    title: "Email Support",
    description: "Get help via email",
    icon: Mail,
    action: "Send Email",
    value: "support@vitaldrops.com",
  },
  {
    title: "Live Chat",
    description: "Chat with our support team",
    icon: MessageSquare,
    action: "Start Chat",
    value: "Available 9 AM - 6 PM",
  },
];

const faqs = [
  {
    question: "How often can I donate blood?",
    answer:
      "You can donate whole blood every 56 days (8 weeks). For platelets, you can donate every 7 days, up to 24 times per year. For plasma, you can donate every 28 days.",
  },
  {
    question: "What are the eligibility criteria for blood donation?",
    answer:
      "To be eligible to donate blood, you must be at least 18 years old, weigh at least 50 kg, and be in good health. You should not have any blood-borne diseases or recent infections. Women should not be pregnant or breastfeeding.",
  },
  {
    question: "What should I do before donating blood?",
    answer:
      "Before donating blood, you should eat a healthy meal, drink plenty of water, get adequate sleep, and avoid alcohol for at least 24 hours. Bring a valid ID and wear comfortable clothing with sleeves that can be rolled up.",
  },
  {
    question: "What happens after I donate blood?",
    answer:
      "After donating blood, you'll be asked to rest for 10-15 minutes and have some refreshments. You should avoid heavy lifting or strenuous exercise for 24 hours. Drink plenty of fluids and eat iron-rich foods to help your body replenish the blood.",
  },
  {
    question: "How can I track my donation history?",
    answer:
      "You can view your donation history in your dashboard under the 'Donation History' section. This includes dates, types of donations, and locations where you donated.",
  },
];

const supportCenters = [
  {
    name: "Mumbai Support Center",
    address: "123 Health Street, Bandra West, Mumbai - 400050",
    hours: "9:00 AM - 6:00 PM",
    phone: "+91 22 1234 5678",
  },
  {
    name: "Delhi Support Center",
    address: "456 Medical Avenue, Connaught Place, Delhi - 110001",
    hours: "9:00 AM - 6:00 PM",
    phone: "+91 11 2345 6789",
  },
  {
    name: "Bangalore Support Center",
    address: "789 Care Road, MG Road, Bangalore - 560001",
    hours: "9:00 AM - 6:00 PM",
    phone: "+91 80 3456 7890",
  },
];

export default function SupportPage() {
  // Redirect to the new dashboard structure
  // For now, redirecting to the main donor dashboard
  // In a real implementation, this would redirect to the appropriate support page
  redirect('/dashboard/donor');

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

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
                <HelpCircle className="h-8 w-8 text-red-700" />
                <h1 className="text-2xl font-bold text-gray-900">
                  Support & Help Center
                </h1>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Quick Support Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {supportOptions.map((option) => (
              <Card
                key={option.title}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <option.icon className="h-6 w-6 text-red-700" />
                    </div>
                    <div>
                      <h3 className="font-medium">{option.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {option.description}
                      </p>
                      <Button variant="link" className="p-0 h-auto mt-2">
                        {option.action}
                      </Button>
                      <p className="text-sm text-gray-600">{option.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>
                Find answers to common questions about blood donation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border rounded-lg">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-4 py-3 flex items-center justify-between text-left"
                    >
                      <span className="font-medium">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </button>
                    {expandedFaq === index && (
                      <div className="px-4 pb-3">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Support Centers */}
          <Card>
            <CardHeader>
              <CardTitle>Support Centers</CardTitle>
              <CardDescription>
                Visit our support centers for in-person assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {supportCenters.map((center) => (
                  <div key={center.name} className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">{center.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 mt-1" />
                        <p>{center.address}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <p>{center.hours}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <p>{center.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
