"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  FileSpreadsheet, Upload, Eye, AlertTriangle, LogOut, ChevronLeft, Menu, Home,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/saisie", icon: FileSpreadsheet, label: "Saisie des Notes" },
  { href: "/saisie/import", icon: Upload, label: "Import Fichier" },
  { href: "/saisie/verification", icon: Eye, label: "Verification" },
  { href: "/saisie/erreurs", icon: AlertTriangle, label: "Signalements" },
]

export function SaisieSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => {
    if (confirm("Etes-vous sur de vouloir vous deconnecter ?")) {
      router.push("/saisie/login")
    }
  }

  return (
    <aside className={cn(
      "sticky top-0 flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-4">
        {!collapsed && (
          <Link href="/saisie" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="ExamNation Logo"
              className="h-8 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold">ExamNation</span>
              <span className="text-[10px] opacity-60">Espace Saisie</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <div className="mx-auto">
            <img
              src="/logo.png"
              alt="ExamNation Logo"
              className="h-8 w-auto"
            />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden rounded-md p-1 text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground lg:block"
          aria-label={collapsed ? "Elargir" : "Reduire"}
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="h-4.5 w-4.5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-2 py-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          title={collapsed ? "Retour au site" : undefined}
        >
          <Home className="h-4 w-4 flex-shrink-0" />
          {!collapsed && <span>Retour au site</span>}
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {!collapsed && <span>Deconnexion</span>}
        </button>
      </div>
    </aside>
  )
}
