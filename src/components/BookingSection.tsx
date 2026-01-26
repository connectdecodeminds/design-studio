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
    <section id="booking" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left - Info */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold">
                Book Your <span className="text-gradient">Session</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Take the first step towards clarity. Schedule a one-on-one 
                session with Atul and get personalized guidance.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-soft-teal flex items-center justify-center">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <span className="text-foreground">2 Tests Included</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-soft-teal flex items-center justify-center">
                    <span className="text-primary font-bold">90</span>
                  </div>
                  <span className="text-foreground">90 Min Session with Atul</span>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="card-elevated p-6 md:p-8">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">I am a...</label>
                  <Select value={userType} onValueChange={setUserType}>
                    <SelectTrigger className="rounded-xl">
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

                <div className="space-y-3">
                  <p className="text-sm font-medium">Includes:</p>
                  <div className="flex items-center gap-2">
                    <Checkbox id="career" defaultChecked />
                    <label htmlFor="career" className="text-sm">Career Guidance</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="pdf" />
                    <label htmlFor="pdf" className="text-sm">PDF Report</label>
                  </div>
                </div>

                <Button className="btn-gradient rounded-full w-full py-6 text-lg mt-4">
                  Confirm Booking
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
