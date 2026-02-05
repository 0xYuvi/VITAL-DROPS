"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Calendar as CalendarIcon } from "lucide-react";
import { useState } from "react";

const puneHospitals = [
  {
    id: 1,
    name: "Ruby Hall Clinic",
    address: "40, Sassoon Road, Pune - 411001",
    availableSlots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
  },
  {
    id: 2,
    name: "Sahyadri Hospital",
    address: "Plot No. 30-C, Erandwane, Pune - 411004",
    availableSlots: ["10:00 AM", "12:00 PM", "03:00 PM", "05:00 PM"],
  },
  {
    id: 3,
    name: "Jehangir Hospital",
    address: "32, Sassoon Road, Pune - 411001",
    availableSlots: ["09:30 AM", "11:30 AM", "02:30 PM", "04:30 PM"],
  },
  {
    id: 4,
    name: "Deenanath Mangeshkar Hospital",
    address: "Erandwane, Pune - 411004",
    availableSlots: ["10:30 AM", "01:00 PM", "03:30 PM", "05:30 PM"],
  },
  {
    id: 5,
    name: "Aditya Birla Memorial Hospital",
    address: "Thergaon, Chinchwad, Pune - 411033",
    availableSlots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
  },
];

export default function DonorAppointments() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [selectedHospital, setSelectedHospital] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedHospital || !selectedSlot) {
      alert("Please select all required fields");
      return;
    }

    // Here you would typically make an API call to book the appointment
    alert("Appointment booked successfully!");
  };

  const getAvailableSlots = () => {
    const hospital = puneHospitals.find((h) => h.name === selectedHospital);
    return hospital?.availableSlots || [];
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">
        Book a Blood Donation Appointment
      </h1>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Select Hospital</CardTitle>
            <CardDescription>
              Choose a hospital in Pune for your blood donation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              onValueChange={setSelectedHospital}
              value={selectedHospital}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a hospital" />
              </SelectTrigger>
              <SelectContent>
                {puneHospitals.map((hospital) => (
                  <SelectItem key={hospital.id} value={hospital.name}>
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 mr-2 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium">{hospital.name}</div>
                        <div className="text-sm text-gray-500">
                          {hospital.address}
                        </div>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Select Date</CardTitle>
            <CardDescription>
              Choose your preferred donation date
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today;
              }}
            />
          </CardContent>
        </Card>

        {selectedHospital && selectedDate && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Select Time Slot</CardTitle>
              <CardDescription>
                Available time slots for {selectedDate.toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {getAvailableSlots().map((slot) => (
                  <Button
                    key={slot}
                    variant={selectedSlot === slot ? "default" : "outline"}
                    onClick={() => setSelectedSlot(slot)}
                    className="w-full"
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {slot}
                  </Button>
                ))}
              </div>

              <Button
                className="w-full mt-6 bg-red-700 hover:bg-red-800"
                onClick={handleBookAppointment}
                disabled={!selectedSlot}
              >
                Book Appointment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
