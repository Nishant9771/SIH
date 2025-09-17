"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function SymptomsPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    // Cardiovascular
    palpitations: "",
    chestPain: "",
    fatigue: "",
    // Respiratory
    cough: "",
    breathlessness: "",
    wheezing: "",
    // Gastrointestinal
    bloating: "",
    diarrhea: "",
    constipation: "",
    // Musculoskeletal
    jointPain: "",
    stiffness: "",
    backPain: "",
    // Neurological
    dizziness: "",
    numbness: "",
    headaches: "",
    // Skin
    rashes: "",
    dryness: "",
    itching: "",
    // Reproductive
    irregularPeriods: "",
    erectileDysfunction: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("symptoms", JSON.stringify(formData))
    router.push("/intake/medications")
  }

  const severityOptions = [
    { value: "none", label: "None" },
    { value: "mild", label: "Mild" },
    { value: "moderate", label: "Moderate" },
    { value: "severe", label: "Severe" },
  ]

  const SymptomSelect = ({
    id,
    label,
    value,
    onChange,
  }: {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
  }) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select severity" />
        </SelectTrigger>
        <SelectContent>
          {severityOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )

  return (
    <>
      <CardHeader>
        <CardTitle>Symptoms & System Review</CardTitle>
        <CardDescription>
          Please indicate the severity of symptoms you've experienced in the last 3 months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h3 className="font-semibold mb-4">Cardiovascular System</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="palpitations"
                label="Palpitations"
                value={formData.palpitations}
                onChange={(value) => setFormData({ ...formData, palpitations: value })}
              />
              <SymptomSelect
                id="chestPain"
                label="Chest Pain"
                value={formData.chestPain}
                onChange={(value) => setFormData({ ...formData, chestPain: value })}
              />
              <SymptomSelect
                id="fatigue"
                label="Fatigue"
                value={formData.fatigue}
                onChange={(value) => setFormData({ ...formData, fatigue: value })}
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Respiratory System</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="cough"
                label="Cough"
                value={formData.cough}
                onChange={(value) => setFormData({ ...formData, cough: value })}
              />
              <SymptomSelect
                id="breathlessness"
                label="Breathlessness"
                value={formData.breathlessness}
                onChange={(value) => setFormData({ ...formData, breathlessness: value })}
              />
              <SymptomSelect
                id="wheezing"
                label="Wheezing"
                value={formData.wheezing}
                onChange={(value) => setFormData({ ...formData, wheezing: value })}
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Gastrointestinal System</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="bloating"
                label="Bloating"
                value={formData.bloating}
                onChange={(value) => setFormData({ ...formData, bloating: value })}
              />
              <SymptomSelect
                id="diarrhea"
                label="Diarrhea"
                value={formData.diarrhea}
                onChange={(value) => setFormData({ ...formData, diarrhea: value })}
              />
              <SymptomSelect
                id="constipation"
                label="Constipation"
                value={formData.constipation}
                onChange={(value) => setFormData({ ...formData, constipation: value })}
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Musculoskeletal System</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="jointPain"
                label="Joint Pain"
                value={formData.jointPain}
                onChange={(value) => setFormData({ ...formData, jointPain: value })}
              />
              <SymptomSelect
                id="stiffness"
                label="Stiffness"
                value={formData.stiffness}
                onChange={(value) => setFormData({ ...formData, stiffness: value })}
              />
              <SymptomSelect
                id="backPain"
                label="Back Pain"
                value={formData.backPain}
                onChange={(value) => setFormData({ ...formData, backPain: value })}
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Neurological System</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="dizziness"
                label="Dizziness"
                value={formData.dizziness}
                onChange={(value) => setFormData({ ...formData, dizziness: value })}
              />
              <SymptomSelect
                id="numbness"
                label="Numbness"
                value={formData.numbness}
                onChange={(value) => setFormData({ ...formData, numbness: value })}
              />
              <SymptomSelect
                id="headaches"
                label="Headaches"
                value={formData.headaches}
                onChange={(value) => setFormData({ ...formData, headaches: value })}
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Skin</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SymptomSelect
                id="rashes"
                label="Rashes"
                value={formData.rashes}
                onChange={(value) => setFormData({ ...formData, rashes: value })}
              />
              <SymptomSelect
                id="dryness"
                label="Dryness"
                value={formData.dryness}
                onChange={(value) => setFormData({ ...formData, dryness: value })}
              />
              <SymptomSelect
                id="itching"
                label="Itching"
                value={formData.itching}
                onChange={(value) => setFormData({ ...formData, itching: value })}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Next: Medications & Supplements
          </Button>
        </form>
      </CardContent>
    </>
  )
}
