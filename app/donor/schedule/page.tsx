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
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { redirect } from 'next/navigation';

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

const donationCenters = [
  {
    id: 1,
    name: "City Blood Bank",
    address: "123 Main St, City Center",
    distance: "2.5 km",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Community Hospital",
    address: "456 Health Ave, Downtown",
    distance: "3.1 km",
    rating: 4.6,
  },
  {
    id: 3,
    name: "Medical Center",
    address: "789 Care Blvd, Westside",
    distance: "4.2 km",
    rating: 4.7,
  },
];

export default function SchedulePage() {
  // Redirect to the new dashboard structure
  redirect('/dashboard/donor/appointments');
}
