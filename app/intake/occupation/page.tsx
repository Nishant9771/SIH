"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function OccupationPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    occupation: "",
    screenTime: "",
    chemicalExposure: "",
    homeEnvironment: "",
    outdoorTime: "",
    workplaceStress: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("occupation", JSON.stringify(formData))
    router.push("/intake/overview")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Occupation & Environmental Exposure</CardTitle>
        <CardDescription>Tell us about your work environment and daily exposures.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="occupation">Occupation</Label>
            <Input
              id="occupation"
              value={formData.occupation}
              onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
              placeholder="Enter your occupation"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="screenTime">Daily Screen Time</Label>
            <Select
              value={formData.screenTime}
              onValueChange={(value) => setFormData({ ...formData, screenTime: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select screen time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="<2hrs">Less than 2 hours</SelectItem>
                <SelectItem value="2-4hrs">2-4 hours</SelectItem>
                <SelectItem value="4-6hrs">4-6 hours</SelectItem>
                <SelectItem value=">6hrs">More than 6 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chemicalExposure">Exposure to Chemicals/Heavy Metals</Label>
            <Select
              value={formData.chemicalExposure}
              onValueChange={(value) => setFormData({ ...formData, chemicalExposure: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select exposure level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
                <SelectItem value="unsure">Unsure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="homeEnvironment">Type of Home Environment</Label>
            <Select
              value={formData.homeEnvironment}
              onValueChange={(value) => setFormData({ ...formData, homeEnvironment: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select environment type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="urban">Urban</SelectItem>
                <SelectItem value="rural">Rural</SelectItem>
                <SelectItem value="industrial">Industrial</SelectItem>
                <SelectItem value="coastal">Coastal</SelectItem>
                <SelectItem value="hilly">Hilly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="outdoorTime">Time Spent Outdoors Daily</Label>
            <Select
              value={formData.outdoorTime}
              onValueChange={(value) => setFormData({ ...formData, outdoorTime: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select outdoor time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="<1hr">Less than 1 hour</SelectItem>
                <SelectItem value="1-3hrs">1-3 hours</SelectItem>
                <SelectItem value="3-5hrs">3-5 hours</SelectItem>
                <SelectItem value=">5hrs">More than 5 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="workplaceStress">Workplace Stress Level</Label>
            <Select
              value={formData.workplaceStress}
              onValueChange={(value) => setFormData({ ...formData, workplaceStress: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select stress level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="extreme">Extreme</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full">
            Complete Assessment
          </Button>
        </form>
      </CardContent>
    </>
  )
}
