"use client"

import Link from "next/link"
import { useState } from "react"
import { GraduationCap, Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/consultation", label: "Resultats" },
  { href: "/second-tour", label: "Second Tour" },
  { href: "/palmares", label: "Palmares" },
  { href: "/simulateur", label: "Simulateur" },
  { href: "/statistiques", label: "Statistiques" },
  { href: "/orientation", label: "Orientation" },
  { href: "/diplome", label: "Services" },
  { href: "/verification", label: "Verification" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="ExamNation Logo"
            className="h-10 w-auto"
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-tight text-foreground">ExamNation</span>
            <span className="text-xs leading-none text-muted-foreground sm:block">
              Plateforme Nationale des Examens
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Espaces
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Accès aux espaces</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/candidat/login">Espace Candidat</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/saisie/login">Espace Saisie</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/admin/login">Administration</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
              <ThemeToggle />
              <Link href="/admin/login" onClick={() => setMobileOpen(false)} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  Administration
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
