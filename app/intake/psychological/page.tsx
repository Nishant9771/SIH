"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PsychologicalPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    moodDisorders: "",
    memoryConcerns: "",
    concentrationDifficulty: "",
    panicAttacks: "",
    sleepDisorders: "",
    therapy: "",
    therapyDuration: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("psychological", JSON.stringify(formData))
    router.push("/intake/symptoms")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Psychological & Neurological Mapping</CardTitle>
        <CardDescription>Help us understand your mental health and neurological well-being.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="moodDisorders">Mood Disorders</Label>
            <Select
              value={formData.moodDisorders}
              onValueChange={(value) => setFormData({ ...formData, moodDisorders: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select mood disorders" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="depression">Depression</SelectItem>
                <SelectItem value="anxiety">Anxiety</SelectItem>
                <SelectItem value="bipolar">Bipolar Disorder</SelectItem>
                <SelectItem value="ptsd">PTSD</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="memoryConcerns">Memory Concerns</Label>
              <Select
                value={formData.memoryConcerns}
                onValueChange={(value) => setFormData({ ...formData, memoryConcerns: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="concentrationDifficulty">Difficulty Concentrating</Label>
              <Select
                value={formData.concentrationDifficulty}
                onValueChange={(value) => setFormData({ ...formData, concentrationDifficulty: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="panicAttacks">Panic Attacks</Label>
              <Select
                value={formData.panicAttacks}
                onValueChange={(value) => setFormData({ ...formData, panicAttacks: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sleepDisorders">Sleep Disorders</Label>
              <Select
                value={formData.sleepDisorders}
                onValueChange={(value) => setFormData({ ...formData, sleepDisorders: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select sleep disorders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="insomnia">Insomnia</SelectItem>
                  <SelectItem value="sleep-apnea">Sleep Apnea</SelectItem>
                  <SelectItem value="night-terrors">Night Terrors</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="therapy">Any Therapy or Counseling?</Label>
            <Select value={formData.therapy} onValueChange={(value) => setFormData({ ...formData, therapy: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData.therapy === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="therapyDuration">For how long?</Label>
              <Select
                value={formData.therapyDuration}
                onValueChange={(value) => setFormData({ ...formData, therapyDuration: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<3months">Less than 3 months</SelectItem>
                  <SelectItem value="3-6months">3-6 months</SelectItem>
                  <SelectItem value="6-12months">6-12 months</SelectItem>
                  <SelectItem value="1+year">1+ year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <Button type="submit" className="w-full">
            Next: Symptoms & System Review
          </Button>
        </form>
      </CardContent>
    </>
  )
}
