"use client"

import { useState } from "react"
import { FileText, AlertTriangle, Award, Search, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function CandidatDashboardPage() {
  const [user] = useState({
    nom: "RAKOTOARISOA",
    prenom: "Jean",
    email: "jean@example.com",
    matricule: "2025-BAC-A-001",
    serie: "A",
  })

  const mockResults = [
    {
      id: 1,
      examen: "BAC",
      session: "2025",
      serie: "A",
      moyenne: 14.5,
      mention: "Bien",
      decision: "Admis",
      rang: 15,
      datePublication: "15/07/2025",
    },
    {
      id: 2,
      examen: "BEPC",
      session: "2022",
      serie: "-",
      moyenne: 12.8,
      mention: "Assez Bien",
      decision: "Admis",
      rang: 42,
      datePublication: "10/08/2022",
    },
  ]

  const mockDiplomas = [
    {
      id: 1,
      examen: "BAC",
      session: "2025",
      statut: "En attente",
      dateDemande: "20/07/2025",
    },
  ]

  const mockReclamations = [
    {
      id: 1,
      examen: "BAC",
      session: "2025",
      type: "Note",
      statut: "Traité",
      dateDemande: "18/07/2025",
    },
  ]

  return (
    <div className="px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tableau de Bord</h1>
          <p className="text-muted-foreground">Bienvenue, {user.prenom} {user.nom}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Rechercher..." className="pl-9 w-64 bg-background" />
          </div>
          <Badge variant="outline">{user.serie ? `Série ${user.serie}` : "Candidat"}</Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="flex items-start gap-4 p-6">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Résultats</p>
              <p className="text-2xl font-bold text-foreground">{mockResults.length}</p>
              <p className="text-xs text-muted-foreground">Examens passés</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-start gap-4 p-6">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Award className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Diplômes</p>
              <p className="text-2xl font-bold text-foreground">{mockDiplomas.length}</p>
              <p className="text-xs text-muted-foreground">Demandes en cours</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-start gap-4 p-6">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Réclamations</p>
              <p className="text-2xl font-bold text-foreground">{mockReclamations.length}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-start gap-4 p-6">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Moyenne</p>
              <p className="text-2xl font-bold text-foreground">14.5</p>
              <p className="text-xs text-muted-foreground">Dernier BAC</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Table */}
      <Card className="mb-6 border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base">Mes Résultats</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Examen</TableHead>
                <TableHead>Session</TableHead>
                <TableHead>Série</TableHead>
                <TableHead>Moyenne</TableHead>
                <TableHead>Mention</TableHead>
                <TableHead>Décision</TableHead>
                <TableHead>Rang</TableHead>
                <TableHead>Date Publication</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell className="font-medium">{result.examen}</TableCell>
                  <TableCell>{result.session}</TableCell>
                  <TableCell>{result.serie || "-"}</TableCell>
                  <TableCell>{result.moyenne.toFixed(2)}</TableCell>
                  <TableCell>{result.mention}</TableCell>
                  <TableCell>
                    <Badge className={result.decision === "Admis" ? "bg-secondary text-secondary-foreground" : "bg-destructive text-destructive-foreground"}>
                      {result.decision}
                    </Badge>
                  </TableCell>
                  <TableCell>{result.rang}</TableCell>
                  <TableCell>{result.datePublication}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Diplomas & Reclamations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <CardTitle className="text-base">Demandes de Diplôme</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Examen</TableHead>
                  <TableHead>Session</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date Demande</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockDiplomas.map((diploma) => (
                  <TableRow key={diploma.id}>
                    <TableCell className="font-medium">{diploma.examen}</TableCell>
                    <TableCell>{diploma.session}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{diploma.statut}</Badge>
                    </TableCell>
                    <TableCell>{diploma.dateDemande}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <CardTitle className="text-base">Réclamations</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Examen</TableHead>
                  <TableHead>Session</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date Demande</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReclamations.map((reclamation) => (
                  <TableRow key={reclamation.id}>
                    <TableCell className="font-medium">{reclamation.examen}</TableCell>
                    <TableCell>{reclamation.session}</TableCell>
                    <TableCell>{reclamation.type}</TableCell>
                    <TableCell>
                      <Badge className="bg-secondary text-secondary-foreground">{reclamation.statut}</Badge>
                    </TableCell>
                    <TableCell>{reclamation.dateDemande}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
