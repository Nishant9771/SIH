"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, TrendingUp, Heart, ArrowRight } from "lucide-react"

export default function DemographicsPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    ethnicity: "",
    bloodGroup: "",
    bloodPressure: "",
    heartRate: "",
  })
  const [bmi, setBmi] = useState<number | null>(null)

  useEffect(() => {
    if (formData.height && formData.weight) {
      const heightInM = Number.parseInt(formData.height) / 100
      const weightInKg = Number.parseInt(formData.weight)
      const calculatedBmi = weightInKg / (heightInM * heightInM)
      setBmi(Math.round(calculatedBmi * 10) / 10)
    } else {
      setBmi(null)
    }
  }, [formData.height, formData.weight])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const dataWithBmi = { ...formData, bmi }
    localStorage.setItem("demographics", JSON.stringify(dataWithBmi))
    router.push("/intake/lifestyle")
  }

  const heights = Array.from({ length: 121 }, (_, i) => i + 120) // 120cm to 240cm
  const weights = Array.from({ length: 151 }, (_, i) => i + 30) // 30kg to 180kg

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "bg-blue-100 text-blue-800 border-blue-200" }
    if (bmi < 25) return { category: "Normal Range", color: "bg-green-100 text-green-800 border-green-200" }
    if (bmi < 30) return { category: "Overweight", color: "bg-yellow-100 text-yellow-800 border-yellow-200" }
    return { category: "Obese", color: "bg-red-100 text-red-800 border-red-200" }
  }

  return (
    <>
      <CardHeader className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-t-3xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-white/20 p-2 rounded-xl">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">Health Metrics & Biometrics</CardTitle>
            <CardDescription className="text-green-100">
              Essential measurements for comprehensive health analysis
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Physical Measurements */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                Physical Measurements
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="height" className="text-sm font-medium text-gray-700">
                  Height (cm) *
                </Label>
                <Select value={formData.height} onValueChange={(value) => setFormData({ ...formData, height: value })}>
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                    <SelectValue placeholder="Select your height" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl max-h-60">
                    {heights.map((height) => (
                      <SelectItem key={height} value={height.toString()}>
                        {height} cm ({Math.round(height / 2.54)} inches)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight" className="text-sm font-medium text-gray-700">
                  Weight (kg) *
                </Label>
                <Select value={formData.weight} onValueChange={(value) => setFormData({ ...formData, weight: value })}>
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                    <SelectValue placeholder="Select your weight" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl max-h-60">
                    {weights.map((weight) => (
                      <SelectItem key={weight} value={weight.toString()}>
                        {weight} kg ({Math.round(weight * 2.2)} lbs)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {bmi && (
              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-gray-800">BMI: {bmi}</span>
                    <p className="text-sm text-gray-600 mt-1">Body Mass Index calculated automatically</p>
                  </div>
                  <Badge className={`${getBmiCategory(bmi).color} px-4 py-2 text-sm font-semibold border`}>
                    {getBmiCategory(bmi).category}
                  </Badge>
                </div>
              </div>
            )}
          </div>

          {/* Demographics */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-800">Demographics & Health Markers</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="ethnicity" className="text-sm font-medium text-gray-700">
                  Ethnicity
                </Label>
                <Select
                  value={formData.ethnicity}
                  onValueChange={(value) => setFormData({ ...formData, ethnicity: value })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-teal-500">
                    <SelectValue placeholder="Select ethnicity" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="asian">Asian</SelectItem>
                    <SelectItem value="african">African</SelectItem>
                    <SelectItem value="caucasian">Caucasian</SelectItem>
                    <SelectItem value="hispanic">Hispanic/Latino</SelectItem>
                    <SelectItem value="mixed">Mixed Heritage</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup" className="text-sm font-medium text-gray-700">
                  Blood Type
                </Label>
                <Select
                  value={formData.bloodGroup}
                  onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-teal-500">
                    <SelectValue placeholder="Select blood type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="a+">A+ (A Positive)</SelectItem>
                    <SelectItem value="a-">A- (A Negative)</SelectItem>
                    <SelectItem value="b+">B+ (B Positive)</SelectItem>
                    <SelectItem value="b-">B- (B Negative)</SelectItem>
                    <SelectItem value="ab+">AB+ (AB Positive)</SelectItem>
                    <SelectItem value="ab-">AB- (AB Negative)</SelectItem>
                    <SelectItem value="o+">O+ (O Positive)</SelectItem>
                    <SelectItem value="o-">O- (O Negative)</SelectItem>
                    <SelectItem value="unknown">Unknown</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Vital Signs */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <Heart className="h-5 w-5 mr-2 text-blue-600" />
                Vital Signs
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="bloodPressure" className="text-sm font-medium text-gray-700">
                  Blood Pressure Status
                </Label>
                <Select
                  value={formData.bloodPressure}
                  onValueChange={(value) => setFormData({ ...formData, bloodPressure: value })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500">
                    <SelectValue placeholder="Select blood pressure range" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="normal">Normal (&lt;120/80 mmHg)</SelectItem>
                    <SelectItem value="elevated">Elevated (120-129/&lt;80 mmHg)</SelectItem>
                    <SelectItem value="stage1">Stage 1 Hypertension (130-139/80-89 mmHg)</SelectItem>
                    <SelectItem value="stage2">Stage 2 Hypertension (≥140/≥90 mmHg)</SelectItem>
                    <SelectItem value="crisis">Hypertensive Crisis (&gt;180/&gt;120 mmHg)</SelectItem>
                    <SelectItem value="unknown">Unknown</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="heartRate" className="text-sm font-medium text-gray-700">
                  Resting Heart Rate
                </Label>
                <Select
                  value={formData.heartRate}
                  onValueChange={(value) => setFormData({ ...formData, heartRate: value })}
                >
                  <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500">
                    <SelectValue placeholder="Select heart rate range" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="bradycardia">Bradycardia (&lt;60 bpm)</SelectItem>
                    <SelectItem value="normal">Normal (60-100 bpm)</SelectItem>
                    <SelectItem value="tachycardia">Tachycardia (&gt;100 bpm)</SelectItem>
                    <SelectItem value="unknown">Unknown</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Continue to Lifestyle Assessment
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </form>
      </CardContent>
    </>
  )
}
