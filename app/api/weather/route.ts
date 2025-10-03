import { type NextRequest, NextResponse } from "next/server"
import { weatherService } from "@/components/weather-api"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const lat = Number.parseFloat(searchParams.get("lat") || "0")
  const lon = Number.parseFloat(searchParams.get("lon") || "0")

  if (!lat || !lon) {
    return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
  }

  try {
    const weatherData = await weatherService.getCurrentWeather(lat, lon)
    return NextResponse.json(weatherData)
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { lat, lon, date } = body

    if (!lat || !lon || !date) {
      return NextResponse.json({ error: "Latitude, longitude, and date are required" }, { status: 400 })
    }

    const satelliteImage = await weatherService.getSatelliteImagery(lat, lon, date)

    // Convert blob to base64 for JSON response
    const buffer = await satelliteImage.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")

    return NextResponse.json({
      image: `data:image/jpeg;base64,${base64}`,
      date,
      coordinates: { lat, lon },
    })
  } catch (error) {
    console.error("Satellite imagery API error:", error)
    return NextResponse.json({ error: "Failed to fetch satellite imagery" }, { status: 500 })
  }
}
