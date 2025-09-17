"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NutritionPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    dietaryPreference: "",
    mealFrequency: "",
    sugarIntake: "",
    waterConsumption: "",
    foodIntolerance: "",
    intoleranceDetails: "",
    diabetesHistory: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("nutrition", JSON.stringify(formData))
    router.push("/intake/medical-history")
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Nutritional and Metabolic Function</CardTitle>
        <CardDescription>Help us understand your dietary habits and metabolic health.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dietaryPreference">Dietary Preference</Label>
              <Select
                value={formData.dietaryPreference}
                onValueChange={(value) => setFormData({ ...formData, dietaryPreference: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select dietary preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                  <SelectItem value="non-vegetarian">Non-vegetarian</SelectItem>
                  <SelectItem value="keto">Keto</SelectItem>
                  <SelectItem value="paleo">Paleo</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mealFrequency">Frequency of Meals</Label>
              <Select
                value={formData.mealFrequency}
                onValueChange={(value) => setFormData({ ...formData, mealFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select meal frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 meal per day</SelectItem>
                  <SelectItem value="2">2 meals per day</SelectItem>
                  <SelectItem value="3">3 meals per day</SelectItem>
                  <SelectItem value="4+">4+ meals per day</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sugarIntake">Sugar Intake</Label>
              <Select
                value={formData.sugarIntake}
                onValueChange={(value) => setFormData({ ...formData, sugarIntake: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select sugar intake" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="waterConsumption">Water Consumption</Label>
              <Select
                value={formData.waterConsumption}
                onValueChange={(value) => setFormData({ ...formData, waterConsumption: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select water consumption" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<1L">Less than 1L</SelectItem>
                  <SelectItem value="1-2L">1-2L</SelectItem>
                  <SelectItem value="2-3L">2-3L</SelectItem>
                  <SelectItem value=">3L">More than 3L</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="foodIntolerance">History of Food Intolerance/Allergy?</Label>
            <Select
              value={formData.foodIntolerance}
              onValueChange={(value) => setFormData({ ...formData, foodIntolerance: value })}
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

          {formData.foodIntolerance === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="intoleranceDetails">Please specify food intolerances/allergies</Label>
              <Input
                id="intoleranceDetails"
                value={formData.intoleranceDetails}
                onChange={(e) => setFormData({ ...formData, intoleranceDetails: e.target.value })}
                placeholder="e.g., lactose intolerance, peanut allergy..."
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="diabetesHistory">History of Diabetes or Pre-diabetes</Label>
            <Select
              value={formData.diabetesHistory}
              onValueChange={(value) => setFormData({ ...formData, diabetesHistory: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
                <SelectItem value="unsure">Unsure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full">
            Next: Medical History
          </Button>
        </form>
      </CardContent>
    </>
  )
}
