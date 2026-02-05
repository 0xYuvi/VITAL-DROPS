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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  Droplet,
  Hospital,
  Filter,
  Heart,
  Users,
  Award
} from "lucide-react";

interface Hospital {
  id: number;
  name: string;
  location: string;
  bloodTypes: string[];
  availability: {
    [key: string]: number;
  };
  contact: string;
  distance: string;
  rating: number;
}

export default function BloodSearchPage() {
  const [searchResults, setSearchResults] = useState<Hospital[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const hospitals: Hospital[] = [
    {
      id: 1,
      name: "Apollo Hospital",
      location: "Pune, Maharashtra",
      bloodTypes: ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"],
      availability: {
        "A+": 45,
        "B+": 32,
        "O+": 67,
        "AB+": 12,
        "A-": 18,
        "B-": 9,
        "O-": 24,
        "AB-": 5
      },
      contact: "+91 98765 43210",
      distance: "2.5 km",
      rating: 4.8
    },
    {
      id: 2,
      name: "Ruby Hall Clinic",
      location: "Pune, Maharashtra",
      bloodTypes: ["A+", "B+", "O+", "AB+", "A-", "B-", "O-"],
      availability: {
        "A+": 28,
        "B+": 19,
        "O+": 42,
        "AB+": 8,
        "A-": 12,
        "B-": 6,
        "O-": 15
      },
      contact: "+91 98765 43211",
      distance: "3.2 km",
      rating: 4.6
    },
    {
      id: 3,
      name: "Jehangir Hospital",
      location: "Pune, Maharashtra",
      bloodTypes: ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"],
      availability: {
        "A+": 35,
        "B+": 27,
        "O+": 51,
        "AB+": 15,
        "A-": 14,
        "B-": 8,
        "O-": 21,
        "AB-": 7
      },
      contact: "+91 98765 43212",
      distance: "4.1 km",
      rating: 4.7
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      setSearchResults(hospitals);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Search className="h-8 w-8 text-red-600" />
          Find Blood
        </h1>
        <p className="text-gray-600">Search for blood availability at hospitals near you</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Search Criteria</CardTitle>
          <CardDescription>Specify your blood requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bloodType">Blood Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="units">Units Required</Label>
              <Input id="units" type="number" min="1" defaultValue="1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <Input id="location" placeholder="Pune, Maharashtra" className="pl-10" />
              </div>
            </div>
            <div className="flex items-end">
              <Button onClick={handleSearch} className="w-full bg-red-700 hover:bg-red-800">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {isSearching && (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
        </div>
      )}

      {!isSearching && searchResults.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Available Hospitals</h2>
            <p className="text-gray-500">{searchResults.length} hospitals found</p>
          </div>

          {searchResults.map((hospital) => (
            <Card key={hospital.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <Hospital className="h-6 w-6 text-red-700" />
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {hospital.name}
                        <Badge variant="secondary">{hospital.rating} ★</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {hospital.location} • {hospital.distance}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Contact</p>
                    <p className="font-medium">{hospital.contact}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h3 className="font-medium mb-2">Available Blood Types</h3>
                  <div className="flex flex-wrap gap-2">
                    {hospital.bloodTypes.map((type: string) => (
                      <Badge 
                        key={type} 
                        variant={hospital.availability[type] > 10 ? "default" : "destructive"}
                        className="flex items-center gap-1"
                      >
                        <Droplet className="h-3 w-3" />
                        {type} ({hospital.availability[type]} units)
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button className="bg-red-700 hover:bg-red-800">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Hospital
                  </Button>
                  <Button variant="outline">
                    <Heart className="h-4 w-4 mr-2" />
                    Save for Later
                  </Button>
                  <Button variant="outline">
                    <Award className="h-4 w-4 mr-2" />
                    View Reviews
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isSearching && searchResults.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">Search for Blood Availability</h3>
            <p className="text-gray-500 mb-4">Enter your blood type and location to find available units</p>
            <Button onClick={handleSearch} className="bg-red-700 hover:bg-red-800">
              <Search className="h-4 w-4 mr-2" />
              Search Now
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}