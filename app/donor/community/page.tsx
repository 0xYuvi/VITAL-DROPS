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
  MessageSquare,
  ThumbsUp,
  MessageCircle,
  Share2,
  Filter,
  Search,
} from "lucide-react";
import { DonorSidebar } from "@/components/donor/sidebar";

const forumTopics = [
  {
    id: 1,
    title: "First-time donor experience",
    author: "Sarah Johnson",
    replies: 12,
    likes: 45,
    views: 234,
    lastActive: "2 hours ago",
  },
  {
    id: 2,
    title: "Tips for maintaining healthy iron levels",
    author: "Mike Chen",
    replies: 8,
    likes: 32,
    views: 156,
    lastActive: "5 hours ago",
  },
  {
    id: 3,
    title: "Blood donation during COVID-19",
    author: "Dr. Emily Brown",
    replies: 15,
    likes: 67,
    views: 345,
    lastActive: "1 day ago",
  },
  {
    id: 4,
    title: "Share your donation story",
    author: "Community Admin",
    replies: 25,
    likes: 89,
    views: 456,
    lastActive: "2 days ago",
  },
];

const categories = [
  "All Topics",
  "Donation Stories",
  "Health Tips",
  "Questions",
  "Announcements",
];

export default function CommunityPage() {
  // Redirect to the new dashboard structure
  // For now, redirecting to the main donor dashboard
  // In a real implementation, this would redirect to the appropriate community page
  redirect('/dashboard/donor');
}
