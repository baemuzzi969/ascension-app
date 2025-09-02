"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ProfilePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phoneNumber: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleContinue = () => {
    console.log("Profile data:", formData)
    router.push("/interaction")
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
        <div className="space-y-6">
          {/* Title and Description */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold text-gray-900">Update your profile</h2>
            <p className="text-gray-600 text-sm">Hello there! Let's update your profile so we can keep in touch</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* First Name */}
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                First name
              </Label>
              <Input
                id="firstName"
                type="text"
                placeholder="Sample first name"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                Last name
              </Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Sample last name"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Address Line 1 */}
            <div className="space-y-2">
              <Label htmlFor="addressLine1" className="text-sm font-medium text-gray-700">
                Address line 1
              </Label>
              <Input
                id="addressLine1"
                type="text"
                placeholder="Sample Address line 1"
                value={formData.addressLine1}
                onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Address Line 2 */}
            <div className="space-y-2">
              <Label htmlFor="addressLine2" className="text-sm font-medium text-gray-700">
                Address line 2
              </Label>
              <Input
                id="addressLine2"
                type="text"
                placeholder="Sample Address line 2"
                value={formData.addressLine2}
                onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                City
              </Label>
              <Input
                id="city"
                type="text"
                placeholder="Sample City"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* State */}
            <div className="space-y-2">
              <Label htmlFor="state" className="text-sm font-medium text-gray-700">
                State
              </Label>
              <Input
                id="state"
                type="text"
                placeholder="Sample State"
                value={formData.state}
                onChange={(e) => handleInputChange("state", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Zip */}
            <div className="space-y-2">
              <Label htmlFor="zip" className="text-sm font-medium text-gray-700">
                Zip
              </Label>
              <Input
                id="zip"
                type="text"
                placeholder="Zip"
                value={formData.zip}
                onChange={(e) => handleInputChange("zip", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="country" className="text-sm font-medium text-gray-700">
                Country
              </Label>
              <Input
                id="country"
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700">
                Phone number
              </Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="Phone area code + Phone number"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                className="w-full h-12 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>

            {/* Continue Button */}
            <div className="pt-4">
              <Button
                onClick={handleContinue}
                className="w-full h-12 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg"
              >
                Continue
              </Button>
            </div>

            {/* Terms Link */}
            <div className="text-center pt-2">
              <a href="#" className="text-sm text-gray-600 underline hover:text-gray-800">
                Review terms, conditions and data privacy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
