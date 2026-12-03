"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trophy, Medal, Award, TrendingUp, TrendingDown, Minus, Download, FileSpreadsheet, FileText, Building2 } from "lucide-react"

interface Etablissement {
  rang: number
  rangPrecedent: number
  nom: string
  ville: string
  region: string
  type: "Public" | "Prive"
  candidats: number
  admis: number
  tauxReussite: number
  mentionTB: number
  mentionB: number
  mentionAB: number
}

const mockClassement: Etablissement[] = [
  { rang: 1, rangPrecedent: 2, nom: "Lycee Jean Joseph Rabearivelo", ville: "Antananarivo", region: "Analamanga", type: "Public", candidats: 450, admis: 425, tauxReussite: 94.4, mentionTB: 45, mentionB: 120, mentionAB: 150 },
  { rang: 2, rangPrecedent: 1, nom: "College Sainte Famille", ville: "Antananarivo", region: "Analamanga", type: "Prive", candidats: 280, admis: 261, tauxReussite: 93.2, mentionTB: 38, mentionB: 85, mentionAB: 95 },
  { rang: 3, rangPrecedent: 3, nom: "Lycee Andohalo", ville: "Antananarivo", region: "Analamanga", type: "Public", candidats: 520, admis: 478, tauxReussite: 91.9, mentionTB: 42, mentionB: 135, mentionAB: 180 },
  { rang: 4, rangPrecedent: 6, nom: "College Saint Michel", ville: "Antsirabe", region: "Vakinankaratra", type: "Prive", candidats: 185, admis: 168, tauxReussite: 90.8, mentionTB: 22, mentionB: 55, mentionAB: 60 },
  { rang: 5, rangPrecedent: 4, nom: "Lycee Gallieni", ville: "Antananarivo", region: "Analamanga", type: "Public", candidats: 380, admis: 342, tauxReussite: 90.0, mentionTB: 35, mentionB: 95, mentionAB: 120 },
  { rang: 6, rangPrecedent: 5, nom: "College La Salle", ville: "Fianarantsoa", region: "Haute Matsiatra", type: "Prive", candidats: 220, admis: 196, tauxReussite: 89.1, mentionTB: 25, mentionB: 65, mentionAB: 70 },
  { rang: 7, rangPrecedent: 8, nom: "Lycee Technique Commercial", ville: "Antananarivo", region: "Analamanga", type: "Public", candidats: 290, admis: 255, tauxReussite: 87.9, mentionTB: 18, mentionB: 72, mentionAB: 95 },
  { rang: 8, rangPrecedent: 7, nom: "College Notre Dame", ville: "Toamasina", region: "Atsinanana", type: "Prive", candidats: 175, admis: 152, tauxReussite: 86.9, mentionTB: 15, mentionB: 48, mentionAB: 55 },
  { rang: 9, rangPrecedent: 10, nom: "Lycee Philibert Tsiranana", ville: "Mahajanga", region: "Boeny", type: "Public", candidats: 340, admis: 292, tauxReussite: 85.9, mentionTB: 28, mentionB: 82, mentionAB: 105 },
  { rang: 10, rangPrecedent: 9, nom: "College Saint Joseph", ville: "Antananarivo", region: "Analamanga", type: "Prive", candidats: 160, admis: 136, tauxReussite: 85.0, mentionTB: 12, mentionB: 42, mentionAB: 52 },
]

export function ClassementModule() {
  const [examen, setExamen] = useState("BAC")
  const [session, setSession] = useState("2024")
  const [region, setRegion] = useState("all")
  const [type, setType] = useState("all")

  const getRangIcon = (rang: number) => {
    if (rang === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rang === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rang === 3) return <Award className="h-5 w-5 text-amber-600" />
    return <span className="font-bold text-muted-foreground">{rang}</span>
  }

  const getTrendIcon = (current: number, previous: number) => {
    if (current < previous) return <TrendingUp className="h-4 w-4 text-success" />
    if (current > previous) return <TrendingDown className="h-4 w-4 text-destructive" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getTrendText = (current: number, previous: number) => {
    const diff = previous - current
    if (diff > 0) return `+${diff}`
    if (diff < 0) return `${diff}`
    return "="
  }

  const filteredData = mockClassement.filter(e => {
    if (region !== "all" && e.region !== region) return false
    if (type !== "all" && e.type !== type) return false
    return true
  })

  const handleExportPDF = () => {
    alert("Export PDF en cours de telechargement...")
  }

  const handleExportExcel = () => {
    alert("Export Excel en cours de telechargement...")
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Filtres de recherche
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">Examen</label>
              <Select value={examen} onValueChange={setExamen}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BAC">Baccalaureat</SelectItem>
                  <SelectItem value="BEPC">BEPC</SelectItem>
                  <SelectItem value="CEPE">CEPE</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Session</label>
              <Select value={session} onValueChange={setSession}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Region</label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les regions</SelectItem>
                  <SelectItem value="Analamanga">Analamanga</SelectItem>
                  <SelectItem value="Vakinankaratra">Vakinankaratra</SelectItem>
                  <SelectItem value="Haute Matsiatra">Haute Matsiatra</SelectItem>
                  <SelectItem value="Atsinanana">Atsinanana</SelectItem>
                  <SelectItem value="Boeny">Boeny</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="Public">Public</SelectItem>
                  <SelectItem value="Prive">Prive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button variant="outline" size="icon" onClick={handleExportPDF} title="Exporter PDF">
                <FileText className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={handleExportExcel} title="Exporter Excel">
                <FileSpreadsheet className="h-4 w-4" />
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{filteredData.length}</p>
                <p className="text-sm text-muted-foreground">Etablissements classes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">89.2%</p>
                <p className="text-sm text-muted-foreground">Taux moyen</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">94.4%</p>
                <p className="text-sm text-muted-foreground">Meilleur taux</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Medal className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">280</p>
                <p className="text-sm text-muted-foreground">Mentions TB</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ranking Table */}
      <Card>
        <CardHeader>
          <CardTitle>Classement {examen} - Session {session}</CardTitle>
          <CardDescription>
            Classement des etablissements par taux de reussite
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Rang</TableHead>
                  <TableHead className="w-16">Evol.</TableHead>
                  <TableHead>Etablissement</TableHead>
                  <TableHead>Ville</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Candidats</TableHead>
                  <TableHead className="text-right">Admis</TableHead>
                  <TableHead className="text-right">Taux</TableHead>
                  <TableHead className="text-right">TB</TableHead>
                  <TableHead className="text-right">B</TableHead>
                  <TableHead className="text-right">AB</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((etab) => (
                  <TableRow key={etab.rang} className={etab.rang <= 3 ? "bg-primary/5" : ""}>
                    <TableCell>
                      <div className="flex items-center justify-center w-8 h-8">
                        {getRangIcon(etab.rang)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(etab.rang, etab.rangPrecedent)}
                        <span className={`text-xs ${
                          etab.rang < etab.rangPrecedent ? "text-success" : 
                          etab.rang > etab.rangPrecedent ? "text-destructive" : "text-muted-foreground"
                        }`}>
                          {getTrendText(etab.rang, etab.rangPrecedent)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{etab.nom}</TableCell>
                    <TableCell>{etab.ville}</TableCell>
                    <TableCell>
                      <Badge variant={etab.type === "Public" ? "default" : "secondary"}>
                        {etab.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{etab.candidats.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{etab.admis.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <span className={`font-bold ${
                        etab.tauxReussite >= 90 ? "text-success" :
                        etab.tauxReussite >= 80 ? "text-primary" :
                        etab.tauxReussite >= 70 ? "text-warning" : "text-destructive"
                      }`}>
                        {etab.tauxReussite.toFixed(1)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">{etab.mentionTB}</TableCell>
                    <TableCell className="text-right">{etab.mentionB}</TableCell>
                    <TableCell className="text-right">{etab.mentionAB}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
