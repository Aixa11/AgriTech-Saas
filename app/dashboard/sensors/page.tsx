"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Cpu,
  Battery,
  Wifi,
  WifiOff,
  Thermometer,
  Droplets,
  Zap,
  AlertTriangle,
  Settings,
  Plus,
  MapPin,
  Activity,
  RefreshCw,
  Bell,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

// Mock IoT sensor data
const sensors = [
  {
    id: "SOIL_001",
    name: "Sensor Humedad Norte",
    type: "soil_moisture",
    location: "Campo Norte - Zona A",
    coordinates: { lat: -34.6037, lon: -58.3816 },
    status: "online",
    battery: 87,
    signal: 95,
    lastReading: "2025-01-20T14:30:00Z",
    currentValue: 78,
    unit: "%",
    icon: Droplets,
    color: "hsl(var(--chart-1))",
    alerts: 0,
  },
  {
    id: "TEMP_002",
    name: "Sensor Temperatura Sur",
    type: "temperature",
    location: "Campo Sur - Zona B",
    coordinates: { lat: -34.6137, lon: -58.3916 },
    status: "online",
    battery: 92,
    signal: 88,
    lastReading: "2025-01-20T14:28:00Z",
    currentValue: 23.5,
    unit: "°C",
    icon: Thermometer,
    color: "hsl(var(--chart-2))",
    alerts: 1,
  },
  {
    id: "PH_003",
    name: "Sensor pH Este",
    type: "ph",
    location: "Campo Este - Zona C",
    coordinates: { lat: -34.5937, lon: -58.3716 },
    status: "warning",
    battery: 45,
    signal: 72,
    lastReading: "2025-01-20T14:25:00Z",
    currentValue: 6.8,
    unit: "pH",
    icon: Zap,
    color: "hsl(var(--chart-3))",
    alerts: 2,
  },
  {
    id: "SOIL_004",
    name: "Sensor Humedad Oeste",
    type: "soil_moisture",
    location: "Campo Oeste - Zona D",
    coordinates: { lat: -34.6237, lon: -58.4016 },
    status: "offline",
    battery: 12,
    signal: 0,
    lastReading: "2025-01-20T12:15:00Z",
    currentValue: 0,
    unit: "%",
    icon: Droplets,
    color: "hsl(var(--chart-4))",
    alerts: 3,
  },
  {
    id: "NPK_005",
    name: "Sensor Nutrientes Central",
    type: "nutrients",
    location: "Campo Central - Zona E",
    coordinates: { lat: -34.6037, lon: -58.3816 },
    status: "online",
    battery: 76,
    signal: 91,
    lastReading: "2025-01-20T14:32:00Z",
    currentValue: 85,
    unit: "ppm",
    icon: Cpu,
    color: "hsl(var(--chart-5))",
    alerts: 0,
  },
]

const sensorReadings = [
  { time: "10:00", SOIL_001: 75, TEMP_002: 22, PH_003: 6.9, NPK_005: 82 },
  { time: "11:00", SOIL_001: 76, TEMP_002: 23, PH_003: 6.8, NPK_005: 84 },
  { time: "12:00", SOIL_001: 77, TEMP_002: 24, PH_003: 6.7, NPK_005: 86 },
  { time: "13:00", SOIL_001: 78, TEMP_002: 25, PH_003: 6.8, NPK_005: 85 },
  { time: "14:00", SOIL_001: 78, TEMP_002: 23.5, PH_003: 6.8, NPK_005: 85 },
]

const alerts = [
  {
    id: 1,
    sensorId: "TEMP_002",
    type: "warning",
    message: "Temperatura por encima del rango óptimo",
    timestamp: "2025-01-20T14:15:00Z",
    severity: "medium",
  },
  {
    id: 2,
    sensorId: "PH_003",
    type: "warning",
    message: "Batería baja - requiere reemplazo",
    timestamp: "2025-01-20T13:45:00Z",
    severity: "high",
  },
  {
    id: 3,
    sensorId: "PH_003",
    type: "alert",
    message: "pH fuera del rango recomendado",
    timestamp: "2025-01-20T13:30:00Z",
    severity: "medium",
  },
  {
    id: 4,
    sensorId: "SOIL_004",
    type: "critical",
    message: "Sensor desconectado - sin comunicación",
    timestamp: "2025-01-20T12:15:00Z",
    severity: "critical",
  },
]

const chartConfig = {
  SOIL_001: {
    label: "Humedad Norte",
    color: "hsl(var(--chart-1))",
  },
  TEMP_002: {
    label: "Temperatura Sur",
    color: "hsl(var(--chart-2))",
  },
  PH_003: {
    label: "pH Este",
    color: "hsl(var(--chart-3))",
  },
  NPK_005: {
    label: "Nutrientes Central",
    color: "hsl(var(--chart-5))",
  },
}

export default function SensorsPage() {
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null)
  const [isAddSensorOpen, setIsAddSensorOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "text-green-500"
      case "warning":
        return "text-yellow-500"
      case "offline":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-100 text-green-800">En línea</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800">Advertencia</Badge>
      case "offline":
        return <Badge className="bg-red-100 text-red-800">Desconectado</Badge>
      default:
        return <Badge variant="secondary">Desconocido</Badge>
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-red-500 bg-red-50"
      case "high":
        return "border-orange-500 bg-orange-50"
      case "medium":
        return "border-yellow-500 bg-yellow-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const refreshSensors = async () => {
    setRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const onlineSensors = sensors.filter((s) => s.status === "online").length
  const totalAlerts = alerts.length
  const criticalAlerts = alerts.filter((a) => a.severity === "critical").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sensores IoT</h1>
          <p className="text-muted-foreground">Monitoreo y gestión de sensores de campo</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={refreshSensors} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            Actualizar
          </Button>
          <Dialog open={isAddSensorOpen} onOpenChange={setIsAddSensorOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Agregar Sensor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Sensor</DialogTitle>
                <DialogDescription>Configure un nuevo sensor IoT para su campo</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sensor-name">Nombre del Sensor</Label>
                  <Input id="sensor-name" placeholder="ej. Sensor Humedad Norte" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sensor-type">Tipo de Sensor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="soil_moisture">Humedad del Suelo</SelectItem>
                      <SelectItem value="temperature">Temperatura</SelectItem>
                      <SelectItem value="ph">pH del Suelo</SelectItem>
                      <SelectItem value="nutrients">Nutrientes (NPK)</SelectItem>
                      <SelectItem value="light">Luz Solar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sensor-location">Ubicación</Label>
                  <Input id="sensor-location" placeholder="ej. Campo Norte - Zona A" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="latitude">Latitud</Label>
                    <Input id="latitude" placeholder="-34.6037" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="longitude">Longitud</Label>
                    <Input id="longitude" placeholder="-58.3816" />
                  </div>
                </div>
                <Button className="w-full">Agregar Sensor</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sensores Activos</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{onlineSensors}</div>
            <p className="text-xs text-muted-foreground">de {sensors.length} sensores totales</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas Activas</CardTitle>
            <Bell className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{totalAlerts}</div>
            <p className="text-xs text-muted-foreground">{criticalAlerts} críticas</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batería Promedio</CardTitle>
            <Battery className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {Math.round(sensors.reduce((acc, s) => acc + s.battery, 0) / sensors.length)}%
            </div>
            <p className="text-xs text-muted-foreground">Estado general bueno</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cobertura de Red</CardTitle>
            <Wifi className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {Math.round(
                sensors.filter((s) => s.status !== "offline").reduce((acc, s) => acc + s.signal, 0) /
                  sensors.filter((s) => s.status !== "offline").length,
              )}
              %
            </div>
            <p className="text-xs text-muted-foreground">Señal promedio</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Vista General</TabsTrigger>
          <TabsTrigger value="sensors">Sensores</TabsTrigger>
          <TabsTrigger value="alerts">Alertas</TabsTrigger>
          <TabsTrigger value="analytics">Análisis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Sensor Map */}
            <div className="lg:col-span-2">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Mapa de Sensores</span>
                  </CardTitle>
                  <CardDescription>Ubicación y estado de todos los sensores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-muted/30 rounded-lg h-96 overflow-hidden">
                    {/* Simulated field map */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-green-50 to-green-100">
                      {/* Field boundaries */}
                      <div className="absolute inset-4 border-2 border-dashed border-green-300 rounded-lg">
                        {/* Sensor markers */}
                        {sensors.map((sensor, index) => (
                          <div
                            key={sensor.id}
                            className={`absolute w-4 h-4 rounded-full cursor-pointer transition-all hover:scale-125 ${
                              sensor.status === "online"
                                ? "bg-green-500 animate-pulse"
                                : sensor.status === "warning"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{
                              left: `${20 + (index % 3) * 30}%`,
                              top: `${20 + Math.floor(index / 3) * 25}%`,
                            }}
                            onClick={() => setSelectedSensor(sensor.id)}
                          >
                            <div className="absolute -top-8 -left-8 bg-card border border-border rounded-lg px-2 py-1 text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                              {sensor.name}
                              <br />
                              {sensor.currentValue}
                              {sensor.unit}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3">
                      <div className="text-xs font-medium mb-2">Estado</div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-xs">En línea</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="text-xs">Advertencia</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span className="text-xs">Desconectado</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Readings */}
            <div>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-accent" />
                    <span>Lecturas Recientes</span>
                  </CardTitle>
                  <CardDescription>Últimos valores registrados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sensors
                    .filter((s) => s.status === "online")
                    .slice(0, 4)
                    .map((sensor) => (
                      <div key={sensor.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <sensor.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{sensor.name}</div>
                            <div className="text-xs text-muted-foreground">{sensor.location}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">
                            {sensor.currentValue}
                            {sensor.unit}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(sensor.lastReading).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Real-time Chart */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Tendencias en Tiempo Real</CardTitle>
              <CardDescription>Lecturas de sensores durante las últimas 5 horas</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig}>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={sensorReadings}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="SOIL_001"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      name="Humedad Norte"
                    />
                    <Line
                      type="monotone"
                      dataKey="TEMP_002"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      name="Temperatura Sur"
                    />
                    <Line
                      type="monotone"
                      dataKey="PH_003"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      name="pH Este"
                    />
                    <Line
                      type="monotone"
                      dataKey="NPK_005"
                      stroke="hsl(var(--chart-5))"
                      strokeWidth={2}
                      name="Nutrientes Central"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sensors" className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Lista de Sensores</CardTitle>
              <CardDescription>Gestión y configuración de todos los sensores IoT</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sensor</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Valor Actual</TableHead>
                    <TableHead>Batería</TableHead>
                    <TableHead>Señal</TableHead>
                    <TableHead>Última Lectura</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sensors.map((sensor) => (
                    <TableRow key={sensor.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <sensor.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{sensor.name}</div>
                            <div className="text-sm text-muted-foreground">{sensor.id}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{sensor.location}</TableCell>
                      <TableCell>{getStatusBadge(sensor.status)}</TableCell>
                      <TableCell>
                        <div className="font-semibold">
                          {sensor.currentValue}
                          {sensor.unit}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Battery
                            className={`w-4 h-4 ${
                              sensor.battery > 50
                                ? "text-green-500"
                                : sensor.battery > 20
                                  ? "text-yellow-500"
                                  : "text-red-500"
                            }`}
                          />
                          <span>{sensor.battery}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {sensor.signal > 0 ? (
                            <Wifi className="w-4 h-4 text-green-500" />
                          ) : (
                            <WifiOff className="w-4 h-4 text-red-500" />
                          )}
                          <span>{sensor.signal}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(sensor.lastReading).toLocaleString()}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <span>Alertas del Sistema</span>
              </CardTitle>
              <CardDescription>Notificaciones y alertas de sensores</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle
                        className={`w-5 h-5 mt-0.5 ${
                          alert.severity === "critical"
                            ? "text-red-500"
                            : alert.severity === "high"
                              ? "text-orange-500"
                              : "text-yellow-500"
                        }`}
                      />
                      <div>
                        <div className="font-medium">{alert.message}</div>
                        <div className="text-sm text-muted-foreground">
                          Sensor: {sensors.find((s) => s.id === alert.sensorId)?.name} ({alert.sensorId})
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {new Date(alert.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        alert.severity === "critical"
                          ? "destructive"
                          : alert.severity === "high"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {alert.severity === "critical" ? "Crítico" : alert.severity === "high" ? "Alto" : "Medio"}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Distribución de Sensores</CardTitle>
                <CardDescription>Por tipo y estado</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["soil_moisture", "temperature", "ph", "nutrients"].map((type) => {
                    const typeSensors = sensors.filter((s) => s.type === type)
                    const onlineCount = typeSensors.filter((s) => s.status === "online").length
                    return (
                      <div key={type} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            {type === "soil_moisture" && <Droplets className="w-4 h-4 text-primary" />}
                            {type === "temperature" && <Thermometer className="w-4 h-4 text-primary" />}
                            {type === "ph" && <Zap className="w-4 h-4 text-primary" />}
                            {type === "nutrients" && <Cpu className="w-4 h-4 text-primary" />}
                          </div>
                          <div>
                            <div className="font-medium">
                              {type === "soil_moisture"
                                ? "Humedad del Suelo"
                                : type === "temperature"
                                  ? "Temperatura"
                                  : type === "ph"
                                    ? "pH del Suelo"
                                    : "Nutrientes"}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {onlineCount} de {typeSensors.length} activos
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{typeSensors.length}</div>
                          <div className="text-sm text-green-500">
                            {Math.round((onlineCount / typeSensors.length) * 100)}%
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Rendimiento del Sistema</CardTitle>
                <CardDescription>Métricas de operación</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Disponibilidad</span>
                      <span className="text-sm text-muted-foreground">98.5%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: "98.5%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Precisión de Datos</span>
                      <span className="text-sm text-muted-foreground">96.2%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "96.2%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Cobertura de Red</span>
                      <span className="text-sm text-muted-foreground">87.3%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: "87.3%" }}></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">24/7</div>
                        <div className="text-sm text-muted-foreground">Monitoreo</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-accent">5min</div>
                        <div className="text-sm text-muted-foreground">Frecuencia</div>
                      </div>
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
