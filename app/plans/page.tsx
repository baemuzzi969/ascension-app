"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Check } from "lucide-react"

export default function PlansPage() {
  const [selectedPlan, setSelectedPlan] = useState("free")

  const handleSelectPlan = () => {
    console.log("Selected plan:", selectedPlan)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-rose-300 px-4 py-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-800 rounded-sm"></div>
          <h1 className="text-gray-800 text-lg font-medium">Ascension App</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 py-8">
        <div className="space-y-8">
          {/* Title */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900">Select a plan to begin your journey</h2>
          </div>

          {/* Plan Options */}
          <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="space-y-6">
            {/* Free Plan */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="free" id="free" className="w-5 h-5" />
                  <Label htmlFor="free" className="text-gray-900 font-medium cursor-pointer">
                    Free
                  </Label>
                </div>
                {selectedPlan === "free" && (
                  <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Awesome Membership */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="awesome" id="awesome" className="w-5 h-5" />
                  <div className="cursor-pointer">
                    <Label htmlFor="awesome" className="text-gray-900 font-medium cursor-pointer block">
                      Awesome Membership
                    </Label>
                    <p className="text-sm text-gray-600">$299 per month</p>
                  </div>
                </div>
                {selectedPlan === "awesome" && (
                  <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Committed Plan */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="committed" id="committed" className="w-5 h-5" />
                  <div className="cursor-pointer">
                    <Label htmlFor="committed" className="text-gray-900 font-medium cursor-pointer block">
                      I'm committed to ascending and I want to save
                    </Label>
                    <p className="text-sm text-gray-600">$1295 for 6 months</p>
                  </div>
                </div>
                {selectedPlan === "committed" && (
                  <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </div>
          </RadioGroup>

          {/* Plan Details */}
          <div className="space-y-6 pt-4">
            {/* Free Plan Details */}
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900">Free</h3>
              <p className="text-sm text-gray-600">
                Access to a limited number of teaching units & transmissions to get a feel if this path to consciousness
                is right for you.
              </p>
            </div>

            {/* Awesome Membership Details */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Awesome Membership</h3>
              <p className="text-sm text-gray-600 mb-2">Full access to all features for one month</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>60+ teachings in both video and written format</li>
                <li>40+ video processes, activations & transmissions</li>
                <li>Digital Journal help you dive deeper</li>
                <li>
                  Unlimited AI assisted searches of our 5 books and 500+ channeled videos to answer your questions
                </li>
                <li>Weekly live group conscious manifestation meetups</li>
                <li>Monthly Q&As with live transformational processes</li>
              </ul>
            </div>

            {/* Committed Plan Details */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">I'm committed to ascending and I want to save</h3>
              <p className="text-sm text-gray-600 mb-2">Pay for 5 months, get the 6th month FREE</p>
              <p className="text-sm text-gray-600">
                You'll have full access to all the features of the Becoming Awesome Ascension Program, and you'll save
                money by going all in.
              </p>
              <p className="text-sm text-gray-600">
                People who have seriously worked this type of program for 6 months don't even recognize themselves
                because so much of that lives have improved. Get the most out of your ascension process by committing to
                six months and save $299 off a monthly subscription.
              </p>
            </div>
          </div>

          {/* Select Button */}
          <div className="pt-8">
            <Button
              onClick={handleSelectPlan}
              className="w-full h-12 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg"
            >
              Select Free Membership
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
