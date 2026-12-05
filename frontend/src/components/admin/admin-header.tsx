"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell } from "lucide-react"

import { useAdminUi } from "@/components/admin/admin-shell"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"

const titles: Record<string, string> = {
  "/dashboard": "Admin Dashboard",
  "/dashboard/analytics/dataset": "Dataset Analysis",
  "/dashboard/analytics/predictions": "Prediction Analytics",
  "/dashboard/analytics/model": "ML Model Performance",
  "/dashboard/applicants": "Applicants",
  "/dashboard/history": "Prediction History",
  "/dashboard/reports": "Reports",
  "/dashboard/configuration/roles": "Roles",
  "/dashboard/configuration/users": "Users",
  "/dashboard/settings": "Settings",
  "/dashboard/profile": "My Profile",
}

export function AdminHeader() {
  const pathname = usePathname()
  const title = titles[pathname] ?? "Admin Dashboard"
  const { openLogout } = useAdminUi()

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-white px-4 md:px-6">
      <SidebarTrigger className="-ml-1" />
      <h1 className="truncate text-sm font-medium text-foreground">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-muted"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuItem disabled>No notifications in this preview.</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger
            className="inline-flex size-9 items-center justify-center rounded-full border bg-card text-xs font-semibold"
            aria-label="Admin menu"
          >
            AD
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Credit administrator</DropdownMenuLabel>
              <DropdownMenuItem render={<Link href="/dashboard/profile" />}>My Profile</DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/dashboard/settings" />}>Settings</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={openLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
