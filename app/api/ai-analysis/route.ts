import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { fieldData, sensorData, weatherData } = await request.json()

    // Use server-side environment variable without NEXT_PUBLIC prefix
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY

    // Simulate AI analysis (in production, use real OpenAI API)
    const analysis = {
      irrigation_recommendation: {
        action: fieldData.humidity < 60 ? "immediate" : fieldData.humidity < 75 ? "schedule" : "delay",
        amount: calculateWaterAmount(fieldData.humidity, fieldData.cropType),
        timing: getOptimalTiming(weatherData),
        confidence: 0.92,
      },
      risk_assessment: {
        drought_risk: fieldData.humidity < 50 ? "high" : fieldData.humidity < 70 ? "medium" : "low",
        disease_risk: fieldData.humidity > 85 ? "high" : "low",
        pest_risk: weatherData.temperature > 28 ? "medium" : "low",
      },
      optimization: {
        water_savings: "25-30%",
        yield_improvement: "15-20%",
        cost_reduction: "$180/hectare",
      },
      insights: [
        "Condiciones de humedad óptimas para el cultivo actual",
        "Ventana de riego recomendada: mañana 6:00-8:00 AM",
        "Monitorear precipitaciones en las próximas 72 horas",
      ],
    }

    return NextResponse.json({
      success: true,
      analysis,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] AI Analysis Error:", error)
    return NextResponse.json({ error: "Error generating AI analysis" }, { status: 500 })
  }
}

function calculateWaterAmount(humidity: number, cropType: string) {
  const baseAmount = cropType === "maiz" ? 25 : cropType === "soja" ? 20 : 22
  const adjustment = (80 - humidity) / 80
  return Math.round(baseAmount * (1 + adjustment))
}

function getOptimalTiming(weatherData: any) {
  return "Mañana 6:00-8:00 AM (condiciones óptimas)"
}
