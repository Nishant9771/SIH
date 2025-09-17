"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function LifestylePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    smokingStatus: "",
    alcoholConsumption: "",
    physicalActivity: "",
    sleepQuality: "",
    sleepHours: "",
    stressLevel: "",
    hobbies: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("lifestyle", JSON.stringify(formData))
    router.push("/intake/nutrition")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Lifestyle Deep Dive</CardTitle>
        <CardDescription>Tell us about your daily habits and lifestyle choices.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="smokingStatus">Smoking Status</Label>
              <Select
                value={formData.smokingStatus}
                onValueChange={(value) => setFormData({ ...formData, smokingStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select smoking status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="former">Former</SelectItem>
                  <SelectItem value="current">Current</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alcoholConsumption">Alcohol Consumption</Label>
              <Select
                value={formData.alcoholConsumption}
                onValueChange={(value) => setFormData({ ...formData, alcoholConsumption: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select alcohol consumption" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="occasionally">Occasionally</SelectItem>
                  <SelectItem value="frequently">Frequently</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="physicalActivity">Physical Activity Level</Label>
              <Select
                value={formData.physicalActivity}
                onValueChange={(value) => setFormData({ ...formData, physicalActivity: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="intense">Intense</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sleepQuality">Sleep Quality</Label>
              <Select
                value={formData.sleepQuality}
                onValueChange={(value) => setFormData({ ...formData, sleepQuality: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select sleep quality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="poor">Poor</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="excellent">Excellent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sleepHours">Hours of Sleep per Night</Label>
              <Select
                value={formData.sleepHours}
                onValueChange={(value) => setFormData({ ...formData, sleepHours: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select sleep hours" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<4">Less than 4 hours</SelectItem>
                  <SelectItem value="4-6">4-6 hours</SelectItem>
                  <SelectItem value="6-8">6-8 hours</SelectItem>
                  <SelectItem value=">8">More than 8 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stressLevel">Stress Level</Label>
              <Select
                value={formData.stressLevel}
                onValueChange={(value) => setFormData({ ...formData, stressLevel: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select stress level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="extreme">Extreme</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hobbies">Hobbies or Relaxation Methods</Label>
            <Textarea
              id="hobbies"
              value={formData.hobbies}
              onChange={(e) => setFormData({ ...formData, hobbies: e.target.value })}
              placeholder="Describe your hobbies and relaxation activities..."
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full">
            Next: Nutrition & Metabolism
          </Button>
        </form>
      </CardContent>
    </>
  )
}
