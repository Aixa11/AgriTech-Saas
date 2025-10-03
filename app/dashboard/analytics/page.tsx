"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  DollarSign,
  BarChart3,
  Target,
  Globe,
  Users,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Satellite,
  Activity,
  MapPin,
  AlertTriangle,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Pie,
  ScatterChart,
  Scatter,
} from "recharts"

// Datos de mercado y análisis financiero
const MARKET_DATA = {
  globalMarket: {
    size: 8.5, // Billion USD
    growth: 12.8, // % CAGR
    forecast2030: 18.7, // Billion USD
  },
  regionalData: [
    { region: "América Latina", market: 1.2, growth: 15.2, potential: "Alto" },
    { region: "América del Norte", market: 3.1, growth: 10.5, potential: "Medio" },
    { region: "Europa", market: 2.8, growth: 11.8, potential: "Alto" },
    { region: "Asia-Pacífico", market: 1.4, growth: 18.3, potential: "Muy Alto" },
  ],
  competitorAnalysis: [
    { name: "Climate Corp", marketShare: 28, revenue: 2.4, growth: 8.5 },
    { name: "John Deere", marketShare: 22, revenue: 1.9, growth: 12.1 },
    { name: "Trimble", marketShare: 15, revenue: 1.3, growth: 9.8 },
    { name: "AgroSat", marketShare: 8, revenue: 0.7, growth: 45.2 },
    { name: "Otros", marketShare: 27, revenue: 2.2, growth: 7.3 },
  ],
}

const FINANCIAL_PROJECTIONS = [
  { year: "2024", revenue: 0.7, users: 1200, arr: 0.6, churn: 8.5 },
  { year: "2025", revenue: 1.8, users: 3500, arr: 1.6, churn: 6.2 },
  { year: "2026", revenue: 4.2, users: 8200, arr: 3.8, churn: 4.8 },
  { year: "2027", revenue: 8.9, users: 15600, arr: 8.1, churn: 3.5 },
  { year: "2028", revenue: 16.5, users: 28400, arr: 15.2, churn: 2.8 },
]

const ROI_METRICS = [
  { metric: "Ahorro en Agua", value: "25-35%", impact: "$180/ha", color: "#3b82f6" },
  { metric: "Aumento Rendimiento", value: "15-25%", impact: "$320/ha", color: "#10b981" },
  { metric: "Reducción Costos", value: "12-18%", impact: "$150/ha", color: "#f59e0b" },
  { metric: "Eficiencia Operativa", value: "30-40%", impact: "$200/ha", color: "#8b5cf6" },
]

const CUSTOMER_SEGMENTS = [
  { segment: "Grandes Productores", size: 35, value: 450, growth: 12.5 },
  { segment: "Cooperativas", size: 28, value: 380, growth: 18.2 },
  { segment: "Medianos Productores", size: 25, value: 220, growth: 22.8 },
  { segment: "Agtech Startups", size: 12, value: 180, growth: 35.5 },
]

const INSAR_DATA = {
  terrainAnalysis: [
    { field: "Campo Norte", lat: -34.2156, lon: -58.9876, deformation: -2.3, stability: "Estable", risk: "Bajo" },
    { field: "Campo Centro", lat: -34.2234, lon: -58.9654, deformation: -5.8, stability: "Moderado", risk: "Medio" },
    { field: "Campo Sur", lat: -34.2398, lon: -58.9432, deformation: -1.2, stability: "Estable", risk: "Bajo" },
    { field: "Campo Este", lat: -34.2087, lon: -58.9123, deformation: -8.4, stability: "Inestable", risk: "Alto" },
    { field: "Campo Oeste", lat: -34.2456, lon: -59.0123, deformation: -3.1, stability: "Estable", risk: "Bajo" },
  ],
  temporalData: [
    { date: "2024-01", deformation: -1.2, precipitation: 85, soilMoisture: 68 },
    { date: "2024-02", deformation: -2.1, precipitation: 92, soilMoisture: 72 },
    { date: "2024-03", deformation: -2.8, precipitation: 78, soilMoisture: 65 },
    { date: "2024-04", deformation: -3.5, precipitation: 45, soilMoisture: 58 },
    { date: "2024-05", deformation: -4.2, precipitation: 32, soilMoisture: 52 },
    { date: "2024-06", deformation: -3.9, precipitation: 28, soilMoisture: 48 },
    { date: "2024-07", deformation: -3.1, precipitation: 35, soilMoisture: 51 },
    { date: "2024-08", deformation: -2.4, precipitation: 58, soilMoisture: 59 },
  ],
  riskAssessment: {
    lowRisk: 60,
    mediumRisk: 25,
    highRisk: 15,
  },
  economicImpact: [
    { category: "Prevención Subsidencia", savings: 45000, description: "Detección temprana de hundimientos" },
    { category: "Optimización Riego", savings: 32000, description: "Ajuste basado en deformación del suelo" },
    { category: "Mantenimiento Infraestructura", savings: 28000, description: "Monitoreo de canales y sistemas" },
    { category: "Seguros Agrícolas", savings: 18000, description: "Reducción de primas por monitoreo" },
  ],
}

export default function AnalyticsPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("5y")

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Análisis de Mercado & BI</h1>
          <p className="text-muted-foreground">
            Inteligencia de negocio y análisis competitivo para agricultura de precisión
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exportar Reporte
          </Button>
          <Badge variant="secondary">
            <Calendar className="w-3 h-3 mr-1" />
            Actualizado hoy
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="market" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="market">Análisis de Mercado</TabsTrigger>
          <TabsTrigger value="financial">Proyecciones Financieras</TabsTrigger>
          <TabsTrigger value="roi">ROI & Métricas</TabsTrigger>
          <TabsTrigger value="competitive">Análisis Competitivo</TabsTrigger>
          <TabsTrigger value="insar">Monitoreo InSAR</TabsTrigger>
        </TabsList>

        {/* Market Analysis Tab */}
        <TabsContent value="market" className="space-y-6">
          {/* Market Overview */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mercado Global</CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${MARKET_DATA.globalMarket.size}B</div>
                <p className="text-xs text-muted-foreground">Agricultura de Precisión 2024</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-500">+{MARKET_DATA.globalMarket.growth}% CAGR</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Proyección 2030</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${MARKET_DATA.globalMarket.forecast2030}B</div>
                <p className="text-xs text-muted-foreground">Mercado Total Direccionable</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-blue-500" />
                  <span className="text-xs text-blue-500">120% crecimiento</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Oportunidad LatAm</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$1.2B</div>
                <p className="text-xs text-muted-foreground">Mercado América Latina</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-orange-500">+15.2% CAGR</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Análisis Regional de Mercado</CardTitle>
              <CardDescription>Oportunidades de crecimiento por región geográfica</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {MARKET_DATA.regionalData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="font-medium">{region.region}</div>
                      <div className="text-sm text-muted-foreground">
                        Mercado: ${region.market}B | Crecimiento: +{region.growth}%
                      </div>
                    </div>
                    <Badge
                      variant={
                        region.potential === "Muy Alto"
                          ? "default"
                          : region.potential === "Alto"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {region.potential}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Segments */}
          <Card>
            <CardHeader>
              <CardTitle>Segmentos de Clientes</CardTitle>
              <CardDescription>Análisis de mercado por tipo de cliente objetivo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CUSTOMER_SEGMENTS}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="segment" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" name="Valor Promedio ($K)" />
                    <Bar dataKey="growth" fill="#10b981" name="Crecimiento (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Projections Tab */}
        <TabsContent value="financial" className="space-y-6">
          {/* Key Financial Metrics */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ARR Proyectado 2028</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${FINANCIAL_PROJECTIONS[4].arr}M</div>
                <p className="text-xs text-muted-foreground">Annual Recurring Revenue</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-500">2,433% crecimiento</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Usuarios 2028</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{FINANCIAL_PROJECTIONS[4].users}K</div>
                <p className="text-xs text-muted-foreground">Usuarios activos totales</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-blue-500" />
                  <span className="text-xs text-blue-500">2,267% crecimiento</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{FINANCIAL_PROJECTIONS[4].churn}%</div>
                <p className="text-xs text-muted-foreground">Tasa de abandono mensual</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowDownRight className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-500">-67% vs 2024</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Valuación</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$120M</div>
                <p className="text-xs text-muted-foreground">Valuación estimada 2028</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-purple-500" />
                  <span className="text-xs text-purple-500">8x ARR múltiple</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Projections Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Proyecciones de Ingresos</CardTitle>
              <CardDescription>Crecimiento proyectado de ingresos y usuarios (2024-2028)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={FINANCIAL_PROJECTIONS}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                      name="Ingresos ($M)"
                    />
                    <Area
                      type="monotone"
                      dataKey="arr"
                      stackId="2"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.6}
                      name="ARR ($M)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* User Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Crecimiento de Usuarios</CardTitle>
              <CardDescription>Proyección de base de usuarios y tasa de churn</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={FINANCIAL_PROJECTIONS}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="users"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      name="Usuarios"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="churn"
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Churn Rate (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ROI & Metrics Tab */}
        <TabsContent value="roi" className="space-y-6">
          {/* ROI Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROI_METRICS.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: metric.color }} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">Impacto: {metric.impact}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <ArrowUpRight className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-500">vs métodos tradicionales</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ROI Calculator */}
          <Card>
            <CardHeader>
              <CardTitle>Calculadora de ROI</CardTitle>
              <CardDescription>Retorno de inversión estimado para diferentes tamaños de operación</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className="text-center p-6 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">Pequeño</div>
                    <div className="text-sm text-muted-foreground mb-4">100-500 hectáreas</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Inversión anual:</span>
                        <span className="font-medium">$2,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ahorro estimado:</span>
                        <span className="font-medium text-green-600">$8,500</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>ROI:</span>
                        <span className="text-green-600">240%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-center p-6 border rounded-lg bg-primary/5">
                    <div className="text-2xl font-bold text-primary">Mediano</div>
                    <div className="text-sm text-muted-foreground mb-4">500-2000 hectáreas</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Inversión anual:</span>
                        <span className="font-medium">$8,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ahorro estimado:</span>
                        <span className="font-medium text-green-600">$32,000</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>ROI:</span>
                        <span className="text-green-600">276%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-center p-6 border rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">Grande</div>
                    <div className="text-sm text-muted-foreground mb-4">2000+ hectáreas</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Inversión anual:</span>
                        <span className="font-medium">$25,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ahorro estimado:</span>
                        <span className="font-medium text-green-600">$95,000</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>ROI:</span>
                        <span className="text-green-600">280%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Impact Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Métricas de Impacto Ambiental</CardTitle>
              <CardDescription>Beneficios ambientales y sostenibilidad</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-medium">Ahorro de Agua</div>
                      <div className="text-sm text-muted-foreground">Por hectárea/año</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">2,500L</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-medium">Reducción CO₂</div>
                      <div className="text-sm text-muted-foreground">Emisiones evitadas</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">1.2T</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div>
                      <div className="font-medium">Eficiencia Energética</div>
                      <div className="text-sm text-muted-foreground">Reducción consumo</div>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">18%</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div>
                      <div className="font-medium">Biodiversidad</div>
                      <div className="text-sm text-muted-foreground">Mejora del suelo</div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">+25%</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Competitive Analysis Tab */}
        <TabsContent value="competitive" className="space-y-6">
          {/* Market Share */}
          <Card>
            <CardHeader>
              <CardTitle>Participación de Mercado</CardTitle>
              <CardDescription>Análisis competitivo del mercado de agricultura de precisión</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={MARKET_DATA.competitorAnalysis}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="marketShare"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {MARKET_DATA.competitorAnalysis.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  {MARKET_DATA.competitorAnalysis.map((competitor, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <div>
                          <div className="font-medium">{competitor.name}</div>
                          <div className="text-sm text-muted-foreground">${competitor.revenue}B ingresos</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{competitor.marketShare}%</div>
                        <div
                          className={`text-sm ${
                            competitor.growth > 20
                              ? "text-green-600"
                              : competitor.growth > 10
                                ? "text-blue-600"
                                : "text-orange-600"
                          }`}
                        >
                          +{competitor.growth}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Competitive Positioning */}
          <Card>
            <CardHeader>
              <CardTitle>Posicionamiento Competitivo</CardTitle>
              <CardDescription>Ventajas competitivas y diferenciadores clave de AgroSat</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-green-600">Ventajas Competitivas</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Integración IA Avanzada</div>
                        <div className="text-sm text-muted-foreground">OpenAI GPT-4 para predicciones precisas</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Datos Satelitales Múltiples</div>
                        <div className="text-sm text-muted-foreground">NASA, CONAE y otras fuentes integradas</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Enfoque Regional</div>
                        <div className="text-sm text-muted-foreground">Especialización en América Latina</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Precio Competitivo</div>
                        <div className="text-sm text-muted-foreground">40% menor que competidores principales</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-orange-600">Áreas de Mejora</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Reconocimiento de Marca</div>
                        <div className="text-sm text-muted-foreground">
                          Menor awareness vs competidores establecidos
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Red de Distribución</div>
                        <div className="text-sm text-muted-foreground">Canales de venta en desarrollo</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                      <div>
                        <div className="font-medium">Recursos Financieros</div>
                        <div className="text-sm text-muted-foreground">Menor capacidad de inversión en I+D</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Growth Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Estrategia de Crecimiento</CardTitle>
              <CardDescription>Plan estratégico para capturar mayor participación de mercado</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 border rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Fase 1: Consolidación</h4>
                  <p className="text-sm text-muted-foreground">
                    Fortalecer posición en Argentina y expandir a Brasil y Chile
                  </p>
                  <div className="mt-4 text-xs text-muted-foreground">2024-2025 | Meta: 5% market share LatAm</div>
                </div>

                <div className="text-center p-6 border rounded-lg bg-primary/5">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Fase 2: Expansión</h4>
                  <p className="text-sm text-muted-foreground">Entrada a mercados de América del Norte y Europa</p>
                  <div className="mt-4 text-xs text-muted-foreground">2026-2027 | Meta: 3% market share global</div>
                </div>

                <div className="text-center p-6 border rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Fase 3: Liderazgo</h4>
                  <p className="text-sm text-muted-foreground">Posicionarse como líder en IA para agricultura</p>
                  <div className="mt-4 text-xs text-muted-foreground">2028+ | Meta: Top 3 global market share</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* InSAR Monitoring Tab */}
        <TabsContent value="insar" className="space-y-6">
          {/* InSAR Overview */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Campos Monitoreados</CardTitle>
                <Satellite className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{INSAR_DATA.terrainAnalysis.length}</div>
                <p className="text-xs text-muted-foreground">Zona Pampeana Argentina</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Activity className="w-3 h-3 text-blue-500" />
                  <span className="text-xs text-blue-500">Sentinel-1 SAR</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Deformación Promedio</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">-4.2mm</div>
                <p className="text-xs text-muted-foreground">Por año (subsidencia)</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowDownRight className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-orange-500">Dentro de parámetros</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Campos en Riesgo</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{INSAR_DATA.riskAssessment.highRisk}%</div>
                <p className="text-xs text-muted-foreground">Riesgo alto de subsidencia</p>
                <div className="flex items-center space-x-2 mt-2">
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-red-500">Requiere atención</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ahorro Anual</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$123K</div>
                <p className="text-xs text-muted-foreground">Por monitoreo InSAR</p>
                <div className="flex items-center space-x-2 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-500">ROI 340%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Terrain Deformation Map */}
          <Card>
            <CardHeader>
              <CardTitle>Mapa de Deformación del Terreno</CardTitle>
              <CardDescription>
                Análisis InSAR con PyGMTSAR - Zona Pampeana Argentina (Datos Sentinel-1)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={INSAR_DATA.terrainAnalysis}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="lon" name="Longitud" />
                      <YAxis dataKey="lat" name="Latitud" />
                      <Tooltip
                        cursor={{ strokeDasharray: "3 3" }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload
                            return (
                              <div className="bg-white p-3 border rounded-lg shadow-lg">
                                <p className="font-medium">{data.field}</p>
                                <p className="text-sm">Deformación: {data.deformation}mm/año</p>
                                <p className="text-sm">Estabilidad: {data.stability}</p>
                                <p className="text-sm">Riesgo: {data.risk}</p>
                              </div>
                            )
                          }
                          return null
                        }}
                      />
                      <Scatter
                        dataKey="deformation"
                        fill={(entry) => {
                          const deformation = Math.abs(entry.deformation)
                          if (deformation > 7) return "#ef4444"
                          if (deformation > 4) return "#f59e0b"
                          return "#10b981"
                        }}
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Estado de Campos Monitoreados</h4>
                  {INSAR_DATA.terrainAnalysis.map((field, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{field.field}</div>
                          <div className="text-sm text-muted-foreground">
                            {field.lat.toFixed(4)}, {field.lon.toFixed(4)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{field.deformation}mm/año</div>
                        <Badge
                          variant={
                            field.risk === "Alto" ? "destructive" : field.risk === "Medio" ? "secondary" : "default"
                          }
                        >
                          {field.risk}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Temporal Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Análisis Temporal de Deformación</CardTitle>
              <CardDescription>
                Correlación entre deformación del terreno, precipitación y humedad del suelo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={INSAR_DATA.temporalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="deformation"
                      stroke="#ef4444"
                      strokeWidth={3}
                      name="Deformación (mm)"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="precipitation"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Precipitación (mm)"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="soilMoisture"
                      stroke="#10b981"
                      strokeWidth={2}
                      name="Humedad Suelo (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Risk Assessment */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Evaluación de Riesgos</CardTitle>
                <CardDescription>Distribución de riesgos por subsidencia del terreno</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: "Riesgo Bajo", value: INSAR_DATA.riskAssessment.lowRisk, fill: "#10b981" },
                          { name: "Riesgo Medio", value: INSAR_DATA.riskAssessment.mediumRisk, fill: "#f59e0b" },
                          { name: "Riesgo Alto", value: INSAR_DATA.riskAssessment.highRisk, fill: "#ef4444" },
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      />
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Impacto Económico InSAR</CardTitle>
                <CardDescription>Ahorros generados por monitoreo de deformación</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {INSAR_DATA.economicImpact.map((impact, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{impact.category}</div>
                        <div className="text-xs text-muted-foreground">{impact.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">${impact.savings.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">por año</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* PyGMTSAR Integration Info */}
          <Card>
            <CardHeader>
              <CardTitle>Tecnología PyGMTSAR</CardTitle>
              <CardDescription>Integración avanzada de análisis InSAR para agricultura de precisión</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 border rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Satellite className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Datos Sentinel-1</h4>
                  <p className="text-sm text-muted-foreground">
                    Procesamiento automático de imágenes SAR con revisita de 6 días
                  </p>
                </div>

                <div className="text-center p-6 border rounded-lg bg-primary/5">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Activity className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Análisis SBAS</h4>
                  <p className="text-sm text-muted-foreground">
                    Small Baseline Subset para series temporales de deformación
                  </p>
                </div>

                <div className="text-center p-6 border rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Precisión Milimétrica</h4>
                  <p className="text-sm text-muted-foreground">
                    Detección de movimientos del terreno con precisión sub-centimétrica
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
