"use client";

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
  User,
  Bell,
  Moon,
  Lock,
  Camera,
  Phone,
  Mail,
  Globe,
} from "lucide-react";
import { DonorSidebar } from "@/components/donor/sidebar";
import { redirect } from 'next/navigation';

const notificationPreferences = [
  {
    id: 1,
    title: "Appointment Reminders",
    description: "Get notified about upcoming donation appointments",
    enabled: true,
  },
  {
    id: 2,
    title: "Health Tips",
    description: "Receive regular health tips and recommendations",
    enabled: true,
  },
  {
    id: 3,
    title: "Community Updates",
    description: "Stay updated with community forum activities",
    enabled: false,
  },
  {
    id: 4,
    title: "Emergency Alerts",
    description: "Get notified about urgent blood requirements",
    enabled: true,
  },
];

export default function SettingsPage() {
  // Redirect to the new dashboard structure
  // For now, redirecting to the main donor dashboard
  // In a real implementation, this would redirect to the appropriate settings page
  redirect('/dashboard/donor');
}
