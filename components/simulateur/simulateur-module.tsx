"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Calculator, RotateCcw, TrendingUp, AlertCircle, CheckCircle2, PartyPopper } from "lucide-react"

// Matieres par examen avec coefficients
const matieresParExamen = {
  BAC_D: [
    { id: "philo", nom: "Philosophie", coef: 4 },
    { id: "francais", nom: "Francais", coef: 4 },
    { id: "anglais", nom: "Anglais", coef: 2 },
    { id: "maths", nom: "Mathematiques", coef: 5 },
    { id: "physique", nom: "Physique-Chimie", coef: 4 },
    { id: "svt", nom: "SVT", coef: 3 },
    { id: "histgeo", nom: "Histoire-Geographie", coef: 3 },
  ],
  BAC_C: [
    { id: "philo", nom: "Philosophie", coef: 3 },
    { id: "francais", nom: "Francais", coef: 3 },
    { id: "anglais", nom: "Anglais", coef: 2 },
    { id: "maths", nom: "Mathematiques", coef: 6 },
    { id: "physique", nom: "Physique-Chimie", coef: 5 },
    { id: "svt", nom: "SVT", coef: 2 },
    { id: "histgeo", nom: "Histoire-Geographie", coef: 2 },
  ],
  BAC_A: [
    { id: "philo", nom: "Philosophie", coef: 5 },
    { id: "francais", nom: "Francais", coef: 5 },
    { id: "anglais", nom: "Anglais", coef: 3 },
    { id: "maths", nom: "Mathematiques", coef: 2 },
    { id: "histgeo", nom: "Histoire-Geographie", coef: 4 },
    { id: "allemand", nom: "Allemand/Espagnol", coef: 3 },
    { id: "latin", nom: "Latin/Grec", coef: 2 },
  ],
  BEPC: [
    { id: "francais", nom: "Francais", coef: 4 },
    { id: "maths", nom: "Mathematiques", coef: 4 },
    { id: "anglais", nom: "Anglais", coef: 2 },
    { id: "physique", nom: "Physique-Chimie", coef: 2 },
    { id: "svt", nom: "SVT", coef: 2 },
    { id: "histgeo", nom: "Histoire-Geographie", coef: 2 },
    { id: "education", nom: "Education Civique", coef: 1 },
  ],
  CEPE: [
    { id: "francais", nom: "Francais", coef: 3 },
    { id: "maths", nom: "Mathematiques", coef: 3 },
    { id: "eveil", nom: "Eveil Scientifique", coef: 2 },
    { id: "morale", nom: "Education Morale", coef: 1 },
    { id: "sport", nom: "Education Physique", coef: 1 },
  ],
  CAP: [
    { id: "francais", nom: "Francais", coef: 3 },
    { id: "maths", nom: "Mathematiques", coef: 3 },
    { id: "techno", nom: "Technologie", coef: 4 },
    { id: "pratique", nom: "Epreuve Pratique", coef: 5 },
    { id: "dessin", nom: "Dessin Technique", coef: 2 },
  ],
}

type ExamenType = keyof typeof matieresParExamen

function getMention(moyenne: number): { label: string; color: string; message: string } {
  if (moyenne >= 18) return { label: "Excellent", color: "bg-amber-500", message: "Felicitations exceptionnelles ! Vous etes parmi les meilleurs !" }
  if (moyenne >= 16) return { label: "Tres Bien", color: "bg-primary", message: "Tres belle performance ! Continuez ainsi !" }
  if (moyenne >= 14) return { label: "Bien", color: "bg-secondary", message: "Bon travail ! Vous avez reussi avec brio !" }
  if (moyenne >= 12) return { label: "Assez Bien", color: "bg-success", message: "Bravo ! Vous avez reussi votre examen !" }
  if (moyenne >= 10) return { label: "Passable", color: "bg-success/70", message: "Felicitations ! Vous avez reussi !" }
  if (moyenne >= 8) return { label: "Second Tour", color: "bg-warning", message: "Du courage ! Vous pouvez encore reussir au second tour !" }
  return { label: "Ajourne", color: "bg-destructive", message: "Ne baissez pas les bras ! Travaillez dur pour la prochaine session !" }
}

function getDecision(moyenne: number, examen: string): string {
  if (moyenne >= 10) return "ADMIS"
  if ((examen.startsWith("BAC") || examen === "CAP") && moyenne >= 8) return "SECOND TOUR"
  return "AJOURNE"
}

export function SimulateurModule() {
  const [examen, setExamen] = useState<ExamenType>("BAC_D")
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [calculated, setCalculated] = useState(false)

  const matieres = matieresParExamen[examen]

  const handleNoteChange = (matiereId: string, value: string) => {
    const numValue = parseFloat(value)
    if (value === "" || (numValue >= 0 && numValue <= 20)) {
      setNotes(prev => ({ ...prev, [matiereId]: value }))
    }
  }

  const handleExamenChange = (newExamen: ExamenType) => {
    setExamen(newExamen)
    setNotes({})
    setCalculated(false)
  }

  const resetForm = () => {
    setNotes({})
    setCalculated(false)
  }

  const { moyenne, totalCoef, totalPoints, canCalculate } = useMemo(() => {
    const filledNotes = Object.entries(notes).filter(([_, v]) => v !== "")
    const canCalc = filledNotes.length === matieres.length

    if (!canCalc) {
      return { moyenne: 0, totalCoef: 0, totalPoints: 0, canCalculate: false }
    }

    let totalPts = 0
    let totalCf = 0

    matieres.forEach(matiere => {
      const note = parseFloat(notes[matiere.id] || "0")
      totalPts += note * matiere.coef
      totalCf += matiere.coef
    })

    return {
      moyenne: totalPts / totalCf,
      totalCoef: totalCf,
      totalPoints: totalPts,
      canCalculate: true
    }
  }, [notes, matieres])

  const handleCalculate = () => {
    setCalculated(true)
  }

  const mentionInfo = calculated ? getMention(moyenne) : null
  const decision = calculated ? getDecision(moyenne, examen) : null

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Selection de l'examen */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Configuration du Simulateur
          </CardTitle>
          <CardDescription>
            Selectionnez votre type d&apos;examen pour afficher les matieres correspondantes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-2">
              <Label>Type d&apos;Examen</Label>
              <Select value={examen} onValueChange={(v) => handleExamenChange(v as ExamenType)}>
                <SelectTrigger className="w-48 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BAC_D">BAC Serie D</SelectItem>
                  <SelectItem value="BAC_C">BAC Serie C</SelectItem>
                  <SelectItem value="BAC_A">BAC Serie A</SelectItem>
                  <SelectItem value="BEPC">BEPC</SelectItem>
                  <SelectItem value="CEPE">CEPE</SelectItem>
                  <SelectItem value="CAP">CAP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" onClick={resetForm}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reinitialiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Saisie des notes */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Saisie des Notes</CardTitle>
          <CardDescription>
            Entrez vos notes (sur 20) pour chaque matiere. Tous les champs sont obligatoires.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matieres.map(matiere => (
              <div 
                key={matiere.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30"
              >
                <div className="flex-1">
                  <Label htmlFor={matiere.id} className="font-medium">
                    {matiere.nom}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Coefficient: {matiere.coef}
                  </p>
                </div>
                <div className="w-24">
                  <Input
                    id={matiere.id}
                    type="number"
                    min="0"
                    max="20"
                    step="0.25"
                    placeholder="0-20"
                    value={notes[matiere.id] || ""}
                    onChange={(e) => handleNoteChange(matiere.id, e.target.value)}
                    className="text-center bg-card"
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">/20</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button 
              size="lg"
              onClick={handleCalculate}
              disabled={!canCalculate}
              className="bg-primary hover:bg-primary/90"
            >
              <Calculator className="mr-2 h-5 w-5" />
              Calculer ma Moyenne
            </Button>
          </div>

          {!canCalculate && Object.keys(notes).length > 0 && (
            <p className="text-center text-sm text-muted-foreground mt-2">
              Veuillez remplir toutes les notes pour calculer la moyenne
            </p>
          )}
        </CardContent>
      </Card>

      {/* Resultat */}
      {calculated && mentionInfo && decision && (
        <Card className={`border-2 ${
          decision === "ADMIS" ? "border-success bg-success/5" :
          decision === "SECOND TOUR" ? "border-warning bg-warning/5" :
          "border-destructive bg-destructive/5"
        }`}>
          <CardContent className="pt-8 pb-8">
            <div className="text-center space-y-4">
              {decision === "ADMIS" && (
                <PartyPopper className="h-16 w-16 mx-auto text-success" />
              )}
              {decision === "SECOND TOUR" && (
                <TrendingUp className="h-16 w-16 mx-auto text-warning" />
              )}
              {decision === "AJOURNE" && (
                <AlertCircle className="h-16 w-16 mx-auto text-destructive" />
              )}

              <div>
                <p className="text-muted-foreground">Votre moyenne estimee</p>
                <p className="text-5xl font-bold text-foreground mt-2">
                  {moyenne.toFixed(2)}<span className="text-2xl text-muted-foreground">/20</span>
                </p>
              </div>

              <div className="flex justify-center gap-3">
                <Badge className={`text-lg px-4 py-1 ${mentionInfo.color} text-white`}>
                  {mentionInfo.label}
                </Badge>
                <Badge 
                  variant="outline" 
                  className={`text-lg px-4 py-1 ${
                    decision === "ADMIS" ? "border-success text-success" :
                    decision === "SECOND TOUR" ? "border-warning text-warning" :
                    "border-destructive text-destructive"
                  }`}
                >
                  {decision}
                </Badge>
              </div>

              <Alert className={`max-w-lg mx-auto ${
                decision === "ADMIS" ? "border-success/30 bg-success/10" :
                decision === "SECOND TOUR" ? "border-warning/30 bg-warning/10" :
                "border-destructive/30 bg-destructive/10"
              }`}>
                {decision === "ADMIS" && <CheckCircle2 className="h-5 w-5 text-success" />}
                {decision === "SECOND TOUR" && <TrendingUp className="h-5 w-5 text-warning" />}
                {decision === "AJOURNE" && <AlertCircle className="h-5 w-5 text-destructive" />}
                <AlertTitle>{decision === "ADMIS" ? "Felicitations !" : decision === "SECOND TOUR" ? "Courage !" : "Ne vous decouragez pas !"}</AlertTitle>
                <AlertDescription>{mentionInfo.message}</AlertDescription>
              </Alert>

              <div className="text-sm text-muted-foreground pt-4 border-t border-border mt-6">
                <p>Total des points: <strong>{totalPoints.toFixed(2)}</strong></p>
                <p>Total des coefficients: <strong>{totalCoef}</strong></p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Note d'information */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Information importante</AlertTitle>
        <AlertDescription>
          Ce simulateur fournit une estimation basee sur les notes saisies. 
          Les resultats officiels peuvent varier en fonction des criteres d&apos;evaluation 
          du jury et des eventuels ajustements du bareme.
        </AlertDescription>
      </Alert>
    </div>
  )
}
