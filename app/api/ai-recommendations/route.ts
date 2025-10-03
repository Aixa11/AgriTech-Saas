import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sensorData, weatherData, soilData, cropType } = body

    if (!sensorData || !weatherData) {
      return NextResponse.json({ error: "Sensor and weather data are required" }, { status: 400 })
    }

    // Generate AI-powered irrigation recommendations using OpenAI
    const { text } = await generateText({
      model: openai("gpt-4"),
      prompt: `Como experto en agricultura de precisión, analiza los siguientes datos y proporciona recomendaciones específicas de riego:

Datos de Sensores:
${JSON.stringify(sensorData, null, 2)}

Datos Meteorológicos:
${JSON.stringify(weatherData, null, 2)}

Datos del Suelo:
${JSON.stringify(soilData, null, 2)}

Tipo de Cultivo: ${cropType || "No especificado"}

Proporciona recomendaciones específicas que incluyan:
1. Cantidad de agua recomendada por zona
2. Horarios óptimos de riego
3. Duración de cada sesión de riego
4. Justificación técnica basada en los datos
5. Potencial de ahorro de agua
6. Nivel de confianza de la recomendación (0-100%)

Formato la respuesta como JSON con la siguiente estructura:
{
  "recommendations": [
    {
      "zone": "string",
      "action": "string",
      "waterAmount": number,
      "duration": number,
      "schedule": "string",
      "reasoning": "string",
      "confidence": number,
      "waterSaving": number,
      "priority": "high|medium|low"
    }
  ],
  "summary": "string",
  "totalWaterSaving": number,
  "overallConfidence": number
}`,
    })

    try {
      const recommendations = JSON.parse(text)
      return NextResponse.json(recommendations)
    } catch (parseError) {
      // If JSON parsing fails, return a structured response
      return NextResponse.json({
        recommendations: [
          {
            zone: "Análisis General",
            action: "Revisar datos y generar recomendaciones",
            waterAmount: 0,
            duration: 0,
            schedule: "Pendiente",
            reasoning: text,
            confidence: 85,
            waterSaving: 0,
            priority: "medium",
          },
        ],
        summary: "Análisis completado. Revisar recomendaciones detalladas.",
        totalWaterSaving: 0,
        overallConfidence: 85,
      })
    }
  } catch (error) {
    console.error("AI recommendations error:", error)
    return NextResponse.json({ error: "Failed to generate AI recommendations" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const zone = searchParams.get("zone")

  try {
    // Return mock recommendations for demonstration
    const mockRecommendations = {
      recommendations: [
        {
          zone: zone || "Zona Norte",
          action: "Reducir riego 20%",
          waterAmount: 450,
          duration: 45,
          schedule: "06:00 - 06:45",
          reasoning: "Precipitaciones previstas en 24h. Humedad del suelo óptima.",
          confidence: 92,
          waterSaving: 120,
          priority: "high",
        },
      ],
      summary: "Condiciones favorables para optimización de riego",
      totalWaterSaving: 120,
      overallConfidence: 92,
    }

    return NextResponse.json(mockRecommendations)
  } catch (error) {
    console.error("Error fetching recommendations:", error)
    return NextResponse.json({ error: "Failed to fetch recommendations" }, { status: 500 })
  }
}
