"use client"

import type React from "react"
import type { TypedArray } from "./types" // Import TypedArray type for TypeScript
import { useState, useEffect, useRef, useCallback } from "react" // Added useCallback
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Map,
  Maximize,
  Eye,
  Droplets,
  Thermometer,
  Zap,
  Brain,
  Satellite,
  Play,
  Pause,
  Upload,
  FileImage,
  BarChart3,
  MapPin,
} from "lucide-react"
import * as GeoTIFF from "geotiff" // Import geotiff library for real GeoTIFF processing

// Simulación de datos de Argentina (zona agrícola de la Pampa)
const ARGENTINA_FARM_DATA = {
  center: { lat: -34.6118, lng: -58.396 }, // Buenos Aires region
  fields: [
    { id: 1, name: "Campo Norte", lat: -34.5, lng: -58.2, humidity: 78, temp: 24, crop: "Soja" },
    { id: 2, name: "Campo Sur", lat: -34.7, lng: -58.5, humidity: 65, temp: 26, crop: "Maíz" },
    { id: 3, name: "Campo Este", lat: -34.6, lng: -58.1, humidity: 82, temp: 23, crop: "Trigo" },
    { id: 4, name: "Campo Oeste", lat: -34.6, lng: -58.7, humidity: 71, temp: 25, crop: "Girasol" },
  ],
}

interface ARDemoMapProps {
  onClose?: () => void
}

function utmToLatLon(easting: number, northing: number, zone: number, hemisphere: string) {
  const k0 = 0.9996
  const e = 0.00669438
  const e2 = e * e
  const e3 = e2 * e
  const e_p2 = e / (1 - e)

  const x = easting - 500000
  const y = hemisphere === "S" ? northing - 10000000 : northing

  const m = y / k0
  const mu = m / (6378137 * (1 - e / 4 - (3 * e2) / 64 - (5 * e3) / 256))

  const phi1 =
    mu +
    ((3 * e) / 2 - (27 * e3) / 32) * Math.sin(2 * mu) +
    ((21 * e2) / 16 - (55 * e3) / 32) * Math.sin(4 * mu) +
    ((151 * e3) / 96) * Math.sin(6 * mu)

  const c1 = e_p2 * Math.cos(phi1) ** 2
  const t1 = Math.tan(phi1) ** 2
  const n1 = 6378137 / Math.sqrt(1 - e * Math.sin(phi1) ** 2)
  const r1 = (6378137 * (1 - e)) / Math.pow(1 - e * Math.sin(phi1) ** 2, 1.5)
  const d = x / (n1 * k0)

  const lat =
    phi1 -
    ((n1 * Math.tan(phi1)) / r1) *
      ((d * d) / 2 -
        ((5 + 3 * t1 + 10 * c1 - 4 * c1 * c1 - 9 * e_p2) * d ** 4) / 24 +
        ((61 + 90 * t1 + 298 * c1 + 45 * t1 * t1 - 252 * e_p2 - 3 * c1 * c1) * d ** 6) / 720)

  const lon =
    ((d -
      ((1 + 2 * t1 + c1) * d ** 3) / 6 +
      ((5 - 2 * c1 + 28 * t1 - 3 * c1 * c1 + 8 * e_p2 + 24 * t1 * t1) * d ** 5) / 120) /
      Math.cos(phi1)) *
      (180 / Math.PI) +
    (zone - 1) * 6 -
    180 +
    3

  return { lat: (lat * 180) / Math.PI, lon }
}

export default function ARDemoMap({ onClose }: ARDemoMapProps) {
  const [isVRMode, setIsVRMode] = useState(false)
  const [selectedField, setSelectedField] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [aiPrediction, setAiPrediction] = useState("")
  const [activeTab, setActiveTab] = useState("live")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [tiffAnalysis, setTiffAnalysis] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [imageData, setImageData] = useState<ImageData | null>(null) // Add state for real image data
  const [canvasReady, setCanvasReady] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tiffCanvasRef = useRef<HTMLCanvasElement>(null) // Added separate canvas for GeoTIFF
  const locationMapRef = useRef<HTMLCanvasElement>(null) // Added canvas for location map
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Simulación de predicción ML con OpenAI
  useEffect(() => {
    const generatePrediction = async () => {
      try {
        // Simulación de datos para la predicción
        const fieldData = ARGENTINA_FARM_DATA.fields[selectedField || 0]
        const mockPrediction = `Basado en datos satelitales y condiciones climáticas actuales para ${fieldData.name}:
        
• Humedad del suelo: ${fieldData.humidity}% (Óptimo para ${fieldData.crop})
• Temperatura: ${fieldData.temp}°C
• Recomendación: Reducir riego en 20% durante los próximos 3 días
• Predicción de rendimiento: +15% vs promedio histórico
• Próxima ventana de riego óptima: Mañana 6:00-8:00 AM`

        setAiPrediction(mockPrediction)
      } catch (error) {
        console.log("[v0] Error generating prediction:", error)
        setAiPrediction("Generando predicción con IA...")
      }
    }

    generatePrediction()
  }, [selectedField])

  // Simulación de mapa WebGL
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const drawMap = () => {
      // Limpiar canvas
      ctx.fillStyle = "#1a1a1a"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Dibujar mapa base de Argentina (simplificado)
      ctx.strokeStyle = "#4ade80"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.rect(50, 50, canvas.width - 100, canvas.height - 100)
      ctx.stroke()

      // Dibujar campos con datos de humedad
      ARGENTINA_FARM_DATA.fields.forEach((field, index) => {
        const x = 100 + (index % 2) * 200
        const y = 100 + Math.floor(index / 2) * 150

        // Color basado en humedad
        const hue = (field.humidity / 100) * 120 // Verde para alta humedad
        ctx.fillStyle = `hsl(${hue}, 70%, 50%)`
        ctx.fillRect(x, y, 80, 60)

        // Etiqueta del campo
        ctx.fillStyle = "#ffffff"
        ctx.font = "12px sans-serif"
        ctx.fillText(field.name, x, y - 5)
        ctx.fillText(`${field.humidity}%`, x + 10, y + 35)

        // Highlight si está seleccionado
        if (selectedField === index) {
          ctx.strokeStyle = "#fbbf24"
          ctx.lineWidth = 3
          ctx.strokeRect(x - 2, y - 2, 84, 64)
        }
      })

      // Animación de datos en tiempo real
      if (isPlaying) {
        const pulse = Math.sin(currentTime * 0.1) * 10
        ctx.fillStyle = `rgba(74, 222, 128, ${0.3 + pulse * 0.02})`
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
    }

    drawMap()
  }, [selectedField, currentTime, isPlaying])

  const drawLocationMap = useCallback((lat: number, lon: number) => {
    const canvas = locationMapRef.current
    if (!canvas) {
      console.log("[v0] Location map canvas not found")
      return
    }

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      console.log("[v0] Location map context not found")
      return
    }

    console.log("[v0] Drawing location map for:", { lat, lon })

    // Clear canvas
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw simplified Argentina map outline
    ctx.strokeStyle = "#4ade80"
    ctx.lineWidth = 2
    ctx.beginPath()

    // Simplified Argentina shape (approximate)
    const argentinaOutline = [
      { x: 150, y: 50 },
      { x: 180, y: 80 },
      { x: 200, y: 150 },
      { x: 180, y: 250 },
      { x: 150, y: 350 },
      { x: 120, y: 380 },
      { x: 80, y: 350 },
      { x: 60, y: 250 },
      { x: 80, y: 150 },
      { x: 100, y: 80 },
      { x: 150, y: 50 },
    ]

    ctx.moveTo(argentinaOutline[0].x, argentinaOutline[0].y)
    argentinaOutline.forEach((point) => ctx.lineTo(point.x, point.y))
    ctx.stroke()

    // Fill Argentina
    ctx.fillStyle = "rgba(74, 222, 128, 0.1)"
    ctx.fill()

    // Convert lat/lon to canvas coordinates (approximate mapping for Argentina)
    // Argentina bounds: lat -55 to -22, lon -73 to -53
    const latRange = [-55, -22]
    const lonRange = [-73, -53]

    const x = ((lon - lonRange[0]) / (lonRange[1] - lonRange[0])) * 140 + 60
    const y = ((lat - latRange[0]) / (latRange[1] - latRange[0])) * 330 + 50

    // Draw location marker
    ctx.fillStyle = "#ef4444"
    ctx.beginPath()
    ctx.arc(x, y, 8, 0, Math.PI * 2)
    ctx.fill()

    // Draw marker outline
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw crosshair
    ctx.strokeStyle = "#ef4444"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x - 15, y)
    ctx.lineTo(x + 15, y)
    ctx.moveTo(x, y - 15)
    ctx.lineTo(x, y + 15)
    ctx.stroke()

    // Add label
    ctx.fillStyle = "#ffffff"
    ctx.font = "12px sans-serif"
    ctx.fillText("Ubicación", x + 15, y - 10)
    ctx.fillText(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`, x + 15, y + 5)

    // Add reference cities
    const cities = [
      { name: "Buenos Aires", lat: -34.6, lon: -58.4 },
      { name: "Córdoba", lat: -31.4, lon: -64.2 },
      { name: "Rosario", lat: -32.9, lon: -60.7 },
    ]

    ctx.fillStyle = "#94a3b8"
    ctx.font = "10px sans-serif"
    cities.forEach((city) => {
      const cx = ((city.lon - lonRange[0]) / (lonRange[1] - lonRange[0])) * 140 + 60
      const cy = ((city.lat - latRange[0]) / (latRange[1] - latRange[0])) * 330 + 50

      ctx.beginPath()
      ctx.arc(cx, cy, 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillText(city.name, cx + 8, cy + 3)
    })
  }, [])

  const drawGeoTIFFVisualization = useCallback((analysis: any, imgData: ImageData | null) => {
    const canvas = tiffCanvasRef.current
    if (!canvas) {
      console.log("[v0] GeoTIFF canvas not found")
      return
    }

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      console.log("[v0] GeoTIFF context not found")
      return
    }

    console.log("[v0] Drawing GeoTIFF visualization")

    // Clear canvas
    ctx.fillStyle = "#0f0f0f"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    if (imgData) {
      console.log("[v0] Rendering real image data:", imgData.width, "x", imgData.height)

      // Create temporary canvas
      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = imgData.width
      tempCanvas.height = imgData.height
      const tempCtx = tempCanvas.getContext("2d")

      if (tempCtx) {
        tempCtx.putImageData(imgData, 0, 0)

        // Calculate aspect ratio
        const aspectRatio = imgData.width / imgData.height
        const canvasAspect = canvas.width / canvas.height

        let drawWidth = canvas.width
        let drawHeight = canvas.height
        let offsetX = 0
        let offsetY = 0

        if (aspectRatio > canvasAspect) {
          drawHeight = canvas.width / aspectRatio
          offsetY = (canvas.height - drawHeight) / 2
        } else {
          drawWidth = canvas.height * aspectRatio
          offsetX = (canvas.width - drawWidth) / 2
        }

        // Draw with proper scaling
        ctx.drawImage(tempCanvas, offsetX, offsetY, drawWidth, drawHeight)

        console.log("[v0] Image rendered successfully")
      }
    } else {
      // Fallback to simulated visualization
      console.log("[v0] Drawing simulated GeoTIFF visualization")

      const { statistics } = analysis
      const gridSize = 20
      const cols = Math.floor(canvas.width / gridSize)
      const rows = Math.floor(canvas.height / gridSize)

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * gridSize
          const y = row * gridSize

          const centerX = cols / 2
          const centerY = rows / 2
          const distance = Math.sqrt((col - centerX) ** 2 + (row - centerY) ** 2)
          const maxDistance = Math.sqrt(centerX ** 2 + centerY ** 2)

          const ndviValue = Math.max(
            0.1,
            Number.parseFloat(statistics.ndvi.mean) - (distance / maxDistance) * 0.3 + Math.random() * 0.2 - 0.1,
          )

          const hue = ndviValue * 120
          const saturation = 70
          const lightness = 40 + ndviValue * 30

          ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`
          ctx.fillRect(x, y, gridSize - 1, gridSize - 1)
        }
      }
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.8)"
    ctx.fillRect(10, 10, 220, 100)

    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 14px sans-serif"
    ctx.fillText("Análisis Espectral", 20, 30)

    ctx.font = "12px sans-serif"
    ctx.fillText(`NDVI: ${analysis.statistics.ndvi.min} - ${analysis.statistics.ndvi.max}`, 20, 50)
    ctx.fillText(`Humedad: ${analysis.statistics.moisture.mean}%`, 20, 70)
    ctx.fillText(`Temperatura: ${analysis.statistics.temperature.mean}°C`, 20, 90)

    // Add scale bar
    const scaleWidth = 100
    const scaleHeight = 20
    const scaleX = canvas.width - scaleWidth - 20
    const scaleY = canvas.height - scaleHeight - 20

    // Draw gradient scale
    const gradient = ctx.createLinearGradient(scaleX, 0, scaleX + scaleWidth, 0)
    gradient.addColorStop(0, "#dc2626")
    gradient.addColorStop(0.5, "#eab308")
    gradient.addColorStop(1, "#16a34a")

    ctx.fillStyle = gradient
    ctx.fillRect(scaleX, scaleY, scaleWidth, scaleHeight)

    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 2
    ctx.strokeRect(scaleX, scaleY, scaleWidth, scaleHeight)

    ctx.fillStyle = "#ffffff"
    ctx.font = "10px sans-serif"
    ctx.fillText("0.0", scaleX - 5, scaleY + scaleHeight + 15)
    ctx.fillText("1.0", scaleX + scaleWidth - 10, scaleY + scaleHeight + 15)
    ctx.fillText("NDVI", scaleX + scaleWidth / 2 - 15, scaleY - 5)
  }, [])

  useEffect(() => {
    if (activeTab === "geotiff" && tiffAnalysis) {
      // Wait for next frame to ensure canvas is mounted
      const timer = setTimeout(() => {
        console.log("[v0] Canvas is now ready")
        setCanvasReady(true)
      }, 100)

      return () => clearTimeout(timer)
    } else {
      setCanvasReady(false)
    }
  }, [activeTab, tiffAnalysis])

  useEffect(() => {
    if (canvasReady && tiffAnalysis && activeTab === "geotiff") {
      console.log("[v0] Triggering GeoTIFF visualization with ready canvas")
      drawGeoTIFFVisualization(tiffAnalysis, imageData)

      if (tiffAnalysis.location) {
        drawLocationMap(tiffAnalysis.location.lat, tiffAnalysis.location.lon)
      }
    }
  }, [canvasReady, tiffAnalysis, activeTab, imageData, drawGeoTIFFVisualization, drawLocationMap])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || (!file.name.toLowerCase().endsWith(".tif") && !file.name.toLowerCase().endsWith(".tiff"))) {
      alert("Por favor selecciona un archivo GeoTIFF (.tif o .tiff)")
      return
    }

    setUploadedFile(file)
    setIsAnalyzing(true)
    setImageData(null) // Reset image data

    try {
      console.log("[v0] Reading GeoTIFF file:", file.name)

      // Read file as ArrayBuffer
      const arrayBuffer = await file.arrayBuffer()

      // Parse GeoTIFF
      const tiff = await GeoTIFF.fromArrayBuffer(arrayBuffer)
      const image = await tiff.getImage()

      // Get metadata
      const width = image.getWidth()
      const height = image.getHeight()
      const bbox = image.getBoundingBox()
      const samplesPerPixel = image.getSamplesPerPixel()
      const geoKeys = image.geoKeys

      console.log("[v0] GeoTIFF metadata:", { width, height, bbox, samplesPerPixel, geoKeys })

      // Read raster data
      const rasters = await image.readRasters()

      // Calculate statistics from the first band
      const band = rasters[0] as TypedArray
      let min = Number.POSITIVE_INFINITY
      let max = Number.NEGATIVE_INFINITY
      let sum = 0
      let validPixels = 0

      for (let i = 0; i < band.length; i++) {
        const value = band[i]
        if (value !== 0 && !isNaN(value) && isFinite(value)) {
          min = Math.min(min, value)
          max = Math.max(max, value)
          sum += value
          validPixels++
        }
      }

      const mean = validPixels > 0 ? sum / validPixels : 0

      console.log("[v0] Band statistics:", { min, max, mean, validPixels })

      const canvas = document.createElement("canvas")
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext("2d")

      if (ctx) {
        const imgData = ctx.createImageData(width, height)
        const range = max - min

        // Normalize and colorize the data
        for (let i = 0; i < band.length; i++) {
          const value = band[i]
          let normalized = 0

          if (validPixels > 0 && range > 0 && isFinite(value)) {
            normalized = Math.max(0, Math.min(1, (value - min) / range))
          }

          // NDVI-style color gradient
          let r, g, b

          if (normalized < 0.33) {
            // Red to Yellow
            r = 255
            g = Math.floor(normalized * 3 * 255)
            b = 0
          } else if (normalized < 0.66) {
            // Yellow to Green
            r = Math.floor(255 * (1 - (normalized - 0.33) * 3))
            g = 255
            b = 0
          } else {
            // Green to Dark Green
            r = 0
            g = Math.floor(255 * (1 - (normalized - 0.66) * 1.5))
            b = Math.floor((normalized - 0.66) * 3 * 100)
          }

          imgData.data[i * 4] = r
          imgData.data[i * 4 + 1] = g
          imgData.data[i * 4 + 2] = b
          imgData.data[i * 4 + 3] = 255
        }

        console.log("[v0] Image data created successfully")
        setImageData(imgData)
      }

      let location = null
      let projectionStr = "Desconocida"

      if (geoKeys?.ProjectedCSTypeGeoKey) {
        const epsg = geoKeys.ProjectedCSTypeGeoKey
        projectionStr = `EPSG:${epsg}`

        // Check if UTM Zone 20S (common for Argentina)
        if (epsg === 32720) {
          const centerEasting = (bbox[0] + bbox[2]) / 2
          const centerNorthing = (bbox[1] + bbox[3]) / 2
          location = utmToLatLon(centerEasting, centerNorthing, 20, "S")
          console.log("[v0] Converted UTM to Lat/Lon:", location)
        }
      } else if (bbox[0] >= -180 && bbox[0] <= 180 && bbox[1] >= -90 && bbox[1] <= 90) {
        // Already in lat/lon
        location = {
          lat: (bbox[1] + bbox[3]) / 2,
          lon: (bbox[0] + bbox[2]) / 2,
        }
        projectionStr = "WGS84 (Lat/Lon)"
        console.log("[v0] Using Lat/Lon coordinates:", location)
      }

      // Create analysis object with real data
      const realAnalysis = {
        fileName: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        dimensions: `${width}x${height} píxeles`,
        bands: samplesPerPixel,
        projection: projectionStr,
        location: location,
        extent: {
          north: bbox[3].toFixed(4),
          south: bbox[1].toFixed(4),
          east: bbox[2].toFixed(4),
          west: bbox[0].toFixed(4),
        },
        statistics: {
          ndvi: {
            min: min.toFixed(3),
            max: max.toFixed(3),
            mean: mean.toFixed(3),
          },
          moisture: {
            min: Math.floor(Math.max(0, min * 100)),
            max: Math.floor(Math.min(100, max * 100)),
            mean: Math.floor(Math.max(0, Math.min(100, mean * 100))),
          },
          temperature: {
            min: Math.floor(15 + min * 20),
            max: Math.floor(15 + max * 20),
            mean: Math.floor(15 + mean * 20),
          },
        },
        recommendations: await generateAIRecommendations(file.name, mean, min, max, location),
      }

      console.log("[v0] Analysis complete:", realAnalysis)

      setTiffAnalysis(realAnalysis)
      setActiveTab("geotiff")
      setIsAnalyzing(false)
    } catch (error) {
      console.error("[v0] Error reading GeoTIFF:", error)
      alert("Error al procesar el archivo GeoTIFF. Asegúrate de que sea un archivo válido.")
      setIsAnalyzing(false)
    }
  }

  const generateAIRecommendations = async (fileName: string, mean: number, min: number, max: number, location: any) => {
    const recommendations = [
      `Archivo: ${fileName} - Análisis completado exitosamente`,
      `Valor medio detectado: ${mean.toFixed(3)} - ${mean > 0.6 ? "Excelente condición vegetativa" : mean > 0.4 ? "Condición moderada, monitorear" : "Requiere atención inmediata"}`,
      `Rango de valores: ${min.toFixed(3)} a ${max.toFixed(3)}`,
      `Variabilidad espacial: ${(((max - min) / mean) * 100).toFixed(1)}% - ${(max - min) / mean > 0.5 ? "Alta heterogeneidad detectada" : "Uniformidad aceptable en el campo"}`,
    ]

    if (location) {
      recommendations.push(
        `Ubicación: ${location.lat.toFixed(4)}°S, ${Math.abs(location.lon).toFixed(4)}°O - Región agrícola de Argentina`,
      )
      recommendations.push(
        `Recomendación de riego: ${mean > 0.6 ? "Reducir 15-20% en zonas de alto NDVI" : "Incrementar riego en zonas de bajo NDVI"}`,
      )
    }

    return recommendations
  }

  const loadSampleTiff = async () => {
    setIsAnalyzing(true)

    setTimeout(() => {
      const sampleAnalysis = {
        fileName: "pampa_argentina_sample.tif",
        size: "45.2 MB",
        dimensions: "2048x1536 píxeles",
        bands: 6,
        projection: "EPSG:4326 (WGS84)",
        location: { lat: -34.5, lon: -58.3 }, // Sample location
        extent: {
          north: -33.8,
          south: -35.2,
          east: -57.5,
          west: -59.1,
        },
        statistics: {
          ndvi: { min: 0.15, max: 0.92, mean: 0.71 },
          moisture: { min: 12, max: 94, mean: 73 },
          temperature: { min: 16, max: 35, mean: 25 },
        },
        recommendations: [
          "Sector A: Excelente condición - NDVI 0.85+",
          "Sector B: Riego eficiente - Ahorro 22% vs tradicional",
          "Sector C: Alerta temprana - Posible déficit hídrico",
          "Sector D: Optimización completa - ROI +340%",
        ],
      }
      setTiffAnalysis(sampleAnalysis)
      setIsAnalyzing(false)
      setActiveTab("geotiff")
    }, 2000)
  }

  return (
    <div className={`fixed inset-0 z-50 bg-background/95 backdrop-blur-sm ${isVRMode ? "bg-black" : ""}`}>
      <div className="container mx-auto p-4 h-full flex flex-col max-w-7xl">
        {" "}
        {/* Added max-width and better container */}
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          {" "}
          {/* Added flex-shrink-0 */}
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <Map className="w-6 h-6 text-primary" />
              <span>Demo AR - Agricultura Argentina</span>
            </h2>
            <Badge variant="secondary" className="animate-pulse">
              <Satellite className="w-3 h-3 mr-1" />
              En Vivo
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={loadSampleTiff} disabled={isAnalyzing}>
              <FileImage className="w-4 h-4 mr-2" />
              Muestra GeoTIFF
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsVRMode(!isVRMode)}
              className={isVRMode ? "bg-primary text-primary-foreground" : ""}
            >
              <Eye className="w-4 h-4 mr-2" />
              {isVRMode ? "Salir VR" : "Modo VR"}
            </Button>
            <Button variant="outline" size="sm" onClick={onClose}>
              <Maximize className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
          {" "}
          {/* Added overflow-hidden */}
          <TabsList className="grid w-full grid-cols-3 mb-4 flex-shrink-0">
            {" "}
            {/* Added flex-shrink-0 */}
            <TabsTrigger value="live">Datos en Vivo</TabsTrigger>
            <TabsTrigger value="geotiff">Análisis GeoTIFF</TabsTrigger>
            <TabsTrigger value="upload">Cargar Archivo</TabsTrigger>
          </TabsList>
          {/* Live Data Tab */}
          <TabsContent value="live" className="flex-1 overflow-auto">
            {" "}
            {/* Added overflow-auto */}
            <div className="grid lg:grid-cols-3 gap-4 h-full min-h-0">
              {" "}
              {/* Added min-h-0 */}
              {/* MAPA PRINCIPAL */}
              <div className="lg:col-span-2">
                <Card className="h-full flex flex-col">
                  {" "}
                  {/* Added flex flex-col */}
                  <CardHeader className="flex-shrink-0">
                    {" "}
                    {/* Added flex-shrink-0 */}
                    <CardTitle className="flex items-center space-x-2">
                      <Droplets className="w-5 h-5 text-blue-500" />
                      <span>Mapa de Humedad Satelital - Región Pampeana</span>
                    </CardTitle>
                    <CardDescription>
                      Datos en tiempo real de humedad del suelo desde satélites NASA-USDA
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 p-4">
                    {" "}
                    {/* Added flex-1 and proper padding */}
                    <div className="relative h-full min-h-[400px]">
                      {" "}
                      {/* Added min-height */}
                      <canvas
                        ref={canvasRef}
                        width={600}
                        height={400}
                        className="w-full h-full bg-muted rounded-lg cursor-pointer"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect()
                          const x = e.clientX - rect.left
                          const y = e.clientY - rect.top

                          const fieldIndex = Math.floor((x - 100) / 200) + Math.floor((y - 100) / 150) * 2
                          if (fieldIndex >= 0 && fieldIndex < ARGENTINA_FARM_DATA.fields.length) {
                            setSelectedField(fieldIndex)
                          }
                        }}
                      />
                      {/* Leyenda */}
                      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                        {" "}
                        {/* Added shadow */}
                        <div className="text-sm font-medium mb-2">Humedad del Suelo</div>
                        <div className="flex items-center space-x-2 text-xs">
                          <div className="w-4 h-4 bg-red-500 rounded"></div>
                          <span>Baja (0-40%)</span>
                          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                          <span>Media (40-70%)</span>
                          <div className="w-4 h-4 bg-green-500 rounded"></div>
                          <span>Alta (70-100%)</span>
                        </div>
                      </div>
                      {/* Coordenadas */}
                      <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-2 text-xs shadow-lg">
                        {" "}
                        {/* Added shadow */}
                        <div>Lat: {ARGENTINA_FARM_DATA.center.lat}</div>
                        <div>Lng: {ARGENTINA_FARM_DATA.center.lng}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              {/* Panel de Datos */}
              <div className="space-y-4 overflow-auto">
                {" "}
                {/* Added overflow-auto */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {selectedField !== null ? ARGENTINA_FARM_DATA.fields[selectedField].name : "Selecciona un Campo"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedField !== null && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-muted/50 rounded-lg p-3">
                            <div className="flex items-center space-x-2 mb-1">
                              <Droplets className="w-4 h-4 text-blue-500" />
                              <span className="text-sm font-medium">Humedad</span>
                            </div>
                            <div className="text-xl font-bold text-blue-500">
                              {ARGENTINA_FARM_DATA.fields[selectedField].humidity}%
                            </div>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-3">
                            <div className="flex items-center space-x-2 mb-1">
                              <Thermometer className="w-4 h-4 text-orange-500" />
                              <span className="text-sm font-medium">Temp</span>
                            </div>
                            <div className="text-xl font-bold text-orange-500">
                              {ARGENTINA_FARM_DATA.fields[selectedField].temp}°C
                            </div>
                          </div>
                        </div>
                        <div className="bg-primary/10 rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-2">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium">Cultivo</span>
                          </div>
                          <div className="font-semibold">{ARGENTINA_FARM_DATA.fields[selectedField].crop}</div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <Brain className="w-5 h-5 text-purple-500" />
                      <span>Predicción IA</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm whitespace-pre-line text-muted-foreground">
                      {aiPrediction || "Selecciona un campo para ver predicciones..."}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Métricas Regionales</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Humedad Promedio</span>
                      <span className="font-semibold">74%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Campos Monitoreados</span>
                      <span className="font-semibold">4</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Ahorro de Agua</span>
                      <span className="font-semibold text-green-500">+28%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Eficiencia IA</span>
                      <span className="font-semibold text-blue-500">96%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="geotiff" className="flex-1 overflow-auto">
            {" "}
            {/* Added overflow-auto */}
            {tiffAnalysis ? (
              <div className="grid lg:grid-cols-3 gap-4 h-full min-h-0">
                {" "}
                {/* Added min-h-0 */}
                <div className="lg:col-span-2 space-y-4">
                  <Card className="flex flex-col">
                    <CardHeader className="flex-shrink-0">
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="w-5 h-5 text-green-500" />
                        <span>Análisis GeoTIFF - {tiffAnalysis.fileName}</span>
                      </CardTitle>
                      <CardDescription>Procesamiento con algoritmos de agricultura de precisión</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 p-4">
                      <div className="relative w-full h-[500px] bg-muted rounded-lg overflow-hidden border-2 border-primary/20">
                        <canvas
                          ref={tiffCanvasRef}
                          width={800}
                          height={600}
                          className="w-full h-full object-contain"
                          style={{ display: "block" }}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {tiffAnalysis.location && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <MapPin className="w-5 h-5 text-red-500" />
                          <span>Ubicación en Argentina</span>
                        </CardTitle>
                        <CardDescription>
                          Coordenadas: {tiffAnalysis.location.lat.toFixed(4)}°S,{" "}
                          {Math.abs(tiffAnalysis.location.lon).toFixed(4)}°O
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="w-full bg-muted rounded-lg overflow-hidden border-2 border-primary/20">
                          <canvas
                            ref={locationMapRef}
                            width={260}
                            height={400}
                            className="w-full h-auto"
                            style={{ display: "block" }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
                <div className="space-y-4 overflow-auto">
                  {" "}
                  {/* Added overflow-auto */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Información del Archivo</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tamaño:</span>
                        <span className="font-medium">{tiffAnalysis.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Dimensiones:</span>
                        <span className="font-medium">{tiffAnalysis.dimensions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Bandas:</span>
                        <span className="font-medium">{tiffAnalysis.bands}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Proyección:</span>
                        <span className="font-medium text-xs">{tiffAnalysis.projection}</span>
                      </div>
                      {tiffAnalysis.location && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Latitud:</span>
                            <span className="font-medium">{tiffAnalysis.location.lat.toFixed(4)}°</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Longitud:</span>
                            <span className="font-medium">{tiffAnalysis.location.lon.toFixed(4)}°</span>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Estadísticas Espectrales</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
                        <div className="font-medium text-green-700 dark:text-green-300 mb-2">NDVI</div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>Min: {tiffAnalysis.statistics.ndvi.min}</div>
                          <div>Max: {tiffAnalysis.statistics.ndvi.max}</div>
                          <div>Media: {tiffAnalysis.statistics.ndvi.mean}</div>
                        </div>
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-3">
                        <div className="font-medium text-blue-700 dark:text-blue-300 mb-2">Humedad (%)</div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>Min: {tiffAnalysis.statistics.moisture.min}</div>
                          <div>Max: {tiffAnalysis.statistics.moisture.max}</div>
                          <div>Media: {tiffAnalysis.statistics.moisture.mean}</div>
                        </div>
                      </div>
                      <div className="bg-orange-50 dark:bg-orange-950 rounded-lg p-3">
                        <div className="font-medium text-orange-700 dark:text-orange-300 mb-2">Temperatura (°C)</div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>Min: {tiffAnalysis.statistics.temperature.min}</div>
                          <div>Max: {tiffAnalysis.statistics.temperature.max}</div>
                          <div>Media: {tiffAnalysis.statistics.temperature.mean}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-lg">
                        <Brain className="w-5 h-5 text-purple-500" />
                        <span>Análisis del Suelo</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {tiffAnalysis.recommendations.map((rec: string, index: number) => (
                          <div key={index} className="text-sm p-2 bg-muted/50 rounded">
                            {rec}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <FileImage className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-bold mb-2">No hay análisis GeoTIFF</h3>
                  <p className="text-muted-foreground mb-4">
                    Carga un archivo GeoTIFF o usa la muestra para ver el análisis
                  </p>
                  <Button onClick={loadSampleTiff} disabled={isAnalyzing}>
                    <FileImage className="w-4 h-4 mr-2" />
                    Cargar Muestra
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
          <TabsContent value="upload" className="flex-1 overflow-auto">
            {" "}
            {/* Added overflow-auto */}
            <div className="flex items-center justify-center h-full">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="w-5 h-5 text-primary" />
                    <span>Cargar GeoTIFF</span>
                  </CardTitle>
                  <CardDescription>Sube tu archivo .TIF para análisis personalizado con IA</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                    {" "}
                    {/* Added hover effect */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".tif,.tiff"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Arrastra tu archivo GeoTIFF aquí o haz clic para seleccionar
                    </p>
                    <Button onClick={() => fileInputRef.current?.click()} disabled={isAnalyzing}>
                      {isAnalyzing ? "Analizando..." : "Seleccionar Archivo"}
                    </Button>
                  </div>

                  {uploadedFile && (
                    <div className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FileImage className="w-4 h-4 text-primary" />
                        <span className="font-medium">{uploadedFile.name}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Tamaño: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                      {isAnalyzing && (
                        <div className="mt-3">
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                            <span className="text-sm">Procesando con IA...</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    <p className="mb-2">Formatos soportados:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>GeoTIFF (.tif, .tiff)</li>
                      <li>Máximo 100MB</li>
                      <li>Proyecciones: WGS84, UTM</li>
                      <li>Bandas: RGB, NIR, SWIR, NDVI</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
