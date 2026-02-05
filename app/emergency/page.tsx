import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Droplet } from "lucide-react";

const emergencyCases = [
  {
    id: 1,
    hospital: "Ruby Hall Clinic",
    address: "40, Sassoon Road, Pune - 411001",
    bloodType: "O+",
    unitsNeeded: 3,
    urgency: "Critical",
    postedAt: "10 minutes ago",
    contact: "+91 20 6645 5555",
    reason: "Accident victim requiring immediate transfusion",
  },
  {
    id: 2,
    hospital: "Sahyadri Hospital",
    address: "Plot No. 30-C, Erandwane, Pune - 411004",
    bloodType: "AB-",
    unitsNeeded: 2,
    urgency: "High",
    postedAt: "30 minutes ago",
    contact: "+91 20 6721 5000",
    reason: "Emergency surgery scheduled",
  },
  {
    id: 3,
    hospital: "Jehangir Hospital",
    address: "32, Sassoon Road, Pune - 411001",
    bloodType: "B+",
    unitsNeeded: 4,
    urgency: "Critical",
    postedAt: "45 minutes ago",
    contact: "+91 20 6681 7000",
    reason: "Multiple trauma patients from road accident",
  },
  {
    id: 4,
    hospital: "Deenanath Mangeshkar Hospital",
    address: "Erandwane, Pune - 411004",
    bloodType: "A+",
    unitsNeeded: 2,
    urgency: "Medium",
    postedAt: "1 hour ago",
    contact: "+91 20 4015 1000",
    reason: "Scheduled major surgery",
  },
];

const getUrgencyColor = (urgency: string) => {
  switch (urgency.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800";
    case "high":
      return "bg-orange-100 text-orange-800";
    case "medium":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-blue-100 text-blue-800";
  }
};

export default function EmergencyPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-2">Emergency Blood Requests</h1>
          <p className="text-gray-600">
            Current emergency blood requests from hospitals in Pune
          </p>
        </div>
        <Button className="mt-4 md:mt-0 bg-red-700 hover:bg-red-800">
          Post Emergency Request
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {emergencyCases.map((emergency) => (
          <Card key={emergency.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="mb-2">{emergency.hospital}</CardTitle>
                  <CardDescription className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {emergency.address}
                  </CardDescription>
                </div>
                <Badge className={getUrgencyColor(emergency.urgency)}>
                  {emergency.urgency}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Droplet className="h-5 w-5 mr-2 text-red-600" />
                    <div>
                      <div className="font-medium">{emergency.bloodType}</div>
                      <div className="text-sm text-gray-500">
                        {emergency.unitsNeeded} units needed
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="text-sm">{emergency.postedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-600">{emergency.reason}</div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    {emergency.contact}
                  </div>
                  <Button
                    variant="outline"
                    className="hover:bg-red-50 hover:text-red-600"
                  >
                    Respond
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
