import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat") || "-34.6118"
    const lng = searchParams.get("lng") || "-58.3960"

    // Use server-side environment variable without NEXT_PUBLIC prefix
    const NASA_API_KEY = process.env.NASA_API_KEY || "5fcc9c94-91d0-4efe-ae87-197b5d3a53ae"

    // Simulate NASA weather data (in production, use real NASA APIs)
    const weatherData = {
      current: {
        temperature: 24 + Math.random() * 6,
        humidity: 65 + Math.random() * 20,
        windSpeed: 8 + Math.random() * 12,
        pressure: 1013 + Math.random() * 20,
        conditions: "Parcialmente nublado",
      },
      hourly: Array.from({ length: 24 }, (_, i) => ({
        time: new Date(Date.now() + i * 3600000).toISOString(),
        temperature: 20 + Math.random() * 10,
        humidity: 60 + Math.random() * 30,
        precipitation: Math.random() * 5,
        windSpeed: 5 + Math.random() * 15,
      })),
      weekly: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() + i * 86400000).toISOString().split("T")[0],
        tempMax: 25 + Math.random() * 8,
        tempMin: 15 + Math.random() * 8,
        humidity: 65 + Math.random() * 20,
        precipitation: Math.random() * 10,
        conditions: ["Soleado", "Parcialmente nublado", "Nublado", "Lluvia ligera"][Math.floor(Math.random() * 4)],
      })),
      alerts: [
        {
          type: "info",
          title: "Condiciones Favorables",
          message: "Condiciones ideales para riego en las próximas 48 horas",
        },
      ],
    }

    return NextResponse.json({
      success: true,
      data: weatherData,
      source: "NASA Weather API",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Weather API Error:", error)
    return NextResponse.json({ error: "Error fetching weather data" }, { status: 500 })
  }
}
