"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CloudRain,
  Sun,
  Cloud,
  CloudSnow,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Gauge,
  Calendar,
  MapPin,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock weather data
const currentWeather = {
  location: "Campo Norte, Buenos Aires",
  temperature: 23,
  feelsLike: 26,
  humidity: 78,
  windSpeed: 12,
  windDirection: "NE",
  pressure: 1013,
  visibility: 10,
  uvIndex: 6,
  condition: "Parcialmente nublado",
  icon: Cloud,
  lastUpdated: "Hace 15 minutos",
}

const hourlyForecast = [
  { time: "12:00", temp: 23, rain: 0, wind: 12, humidity: 78, condition: "cloud" },
  { time: "13:00", temp: 25, rain: 0, wind: 14, humidity: 75, condition: "sun" },
  { time: "14:00", temp: 27, rain: 0, wind: 16, humidity: 72, condition: "sun" },
  { time: "15:00", temp: 28, rain: 2, wind: 18, humidity: 70, condition: "cloud-rain" },
  { time: "16:00", temp: 26, rain: 8, wind: 20, humidity: 82, condition: "cloud-rain" },
  { time: "17:00", temp: 24, rain: 12, wind: 22, humidity: 85, condition: "cloud-rain" },
  { time: "18:00", temp: 22, rain: 5, wind: 18, humidity: 88, condition: "cloud" },
  { time: "19:00", temp: 21, rain: 0, wind: 15, humidity: 90, condition: "cloud" },
]

const weeklyForecast = [
  { day: "Hoy", date: "20 Ene", high: 28, low: 18, rain: 65, condition: "cloud-rain", icon: CloudRain },
  { day: "Mañana", date: "21 Ene", high: 30, low: 20, rain: 20, condition: "sun", icon: Sun },
  { day: "Miércoles", date: "22 Ene", high: 32, low: 22, rain: 5, condition: "sun", icon: Sun },
  { day: "Jueves", date: "23 Ene", high: 29, low: 19, rain: 40, condition: "cloud", icon: Cloud },
  { day: "Viernes", date: "24 Ene", high: 26, low: 16, rain: 80, condition: "cloud-rain", icon: CloudRain },
  { day: "Sábado", date: "25 Ene", high: 24, low: 14, rain: 90, condition: "cloud-rain", icon: CloudRain },
  { day: "Domingo", date: "26 Ene", high: 27, low: 17, rain: 30, condition: "cloud", icon: Cloud },
]

const precipitationData = [
  { date: "15 Ene", precipitation: 0, accumulated: 0 },
  { date: "16 Ene", precipitation: 2, accumulated: 2 },
  { date: "17 Ene", precipitation: 8, accumulated: 10 },
  { date: "18 Ene", precipitation: 12, accumulated: 22 },
  { date: "19 Ene", precipitation: 5, accumulated: 27 },
  { date: "20 Ene", precipitation: 15, accumulated: 42 },
  { date: "21 Ene", precipitation: 3, accumulated: 45 },
]

const temperatureData = [
  { date: "15 Ene", max: 25, min: 15, avg: 20 },
  { date: "16 Ene", max: 27, min: 17, avg: 22 },
  { date: "17 Ene", max: 29, min: 19, avg: 24 },
  { date: "18 Ene", max: 26, min: 16, avg: 21 },
  { date: "19 Ene", max: 24, min: 14, avg: 19 },
  { date: "20 Ene", max: 28, min: 18, avg: 23 },
  { date: "21 Ene", max: 30, min: 20, avg: 25 },
]

const windData = [
  { direction: "N", speed: 15, frequency: 20 },
  { direction: "NE", speed: 18, frequency: 25 },
  { direction: "E", speed: 12, frequency: 15 },
  { direction: "SE", speed: 10, frequency: 10 },
  { direction: "S", speed: 8, frequency: 8 },
  { direction: "SW", speed: 14, frequency: 12 },
  { direction: "W", speed: 16, frequency: 18 },
  { direction: "NW", speed: 20, frequency: 22 },
]

const chartConfig = {
  temperature: {
    label: "Temperatura",
    color: "hsl(var(--chart-2))",
  },
  precipitation: {
    label: "Precipitación",
    color: "hsl(var(--chart-3))",
  },
  humidity: {
    label: "Humedad",
    color: "hsl(var(--chart-1))",
  },
  wind: {
    label: "Viento",
    color: "hsl(var(--chart-4))",
  },
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"]

export default function WeatherPage() {
  const [selectedLocation, setSelectedLocation] = useState("campo-norte")
  const [isLoading, setIsLoading] = useState(false)

  const refreshWeatherData = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "sun":
        return Sun
      case "cloud":
        return Cloud
      case "cloud-rain":
        return CloudRain
      case "cloud-snow":
        return CloudSnow
      default:
        return Cloud
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sistema Meteorológico</h1>
          <p className="text-muted-foreground">Pronósticos y análisis climático en tiempo real</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="campo-norte">Campo Norte</SelectItem>
              <SelectItem value="campo-sur">Campo Sur</SelectItem>
              <SelectItem value="campo-este">Campo Este</SelectItem>
              <SelectItem value="campo-oeste">Campo Oeste</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={refreshWeatherData} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Current Weather */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>{currentWeather.location}</span>
              </CardTitle>
              <CardDescription>{currentWeather.lastUpdated}</CardDescription>
            </div>
            <Badge variant="secondary">
              <Calendar className="w-3 h-3 mr-1" />
              En vivo
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Main Weather */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <currentWeather.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <div className="text-4xl font-bold">{currentWeather.temperature}°C</div>
                  <div className="text-muted-foreground">{currentWeather.condition}</div>
                  <div className="text-sm text-muted-foreground">Sensación: {currentWeather.feelsLike}°C</div>
                </div>
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-2 gap-4 md:col-span-2 lg:col-span-3">
              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Droplets className="w-5 h-5 text-chart-1" />
                <div>
                  <div className="text-sm text-muted-foreground">Humedad</div>
                  <div className="font-semibold">{currentWeather.humidity}%</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Wind className="w-5 h-5 text-chart-4" />
                <div>
                  <div className="text-sm text-muted-foreground">Viento</div>
                  <div className="font-semibold">
                    {currentWeather.windSpeed} km/h {currentWeather.windDirection}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Gauge className="w-5 h-5 text-chart-2" />
                <div>
                  <div className="text-sm text-muted-foreground">Presión</div>
                  <div className="font-semibold">{currentWeather.pressure} hPa</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Eye className="w-5 h-5 text-chart-3" />
                <div>
                  <div className="text-sm text-muted-foreground">Visibilidad</div>
                  <div className="font-semibold">{currentWeather.visibility} km</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forecasts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Hourly Forecast */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pronóstico por Horas</CardTitle>
              <CardDescription>Próximas 8 horas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                {hourlyForecast.map((hour, index) => {
                  const IconComponent = getWeatherIcon(hour.condition)
                  return (
                    <div key={index} className="text-center p-3 bg-muted/30 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-2">{hour.time}</div>
                      <div className="flex justify-center mb-2">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="font-semibold mb-1">{hour.temp}°C</div>
                      <div className="text-xs text-chart-3">{hour.rain}mm</div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Forecast */}
        <div>
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pronóstico 7 días</CardTitle>
              <CardDescription>Tendencia semanal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {weeklyForecast.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <day.icon className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">{day.day}</div>
                      <div className="text-sm text-muted-foreground">{day.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">
                      {day.high}°/{day.low}°
                    </div>
                    <div className="text-sm text-chart-3">{day.rain}%</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Weather Analytics */}
      <Tabs defaultValue="precipitation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="precipitation">Precipitación</TabsTrigger>
          <TabsTrigger value="temperature">Temperatura</TabsTrigger>
          <TabsTrigger value="wind">Viento</TabsTrigger>
          <TabsTrigger value="alerts">Alertas</TabsTrigger>
        </TabsList>

        <TabsContent value="precipitation" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Precipitación Diaria</CardTitle>
                <CardDescription>Últimos 7 días</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={precipitationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="precipitation" fill="hsl(var(--chart-3))" name="Precipitación (mm)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Precipitación Acumulada</CardTitle>
                <CardDescription>Tendencia semanal</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={precipitationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="accumulated"
                        stroke="hsl(var(--chart-3))"
                        fill="hsl(var(--chart-3))"
                        fillOpacity={0.3}
                        name="Acumulado (mm)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="temperature" className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Variación de Temperatura</CardTitle>
              <CardDescription>Máximas, mínimas y promedio</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="max"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      name="Máxima"
                    />
                    <Line type="monotone" dataKey="avg" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Promedio" />
                    <Line type="monotone" dataKey="min" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Mínima" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wind" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Rosa de Vientos</CardTitle>
                <CardDescription>Distribución direccional</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={windData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="frequency"
                        label={({ direction, frequency }) => `${direction}: ${frequency}%`}
                      >
                        {windData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Velocidad del Viento</CardTitle>
                <CardDescription>Por dirección</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={windData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="direction" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="speed" fill="hsl(var(--chart-4))" name="Velocidad (km/h)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="grid gap-4">
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-destructive">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Alerta de Tormenta Severa</span>
                </CardTitle>
                <CardDescription>Válida hasta las 18:00 de hoy</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Se esperan tormentas severas con vientos de hasta 80 km/h y granizo. Recomendamos suspender las
                  actividades de campo y proteger equipos sensibles.
                </p>
                <div className="mt-4 flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Wind className="w-4 h-4" />
                    <span>Vientos: 80 km/h</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CloudRain className="w-4 h-4" />
                    <span>Precipitación: 40-60mm</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-chart-4/20 bg-chart-4/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-chart-4">
                  <Thermometer className="w-5 h-5" />
                  <span>Aviso de Helada</span>
                </CardTitle>
                <CardDescription>Para mañana en la madrugada</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Temperaturas mínimas de -2°C esperadas entre las 05:00 y 07:00. Considere medidas de protección para
                  cultivos sensibles.
                </p>
                <div className="mt-4 flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Thermometer className="w-4 h-4" />
                    <span>Mínima: -2°C</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>05:00 - 07:00</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-accent">
                  <TrendingUp className="w-5 h-5" />
                  <span>Condiciones Favorables</span>
                </CardTitle>
                <CardDescription>Oportunidad de aplicación</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Condiciones ideales para aplicación de fertilizantes y pesticidas durante las próximas 48 horas.
                  Vientos calmos y sin precipitaciones.
                </p>
                <div className="mt-4 flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Wind className="w-4 h-4" />
                    <span>Vientos: 5-10 km/h</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CloudRain className="w-4 h-4" />
                    <span>Sin lluvia: 48h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
