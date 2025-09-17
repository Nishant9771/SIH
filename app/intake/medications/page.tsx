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
import { Plus, X } from "lucide-react"

interface Medication {
  id: string
  name: string
  dose: string
  frequency: string
}

export default function MedicationsPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    prescriptionMedications: "",
    otcMedications: "",
    supplements: "",
    drugAllergies: "",
    allergyDetails: "",
  })

  const [medications, setMedications] = useState<Medication[]>([])
  const [supplements, setSupplements] = useState<Medication[]>([])

  const addMedication = () => {
    setMedications([...medications, { id: Date.now().toString(), name: "", dose: "", frequency: "" }])
  }

  const removeMedication = (id: string) => {
    setMedications(medications.filter((med) => med.id !== id))
  }

  const updateMedication = (id: string, field: keyof Medication, value: string) => {
    setMedications(medications.map((med) => (med.id === id ? { ...med, [field]: value } : med)))
  }

  const addSupplement = () => {
    setSupplements([...supplements, { id: Date.now().toString(), name: "", dose: "", frequency: "" }])
  }

  const removeSupplement = (id: string) => {
    setSupplements(supplements.filter((sup) => sup.id !== id))
  }

  const updateSupplement = (id: string, field: keyof Medication, value: string) => {
    setSupplements(supplements.map((sup) => (sup.id === id ? { ...sup, [field]: value } : sup)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const dataToSave = {
      ...formData,
      medicationsList: medications,
      supplementsList: supplements,
    }
    localStorage.setItem("medications", JSON.stringify(dataToSave))
    router.push("/intake/occupation")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Medication & Supplement Audit</CardTitle>
        <CardDescription>
          Please provide details about all medications and supplements you're currently taking.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prescriptionMedications">Are you taking any prescription medications?</Label>
            <Select
              value={formData.prescriptionMedications}
              onValueChange={(value) => setFormData({ ...formData, prescriptionMedications: value })}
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

          {formData.prescriptionMedications === "yes" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Prescription Medications</Label>
                <Button type="button" variant="outline" size="sm" onClick={addMedication}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medication
                </Button>
              </div>
              {medications.map((medication) => (
                <div key={medication.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 p-4 border rounded-lg">
                  <Input
                    placeholder="Medication name"
                    value={medication.name}
                    onChange={(e) => updateMedication(medication.id, "name", e.target.value)}
                  />
                  <Input
                    placeholder="Dose"
                    value={medication.dose}
                    onChange={(e) => updateMedication(medication.id, "dose", e.target.value)}
                  />
                  <Input
                    placeholder="Frequency"
                    value={medication.frequency}
                    onChange={(e) => updateMedication(medication.id, "frequency", e.target.value)}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={() => removeMedication(medication.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="otcMedications">Are you on over-the-counter medications?</Label>
            <Select
              value={formData.otcMedications}
              onValueChange={(value) => setFormData({ ...formData, otcMedications: value })}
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
            <Label htmlFor="supplements">Are you taking any supplements?</Label>
            <Select
              value={formData.supplements}
              onValueChange={(value) => setFormData({ ...formData, supplements: value })}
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

          {formData.supplements === "yes" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Supplements</Label>
                <Button type="button" variant="outline" size="sm" onClick={addSupplement}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Supplement
                </Button>
              </div>
              {supplements.map((supplement) => (
                <div key={supplement.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 p-4 border rounded-lg">
                  <Input
                    placeholder="Supplement name"
                    value={supplement.name}
                    onChange={(e) => updateSupplement(supplement.id, "name", e.target.value)}
                  />
                  <Input
                    placeholder="Dose"
                    value={supplement.dose}
                    onChange={(e) => updateSupplement(supplement.id, "dose", e.target.value)}
                  />
                  <Input
                    placeholder="Frequency"
                    value={supplement.frequency}
                    onChange={(e) => updateSupplement(supplement.id, "frequency", e.target.value)}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={() => removeSupplement(supplement.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="drugAllergies">Any known drug allergies?</Label>
            <Select
              value={formData.drugAllergies}
              onValueChange={(value) => setFormData({ ...formData, drugAllergies: value })}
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

          {formData.drugAllergies === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="allergyDetails">Please specify drug allergies</Label>
              <Textarea
                id="allergyDetails"
                value={formData.allergyDetails}
                onChange={(e) => setFormData({ ...formData, allergyDetails: e.target.value })}
                placeholder="List any drug allergies and reactions..."
                rows={3}
              />
            </div>
          )}

          <Button type="submit" className="w-full">
            Next: Occupation & Environment
          </Button>
        </form>
      </CardContent>
    </>
  )
}
