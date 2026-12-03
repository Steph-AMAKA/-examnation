"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Search, AlertCircle, CheckCircle2, Clock, BookOpen, 
  Calendar, Lock, FileText, Info
} from "lucide-react"

// Matieres disponibles pour le second tour
const matieresBAC = [
  { id: "philo", name: "Philosophie", coef: 4 },
  { id: "francais", name: "Francais", coef: 4 },
  { id: "anglais", name: "Anglais", coef: 2 },
  { id: "maths", name: "Mathematiques", coef: 5 },
  { id: "physique", name: "Physique-Chimie", coef: 4 },
  { id: "svt", name: "SVT", coef: 3 },
  { id: "histoire", name: "Histoire-Geographie", coef: 3 },
]

const matieresCAP = [
  { id: "francais", name: "Francais", coef: 3 },
  { id: "maths", name: "Mathematiques", coef: 3 },
  { id: "technologie", name: "Technologie", coef: 4 },
  { id: "pratique", name: "Epreuve Pratique", coef: 5 },
  { id: "dessin", name: "Dessin Technique", coef: 2 },
]

// Candidat eligible au second tour (demo)
const candidatSecondTour = {
  matricule: "BAC2025-78452",
  nom: "NGOUPANDE",
  prenom: "Marie-Claire",
  dateNaissance: "15/03/2006",
  sexe: "F",
  etablissement: "Lycee Barthelemy Boganda",
  examen: "BAC",
  serie: "Serie D",
  session: "2025",
  moyenne: 9.25,
  decision: "SECOND_TOUR",
  notes: [
    { matiere: "Philosophie", note: 8, coef: 4 },
    { matiere: "Francais", note: 11, coef: 4 },
    { matiere: "Anglais", note: 12, coef: 2 },
    { matiere: "Mathematiques", note: 7, coef: 5 },
    { matiere: "Physique-Chimie", note: 9, coef: 4 },
    { matiere: "SVT", note: 10, coef: 3 },
    { matiere: "Histoire-Geographie", note: 11, coef: 3 },
  ],
  dateLimite: "15 Aout 2025, 23:59",
  choixEffectue: false,
}

export function SecondTourModule() {
  const [matricule, setMatricule] = useState("")
  const [searching, setSearching] = useState(false)
  const [candidat, setCandidat] = useState<typeof candidatSecondTour | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [selectedMatieres, setSelectedMatieres] = useState<string[]>([])
  const [choixValide, setChoixValide] = useState(false)
  const [horodatage, setHorodatage] = useState<string | null>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearching(true)
    setNotFound(false)
    setCandidat(null)
    setSelectedMatieres([])
    setChoixValide(false)

    setTimeout(() => {
      if (matricule.toUpperCase().includes("BAC") || matricule === "78452") {
        setCandidat(candidatSecondTour)
      } else {
        setNotFound(true)
      }
      setSearching(false)
    }, 1000)
  }

  const toggleMatiere = (matiereId: string) => {
    if (choixValide) return
    setSelectedMatieres(prev => 
      prev.includes(matiereId) 
        ? prev.filter(id => id !== matiereId)
        : [...prev, matiereId]
    )
  }

  const handleValiderChoix = () => {
    if (selectedMatieres.length === 0) return
    const now = new Date()
    setHorodatage(now.toLocaleString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }))
    setChoixValide(true)
  }

  const getMatieres = () => {
    return candidat?.examen === "BAC" ? matieresBAC : matieresCAP
  }

  return (
    <div className="space-y-8">
      {/* Information sur le second tour */}
      <Alert className="border-primary/20 bg-primary/5">
        <Info className="h-5 w-5 text-primary" />
        <AlertTitle className="text-primary font-semibold">Regles du Second Tour</AlertTitle>
        <AlertDescription className="text-foreground/80 mt-2">
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Admis :</strong> Moyenne superieure ou egale a 10/20</li>
            <li><strong>Second Tour :</strong> Moyenne comprise entre 8,00 et 9,99/20</li>
            <li><strong>Ajourne :</strong> Moyenne inferieure a 8/20</li>
          </ul>
          <p className="mt-2 text-sm">
            Les candidats eligibles au second tour peuvent choisir les matieres a repasser avant la date limite.
          </p>
        </AlertDescription>
      </Alert>

      {/* Formulaire de recherche */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Verification d&apos;eligibilite au Second Tour
          </CardTitle>
          <CardDescription>
            Entrez votre numero de matricule pour verifier votre eligibilite et choisir vos matieres
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="matricule" className="sr-only">Numero de matricule</Label>
              <Input
                id="matricule"
                placeholder="Ex: BAC2025-78452"
                value={matricule}
                onChange={(e) => setMatricule(e.target.value)}
                className="bg-background"
              />
            </div>
            <Button type="submit" disabled={searching || !matricule.trim()}>
              {searching ? "Recherche..." : "Verifier"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Message non trouve */}
      {notFound && (
        <Alert variant="destructive">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>Candidat non trouve</AlertTitle>
          <AlertDescription>
            Aucun candidat eligible au second tour n&apos;a ete trouve avec ce matricule. 
            Verifiez le numero ou consultez vos resultats sur la page de consultation.
          </AlertDescription>
        </Alert>
      )}

      {/* Resultat candidat */}
      {candidat && (
        <div className="space-y-6">
          {/* Carte candidat */}
          <Card className="border-warning/30 bg-warning/5">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">
                    {candidat.prenom} {candidat.nom}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Matricule: {candidat.matricule}
                  </CardDescription>
                </div>
                <Badge className="bg-warning text-warning-foreground text-sm px-3 py-1">
                  SECOND TOUR
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Examen</p>
                  <p className="font-medium">{candidat.examen} - {candidat.serie}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Session</p>
                  <p className="font-medium">{candidat.session}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Moyenne 1er Tour</p>
                  <p className="font-semibold text-warning text-lg">{candidat.moyenne.toFixed(2)}/20</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Etablissement</p>
                  <p className="font-medium">{candidat.etablissement}</p>
                </div>
              </div>

              {/* Notes du premier tour */}
              <div className="mt-6">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Notes du Premier Tour
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-medium">Matiere</th>
                        <th className="text-center py-2 font-medium">Coefficient</th>
                        <th className="text-center py-2 font-medium">Note/20</th>
                      </tr>
                    </thead>
                    <tbody>
                      {candidat.notes.map((note) => (
                        <tr key={note.matiere} className="border-b border-border/50">
                          <td className="py-2">{note.matiere}</td>
                          <td className="text-center py-2">{note.coef}</td>
                          <td className={`text-center py-2 font-medium ${note.note < 10 ? "text-destructive" : "text-success"}`}>
                            {note.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selection des matieres */}
          <Card className="border-border">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Choix des Matieres a Repasser
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Selectionnez les matieres que vous souhaitez repasser au second tour
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Date limite: <span className="font-medium text-destructive">{candidat.dateLimite}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {choixValide ? (
                <Alert className="border-success/30 bg-success/5">
                  <Lock className="h-5 w-5 text-success" />
                  <AlertTitle className="text-success">Choix valide et verrouille</AlertTitle>
                  <AlertDescription className="mt-2">
                    <p>Vos matieres ont ete enregistrees avec succes.</p>
                    <p className="mt-2 text-sm">
                      <strong>Horodatage:</strong> {horodatage}
                    </p>
                    <p className="mt-1 text-sm">
                      <strong>Matieres selectionnees:</strong>{" "}
                      {selectedMatieres.map(id => getMatieres().find(m => m.id === id)?.name).join(", ")}
                    </p>
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getMatieres().map((matiere) => {
                      const noteMatiere = candidat.notes.find(
                        n => n.matiere.toLowerCase().includes(matiere.id) || 
                             matiere.name.toLowerCase().includes(n.matiere.toLowerCase().split(" ")[0])
                      )
                      return (
                        <div
                          key={matiere.id}
                          className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                            selectedMatieres.includes(matiere.id)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => toggleMatiere(matiere.id)}
                        >
                          <Checkbox
                            checked={selectedMatieres.includes(matiere.id)}
                            onCheckedChange={() => toggleMatiere(matiere.id)}
                          />
                          <div className="flex-1">
                            <p className="font-medium">{matiere.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Coefficient: {matiere.coef}
                            </p>
                          </div>
                          {noteMatiere && (
                            <Badge variant={noteMatiere.note < 10 ? "destructive" : "secondary"}>
                              {noteMatiere.note}/20
                            </Badge>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      {selectedMatieres.length} matiere(s) selectionnee(s)
                    </p>
                    <Button 
                      onClick={handleValiderChoix}
                      disabled={selectedMatieres.length === 0}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Valider mon choix
                    </Button>
                  </div>

                  <Alert>
                    <Clock className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      Attention: Une fois valide, votre choix sera definitif et ne pourra plus etre modifie.
                      Assurez-vous de bien verifier vos selections avant de valider.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
