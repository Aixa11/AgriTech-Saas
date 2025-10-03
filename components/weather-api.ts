// Weather API integration utilities
export interface WeatherData {
  location: string
  temperature: number
  humidity: number
  windSpeed: number
  windDirection: string
  pressure: number
  visibility: number
  condition: string
  forecast: ForecastData[]
}

export interface ForecastData {
  date: string
  high: number
  low: number
  precipitation: number
  condition: string
}

export class WeatherService {
  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    try {
      const response = await fetch(`/api/weather-data?lat=${lat}&lng=${lon}`)

      if (!response.ok) {
        throw new Error("Failed to fetch weather data")
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || "Weather API error")
      }

      // Transform server response to match expected interface
      const weatherData = result.data
      return {
        location: `${lat}, ${lon}`,
        temperature: weatherData.current.temperature,
        humidity: weatherData.current.humidity,
        windSpeed: weatherData.current.windSpeed,
        windDirection: "NE",
        pressure: weatherData.current.pressure,
        visibility: 10,
        condition: weatherData.current.conditions,
        forecast: weatherData.weekly.map((day: any) => ({
          date: day.date,
          high: day.tempMax,
          low: day.tempMin,
          precipitation: day.precipitation,
          condition: day.conditions,
        })),
      }
    } catch (error) {
      console.error("Error fetching weather data:", error)
      throw new Error("Failed to fetch weather data")
    }
  }

  async getSatelliteImagery(lat: number, lon: number, date: string) {
    try {
      const response = await fetch(`/api/weather-data?lat=${lat}&lng=${lon}&type=satellite&date=${date}`)

      if (!response.ok) {
        throw new Error("Failed to fetch satellite imagery")
      }

      return response.blob()
    } catch (error) {
      console.error("Error fetching satellite imagery:", error)
      throw new Error("Failed to fetch satellite imagery")
    }
  }

  async getClimateData(lat: number, lon: number) {
    try {
      const response = await fetch(`/api/weather-data?lat=${lat}&lng=${lon}&type=climate`)

      if (!response.ok) {
        throw new Error("Failed to fetch climate data")
      }

      const result = await response.json()
      return (
        result.data || {
          temperature: [],
          precipitation: [],
          humidity: [],
        }
      )
    } catch (error) {
      console.error("Error fetching climate data:", error)
      throw new Error("Failed to fetch climate data")
    }
  }
}

export const weatherService = new WeatherService()
