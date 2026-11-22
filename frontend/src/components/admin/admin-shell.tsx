"use client"

import { createContext, useContext, useState } from "react"

import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { LogoutDialog } from "@/components/admin/logout-dialog"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

type AdminUi = { openLogout: () => void }

const AdminUiContext = createContext<AdminUi | null>(null)

export function useAdminUi() {
  const value = useContext(AdminUiContext)
  if (!value) throw new Error("useAdminUi must be used inside AdminShell")
  return value
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <TooltipProvider>
      <AdminUiContext.Provider value={{ openLogout: () => setLogoutOpen(true) }}>
        <SidebarProvider>
          <style>{`
            [data-sidebar="sidebar"] {
              background: linear-gradient(180deg, #1a3a66 0%, #0d2244 100%) !important;
              color: #ffffff !important;
            }
          `}</style>
          <AdminSidebar />
          <SidebarInset className="bg-[oklch(0.975_0.006_250)]">
            <AdminHeader />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:px-8">{children}</div>
          </SidebarInset>
          <LogoutDialog open={logoutOpen} onOpenChange={setLogoutOpen} />
        </SidebarProvider>
      </AdminUiContext.Provider>
    </TooltipProvider>
  )
}
