"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function MedicalHistoryPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    chronicDiseases: "",
    pastSurgeries: "",
    surgeryDetails: "",
    familyHistory: "",
    recentHospitalizations: "",
    hospitalizationDetails: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("medicalHistory", JSON.stringify(formData))
    router.push("/intake/psychological")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Medical History</CardTitle>
        <CardDescription>Please provide information about your medical background and family history.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="chronicDiseases">Current Chronic Diseases</Label>
            <Select
              value={formData.chronicDiseases}
              onValueChange={(value) => setFormData({ ...formData, chronicDiseases: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select chronic diseases" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diabetes">Diabetes</SelectItem>
                <SelectItem value="hypertension">Hypertension</SelectItem>
                <SelectItem value="thyroid">Thyroid Disorders</SelectItem>
                <SelectItem value="asthma">Asthma</SelectItem>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pastSurgeries">Past Surgeries</Label>
            <Select
              value={formData.pastSurgeries}
              onValueChange={(value) => setFormData({ ...formData, pastSurgeries: value })}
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

          {formData.pastSurgeries === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="surgeryDetails">Please describe past surgeries</Label>
              <Textarea
                id="surgeryDetails"
                value={formData.surgeryDetails}
                onChange={(e) => setFormData({ ...formData, surgeryDetails: e.target.value })}
                placeholder="Include type of surgery, year, and any complications..."
                rows={3}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="familyHistory">Family History of Major Diseases</Label>
            <Select
              value={formData.familyHistory}
              onValueChange={(value) => setFormData({ ...formData, familyHistory: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select family history" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="heart-disease">Heart Disease</SelectItem>
                <SelectItem value="cancer">Cancer</SelectItem>
                <SelectItem value="stroke">Stroke</SelectItem>
                <SelectItem value="diabetes">Diabetes</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recentHospitalizations">Recent Hospitalizations</Label>
            <Select
              value={formData.recentHospitalizations}
              onValueChange={(value) => setFormData({ ...formData, recentHospitalizations: value })}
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

          {formData.recentHospitalizations === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="hospitalizationDetails">Please provide details</Label>
              <Input
                id="hospitalizationDetails"
                value={formData.hospitalizationDetails}
                onChange={(e) => setFormData({ ...formData, hospitalizationDetails: e.target.value })}
                placeholder="Reason for hospitalization, duration, year..."
              />
            </div>
          )}

          <Button type="submit" className="w-full">
            Next: Psychological & Neurological
          </Button>
        </form>
      </CardContent>
    </>
  )
}
