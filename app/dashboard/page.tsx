"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Satellite,
  CloudRain,
  Thermometer,
  Droplets,
  TrendingUp,
  TrendingDown,
  MapPin,
  Calendar,
  Activity,
  AlertTriangle,
  CheckCircle,
  Zap,
  Leaf,
  BarChart3,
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
} from "recharts"

// Mock data for satellite and weather information
const moistureData = [
  { date: "2025-01-15", moisture: 65, temperature: 22, precipitation: 0 },
  { date: "2025-01-16", moisture: 68, temperature: 24, precipitation: 2 },
  { date: "2025-01-17", moisture: 72, temperature: 26, precipitation: 8 },
  { date: "2025-01-18", moisture: 75, temperature: 25, precipitation: 12 },
  { date: "2025-01-19", moisture: 78, temperature: 23, precipitation: 5 },
  { date: "2025-01-20", moisture: 74, temperature: 21, precipitation: 0 },
  { date: "2025-01-21", moisture: 71, temperature: 20, precipitation: 0 },
]

const irrigationData = [
  { zone: "Zona A", recommended: 45, current: 60, efficiency: 85 },
  { zone: "Zona B", recommended: 38, current: 42, efficiency: 92 },
  { zone: "Zona C", recommended: 52, current: 48, efficiency: 78 },
  { zone: "Zona D", recommended: 41, current: 55, efficiency: 88 },
]

const chartConfig = {
  moisture: {
    label: "Humedad del Suelo",
    color: "hsl(var(--chart-1))",
  },
  temperature: {
    label: "Temperatura",
    color: "hsl(var(--chart-2))",
  },
  precipitation: {
    label: "Precipitación",
    color: "hsl(var(--chart-3))",
  },
}

export default function DashboardPage() {
  const [selectedField, setSelectedField] = useState("campo-norte")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Satellite className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">AgroSat Dashboard</h1>
                <p className="text-sm text-muted-foreground">Monitoreo en tiempo real</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="animate-pulse">
              <Activity className="w-3 h-3 mr-1" />
              En vivo
            </Badge>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Últimos 7 días
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Humedad Promedio</CardTitle>
              <Droplets className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">74%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 mr-1 text-accent" />
                +2.5% desde ayer
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Temperatura</CardTitle>
              <Thermometer className="h-4 w-4 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-2">23°C</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingDown className="w-3 h-3 mr-1 text-destructive" />
                -1.2°C desde ayer
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ahorro de Agua</CardTitle>
              <Leaf className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">28%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <CheckCircle className="w-3 h-3 mr-1 text-accent" />
                vs. método tradicional
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alertas Activas</CardTitle>
              <AlertTriangle className="h-4 w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-4">3</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <Zap className="w-3 h-3 mr-1" />2 críticas, 1 moderada
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Satellite Map */}
          <div className="lg:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Satellite className="w-5 h-5 text-primary" />
                      <span>Mapa Satelital de Humedad</span>
                    </CardTitle>
                    <CardDescription>Datos de NASA SMAP - Actualizado hace 2 horas</CardDescription>
                  </div>
                  <Badge variant="outline">
                    <MapPin className="w-3 h-3 mr-1" />
                    Campo Norte
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-muted/30 rounded-lg h-96 overflow-hidden">
                  {/* Simulated satellite map */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/30 to-chart-1/20">
                    <div className="absolute inset-4 grid grid-cols-8 grid-rows-6 gap-1">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-sm ${
                            i % 3 === 0 ? "bg-primary/40" : i % 3 === 1 ? "bg-accent/40" : "bg-chart-1/40"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Overlay with field markers */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-4 h-4 bg-primary rounded-full animate-pulse-glow"></div>
                      <div className="absolute -top-8 -left-8 bg-card border border-border rounded-lg px-2 py-1 text-xs whitespace-nowrap">
                        Zona A: 78% humedad
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3">
                    <div className="text-xs font-medium mb-2">Leyenda</div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-primary/60 rounded"></div>
                        <span className="text-xs">Alta humedad (70-90%)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-accent/60 rounded"></div>
                        <span className="text-xs">Media humedad (50-70%)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-chart-1/60 rounded"></div>
                        <span className="text-xs">Baja humedad (30-50%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <span>Resolución: 1km</span>
                    <span>Fuente: NASA SMAP</span>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver en pantalla completa
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weather Forecast */}
          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CloudRain className="w-5 h-5 text-chart-3" />
                  <span>Pronóstico 7 días</span>
                </CardTitle>
                <CardDescription>Predicciones meteorológicas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { day: "Hoy", temp: "23°C", rain: "5mm", humidity: "78%", icon: CloudRain },
                  { day: "Mañana", temp: "25°C", rain: "12mm", humidity: "82%", icon: CloudRain },
                  { day: "Miércoles", temp: "27°C", rain: "0mm", humidity: "65%", icon: Thermometer },
                  { day: "Jueves", temp: "26°C", rain: "2mm", humidity: "70%", icon: CloudRain },
                ].map((forecast, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <forecast.icon className="w-4 h-4 text-chart-3" />
                      <span className="font-medium">{forecast.day}</span>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-medium">{forecast.temp}</div>
                      <div className="text-muted-foreground">{forecast.rain}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-chart-4" />
                  <span>Recomendaciones IA</span>
                </CardTitle>
                <CardDescription>Sugerencias optimizadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
                    <div className="text-sm">
                      <div className="font-medium">Reducir riego 15%</div>
                      <div className="text-muted-foreground">Precipitaciones previstas en 48h</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-accent mt-0.5" />
                    <div className="text-sm">
                      <div className="font-medium">Monitorear Zona C</div>
                      <div className="text-muted-foreground">Humedad por debajo del óptimo</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-chart-1/10 border border-chart-1/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="w-4 h-4 text-chart-1 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-medium">Optimizar horarios</div>
                      <div className="text-muted-foreground">Riego nocturno más eficiente</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="trends" className="space-y-4">
          <TabsList>
            <TabsTrigger value="trends">Tendencias</TabsTrigger>
            <TabsTrigger value="irrigation">Riego</TabsTrigger>
            <TabsTrigger value="analytics">Análisis</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-4">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Humedad del Suelo - 7 días</CardTitle>
                  <CardDescription>Evolución de la humedad promedio</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={moistureData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area
                          type="monotone"
                          dataKey="moisture"
                          stroke="hsl(var(--chart-1))"
                          fill="hsl(var(--chart-1))"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Temperatura y Precipitación</CardTitle>
                  <CardDescription>Condiciones meteorológicas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={moistureData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="temperature" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                        <Line type="monotone" dataKey="precipitation" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="irrigation" className="space-y-4">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Eficiencia de Riego por Zona</CardTitle>
                <CardDescription>Comparación entre riego recomendado y actual</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={irrigationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="zone" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="recommended" fill="hsl(var(--primary))" name="Recomendado" />
                      <Bar dataKey="current" fill="hsl(var(--accent))" name="Actual" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <span>Rendimiento</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">+24%</div>
                  <p className="text-sm text-muted-foreground">Incremento vs. año anterior</p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Droplets className="w-5 h-5 text-accent" />
                    <span>Ahorro Hídrico</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent mb-2">1,250L</div>
                  <p className="text-sm text-muted-foreground">Ahorrados esta semana</p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Leaf className="w-5 h-5 text-chart-1" />
                    <span>Sostenibilidad</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-chart-1 mb-2">92%</div>
                  <p className="text-sm text-muted-foreground">Índice de eficiencia</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
