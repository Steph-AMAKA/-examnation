"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Trophy, Medal, Award, MapPin, GraduationCap, Star } from "lucide-react"

// Donnees des majors par examen
const majorsData = {
  BAC: [
    { rang: 1, nom: "NGUEMA", prenom: "Aristide", sexe: "M", moyenne: 18.75, mention: "Excellent", etablissement: "Lycee Barthelemy Boganda", region: "Bangui", serie: "Serie D" },
    { rang: 2, nom: "KOLINGBA", prenom: "Marie-Claire", sexe: "F", moyenne: 18.25, mention: "Excellent", etablissement: "Lycee des Rapides", region: "Bangui", serie: "Serie C" },
    { rang: 3, nom: "BOZIZE", prenom: "Jean-Pierre", sexe: "M", moyenne: 17.90, mention: "Tres Bien", etablissement: "Lycee Pie XII", region: "Bangui", serie: "Serie D" },
    { rang: 4, nom: "TOUADERA", prenom: "Sophie", sexe: "F", moyenne: 17.50, mention: "Tres Bien", etablissement: "Lycee de Bimbo", region: "Ombella-M'Poko", serie: "Serie A" },
    { rang: 5, nom: "PATASSE", prenom: "Emmanuel", sexe: "M", moyenne: 17.25, mention: "Tres Bien", etablissement: "Lycee Barthelemy Boganda", region: "Bangui", serie: "Serie D" },
    { rang: 6, nom: "ZIGUELE", prenom: "Francoise", sexe: "F", moyenne: 17.00, mention: "Tres Bien", etablissement: "Lycee Moderne", region: "Ouaka", serie: "Serie C" },
    { rang: 7, nom: "DJOTODIA", prenom: "Michel", sexe: "M", moyenne: 16.80, mention: "Tres Bien", etablissement: "Lycee de Bambari", region: "Ouaka", serie: "Serie D" },
    { rang: 8, nom: "SAMBA", prenom: "Christine", sexe: "F", moyenne: 16.50, mention: "Bien", etablissement: "Lycee des Martyrs", region: "Bangui", serie: "Serie A" },
    { rang: 9, nom: "BOGANDA", prenom: "Paul", sexe: "M", moyenne: 16.25, mention: "Bien", etablissement: "Lycee de Bouar", region: "Nana-Mambere", serie: "Serie D" },
    { rang: 10, nom: "DACKO", prenom: "Aline", sexe: "F", moyenne: 16.00, mention: "Bien", etablissement: "Lycee Pie XII", region: "Bangui", serie: "Serie C" },
  ],
  BEPC: [
    { rang: 1, nom: "MANDABA", prenom: "Eric", sexe: "M", moyenne: 19.20, mention: "Excellent", etablissement: "College Emile Gentil", region: "Bangui", serie: null },
    { rang: 2, nom: "NGOUPANDE", prenom: "Alice", sexe: "F", moyenne: 18.80, mention: "Excellent", etablissement: "College Notre Dame", region: "Bangui", serie: null },
    { rang: 3, nom: "KEMBE", prenom: "Samuel", sexe: "M", moyenne: 18.50, mention: "Excellent", etablissement: "College de Bimbo", region: "Ombella-M'Poko", serie: null },
    { rang: 4, nom: "YALOKE", prenom: "Prisca", sexe: "F", moyenne: 18.25, mention: "Excellent", etablissement: "College Saint-Charles", region: "Bangui", serie: null },
    { rang: 5, nom: "BANGUI", prenom: "Thierry", sexe: "M", moyenne: 17.90, mention: "Tres Bien", etablissement: "College Moderne", region: "Kemo", serie: null },
    { rang: 6, nom: "BERBERATI", prenom: "Grace", sexe: "F", moyenne: 17.60, mention: "Tres Bien", etablissement: "College de Berberati", region: "Mambere-Kadei", serie: null },
    { rang: 7, nom: "BAMBARI", prenom: "David", sexe: "M", moyenne: 17.40, mention: "Tres Bien", etablissement: "College de Bambari", region: "Ouaka", serie: null },
    { rang: 8, nom: "OUBANGUI", prenom: "Sarah", sexe: "F", moyenne: 17.20, mention: "Tres Bien", etablissement: "College Mixte", region: "Bangui", serie: null },
    { rang: 9, nom: "SIBUT", prenom: "Patrick", sexe: "M", moyenne: 17.00, mention: "Tres Bien", etablissement: "College de Sibut", region: "Kemo", serie: null },
    { rang: 10, nom: "MBAIKI", prenom: "Esther", sexe: "F", moyenne: 16.80, mention: "Tres Bien", etablissement: "College de Mbaiki", region: "Lobaye", serie: null },
  ],
  CEPE: [
    { rang: 1, nom: "LAKOUANGA", prenom: "Benjamin", sexe: "M", moyenne: 19.50, mention: "Excellent", etablissement: "Ecole Centre A", region: "Bangui", serie: null },
    { rang: 2, nom: "PETEVO", prenom: "Harmonie", sexe: "F", moyenne: 19.25, mention: "Excellent", etablissement: "Ecole Notre Dame", region: "Bangui", serie: null },
    { rang: 3, nom: "BOY-RABE", prenom: "Nathan", sexe: "M", moyenne: 19.00, mention: "Excellent", etablissement: "Ecole Moderne", region: "Bangui", serie: null },
    { rang: 4, nom: "FATIMA", prenom: "Yasmine", sexe: "F", moyenne: 18.75, mention: "Excellent", etablissement: "Ecole Fatima", region: "Bangui", serie: null },
    { rang: 5, nom: "GOBONGO", prenom: "Lucas", sexe: "M", moyenne: 18.50, mention: "Excellent", etablissement: "Ecole de Gobongo", region: "Bangui", serie: null },
    { rang: 6, nom: "CITE", prenom: "Benediction", sexe: "F", moyenne: 18.25, mention: "Excellent", etablissement: "Ecole de la Cite", region: "Ombella-M'Poko", serie: null },
    { rang: 7, nom: "BEGOUA", prenom: "Gabriel", sexe: "M", moyenne: 18.00, mention: "Tres Bien", etablissement: "Ecole de Begoua", region: "Ombella-M'Poko", serie: null },
    { rang: 8, nom: "KASSAI", prenom: "Joie", sexe: "F", moyenne: 17.80, mention: "Tres Bien", etablissement: "Ecole du Kassai", region: "Bangui", serie: null },
    { rang: 9, nom: "OUANGO", prenom: "Pierre", sexe: "M", moyenne: 17.60, mention: "Tres Bien", etablissement: "Ecole de Ouango", region: "Bangui", serie: null },
    { rang: 10, nom: "SAPEKE", prenom: "Merveille", sexe: "F", moyenne: 17.40, mention: "Tres Bien", etablissement: "Ecole Sapeke", region: "Lobaye", serie: null },
  ],
  CAP: [
    { rang: 1, nom: "KETE", prenom: "Fabrice", sexe: "M", moyenne: 18.00, mention: "Excellent", etablissement: "Lycee Technique", region: "Bangui", serie: "Mecanique" },
    { rang: 2, nom: "PENDE", prenom: "Clarisse", sexe: "F", moyenne: 17.50, mention: "Tres Bien", etablissement: "Lycee Technique", region: "Bangui", serie: "Couture" },
    { rang: 3, nom: "MBOMOU", prenom: "Christian", sexe: "M", moyenne: 17.25, mention: "Tres Bien", etablissement: "Centre de Formation", region: "Mbomou", serie: "Electricite" },
    { rang: 4, nom: "OUHAM", prenom: "Jeanne", sexe: "F", moyenne: 17.00, mention: "Tres Bien", etablissement: "Lycee Technique", region: "Ouham", serie: "Secretariat" },
    { rang: 5, nom: "VAKAGA", prenom: "Robert", sexe: "M", moyenne: 16.75, mention: "Tres Bien", etablissement: "Centre Professionnel", region: "Bangui", serie: "Menuiserie" },
    { rang: 6, nom: "SANGHA", prenom: "Pelagie", sexe: "F", moyenne: 16.50, mention: "Bien", etablissement: "Lycee Professionnel", region: "Sangha-Mbaere", serie: "Comptabilite" },
    { rang: 7, nom: "KOTTO", prenom: "Maurice", sexe: "M", moyenne: 16.25, mention: "Bien", etablissement: "Centre Technique", region: "Haute-Kotto", serie: "Maconnerie" },
    { rang: 8, nom: "GRIBIZI", prenom: "Esperance", sexe: "F", moyenne: 16.00, mention: "Bien", etablissement: "Lycee Technique", region: "Nana-Gribizi", serie: "Couture" },
    { rang: 9, nom: "LOBAYE", prenom: "Sylvain", sexe: "M", moyenne: 15.80, mention: "Bien", etablissement: "Centre de Mbaiki", region: "Lobaye", serie: "Mecanique" },
    { rang: 10, nom: "KADEI", prenom: "Fidele", sexe: "F", moyenne: 15.60, mention: "Bien", etablissement: "Centre de Berberati", region: "Mambere-Kadei", serie: "Secretariat" },
  ],
}

function getMentionColor(mention: string) {
  switch (mention) {
    case "Excellent": return "bg-amber-500 text-white"
    case "Tres Bien": return "bg-primary text-primary-foreground"
    case "Bien": return "bg-secondary text-secondary-foreground"
    default: return "bg-muted text-muted-foreground"
  }
}

function getRankIcon(rang: number) {
  if (rang === 1) return <Trophy className="h-6 w-6 text-amber-500" />
  if (rang === 2) return <Medal className="h-6 w-6 text-slate-400" />
  if (rang === 3) return <Award className="h-6 w-6 text-amber-700" />
  return <span className="flex h-6 w-6 items-center justify-center text-sm font-bold text-muted-foreground">{rang}</span>
}

export function PalmaresModule() {
  const [session, setSession] = useState("2025")
  const [examen, setExamen] = useState("BAC")

  const majors = majorsData[examen as keyof typeof majorsData] || []

  return (
    <div className="space-y-8">
      {/* Filtres */}
      <Card className="border-border">
        <CardContent className="flex flex-wrap items-end gap-4 py-6">
          <div className="flex flex-col gap-2">
            <Label>Session</Label>
            <Select value={session} onValueChange={setSession}>
              <SelectTrigger className="w-32 bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Onglets par examen */}
      <Tabs value={examen} onValueChange={setExamen}>
        <TabsList className="bg-muted w-full justify-start">
          <TabsTrigger value="BAC" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            BAC
          </TabsTrigger>
          <TabsTrigger value="BEPC" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            BEPC
          </TabsTrigger>
          <TabsTrigger value="CEPE" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            CEPE
          </TabsTrigger>
          <TabsTrigger value="CAP" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            CAP
          </TabsTrigger>
        </TabsList>

        {["BAC", "BEPC", "CEPE", "CAP"].map((exam) => (
          <TabsContent key={exam} value={exam} className="mt-6">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
                <Star className="h-6 w-6 text-amber-500" />
                Top 10 - {exam} {session}
                <Star className="h-6 w-6 text-amber-500" />
              </h2>
              <p className="text-muted-foreground mt-2">
                Les meilleurs candidats de l&apos;examen {exam} session {session}
              </p>
            </div>

            {/* Top 3 mis en avant */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {majors.slice(0, 3).map((major, index) => (
                <Card 
                  key={major.rang}
                  className={`border-2 ${
                    index === 0 ? "border-amber-500 bg-amber-50 dark:bg-amber-950/20 md:order-2 md:scale-105" :
                    index === 1 ? "border-slate-400 bg-slate-50 dark:bg-slate-950/20 md:order-1" :
                    "border-amber-700 bg-orange-50 dark:bg-orange-950/20 md:order-3"
                  }`}
                >
                  <CardContent className="pt-6 text-center">
                    <div className="flex justify-center mb-4">
                      {index === 0 ? (
                        <div className="relative">
                          <Trophy className="h-16 w-16 text-amber-500" />
                          <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">1</span>
                        </div>
                      ) : index === 1 ? (
                        <div className="relative">
                          <Medal className="h-14 w-14 text-slate-400" />
                          <span className="absolute -top-1 -right-1 bg-slate-400 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">2</span>
                        </div>
                      ) : (
                        <div className="relative">
                          <Award className="h-12 w-12 text-amber-700" />
                          <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">3</span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {major.prenom} {major.nom}
                    </h3>
                    <p className="text-3xl font-bold text-primary mt-2">
                      {major.moyenne.toFixed(2)}/20
                    </p>
                    <Badge className={`mt-2 ${getMentionColor(major.mention)}`}>
                      {major.mention}
                    </Badge>
                    <div className="mt-4 text-sm text-muted-foreground space-y-1">
                      <p className="font-medium text-foreground">{major.etablissement}</p>
                      <p className="flex items-center justify-center gap-1">
                        <MapPin className="h-3 w-3" /> {major.region}
                      </p>
                      {major.serie && <p>Serie: {major.serie}</p>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Rangs 4-10 */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Classement 4e - 10e Position</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {majors.slice(3).map((major) => (
                    <div 
                      key={major.rang}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-bold text-lg">
                        {major.rang}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {major.prenom} {major.nom}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {major.sexe === "M" ? "Homme" : "Femme"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {major.etablissement} - {major.region}
                          {major.serie && ` (${major.serie})`}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">{major.moyenne.toFixed(2)}</p>
                        <Badge className={`text-xs ${getMentionColor(major.mention)}`}>
                          {major.mention}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
