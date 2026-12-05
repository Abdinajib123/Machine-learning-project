"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChartColumn,
  ChevronRight,
  Briefcase,
  FileText,
  Gauge,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  UserRound,
  Users,
} from "lucide-react"

import { useAdminUi } from "@/components/admin/admin-shell"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const analytics = [
  { title: "Prediction Analytics", href: "/dashboard/analytics/predictions", icon: ChartColumn },
  { title: "ML Model Performance", href: "/dashboard/analytics/model", icon: Gauge },
]

const management = [
  { title: "Applicants", href: "/dashboard/applicants", icon: Users },
  { title: "Prediction History", href: "/dashboard/history", icon: History },
]

const configuration = [
  { title: "Roles", href: "/dashboard/configuration/roles", icon: Shield },
  { title: "Users", href: "/dashboard/configuration/users", icon: UserRound },
]

const itemClass =
  "h-11 rounded-lg px-3.5 font-medium text-white/90 hover:!bg-white/12 hover:!text-white data-active:!bg-[#d6e6ff] data-active:!text-[#0d2244] data-active:hover:!bg-[#d6e6ff] data-active:hover:!text-[#0d2244]"

const subClass =
  "h-9 rounded-lg px-2.5 text-white/80 hover:!bg-white/12 hover:!text-white data-active:!bg-[#d6e6ff] data-active:!text-[#0d2244] [&>svg]:text-current"

export function AdminSidebar() {
  const pathname = usePathname()
  const { openLogout } = useAdminUi()
  const analyticsActive = pathname.startsWith("/dashboard/analytics")
  const managementActive = management.some((item) => item.href === pathname)
  const configurationActive = pathname.startsWith("/dashboard/configuration")
  const [analyticsOpen, setAnalyticsOpen] = useState(analyticsActive)
  const [managementOpen, setManagementOpen] = useState(managementActive)
  const [configurationOpen, setConfigurationOpen] = useState(configurationActive)

  useEffect(() => {
    if (analyticsActive) setAnalyticsOpen(true)
  }, [analyticsActive])

  useEffect(() => {
    if (managementActive) setManagementOpen(true)
  }, [managementActive])

  useEffect(() => {
    if (configurationActive) setConfigurationOpen(true)
  }, [configurationActive])

  return (
    <Sidebar collapsible="icon" className="border-none">
      <SidebarHeader className="px-4 pt-5 pb-2">
        <Link href="/dashboard" className="flex items-center px-1">
          <span className="text-base font-semibold tracking-tight text-white group-data-[collapsible=icon]:hidden">
            Credit Risk
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-3 pt-2">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              <NavLink href="/dashboard" title="Dashboard" icon={LayoutDashboard} pathname={pathname} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Submenu
          label="Analytics"
          icon={ChartColumn}
          open={analyticsOpen}
          active={analyticsActive}
          onToggle={() => setAnalyticsOpen((open) => !open)}
          items={analytics}
          pathname={pathname}
        />
        <Submenu
          label="Management"
          icon={Briefcase}
          open={managementOpen}
          active={managementActive}
          onToggle={() => setManagementOpen((open) => !open)}
          items={management}
          pathname={pathname}
        />
        <Submenu
          label="Configuration"
          icon={Settings}
          open={configurationOpen}
          active={configurationActive}
          onToggle={() => setConfigurationOpen((open) => !open)}
          items={configuration}
          pathname={pathname}
        />
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              <NavLink href="/dashboard/reports" title="Reports" icon={FileText} pathname={pathname} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="px-3 pb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Logout" className={itemClass} onClick={openLogout}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

function Submenu({
  label,
  icon: Icon,
  open,
  active,
  onToggle,
  items,
  pathname,
}: {
  label: string
  icon: React.ComponentType<{ className?: string }>
  open: boolean
  active: boolean
  onToggle: () => void
  items: { title: string; href: string; icon: React.ComponentType<{ className?: string }> }[]
  pathname: string
}) {
  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={label} className={itemClass} isActive={active && !open} onClick={onToggle}>
              <Icon />
              <span>{label}</span>
              <ChevronRight className={cn("ml-auto transition-transform", open && "rotate-90")} />
            </SidebarMenuButton>
            {open ? (
              <SidebarMenuSub className="mx-3 border-white/30">
                {items.map((item) => (
                  <SidebarMenuSubItem key={item.href}>
                    <SidebarMenuSubButton
                      render={<Link href={item.href} />}
                      isActive={pathname === item.href}
                      className={subClass}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            ) : null}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

function NavLink({
  href,
  title,
  icon: Icon,
  pathname,
}: {
  href: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  pathname: string
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={title}
        isActive={pathname === href}
        className={itemClass}
        render={<Link href={href} />}
      >
        <Icon />
        <span>{title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}
