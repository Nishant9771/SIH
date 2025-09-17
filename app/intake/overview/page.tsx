"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Brain, Heart, Activity, AlertTriangle, CheckCircle, Info, Sparkles, Download, Share, Zap } from "lucide-react"

export default function OverviewPage() {
  const [allData, setAllData] = useState<any>({})
  const [aiOverview, setAiOverview] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [riskFactors, setRiskFactors] = useState<string[]>([])
  const [recommendations, setRecommendations] = useState<string[]>([])

  useEffect(() => {
    // Collect all form data from localStorage
    const patientDetails = JSON.parse(localStorage.getItem("patientDetails") || "{}")
    const demographics = JSON.parse(localStorage.getItem("demographics") || "{}")
    const lifestyle = JSON.parse(localStorage.getItem("lifestyle") || "{}")
    const nutrition = JSON.parse(localStorage.getItem("nutrition") || "{}")
    const medicalHistory = JSON.parse(localStorage.getItem("medicalHistory") || "{}")
    const psychological = JSON.parse(localStorage.getItem("psychological") || "{}")
    const symptoms = JSON.parse(localStorage.getItem("symptoms") || "{}")
    const medications = JSON.parse(localStorage.getItem("medications") || "{}")
    const occupation = JSON.parse(localStorage.getItem("occupation") || "{}")

    setAllData({
      patientDetails,
      demographics,
      lifestyle,
      nutrition,
      medicalHistory,
      psychological,
      symptoms,
      medications,
      occupation,
    })
  }, [])

  const generateAIOverview = async () => {
    setIsGenerating(true)

    // Simulate AI analysis with more realistic timing
    setTimeout(() => {
      // Analyze risk factors based on form data
      const risks: string[] = []
      const recs: string[] = []

      // BMI analysis
      if (allData.demographics?.bmi > 30) {
        risks.push("Obesity (BMI > 30)")
        recs.push("🎯 Consider weight management program with nutritionist")
      } else if (allData.demographics?.bmi > 25) {
        risks.push("Overweight (BMI 25-30)")
        recs.push("🏃‍♂️ Maintain healthy diet and increase physical activity")
      }

      // Lifestyle factors
      if (allData.lifestyle?.smokingStatus === "current") {
        risks.push("Current smoking")
        recs.push("🚭 Smoking cessation program recommended")
      }

      if (allData.lifestyle?.physicalActivity === "sedentary") {
        risks.push("Sedentary lifestyle")
        recs.push("💪 Gradually increase physical activity to 150 minutes/week")
      }

      if (allData.lifestyle?.sleepHours === "<4" || allData.lifestyle?.sleepHours === "4-6") {
        risks.push("Insufficient sleep")
        recs.push("😴 Aim for 7-9 hours of quality sleep per night")
      }

      // Stress and mental health
      if (allData.lifestyle?.stressLevel === "high" || allData.lifestyle?.stressLevel === "extreme") {
        risks.push("High stress levels")
        recs.push("🧘‍♀️ Consider stress management techniques or counseling")
      }

      if (allData.psychological?.moodDisorders !== "none" && allData.psychological?.moodDisorders) {
        risks.push(`Mental health concerns: ${allData.psychological.moodDisorders}`)
        recs.push("🧠 Follow up with mental health professional")
      }

      // Cardiovascular risk
      if (allData.demographics?.bloodPressure === "stage1" || allData.demographics?.bloodPressure === "stage2") {
        risks.push("Elevated blood pressure")
        recs.push("❤️ Monitor blood pressure regularly and consult cardiologist")
      }

      // Symptoms analysis
      const severeSymptoms = Object.entries(allData.symptoms || {})
        .filter(([_, severity]) => severity === "severe")
        .map(([symptom, _]) => symptom)

      if (severeSymptoms.length > 0) {
        risks.push(`Severe symptoms: ${severeSymptoms.join(", ")}`)
        recs.push("🏥 Immediate medical consultation recommended for severe symptoms")
      }

      setRiskFactors(risks)
      setRecommendations(recs)

      // Generate comprehensive overview
      const overview = `
**🎯 Overall Health Status:** ${risks.length === 0 ? "Excellent" : risks.length <= 2 ? "Good" : "Needs Attention"}

**📊 Key Health Metrics:**
${risks.length === 0 ? "• ✅ No significant risk factors identified" : risks.map((risk) => `• ⚠️ ${risk}`).join("\n")}

**⚖️ Metabolic Health:** Your BMI is ${allData.demographics?.bmi || "not calculated"}. ${
        allData.demographics?.bmi > 25
          ? "Weight management may be beneficial for optimal health."
          : "Excellent! Maintain your current healthy weight."
      }

**🏃‍♂️ Lifestyle Assessment:** Your current lifestyle shows ${
        allData.lifestyle?.physicalActivity === "sedentary"
          ? "room for improvement in physical activity"
          : "excellent activity levels"
      }. Sleep quality is rated as ${allData.lifestyle?.sleepQuality || "not specified"}.

**❤️ Cardiovascular Health:** ${
        allData.demographics?.bloodPressure === "normal"
          ? "Excellent! Low cardiovascular risk based on normal blood pressure"
          : "Attention needed due to elevated blood pressure"
      }.

**🧠 Mental Wellness:** ${
        allData.psychological?.moodDisorders === "none"
          ? "Great! No mental health concerns reported"
          : "Mental health support may be beneficial for optimal wellbeing"
      }.

**🚀 Next Steps:** Regular health monitoring and following the personalized recommendations below will help optimize your health outcomes and enhance your quality of life.
      `

      setAiOverview(overview.trim())
      setIsGenerating(false)
    }, 4000)
  }

  const getRiskLevel = () => {
    if (riskFactors.length === 0)
      return { level: "Low", color: "bg-green-100 text-green-800 border-green-200", icon: CheckCircle }
    if (riskFactors.length <= 2)
      return { level: "Moderate", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: Info }
    return { level: "High", color: "bg-red-100 text-red-800 border-red-200", icon: AlertTriangle }
  }

  const risk = getRiskLevel()
  const RiskIcon = risk.icon

  return (
    <>
      <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-3xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-white/20 p-3 rounded-xl">
            <Brain className="h-8 w-8" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold flex items-center">
              AI Health Overview
              <Sparkles className="h-6 w-6 ml-2 animate-pulse" />
            </CardTitle>
            <CardDescription className="text-purple-100 text-lg">
              Comprehensive health analysis and personalized wellness recommendations
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        {!aiOverview && !isGenerating && (
          <div className="text-center py-12">
            <div className="relative mb-8">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-full w-24 h-24 mx-auto flex items-center justify-center animate-float">
                <Heart className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-2 animate-bounce">
                <Zap className="h-4 w-4 text-white" />
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Generate Your Health Analysis
            </h3>

            <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
              Our AI system will analyze your comprehensive health data to provide detailed insights, risk
              assessments, and personalized wellness recommendations tailored to your unique health profile.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-2xl">
                <Activity className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-blue-800">Health Metrics</div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-2xl">
                <Brain className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-purple-800">AI Analysis</div>
              </div>
              <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-4 rounded-2xl">
                <CheckCircle className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-pink-800">Recommendations</div>
              </div>
            </div>

            <Button
              onClick={generateAIOverview}
              size="lg"
              className="w-full max-w-md h-16 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 group"
            >
              <Sparkles className="h-6 w-6 mr-3 group-hover:animate-spin" />
              Generate AI Health Overview
              <Activity className="h-6 w-6 ml-3 group-hover:scale-110 transition-transform duration-300" />
            </Button>
          </div>
        )}

        {isGenerating && (
          <div className="text-center py-12">
            <div className="relative mb-8">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-200 border-t-purple-600 mx-auto"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className="h-8 w-8 text-purple-600 animate-pulse" />
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Analyzing Your Health Data
            </h3>

            <div className="space-y-3 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <span className="ml-2">Processing comprehensive health data</span>
              </div>
              <p className="text-gray-500">This may take a few moments...</p>
            </div>
          </div>
        )}

        {aiOverview && (
          <div className="space-y-8">
            <Alert className={`border-2 ${risk.color} rounded-2xl p-6`}>
              <RiskIcon className="h-6 w-6" />
              <AlertDescription>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-lg">Overall Risk Assessment:</span>
                    <p className="text-sm mt-1 opacity-80">Based on comprehensive health analysis</p>
                  </div>
                  <Badge className={`${risk.color} text-lg px-4 py-2 font-bold`}>{risk.level} Risk</Badge>
                </div>
              </AlertDescription>
            </Alert>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-3xl">
              <h3 className="font-bold text-2xl mb-6 flex items-center">
                <Sparkles className="h-6 w-6 mr-3 text-purple-600" />
                Your Personalized Health Analysis
              </h3>
              <div className="prose prose-lg max-w-none">
                {aiOverview.split("\n").map((line, index) => (
                  <p key={index} className="mb-3 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {riskFactors.length > 0 && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-8 rounded-3xl">
                <h3 className="font-bold text-2xl mb-6 flex items-center text-orange-800">
                  <AlertTriangle className="h-6 w-6 mr-3 text-orange-600" />
                  Areas Requiring Attention
                </h3>
                <div className="grid gap-4">
                  {riskFactors.map((risk, index) => (
                    <div key={index} className="flex items-start gap-4 bg-white/60 p-4 rounded-2xl">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-800 font-medium">{risk}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {recommendations.length > 0 && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-3xl">
                <h3 className="font-bold text-2xl mb-6 flex items-center text-green-800">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-600" />
                  Your Personalized Action Plan
                </h3>
                <div className="grid gap-4">
                  {recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-4 bg-white/60 p-4 rounded-2xl">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-800 font-medium">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Alert className="border-2 border-blue-200 bg-blue-50 rounded-2xl p-6">
              <Info className="h-6 w-6 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong className="text-lg">Medical Disclaimer:</strong>
                <p className="mt-2">
                  This health assessment provides general wellness insights based on the information provided. Results
                  are for informational purposes only and do not constitute medical advice, diagnosis, or treatment
                  recommendations. Always consult qualified healthcare professionals for medical concerns and before
                  making health-related decisions.
                </p>
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <Button
                variant="outline"
                className="h-14 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 font-semibold group"
              >
                <Download className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Export Assessment Report
              </Button>
              <Button
                variant="outline"
                className="h-14 rounded-2xl border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 font-semibold group"
              >
                <Share className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Share Results
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </>
  )
}
