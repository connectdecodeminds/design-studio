import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export function BookingSection() {
  const [userType, setUserType] = useState("");

  return (
    <section id="booking" className="py-8 sm:py-12 md:py-16 bg-background min-h-[80vh] flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Booking Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-elevated border border-border">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-6 sm:mb-8">
              Book Your <span className="text-primary">Session</span>
            </h2>

            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium mb-2 block text-foreground">I am a...</label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger className="rounded-xl h-12 border-border">
                    <SelectValue placeholder="Select your profile" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student (Class 8-12)</SelectItem>
                    <SelectItem value="college">College Student</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="professional">Working Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-muted/30 rounded-xl p-4 sm:p-5">
                <p className="text-sm font-medium mb-3 text-foreground">Includes: 2 Orsts</p>
                <p className="text-sm text-muted-foreground mb-4">+ 90 Min Session with Atul</p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox id="career" defaultChecked className="border-primary data-[state=checked]:bg-primary" />
                    <label htmlFor="career" className="text-sm text-foreground cursor-pointer">
                      Carver
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Checkbox id="pdf" className="border-border" />
                    <label htmlFor="pdf" className="text-sm text-foreground cursor-pointer">
                      PDF Report
                    </label>
                  </div>
                </div>
              </div>

              <Button className="btn-primary rounded-full w-full py-6 text-base sm:text-lg font-semibold shadow-button hover:shadow-elevated transition-all">
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
