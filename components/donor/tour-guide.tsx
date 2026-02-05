"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronRight, ChevronLeft, X } from "lucide-react";

const tourSteps = [
  {
    target: "dashboard-overview",
    title: "Welcome to Vital Drops!",
    description: "Let's take a quick tour of your donor dashboard.",
    position: "bottom",
  },
  {
    target: "schedule-appointment",
    title: "Schedule Donations",
    description:
      "Book your next blood donation appointment here. You can choose your preferred date and time.",
    position: "right",
  },
  {
    target: "community-forum",
    title: "Community Forum",
    description:
      "Connect with other donors, share experiences, and get support from the community.",
    position: "left",
  },
  {
    target: "health-tips",
    title: "Health Tips",
    description:
      "Access important health guidelines and tips for blood donation.",
    position: "top",
  },
  {
    target: "support-center",
    title: "Support Center",
    description:
      "Get help anytime through our 24/7 helpline, email support, or visit our support centers.",
    position: "left",
  },
];

export function TourGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(false);

  useEffect(() => {
    const tourSeen = localStorage.getItem("tourSeen");
    if (!tourSeen) {
      setIsOpen(true);
      localStorage.setItem("tourSeen", "true");
      setHasSeenTour(true);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsOpen(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {tourSteps[currentStep].title}
            <Button variant="ghost" size="icon" onClick={handleSkip}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
          <DialogDescription>
            {tourSteps[currentStep].description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            {tourSteps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full ${
                  index === currentStep ? "bg-red-700" : "bg-gray-200"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button onClick={handleNext}>
              {currentStep === tourSteps.length - 1 ? "Finish" : "Next"}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
