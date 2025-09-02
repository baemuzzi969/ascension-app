"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export default function InteractionPage() {
  const [interactWithYou, setInteractWithYou] = useState("voice-text")
  const [interactWithUs, setInteractWithUs] = useState("voice")
  const router = useRouter()

  const handleContinue = () => {
    console.log("Interaction preferences:", { interactWithYou, interactWithUs })
    router.push("/plans")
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
          {/* Title and Description */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold text-gray-900">Setup Interaction</h2>
            <p className="text-gray-600 text-sm">
              How do you do? Let's define how you interact during your journey of enlightenment
            </p>
          </div>

          {/* First Question */}
          <div className="space-y-4">
            <p className="text-gray-900 font-medium">How would you like us to interact with you?</p>
            <RadioGroup value={interactWithYou} onValueChange={setInteractWithYou}>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="voice-text" id="voice-text" className="w-5 h-5" />
                <Label htmlFor="voice-text" className="text-gray-900 cursor-pointer">
                  Voice and Text
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="text-only" id="text-only" className="w-5 h-5" />
                <Label htmlFor="text-only" className="text-gray-900 cursor-pointer">
                  Text Only
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Second Question */}
          <div className="space-y-4">
            <p className="text-gray-900 font-medium">How would you like to interact with us?</p>
            <RadioGroup value={interactWithUs} onValueChange={setInteractWithUs}>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="voice" id="voice" className="w-5 h-5" />
                <Label htmlFor="voice" className="text-gray-900 cursor-pointer">
                  Voice
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="text" id="text" className="w-5 h-5" />
                <Label htmlFor="text" className="text-gray-900 cursor-pointer">
                  Text
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Continue Button */}
          <div className="pt-8">
            <Button
              onClick={handleContinue}
              className="w-full h-12 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg"
            >
              Continue
            </Button>
          </div>

          {/* Terms Link */}
          <div className="text-center">
            <a href="#" className="text-sm text-gray-600 underline hover:text-gray-800">
              Review terms, conditions and data privacy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
