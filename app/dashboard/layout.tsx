import type React from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar"
import { LayoutDashboard, Satellite, CloudRain, Cpu, BarChart3, Settings, Bell, User, HelpCircle } from "lucide-react"
import Link from "next/link"

const sidebarItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Mapas Satelitales",
    url: "/dashboard/satellite",
    icon: Satellite,
  },
  {
    title: "Clima",
    url: "/dashboard/weather",
    icon: CloudRain,
  },
  {
    title: "Sensores IoT",
    url: "/dashboard/sensors",
    icon: Cpu,
  },
  {
    title: "Análisis",
    url: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    title: "Configuración",
    url: "/dashboard/settings",
    icon: Settings,
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarHeader className="border-b border-sidebar-border">
            <div className="flex items-center space-x-2 px-2 py-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Satellite className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold text-sidebar-foreground">AgroSat</div>
                <div className="text-xs text-sidebar-foreground/70">Agricultura Inteligente</div>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarMenu>
              {sidebarItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="flex items-center space-x-2">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <div className="mt-auto">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard/notifications" className="flex items-center space-x-2">
                      <Bell className="w-4 h-4" />
                      <span>Notificaciones</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard/profile" className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Perfil</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard/help" className="flex items-center space-x-2">
                      <HelpCircle className="w-4 h-4" />
                      <span>Ayuda</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </div>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>{children}</SidebarInset>
      </div>
    </SidebarProvider>
  )
}
