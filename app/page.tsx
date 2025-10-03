"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Satellite, CloudRain, Cpu, TrendingUp, ArrowRight, CheckCircle, Zap } from "lucide-react"
import Link from "next/link"
import ARDemoMap from "@/components/ar-demo-map"
import { useState } from "react"

export default function HomePage() {
  const [showARDemo, setShowARDemo] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {showARDemo && <ARDemoMap onClose={() => setShowARDemo(false)} />}

      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Satellite className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">AgroSat</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Características
              </Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Precios
              </Link>
              <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                Nosotros
              </Link>
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                Iniciar Sesión
              </Link>
              <Button asChild>
                <Link href="/register">Comenzar Gratis</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/30">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Zap className="w-3 h-3 mr-1" />
                  Agricultura de Precisión
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Optimiza tu <span className="text-primary">agricultura</span> con inteligencia satelital
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Integra datos satelitales de humedad, pronósticos climáticos y sensores IoT para obtener
                  recomendaciones de riego precisas y maximizar tu rendimiento agrícola.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="animate-pulse-glow">
                  <Link href="/register">
                    Comenzar Demo Gratuito
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" onClick={() => setShowARDemo(true)}>
                  Ver Demostración AR
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>14 días gratis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>Sin tarjeta de crédito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>Soporte 24/7</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl animate-float">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Dashboard de Campo</h3>
                    <Badge variant="secondary">En Vivo</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <CloudRain className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Humedad</span>
                      </div>
                      <div className="text-2xl font-bold text-primary">78%</div>
                      <div className="text-xs text-muted-foreground">Óptimo</div>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium">Rendimiento</span>
                      </div>
                      <div className="text-2xl font-bold text-accent">+24%</div>
                      <div className="text-xs text-muted-foreground">vs. año anterior</div>
                    </div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Cpu className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Recomendación IA</span>
                    </div>
                    <p className="text-sm">
                      Reducir riego en 15% durante los próximos 3 días debido a precipitaciones previstas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              <Satellite className="w-3 h-3 mr-1" />
              Demostración Interactiva
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Experimenta la agricultura del futuro</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Explora nuestro mapa interactivo con datos reales de campos argentinos, visualización AR y predicciones de
              IA en tiempo real.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Mapa Satelital Interactivo</h3>
                <p className="text-muted-foreground">
                  Visualiza datos de humedad del suelo en tiempo real desde satélites NASA-USDA para la región pampeana
                  argentina. Incluye modo de realidad aumentada y predicciones generadas por inteligencia artificial.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Datos en Vivo</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Actualización cada 6 horas</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">Resolución 1km</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Precisión satelital</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">IA Predictiva</span>
                  </div>
                  <div className="text-xs text-muted-foreground">OpenAI GPT-4</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-sm font-medium">Modo AR/VR</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Visualización inmersiva</div>
                </div>
              </div>

              <Button size="lg" onClick={() => setShowARDemo(true)} className="w-full">
                Abrir Demo Interactivo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="relative">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl">
                <div className="aspect-video bg-muted rounded-lg mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-blue-500/20 to-purple-500/20">
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded px-2 py-1 text-xs">
                      Región Pampeana, Argentina
                    </div>
                    <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded px-2 py-1 text-xs">
                      Humedad: 74% | Temp: 24°C
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-primary/90 backdrop-blur-sm rounded-full p-4">
                        <Satellite className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Campos Monitoreados</span>
                    <Badge variant="secondary">4 activos</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Precisión IA</span>
                    <span className="text-sm font-bold text-primary">96%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Ahorro de Agua</span>
                    <span className="text-sm font-bold text-green-500">+28%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              Tecnología Avanzada
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">
              Todo lo que necesitas para la agricultura inteligente
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Nuestra plataforma integra las mejores fuentes de datos geoespaciales para brindarte insights precisos y
              accionables.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Satellite className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Datos Satelitales</CardTitle>
                <CardDescription>Mapas de humedad en tiempo real desde satélites NASA y CONAE</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-primary" />
                    <span>Resolución de 1km</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-primary" />
                    <span>Actualización diaria</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-primary" />
                    <span>Histórico de 10 años</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <CloudRain className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Pronósticos Climáticos</CardTitle>
                <CardDescription>Predicciones meteorológicas precisas hasta 15 días</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-accent" />
                    <span>Precipitaciones</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-accent" />
                    <span>Temperatura</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-accent" />
                    <span>Humedad relativa</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6 text-chart-1" />
                </div>
                <CardTitle>Sensores IoT</CardTitle>
                <CardDescription>Monitoreo en tiempo real de condiciones del suelo</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-chart-1" />
                    <span>Humedad del suelo</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-chart-1" />
                    <span>pH y nutrientes</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-chart-1" />
                    <span>Temperatura del suelo</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Resultados que hablan por sí solos</h2>
            <p className="text-xl text-primary-foreground/80 text-pretty max-w-3xl mx-auto">
              Miles de agricultores ya confían en AgroSat para optimizar sus cultivos
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">30%</div>
              <div className="text-primary-foreground/80">Ahorro en agua</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">25%</div>
              <div className="text-primary-foreground/80">Aumento en rendimiento</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">5,000+</div>
              <div className="text-primary-foreground/80">Hectáreas monitoreadas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">98%</div>
              <div className="text-primary-foreground/80">Satisfacción del cliente</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Comienza a optimizar tu agricultura hoy</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Únete a miles de agricultores que ya están maximizando sus rendimientos con tecnología satelital e
                inteligencia artificial.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="animate-pulse-glow">
                <Link href="/register">
                  Comenzar Demo Gratuito
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Hablar con Ventas</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Satellite className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">AgroSat</span>
              </div>
              <p className="text-muted-foreground">
                La plataforma líder en agricultura de precisión con tecnología satelital.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Producto</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Características
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Precios
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Integraciones
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Carreras
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Soporte</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Documentación
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Centro de Ayuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Estado del Sistema
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Seguridad
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 AgroSat. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
