"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { Heart, CheckCircle, Circle } from "lucide-react"

const steps = [
  { path: "/intake/patient-details", title: "Patient Details", step: 1, icon: "👤" },
  { path: "/intake/demographics", title: "Demographics & Biometrics", step: 2, icon: "📊" },
  { path: "/intake/lifestyle", title: "Lifestyle", step: 3, icon: "🏃‍♂️" },
  { path: "/intake/nutrition", title: "Nutrition & Metabolism", step: 4, icon: "🥗" },
  { path: "/intake/medical-history", title: "Medical History", step: 5, icon: "🏥" },
  { path: "/intake/psychological", title: "Psychological & Neurological", step: 6, icon: "🧠" },
  { path: "/intake/symptoms", title: "Symptoms & System Review", step: 7, icon: "🔍" },
  { path: "/intake/medications", title: "Medications & Supplements", step: 8, icon: "💊" },
  { path: "/intake/occupation", title: "Occupation & Environment", step: 9, icon: "💼" },
  { path: "/intake/overview", title: "AI Health Overview", step: 10, icon: "🤖" },
]

export default function IntakeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    const step = steps.find((s) => s.path === pathname)
    if (step) {
      setCurrentStep(step.step)
    }
  }, [pathname])

  const progress = (currentStep / steps.length) * 100
  const currentStepInfo = steps.find((s) => s.step === currentStep)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-white/20 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Health Assessment
                </span>
                <div className="text-sm text-gray-600">
                  {currentStepInfo?.icon} {currentStepInfo?.title}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-700">
                Step {currentStep} of {steps.length}
              </div>
              <div className="text-xs text-gray-500">{Math.round(progress)}% Complete</div>
            </div>
          </div>

          {/* Enhanced Progress Bar */}
          <div className="relative">
            <Progress value={progress} className="h-3 bg-gray-200 rounded-full overflow-hidden" />
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full bg-white/20 animate-pulse rounded-full"></div>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-between mt-4 px-2">
            {steps.map((step) => (
              <div key={step.step} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    step.step <= currentStep
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {step.step <= currentStep ? <CheckCircle className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                </div>
                <div className="text-xs mt-1 text-center max-w-16 hidden md:block">
                  <div className="text-gray-600 font-medium">{step.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl rounded-3xl overflow-hidden">
            {children}
          </Card>
        </div>
      </div>
    </div>
  )
}
