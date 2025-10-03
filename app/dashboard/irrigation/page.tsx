"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Droplets,
  Brain,
  Zap,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  Target,
  Settings,
  Play,
  AlertCircle,
  CheckCircle,
  Lightbulb,
} from "lucide-react"
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

// Mock AI recommendations data
const aiRecommendations = [
  {
    id: 1,
    zone: "Zona Norte",
    priority: "high",
    action: "Reducir riego 20%",
    reason: "Precipitaciones previstas en 24h (15mm). Humedad del suelo óptima (78%).",
    waterSaving: 450,
    confidence: 92,
    timeframe: "Próximas 24 horas",
    status: "pending",
  },
  {
    id: 2,
    zone: "Zona Sur",
    priority: "medium",
    action: "Mantener programa actual",
    reason: "Condiciones estables. Temperatura y humedad dentro de rangos óptimos.",
    waterSaving: 0,
    confidence: 87,
    timeframe: "Próximos 3 días",
    status: "active",
  },
  {
    id: 3,
    zone: "Zona Este",
    priority: "high",
    action: "Aumentar riego 15%",
    reason: "Temperatura elevada (32°C) y baja humedad del suelo (45%). Sin lluvia prevista.",
    waterSaving: -200,
    confidence: 95,
    timeframe: "Inmediato",
    status: "pending",
  },
  {
    id: 4,
    zone: "Zona Oeste",
    priority: "low",
    action: "Programar riego nocturno",
    reason: "Optimización de eficiencia. Menor evaporación durante horas nocturnas.",
    waterSaving: 180,
    confidence: 89,
    timeframe: "Esta noche",
    status: "scheduled",
  },
]

const irrigationSchedule = [
  { zone: "Zona Norte", time: "06:00", duration: 45, status: "completed", efficiency: 92 },
  { zone: "Zona Sur", time: "06:30", duration: 60, status: "active", efficiency: 88 },
  { zone: "Zona Este", time: "07:00", duration: 75, status: "pending", efficiency: 85 },
  { zone: "Zona Oeste", time: "22:00", duration: 50, status: "scheduled", efficiency: 94 },
]

const waterUsageData = [
  { date: "15 Ene", traditional: 1200, ai_optimized: 850, savings: 350 },
  { date: "16 Ene", traditional: 1150, ai_optimized: 820, savings: 330 },
  { date: "17 Ene", traditional: 1300, ai_optimized: 900, savings: 400 },
  { date: "18 Ene", traditional: 1100, ai_optimized: 780, savings: 320 },
  { date: "19 Ene", traditional: 1250, ai_optimized: 870, savings: 380 },
  { date: "20 Ene", traditional: 1180, ai_optimized: 840, savings: 340 },
  { date: "21 Ene", traditional: 1220, ai_optimized: 860, savings: 360 },
]

const efficiencyMetrics = [
  { metric: "Ahorro de Agua", value: 28, unit: "%", trend: "up" },
  { metric: "Eficiencia Energética", value: 22, unit: "%", trend: "up" },
  { metric: "Rendimiento de Cultivos", value: 15, unit: "%", trend: "up" },
  { metric: "Reducción de Costos", value: 35, unit: "%", trend: "up" },
]

const zoneOptimization = [
  { zone: "Norte", current: 85, optimal: 92, potential: 7 },
  { zone: "Sur", current: 78, optimal: 88, potential: 10 },
  { zone: "Este", current: 72, optimal: 90, potential: 18 },
  { zone: "Oeste", current: 88, optimal: 94, potential: 6 },
]

const chartConfig = {
  traditional: {
    label: "Riego Tradicional",
    color: "hsl(var(--chart-1))",
  },
  ai_optimized: {
    label: "IA Optimizada",
    color: "hsl(var(--primary))",
  },
  savings: {
    label: "Ahorro",
    color: "hsl(var(--accent))",
  },
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"]

export default function IrrigationPage() {
  const [autoMode, setAutoMode] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [aiInsights, setAiInsights] = useState<string>("")

  const generateAIInsights = async () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const insights = `Basado en el análisis de datos satelitales, sensores IoT y pronósticos climáticos:

• **Optimización Inmediata**: Reducir riego en Zona Norte 20% debido a precipitaciones previstas
• **Eficiencia Energética**: Programar riegos nocturnos para reducir evaporación 15%
• **Predicción de Rendimiento**: Incremento esperado del 18% con las recomendaciones actuales
• **Ahorro Hídrico**: Potencial de ahorro de 1,250L en los próximos 7 días

**Recomendación Principal**: Implementar riego diferenciado por zonas basado en microclimas detectados por satélite.`

    setAiInsights(insights)
    setIsAnalyzing(false)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-500 bg-red-50 border-red-200"
      case "medium":
        return "text-yellow-500 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-500 bg-green-50 border-green-200"
      default:
        return "text-gray-500 bg-gray-50 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "active":
        return <Play className="w-4 h-4 text-blue-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "scheduled":
        return <Calendar className="w-4 h-4 text-purple-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sistema de Riego Inteligente</h1>
          <p className="text-muted-foreground">Recomendaciones impulsadas por inteligencia artificial</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Label htmlFor="auto-mode">Modo Automático</Label>
            <Switch id="auto-mode" checked={autoMode} onCheckedChange={setAutoMode} />
          </div>
          <Button onClick={generateAIInsights} disabled={isAnalyzing}>
            <Brain className={`w-4 h-4 mr-2 ${isAnalyzing ? "animate-pulse" : ""}`} />
            {isAnalyzing ? "Analizando..." : "Generar Insights IA"}
          </Button>
        </div>
      </div>

      {/* AI Status Banner */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Sistema IA Activo</div>
                <div className="text-sm text-muted-foreground">
                  Analizando datos en tiempo real • Última actualización: hace 5 minutos
                </div>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800">
              <Zap className="w-3 h-3 mr-1" />
              Optimizando
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {efficiencyMetrics.map((metric, index) => (
          <Card key={index} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
              {metric.trend === "up" ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {metric.value}
                {metric.unit}
              </div>
              <p className="text-xs text-muted-foreground">vs. método tradicional</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="recommendations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recommendations">Recomendaciones IA</TabsTrigger>
          <TabsTrigger value="schedule">Programación</TabsTrigger>
          <TabsTrigger value="analytics">Análisis</TabsTrigger>
          <TabsTrigger value="optimization">Optimización</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* AI Recommendations */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    <span>Recomendaciones Inteligentes</span>
                  </CardTitle>
                  <CardDescription>Sugerencias basadas en análisis de IA</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiRecommendations.map((rec) => (
                    <div key={rec.id} className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="font-semibold">{rec.zone}</div>
                          <div className="text-sm opacity-75">{rec.timeframe}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{rec.confidence}% confianza</Badge>
                          <Badge
                            variant={
                              rec.priority === "high"
                                ? "destructive"
                                : rec.priority === "medium"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {rec.priority === "high" ? "Alta" : rec.priority === "medium" ? "Media" : "Baja"}
                          </Badge>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="font-medium text-lg">{rec.action}</div>
                        <div className="text-sm mt-1">{rec.reason}</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <Droplets className="w-4 h-4" />
                            <span>
                              {rec.waterSaving > 0 ? "+" : ""}
                              {rec.waterSaving}L
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="w-4 h-4" />
                            <span>{rec.confidence}% precisión</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Rechazar
                          </Button>
                          <Button size="sm">Aplicar</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <div>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-accent" />
                    <span>Insights de IA</span>
                  </CardTitle>
                  <CardDescription>Análisis inteligente de patrones</CardDescription>
                </CardHeader>
                <CardContent>
                  {aiInsights ? (
                    <div className="space-y-3 text-sm">
                      {aiInsights.split("\n").map((line, index) => (
                        <div
                          key={index}
                          className={line.startsWith("•") ? "ml-2" : line.startsWith("**") ? "font-semibold" : ""}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Haz clic en "Generar Insights IA" para obtener análisis inteligente
                      </p>
                      <Button onClick={generateAIInsights} disabled={isAnalyzing}>
                        {isAnalyzing ? "Analizando..." : "Generar Análisis"}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Current Schedule */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Programación Actual</span>
                </CardTitle>
                <CardDescription>Horarios de riego por zona</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {irrigationSchedule.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(schedule.status)}
                      <div>
                        <div className="font-medium">{schedule.zone}</div>
                        <div className="text-sm text-muted-foreground">
                          {schedule.time} • {schedule.duration} min
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{schedule.efficiency}%</div>
                      <div className="text-sm text-muted-foreground">eficiencia</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Schedule Optimization */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-accent" />
                  <span>Optimización de Horarios</span>
                </CardTitle>
                <CardDescription>Ajustes recomendados por IA</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Duración Base (minutos)</Label>
                    <span className="text-sm text-muted-foreground">60</span>
                  </div>
                  <Slider defaultValue={[60]} max={120} min={15} step={5} className="w-full" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Frecuencia (días)</Label>
                    <span className="text-sm text-muted-foreground">2</span>
                  </div>
                  <Slider defaultValue={[2]} max={7} min={1} step={1} className="w-full" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Hora de Inicio</Label>
                    <span className="text-sm text-muted-foreground">06:00</span>
                  </div>
                  <Slider defaultValue={[6]} max={23} min={0} step={1} className="w-full" />
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium">Riego Inteligente</div>
                      <div className="text-sm text-muted-foreground">Ajuste automático basado en condiciones</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Button className="w-full">Aplicar Optimización</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Water Usage Comparison */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Comparación de Uso de Agua</CardTitle>
                <CardDescription>Tradicional vs IA Optimizada</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={waterUsageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="traditional"
                        stackId="1"
                        stroke="hsl(var(--chart-1))"
                        fill="hsl(var(--chart-1))"
                        fillOpacity={0.6}
                        name="Tradicional"
                      />
                      <Area
                        type="monotone"
                        dataKey="ai_optimized"
                        stackId="2"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.6}
                        name="IA Optimizada"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Savings Breakdown */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Desglose de Ahorros</CardTitle>
                <CardDescription>Últimos 7 días</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={waterUsageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="savings" fill="hsl(var(--accent))" name="Ahorro (L)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Summary */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Resumen de Rendimiento</CardTitle>
              <CardDescription>Métricas clave del sistema de IA</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">2,450L</div>
                  <div className="text-sm text-muted-foreground">Agua ahorrada esta semana</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">$1,250</div>
                  <div className="text-sm text-muted-foreground">Ahorro en costos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-1 mb-2">94%</div>
                  <div className="text-sm text-muted-foreground">Precisión de predicciones</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-2 mb-2">18%</div>
                  <div className="text-sm text-muted-foreground">Mejora en rendimiento</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Zone Optimization */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Optimización por Zona</CardTitle>
                <CardDescription>Potencial de mejora identificado por IA</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {zoneOptimization.map((zone, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Zona {zone.zone}</span>
                      <span className="text-sm text-muted-foreground">
                        {zone.current}% → {zone.optimal}% (+{zone.potential}%)
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Progress value={zone.current} className="flex-1" />
                      <Progress value={zone.optimal} className="flex-1" />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Actual</span>
                      <span>Potencial</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Model Performance */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Rendimiento del Modelo IA</CardTitle>
                <CardDescription>Métricas de precisión y confiabilidad</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Precisión de Predicciones</span>
                    <span className="text-sm text-muted-foreground">94%</span>
                  </div>
                  <Progress value={94} className="w-full" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Confiabilidad del Modelo</span>
                    <span className="text-sm text-muted-foreground">91%</span>
                  </div>
                  <Progress value={91} className="w-full" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Tasa de Adopción</span>
                    <span className="text-sm text-muted-foreground">87%</span>
                  </div>
                  <Progress value={87} className="w-full" />
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">156</div>
                      <div className="text-sm text-muted-foreground">Recomendaciones aplicadas</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">98.2%</div>
                      <div className="text-sm text-muted-foreground">Tasa de éxito</div>
                    </div>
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
